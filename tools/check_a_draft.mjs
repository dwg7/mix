// Check that an A-draft bundle is cut by authalic latitude: decode one tile two ways
// (as A: authalic -> geodetic, and as G) and measure how far its road vertices are from
// the source roads. A correct A bundle is close when read as A and about 0.11 degrees off as G.
// Usage: node tools/check_a_draft.mjs BUNDLE_URL SOURCE.geojsonl ORDER [LON LAT]  (default: Tallinn 24.7453 59.437)
import {readFileSync} from 'node:fs';
import {EqualTilesArchive, decodeVectorTile, isMlt, planeToLonLat, lonLatToPlane, FACE_OFFSET} from '../docs/vendor/equaltiles/index.js';
const [url, srcPath, orderArg, lonArg = '24.7453', latArg = '59.437'] = process.argv.slice(2);
const LON = +lonArg, LAT = +latArg;
const k = +orderArg, n = 2 ** k;
const e2 = 0.00669437999014, e = Math.sqrt(e2);
const q = s => (1 - e2) * (s / (1 - e2 * s * s) - Math.log((1 - e * s) / (1 + e * s)) / (2 * e));
const beta = lat => Math.asin(q(Math.sin(lat * Math.PI / 180)) / q(1)) * 180 / Math.PI;
const phi = b => { let lo = -90, hi = 90; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; beta(m) < b ? lo = m : hi = m; } return (lo + hi) / 2; };
const [u, v] = lonLatToPlane(LON, beta(LAT));
const ix = Math.floor((u - 1) * n), iy = Math.floor(v * n);
const raw = await new EqualTilesArchive(url).readRaw(0, k, ix, iy);
const layers = decodeVectorTile(raw, isMlt(raw));
const roads = layers.find(l => l.name === 'transport');
if (!roads) { console.log('no transport layer in tile', ix, iy, 'layers:', layers.map(l => l.name + ':' + l.features.length).join(' ')); process.exit(1); }
const [ou, ov] = FACE_OFFSET[0];
const verts = [];
for (const f of roads.features) for (const part of f.parts) for (const p of part)
  if (p.x > 0 && p.x < 4096 && p.y > 0 && p.y < 4096) verts.push(planeToLonLat(ou + (ix + p.x / 4096) / n, ov + (iy + p.y / 4096) / n));
const mx = 111320 * Math.cos(LAT * Math.PI / 180), my = 110574;
const segs = [];
for (const line of readFileSync(srcPath, 'utf8').split('\n')) {
  if (!line) continue;
  const f = JSON.parse(line);
  if (f.properties.plane !== 'transport') continue;
  const g = f.geometry, lines = g.type === 'LineString' ? [g.coordinates] : g.coordinates;
  for (const l of lines) for (let i = 0; i + 1 < l.length; i++) segs.push([l[i][0] * mx, l[i][1] * my, l[i + 1][0] * mx, l[i + 1][1] * my]);
}
const dist = (x, y, [ax, ay, bx, by]) => { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0; return Math.hypot(x - ax - t * dx, y - ay - t * dy); };
const step = Math.max(1, Math.floor(verts.length / 400));
for (const [label, lat] of [['read as A (authalic -> geodetic)', phi], ['read as G', x => x]]) {
  const d = verts.filter((_, i) => i % step === 0).map(([lon, b]) => { const x = lon * mx, y = lat(b) * my; let best = 1e12; for (const s of segs) best = Math.min(best, dist(x, y, s)); return best; }).sort((a, b) => a - b);
  console.log(label, '| sampled vertices', d.length, '| median m', d[d.length >> 1].toFixed(1), '| p95 m', d[Math.floor(d.length * .95)].toFixed(1));
}
