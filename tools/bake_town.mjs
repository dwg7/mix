// Bake a town into one light .equat file: MLT, whole cells, only the attributes that the styles read.
//
//   node tools/bake_town.mjs plan BAKER W,S,E,N ORDER
//     Prints the box (W,S,E,N, WGS84) of all cells of ORDER that meet the box. Extract the source for this box.
//   node tools/bake_town.mjs bake BAKER EQUAT W,S,E,N ORDERS INPUT.geojson OUT.equat NAME SOURCE ATTRIBUTION
//     INPUT comes from bake_prep.py --authalic. W,S,E,N is the same small box as for `plan`.
//
// BAKER: a checkout of hfu/bvmapet with the dependencies of tools/ installed at its root.
// EQUAT: a built checkout of hfu/equat.
import {execFileSync} from 'node:child_process';
import {mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {authalicLat, geodeticLat, latitudeOf} from '../docs/vendor/equaltiles/index.js';

// What the styles and ecu read. `plane` is also the layer name, but the filters of the styles ask for it.
// `src_dataset` is for the rule that hides road areas of ETAK only (#129).
export const KEEP = ['plane', 'class', 'rank', 'level', 'state', 'name', 'src_dataset'];
export const light = props => Object.fromEntries(KEEP.filter(key => key in props).map(key => [key, props[key]]));

const cut = latitudeOf({lat: 'authalic'});
const load = (...path) => import(pathToFileURL(resolve(...path)).href);

/** The cells of the coarsest order that meet the box, and the box around them, on both latitudes. */
async function wholeCells(baker, box, order) {
  const {cellsInBbox} = await load(baker, 'tools/cellassign.mjs');
  const {hpxBoundary} = await load(baker, 'src/hpx-source/healpix.js');
  const [w, s, e, n] = box;
  const cells = cellsInBbox([w, authalicLat(s, cut), e, authalicLat(n, cut)], order);
  const points = cells.flatMap(cell => hpxBoundary(order, cell, 64));
  const [lon, lat] = [0, 1].map(i => points.map(p => p[i]));
  const authalic = [Math.min(...lon), Math.min(...lat), Math.max(...lon), Math.max(...lat)];
  return {cells: new Set(cells), authalic, geodetic: authalic.map((v, i) => i % 2 ? geodeticLat(v, cut) : v)};
}

async function bake(baker, equat, box, orders, input, output, name, source, attribution) {
  const top = Math.min(...orders);
  const {cells, authalic, geodetic} = await wholeCells(baker, box, top);
  const {writePMTiles} = await load(baker, 'tools/pmtiles-writer.mjs');
  const {nestOf} = await load(baker, 'src/hpx-source/healpix.js');
  const {PmtilesFile} = await load(equat, 'packages/writer/dist/pmtilesFace.js');
  const {decodeSourceTile} = await load(equat, 'packages/bake/dist/decode.js');
  const {encodeCell} = await load(equat, 'packages/bake/dist/encode.js');
  const cli = resolve(equat, 'packages/writer/dist/cli.js');
  const run = (...args) => execFileSync(process.execPath, args, {stdio: 'inherit'});

  const work = mkdtempSync(join(tmpdir(), 'mix-town-'));
  try {
    const full = join(work, 'full'), small = join(work, 'small');
    mkdirSync(small);
    run(resolve(baker, 'tools/bake-geojson.mjs'), '--input', input, '--bbox', authalic.join(), '--orders', orders.join(), '--out', full);

    const index = JSON.parse(readFileSync(join(full, 'index.json'), 'utf8'));
    const faces = [];
    let largest = 0;
    for (const {face, file} of index.faces) {
      const archive = await PmtilesFile.open(join(full, file));
      const metadata = await archive.metadata();
      const tiles = [];
      for await (const tile of archive.tiles()) {
        // The box also meets cells around the whole ones. Leave those out.
        const up = 2 ** (tile.z - top);
        if (!cells.has(nestOf(top, face, Math.floor(tile.x / up), Math.floor(tile.y / up)))) continue;
        const layers = decodeSourceTile(gunzipSync(await archive.tileBytes(tile)), 'mvt').map(layer => ({
          name: layer.name, extent: layer.extent,
          features: layer.features.map(f => ({type: f.kind, parts: f.parts, props: light(f.props)}))
        }));
        const data = Buffer.from(encodeCell(layers));
        largest = Math.max(largest, data.length);
        tiles.push({z: tile.z, x: tile.x, y: tile.y, data});
      }
      await archive.close();
      if (!tiles.length) continue;
      const bytes = writePMTiles(tiles, {
        minZoom: top, maxZoom: Math.max(...orders), bounds: geodetic,
        center: [(geodetic[0] + geodetic[2]) / 2, (geodetic[1] + geodetic[3]) / 2, top],
        metadata: {
          ...metadata, name, attribution, format: 'mlt',
          healpix: {scheme: 'healpix-face', face, z: 'Norder', x: 'ix', y: 'iy', tileY: 'up', extent: 4096},
          vector_layers: metadata.vector_layers.map(layer => ({...layer, fields: light(layer.fields)}))
        }
      });
      bytes[99] = 6; // the writer says MVT; PMTiles tile type 6 is MLT
      writeFileSync(join(small, file), bytes);
      faces.push({face, file, tiles: tiles.length, bytes: bytes.length});
    }
    const total = key => faces.reduce((sum, face) => sum + face[key], 0);
    writeFileSync(join(small, 'index.json'), JSON.stringify({
      ...index, name, attribution, source, format: 'mlt', lat: 'authalic', ellipsoid: 'WGS84', bounds: geodetic,
      healpix: undefined, faces, tiles: total('tiles'), bytes: total('bytes')
    }));
    run(cli, 'pack', small, '-o', output, '--bbox', geodetic.join());
    run(cli, 'verify', output, '--against', small);
    run(cli, 'check', output);
    console.log(`largest raw tile: ${largest} bytes`);
  } finally {
    rmSync(work, {recursive: true, force: true});
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [command, baker, ...rest] = process.argv.slice(2);
  const numbers = text => text.split(',').map(Number);
  if (command === 'plan' && rest.length === 2) {
    console.log((await wholeCells(baker, numbers(rest[0]), Number(rest[1]))).geodetic.map(v => v.toFixed(6)).join());
  } else if (command === 'bake' && rest.length === 8) {
    const [equat, box, orders, ...texts] = rest;
    await bake(baker, equat, numbers(box), numbers(orders), ...texts);
  } else {
    console.error('usage: bake_town.mjs plan BAKER W,S,E,N ORDER\n       bake_town.mjs bake BAKER EQUAT W,S,E,N ORDERS INPUT OUT.equat NAME SOURCE ATTRIBUTION');
    process.exit(2);
  }
}
