import assert from 'node:assert/strict';
import {readFile,writeFile,stat,open as openFile} from 'node:fs/promises';
import {streamCells} from './stream_cells.mjs';
import {spawnSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
import {FACE_OFFSET, lonLatToPlane, latitudeOf, planeToLonLat} from '../docs/vendor/equaltiles/index.js';

import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const [root, equat, ecu, concurrency = '8', radiusArg = '1'] = process.argv.slice(2);
assert.ok(root && equat && ecu, 'Usage: node tools/bvmap_hokkaido_sample.mjs WORK_DIR EQUAT_DIR ECU_DIR [CONCURRENCY] [RADIUS]');
const {open} = await import(pathToFileURL(resolve(equat, 'packages/reader/dist/index.js')).href);
const {faceIxIyToTileId} = await import(pathToFileURL(resolve(equat, 'packages/core/dist/index.js')).href);
const {decodeSourceTile} = await import(pathToFileURL(resolve(equat, 'packages/bake/dist/decode.js')).href);
const {encodeCell} = await import(pathToFileURL(resolve(equat, 'packages/bake/dist/encode.js')).href);
const {writeEquat} = await import(pathToFileURL(resolve(equat, 'packages/writer/dist/pack.js')).href);
const {tileRecord} = await import(pathToFileURL(resolve(equat, 'packages/writer/dist/tilepack.js')).href);
const {covers,decode} = await import(pathToFileURL(resolve(ecu, 'src/cell.js')).href);
const source='https://data.source.coop/smartmaps/foil4gr1/mix/bvmap-japan-1.equat';
const current='https://data.source.coop/smartmaps/foil4gr1/mix/bvmap-sapporo-7.equat';
const a=await open(source), cut=latitudeOf(a.getIndex());
assert.equal(a.metadata.ellipsoid,'GRS80');
assert.equal(a.metadata.lat,'authalic');
const face=1,[ox,oy]=FACE_OFFSET[face],order=14,n=2**order;
const radius = Number(radiusArg);
assert.ok(Number.isSafeInteger(radius) && radius >= 1 && radius <= 50);
const samples=[['Sapporo',141.3556,43.0608,1],['Otaru',141.005,43.201,radius],['Asahikawa',142.364,43.766,radius]];
const cells = [];
for (const [place, lon, lat, radius] of samples) {
  const [x, y] = lonLatToPlane(lon, lat, cut);
  const mx = Math.floor((x - ox) * n), my = Math.floor((y - oy) * n);
  for (let ix = mx - radius; ix <= mx + radius; ix++) {
    for (let iy = my - radius; iy <= my + radius; iy++) cells.push({place, ix, iy});
  }
}
const tileId = ({ix, iy}) => faceIxIyToTileId(face, order, ix, iy);
cells.sort((left, right) => tileId(left) - tileId(right));
for (let i = 1; i < cells.length; i++) {
  assert.notEqual(tileId(cells[i - 1]), tileId(cells[i]), 'Duplicate sample cell');
}

const missing = {};
const groups = {}, allLayers = new Set();
let offset = 0, geometryVerified = 0, unmapped = 0;
const tileData = await openFile(root + '/source-tiles.bin', 'w+');
const tileOrder = await openFile(root + '/tile-order', 'w');
const batch = [];
async function writeBatch(batch) {
  const tiles = [], features = [], input = [];
  for (const {cell: {place, ix, iy}, bytes} of batch) {
    if (!bytes) {
      missing[place] = (missing[place] ?? 0) + 1;
      continue;
    }
    const tile={face,order,ix,iy,place,layers:new Map(),sourceFeatures:0,mapped:0};
    tiles.push(tile);
    for(const layer of decodeSourceTile(bytes,'mlt')){
      assert.equal(layer.extent,4096);
      for(const f of layer.features){
        const i=features.length;
        features.push({tile, f});
        tile.sourceFeatures++;
        const type = {point: 'MultiPoint', line: 'MultiLineString', polygon: 'Polygon'}[f.kind];
        input.push(JSON.stringify({
          type: 'Feature',
          geometry: {type, coordinates: f.kind === 'point' ? f.parts.flat() : f.parts},
          properties: {...f.props, _layer: layer.name, pilot_index: i},
        }));
      }
    }
  }

  if (!input.length) return;
  await writeFile(root+'/source.geojsonl',input.join('\n')+'\n');
  const converted = spawnSync('python3', [
    'tools/transcode.py', root + '/source.geojsonl', 'mappings/bvmap.csv', root + '/mapped', 'bvmap',
  ], {encoding: 'utf8'});
  assert.equal(converted.status,0,converted.stderr);
  const keep=['plane','class','rank','level','state','name'];
  const rows=(await readFile(root+'/mapped/yozora.geojsonl','utf8')).trim().split('\n').map(JSON.parse);
  for(const row of rows){
    const {tile,f}=features[row.properties.src_pilot_index];
    const props=Object.fromEntries(keep.filter(k=>row.properties[k]!=null).map(k=>[k,row.properties[k]]));
    let layerFeatures=tile.layers.get(props.plane);
    if(!layerFeatures)tile.layers.set(props.plane,layerFeatures=[]);
    layerFeatures.push({type:f.kind,parts:f.parts,props,id:f.id});
    tile.mapped++;
  }
  geometryVerified += rows.length;
  const report = JSON.parse(await readFile(root + '/mapped/report.json', 'utf8'));
  unmapped += report.features_unmapped;
  for(const tile of tiles){
    const {ix,iy,place,layers}=tile;
    const written=[...layers].map(([name,features])=>({name,extent:4096,features}));
    for(const l of written)allLayers.add(l.name);
    const bytes=encodeCell(written);
    const reread=decodeSourceTile(bytes,'mlt');
    const shapes=(data)=>data.flatMap(l=>l.features.map(f=>JSON.stringify([l.name,f.kind??f.type,f.parts]))).sort();
    assert.deepEqual(shapes(reread),shapes(written),place+' '+ix+' '+iy);
    const compressed=gzipSync(bytes);
    await tileOrder.writeFile(tileRecord(tileId(tile), 0, offset, compressed.length));
    await tileData.writeFile(compressed);
    offset += compressed.length;
    const row=groups[place]??={tiles:0,sourceFeatures:0,mapped:0,fullGround:0,maxRaw:0,buildings:0,roads:0};
    row.tiles++;
    row.sourceFeatures += tile.sourceFeatures;
    row.mapped += tile.mapped;
    row.fullGround+=Number(covers({...tile,features:await decode(bytes)},tile));
    row.maxRaw=Math.max(row.maxRaw,bytes.length);
    row.buildings+=(layers.get('building')??[]).filter(f=>f.props.class==='building').length;
    row.roads+=(layers.get('transport')??[]).filter(f=>f.props.class==='road').length;
  }
}
const fetchTile = ({ix, iy}) => a.getTile(face, order, ix, iy, {decompress: true});
for await (const item of streamCells(cells, fetchTile, Number(concurrency))) {
  batch.push(item);
  if (batch.length === 8) {
    await writeBatch(batch);
    batch.length = 0;
  }
}
if (batch.length) await writeBatch(batch);
await tileOrder.close();
const writtenCount = Object.values(groups).reduce((sum, group) => sum + group.tiles, 0);
const out=root+'/bvmap-hokkaido-A-draft.equat';
const bounds = [Infinity, Infinity, -Infinity, -Infinity];
for (const {ix, iy} of cells) {
  for (const dx of [0, 1]) {
    for (const dy of [0, 1]) {
      const [lon, lat] = planeToLonLat(ox + (ix + dx) / n, oy + (iy + dy) / n, cut);
      bounds[0] = Math.min(bounds[0], lon);
      bounds[1] = Math.min(bounds[1], lat);
      bounds[2] = Math.max(bounds[2], lon);
      bounds[3] = Math.max(bounds[3], lat);
    }
  }
}
await writeEquat({orderFile:root+'/tile-order',count:writtenCount,dir:root,memory:64<<20,
 faceMask:2,tileType:6,tileCompression:2,minOrder:14,maxOrder:14,read: async (_, start, length) => {
   const bytes = Buffer.alloc(length);
   let total = 0;
   while (total < length) {
     const {bytesRead} = await tileData.read(bytes, total, length - total, start + total);
     assert.ok(bytesRead, 'Unexpected end of tile spool');
     total += bytesRead;
   }
   return bytes;
 },
 meta:{name:'Hokkaido bvmap pilot',source,attribution:a.metadata.attribution,lat:'authalic',ellipsoid:'GRS80',format:'mlt',extent:4096,minOrder:14,maxOrder:14,tiles:writtenCount,layers:[...allLayers].sort(),bounds,
 vector_layers:[...allLayers].sort().map(id=>({id,fields:{plane:'String',class:'String',rank:'Number',level:'Number',state:'String',name:'String'},minzoom:14,maxzoom:14}))},
 section:{scheme:'healpix-face',z:'Norder',x:'ix',y:'iy',extent:4096,tileY:'up'},
 bbox:bounds,output:out});
const check=await open(out);
assert.equal(check.header.numAddressedTiles,writtenCount);
assert.equal(check.metadata.ellipsoid,'GRS80');
let readable = 0;
for (const t of cells) readable += Number(Boolean(await check.getTile(face, order, t.ix, t.iy)));
assert.equal(readable, writtenCount);
const town=await open(current);
const [tx,ty]=lonLatToPlane(141.3556,43.0608,latitudeOf(town.getIndex()));
const sx=Math.floor((tx-ox)*n),sy=Math.floor((ty-oy)*n);
const detail={order14:{tiles:0,buildings:0,roads:0},order15:{tiles:0,buildings:0,roads:0},national14:{tiles:0,buildings:0,roads:0},townEllipsoid:town.metadata.ellipsoid};
for(const k of [14,15]){
 const up=2**(k-14), row=detail['order'+k];
 for(let i=sx*up;i<(sx+1)*up;i++)for(let j=sy*up;j<(sy+1)*up;j++){
   const b=await town.getTile(face,k,i,j,{decompress:true});
   if(!b)continue;
   row.tiles++;
   for(const l of decodeSourceTile(b,'mlt'))for(const f of l.features){
      if(f.props.class==='building')row.buildings++;
      if(f.props.class==='road')row.roads++;
   }
 }
}
const nationalCenter = await check.getTile(face, 14, sx, sy, {decompress: true});
if (nationalCenter) {
  detail.national14.tiles = 1;
  for (const layer of decodeSourceTile(nationalCenter, 'mlt')) {
    for (const feature of layer.features) {
      if (feature.props.class === 'building') detail.national14.buildings++;
      if (feature.props.class === 'road') detail.national14.roads++;
    }
  }
}
await Promise.all([a.close(), town.close(), check.close(), tileData.close()]);
const result = {archiveBytes: (await stat(out)).size, groups, missing, detail, geometryVerified, unmapped};
await writeFile(root+'/result.json',JSON.stringify(result,null,2));
console.log(JSON.stringify(result,null,2));
