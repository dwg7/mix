// Measure what buffer-less cutting does at tile edges inside one face (SPEC section 5).
// For each tile in a window, take the line ends and ring vertices that lie on a tile edge
// (x or y equal to 0 or 4096) and look for the same point on the neighbour's facing edge.
// Usage: node tools/check_tile_edges.mjs BUNDLE_URL ORDER LON LAT RADIUS_TILES [authalic|geodetic] [LAYER ...]
import {EqualTilesArchive, decodeVectorTile, isMlt, lonLatToPlane, FACE_OFFSET} from '../docs/vendor/equaltiles/index.js';
const [url, orderArg, lonArg, latArg, radArg, kind = 'geodetic', ...layerArgs] = process.argv.slice(2);
const wanted = layerArgs.length ? layerArgs : ['roads', 'water'];
const k = +orderArg, n = 2 ** k, R = +radArg, E = 4096;
const e2 = 0.00669437999014, e = Math.sqrt(e2);
const q = s => (1 - e2) * (s / (1 - e2 * s * s) - Math.log((1 - e * s) / (1 + e * s)) / (2 * e));
const beta = lat => Math.asin(q(Math.sin(lat * Math.PI / 180)) / q(1)) * 180 / Math.PI;
const [u, v] = lonLatToPlane(+lonArg, kind === 'authalic' ? beta(+latArg) : +latArg);
const face = (await (await fetch(url + '/index.json')).json()).faces[0].face;
const [ou, ov] = FACE_OFFSET[face];
const ix0 = Math.floor((u - ou) * n), iy0 = Math.floor((v - ov) * n);
const archive = new EqualTilesArchive(url);
const tiles = new Map();
for (let dx = -R - 1; dx <= R + 1; dx++) for (let dy = -R - 1; dy <= R + 1; dy++) {
  let raw; try { raw = await archive.readRaw(face, k, ix0 + dx, iy0 + dy); } catch { continue; }
  if (raw) tiles.set(`${dx},${dy}`, decodeVectorTile(raw, isMlt(raw)));
}
// edge points of a tile per layer and side: Map side -> list of coordinates along the edge
const edgePoints = (layers, name) => {
  const out = {L: [], R: [], T: [], B: []};
  let features = 0, onEdge = 0;
  const l = layers.find(x => x.name === name); if (!l) return {out, features, onEdge};
  for (const f of l.features) { features++;
    let cut = false;
    for (const part of f.parts) for (const p of part) {
      if (p.x === 0) { out.L.push(p.y); cut = true; } if (p.x === E) { out.R.push(p.y); cut = true; }
      if (p.y === 0) { out.T.push(p.x); cut = true; } if (p.y === E) { out.B.push(p.x); cut = true; }
    }
    if (cut) onEdge++;
  }
  return {out, features, onEdge};
};
for (const name of wanted) {
  let tilesN = 0, feat = 0, cutFeat = 0, edgeN = 0, matched = 0, near = 0, lone = 0;
  for (let dx = -R; dx <= R; dx++) for (let dy = -R; dy <= R; dy++) {
    const t = tiles.get(`${dx},${dy}`); if (!t) continue;
    const a = edgePoints(t, name); tilesN++; feat += a.features; cutFeat += a.onEdge;
    for (const [side, other, key] of [['R', 'L', `${dx + 1},${dy}`], ['B', 'T', `${dx},${dy + 1}`]]) {
      const nb = tiles.get(key); const mine = a.out[side];
      const theirs = nb ? edgePoints(nb, name).out[other] : null;
      for (const c of mine) { edgeN++;
        if (!theirs) { lone++; continue; }
        if (theirs.includes(c)) matched++; else if (theirs.some(d => Math.abs(d - c) <= 1)) near++; else lone++;
      }
    }
  }
  console.log(`${name}: tiles ${tilesN}, features ${feat} (${cutFeat} touch a tile edge), edge points (right and bottom edges) ${edgeN}, same point on the neighbour ${matched}, within 1 unit ${near}, no partner ${lone}`);
}
