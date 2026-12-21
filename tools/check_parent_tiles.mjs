// Compare all owned tiles against a single bake of the same target cells.
// Usage: node tools/check_parent_tiles.mjs BAKER EQUAT_WRITER_DIST RUN
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {decodeVectorTile} from '../docs/vendor/equaltiles/index.js';

const [baker, writer, run] = process.argv.slice(2);
if (!baker || !writer || !run) throw new Error('Usage: node tools/check_parent_tiles.mjs BAKER EQUAT_WRITER_DIST RUN');
const {cellOf, nestOf} = await import(pathToFileURL(resolve(baker, 'src/hpx-source/healpix.js')));
const {PmtilesFile} = await import(pathToFileURL(resolve(writer, 'pmtilesFace.js')));
const load = async file => JSON.parse(await readFile(file, 'utf8'));
const plan = await load(resolve(run, 'plan.json'));
const control = await PmtilesFile.open(resolve(run, 'bakes/control', `face${plan.face}.pmtiles`));
const opened = [control];
const key = tile => `${tile.z}/${tile.x}/${tile.y}`;
const expectedKeys = async name => {
  const cells = await load(resolve(run, `${name}.cells.json`));
  return new Set(Object.entries(cells).flatMap(([order, ids]) => ids.map(id => {
    const {ix, iy} = cellOf(Number(order), id);
    return `${order}/${ix}/${iy}`;
  })));
};
function canonical(layers) {
  return layers.flatMap(layer => layer.features.map(feature => JSON.stringify([
    layer.name, feature.type, feature.parts, Object.entries(feature.properties ?? {}).sort()
  ]))).sort();
}

const total = {compared: 0, bytesEqual: 0, changed: 0, missing: 0, extra: 0, duplicateTiles: 0,
  controlDuplicateFeatures: 0, partitionDuplicateFeatures: 0, largestRaw: 0};
const sourceIds = {};
const seen = new Set();
try {
  const expectedControl = await expectedKeys('control');
  const baseline = new Map();
  for await (const tile of control.tiles()) {
    const id = key(tile);
    if (!expectedControl.has(id)) total.extra++;
    if (baseline.has(id)) total.duplicateTiles++;
    baseline.set(id, tile);
  }
  for (const id of expectedControl) if (!baseline.has(id)) total.missing++;
  for (const job of plan.jobs) {
    const part = await PmtilesFile.open(resolve(run, `bakes/${job.id}`, `face${plan.face}.pmtiles`));
    opened.push(part);
    const expected = await expectedKeys(job.id);
    const ids = new Set();
    for await (const tile of part.tiles()) {
      const id = key(tile);
      if (seen.has(id)) total.duplicateTiles++;
      seen.add(id);
      const owner = Math.floor(nestOf(tile.z, plan.face, tile.x, tile.y) / 4 ** (tile.z - plan.order));
      if (owner !== job.id || !expected.delete(id) || !baseline.has(id)) {
        total.extra++;
        continue;
      }
      const a = gunzipSync(await part.tileBytes(tile));
      const b = gunzipSync(await control.tileBytes(baseline.get(id)));
      const layers = decodeVectorTile(a, false);
      const partition = canonical(layers);
      total.partitionDuplicateFeatures += partition.length - new Set(partition).size;
      total.largestRaw = Math.max(total.largestRaw, a.length);
      if (a.equals(b)) {
        total.bytesEqual++;
        total.controlDuplicateFeatures += partition.length - new Set(partition).size;
      } else {
        const reference = canonical(decodeVectorTile(b, false));
        total.controlDuplicateFeatures += reference.length - new Set(reference).size;
        if (JSON.stringify(partition) !== JSON.stringify(reference)) total.changed++;
      }
      total.compared++;
      if (tile.z === Math.max(...plan.orders)) for (const layer of layers) {
        for (const feature of layer.features) {
          const p = feature.properties ?? {};
          if (['e_401_hoone_ka', 'e_501_tee_j', 'e_204_kaldajoon_j'].includes(p.src_layer)) {
            const stableId = p.src_etak_id ?? p.src_fid;
            if (stableId == null) throw new Error(`No source ID: ${id}/${p.src_layer}`);
            ids.add(`${p.src_layer}/${stableId}`);
          }
        }
      }
    }
    total.missing += expected.size;
    sourceIds[job.id] = [...ids].sort();
  }
} finally {
  await Promise.all(opened.map(file => file.close()));
}
console.log(JSON.stringify({total, sourceIds}));
if (total.changed || total.missing || total.extra || total.duplicateTiles ||
    total.controlDuplicateFeatures !== total.partitionDuplicateFeatures) process.exitCode = 1;
