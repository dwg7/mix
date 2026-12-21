// Plan four adjacent EqualTiles A parents around a geodetic point.
// Usage: node tools/plan_parent_cells.mjs BAKER OUT PARENT_ORDER LON LAT
import {mkdir, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {authalicLat, geodeticLat, latitudeOf} from '../docs/vendor/equaltiles/index.js';

const [baker, output, orderText, lonText, latText] = process.argv.slice(2);
const order = Number(orderText);
const lon = Number(lonText);
const lat = Number(latText);
if (!baker || !output || !Number.isInteger(order) || order < 1 || order >= 14 ||
    !Number.isFinite(lon) || !Number.isFinite(lat) || Math.abs(lon) > 180 || Math.abs(lat) > 90) {
  throw new Error('Usage: node tools/plan_parent_cells.mjs BAKER OUT PARENT_ORDER LON LAT');
}
const {lonLatToXYF, nestOf, hpxBoundary} = await import(
  pathToFileURL(resolve(baker, 'src/hpx-source/healpix.js'))
);
const cut = latitudeOf({lat: 'authalic'});
const {face, x, y} = lonLatToXYF(lon, authalicLat(lat, cut));
const nside = 2 ** order;
const middleX = Math.round(x * nside);
const middleY = Math.round(y * nside);
if (middleX < 1 || middleX >= nside || middleY < 1 || middleY >= nside) {
  throw new Error('The four-parent pilot requires a vertex inside one face');
}
const orders = [14, 15];
const padding = 0.002;
const jobs = [];
for (const ix of [middleX - 1, middleX]) {
  for (const iy of [middleY - 1, middleY]) {
    const id = nestOf(order, face, ix, iy);
    const points = hpxBoundary(order, id, 64);
    const xs = points.map(p => p[0]);
    const ys = points.map(p => p[1]);
    const envelope = [
      Math.min(...xs) - padding, Math.min(...ys) - padding,
      Math.max(...xs) + padding, Math.max(...ys) + padding
    ];
    jobs.push({id, ix, iy, envelope, outline: [...points, points[0]]});
  }
}

const bounds = [
  Math.min(...jobs.map(job => job.envelope[0])), Math.min(...jobs.map(job => job.envelope[1])),
  Math.max(...jobs.map(job => job.envelope[2])), Math.max(...jobs.map(job => job.envelope[3]))
];
const geodeticBounds = [bounds[0], geodeticLat(bounds[1], cut), bounds[2], geodeticLat(bounds[3], cut)];
await mkdir(output, {recursive: true});
const save = (name, data) => writeFile(resolve(output, name), JSON.stringify(data) + '\n');
const children = (id, childOrder) => {
  const count = 4 ** (childOrder - order);
  return Array.from({length: count}, (_, i) => id * count + i);
};
const tileLists = ids => Object.fromEntries(orders.map(childOrder => [
  childOrder, ids.flatMap(id => children(id, childOrder))
]));
for (const job of jobs) await save(`${job.id}.cells.json`, tileLists([job.id]));
await save('control.cells.json', tileLists(jobs.map(job => job.id)));
await save('plan.json', {order, orders, face, bounds, geodeticBounds, jobs});
