// List the layers, geometry kinds and property keys found in tiles of an EqualTiles bundle,
// around one point. Used to see which yozora planes and attributes survive a baker.
// Usage: node tools/inspect_bundle_layers.mjs BUNDLE_URL ORDER LON LAT [RADIUS_TILES] [LAT_KIND: authalic|geodetic]
import {EqualTilesArchive, decodeVectorTile, isMlt, lonLatToPlane, FACE_OFFSET} from '../docs/vendor/equaltiles/index.js';
const [url, orderArg, lonArg, latArg, radArg = '3', kind = 'authalic'] = process.argv.slice(2);
const k = +orderArg, n = 2 ** k, R = +radArg;
const e2 = 0.00669437999014, e = Math.sqrt(e2);
const q = s => (1 - e2) * (s / (1 - e2 * s * s) - Math.log((1 - e * s) / (1 + e * s)) / (2 * e));
const beta = lat => Math.asin(q(Math.sin(lat * Math.PI / 180)) / q(1)) * 180 / Math.PI;
const [u, v] = lonLatToPlane(+lonArg, kind === 'authalic' ? beta(+latArg) : +latArg);
const face = (await (await fetch(url + '/index.json')).json()).faces[0].face;
const [ou, ov] = FACE_OFFSET[face];
const ix0 = Math.floor((u - ou) * n), iy0 = Math.floor((v - ov) * n);
const archive = new EqualTilesArchive(url);
const layers = new Map();
let tiles = 0;
for (let dx = -R; dx <= R; dx++) for (let dy = -R; dy <= R; dy++) {
  let raw; try { raw = await archive.readRaw(face, k, ix0 + dx, iy0 + dy); } catch { continue; }
  if (!raw) continue;
  tiles++;
  for (const l of decodeVectorTile(raw, isMlt(raw))) {
    const s = layers.get(l.name) ?? {features: 0, keys: new Map()};
    layers.set(l.name, s);
    for (const f of l.features) {
      s.features++;
      for (const [key, val] of Object.entries(f.properties ?? f.tags ?? {})) {
        const t = s.keys.get(key) ?? {n: 0, sample: new Set()};
        t.n++; if (t.sample.size < 4) t.sample.add(String(val)); s.keys.set(key, t);
      }
    }
  }
}
console.log('tiles read', tiles);
for (const [name, s] of layers) {
  console.log(`layer ${name}: ${s.features} features`);
  for (const [key, t] of s.keys) console.log(`  ${key}: ${t.n} (${[...t.sample].join(' | ').slice(0, 80)})`);
}
