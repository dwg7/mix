// Turns the small orders of equaltiles-osm-mlt (OSM, authalic, MLT) into one yozora .equat file, cell by cell.
// Same cells, same coordinates: layers and attributes are read through the mapping table, the sea is made as
// "the square less earth", and names go into the cells. Rules: mappings/equaltiles-osm.md.
//
// Usage: node tools/world_bake.mjs EQUAT SRC OUT.equat [--orders 0,2,4,6,8] [--parent face/order/ix/iy]
//   EQUAT  a built checkout of hfu/equat (npm ci && npx tsc -b packages/core packages/reader packages/writer packages/bake)
//   SRC    face0..11.pmtiles and places/face0..11.pmtiles; a face may be cut after the last tile of the largest order
//   --parent  only the cells of that cell, for a trial
// Writes OUT.equat and OUT.equat.report.json. SOURCE_DATE_EPOCH (s) sets `made`, so a run can be repeated byte for byte.
import { readFileSync } from "node:fs";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import { availableParallelism } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { deltaVertices } from "./mlt_delta.mjs";

const E = 4096, NAMES_ORDER = 6;
/** Names per cell: the highest ranks. Order 8 takes all that the source has at order 6. */
const NAMES = { 0: 48, 2: 64, 4: 64, 6: 128 };
const LAYERS = ["zone", "stream", "transport", "label"];
const FIELDS = { plane: "String", class: "String", rank: "Number", level: "Number", state: "String", name: "String" };
const ATTRIBUTION = "EqualTiles: Kenji Yoshida · © OpenStreetMap contributors (ODbL)";
const TABLE = fileURLToPath(new URL("../mappings/equaltiles-osm.csv", import.meta.url));

// --- the mapping ---

/** The rows of a mapping table. A field may be quoted; a quoted field may hold commas. */
export function readTable(text) {
	const [head, ...rows] = text.trim().split(/\r?\n/).map((l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").replaceAll('""', '"')));
	return rows.map((r) => Object.fromEntries(head.map((k, i) => [k, r[i]])));
}
const KIND = { Point: "point", LineString: "line", Polygon: "polygon" };
const findRow = (table, layer, kind, code) => table.find((r) => r.layer === layer && KIND[r.geometry] === kind && r.codes.split(" ").some((c) => c === "*" || c === code));

/** 0.2 for 1,000 people and less, 1 for 30 million; on a log scale between. Without a population, the kind stands in.
 *  Some populations are wrong (a town of 2.9 billion), so a town and a village have a limit. */
export function placeRank({ kind, population }) {
	const people = Math.min(Number(population) || { city: 1e5, town: 1e4, suburb: 3e3 }[kind] || 500, { town: 5e5, village: 2e4 }[kind] ?? Infinity);
	const r = 0.2 + 0.8 * (Math.log10(people) - 3) / (Math.log10(3e7) - 3);
	return Math.round(Math.max(0.2, Math.min(1, r)) * (kind === "suburb" ? 0.7 : 1) * 100) / 100;
}

/** Source properties -> yozora properties, or null when the table has no row */
export function toYozora(table, layer, kind, p) {
	const row = findRow(table, layer, kind, p.kind_detail && layer === "roads" ? p.kind_detail : p.kind);
	if (!row) return null;
	const out = { plane: row.plane, class: row.class };
	if (row.rank === "osm-place") out.rank = placeRank(p);
	else if (row.rank.startsWith("const:")) out.rank = Number(row.rank.slice(6));
	out.level = row.level === "osm-layer" ? Math.max(0, Number(p.layer) || 0) : Number(row.level);
	out.state = row.state !== "osm-flags" ? row.state : p.is_tunnel ? "tunnel" : p.is_bridge ? "bridge" : "surface";
	if (row.plane === "label") out.name = p.name;
	return out;
}

// --- geometry ---

const area = (r) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
const square = () => [[0, 0], [E, 0], [E, E], [0, E]];

/** The square of the cell less the land, or (dry) the land itself without overlaps.
 *  -> polygons, each [outer, ...holes]: outer rings turn left, holes right */
export function seaOf(Clip, land, dry = false) {
	if (!land.length) return dry ? [] : [[square()]];
	// not ioStrictlySimple: it took minutes for one cell of the Arctic coast, and rings that touch in a point draw the same
	const c = new Clip.Clipper(0), tree = new Clip.PolyTree(), pts = (r) => r.map(([X, Y]) => ({ X, Y }));
	c.AddPath(pts(square()), Clip.PolyType.ptSubject, true);
	c.AddPaths(land.map(pts), Clip.PolyType.ptClip, true);
	c.Execute(dry ? Clip.ClipType.ctIntersection : Clip.ClipType.ctDifference, tree, Clip.PolyFillType.pftNonZero, Clip.PolyFillType.pftNonZero);
	const turn = (r, left) => { const o = r.map(({ X, Y }) => [X, Y]); return area(o) > 0 === left ? o : o.reverse(); };
	return Clip.JS.PolyTreeToExPolygons(tree).map(({ outer, holes }) => [turn(outer, true), ...holes.map((h) => turn(h, false))])
		.filter(([o]) => area(o) > 0);
}

/** Names of one face, from the source's order 6. -> (order, ix, iy) => label features, highest rank first */
function namesOf(list) {
	const cells = new Map();
	return (order, ix, iy) => {
		if (!cells.has(order)) {
			const to = new Map(), n = 2 ** (order - NAMES_ORDER);
			for (const f of list) {   // sorted already
				const x = f.x * n, y = f.y * n, cx = Math.floor(x), cy = Math.floor(y), key = cx + "/" + cy;
				if (!to.has(key)) to.set(key, []);
				const cell = to.get(key);
				if (cell.length < (NAMES[order] ?? Infinity)) cell.push({ type: "point", parts: [[[Math.floor((x - cx) * E), Math.floor((y - cy) * E)]]], props: f.props });
			}
			cells.set(order, to);
		}
		return cells.get(order).get(ix + "/" + iy) ?? [];
	};
}

// --- one worker: every n-th tile ---

async function work({ equat, src, tmp, orders, parent, index, count }) {
	const load = (f) => import(pathToFileURL(path.join(equat, "packages", f)).href);
	const [{ decodeSourceTile }, { encodeCell }, { PmtilesFile }] = await Promise.all([load("bake/dist/decode.js"), load("bake/dist/encode.js"), load("writer/dist/pmtilesFace.js")]);
	const Clip = createRequire(path.join(equat, "package.json"))("clipper-lib");
	const table = readTable(readFileSync(TABLE, "utf8"));
	const out = await fs.open(path.join(tmp, `${index}.bin`), "w"), tiles = [], unmapped = {}, total = {};
	const inside = (f, t) => {
		if (!parent) return true;
		const [face, order, ix, iy] = parent, n = 2 ** (t.z - order);
		return f === face && (n >= 1 ? Math.floor(t.x / n) === ix && Math.floor(t.y / n) === iy : Math.floor(ix * n) === t.x && Math.floor(iy * n) === t.y);
	};
	let at = 0, mended = 0;
	const put = async (cell, layers, land) => {
		const raw = deltaVertices(encodeCell(LAYERS.filter((l) => layers[l]?.length).map((name) => ({ name, extent: E, features: layers[name] }))));
		const b = gzipSync(raw, { level: 9 }), s = (total[cell.order] ??= { tiles: 0, bytes: 0, maxRaw: 0, land: 0, features: {} });
		await out.write(b);
		tiles.push({ ...cell, src: index, offset: at, length: b.length, land });
		at += b.length; s.tiles++; s.bytes += b.length; s.land += land;
		if (raw.length > s.maxRaw) { s.maxRaw = raw.length; s.maxTile = `${cell.face}/${cell.order}/${cell.ix}/${cell.iy}`; }
		for (const l of Object.values(layers)) for (const f of l) { const k = `${f.props.plane}/${f.props.class}`; s.features[k] = (s.features[k] ?? 0) + 1; }
	};

	for (let face = 0; face < 12; face++) {
		if (parent && parent[0] !== face) continue;
		const places = await PmtilesFile.open(path.join(src, "places", `face${face}.pmtiles`)), list = [];
		for await (const t of places.tiles()) {
			if (t.z > NAMES_ORDER) break;
			if (t.z < NAMES_ORDER) continue;
			for (const l of decodeSourceTile(gunzipSync(await places.tileBytes(t)), "mlt")) for (const f of l.features) {
				const props = toYozora(table, l.name, f.kind, f.props);
				if (!props) { const k = `${l.name}/${f.props.kind}`; unmapped[k] = (unmapped[k] ?? 0) + 1; continue; }
				// a point on the far edge would fall into a cell of the next face
				if (props.name) for (const [x, y] of f.parts.flat()) list.push({ x: t.x + Math.min(x, E - 1) / E, y: t.y + Math.min(y, E - 1) / E, props });
			}
		}
		await places.close();
		list.sort((a, b) => b.props.rank - a.props.rank);
		const names = namesOf(list);

		const file = await PmtilesFile.open(path.join(src, `face${face}.pmtiles`));
		let n = 0;
		for await (const t of file.tiles()) {
			if (t.z > orders.at(-1)) break;
			if (!orders.includes(t.z) || !inside(face, t) || n++ % count !== index) continue;
			const layers = Object.fromEntries(LAYERS.map((l) => [l, []])), land = [], lines = new Map();
			for (const l of decodeSourceTile(gunzipSync(await file.tileBytes(t)), "mlt")) {
				if (l.extent !== E) throw new Error(`${face}/${t.z}/${t.x}/${t.y}: extent ${l.extent}`);
				for (const f of l.features) {
					const props = toYozora(table, l.name, f.kind, f.props);
					if (!props) { const k = `${l.name}/${f.kind}/${f.props.kind}/${f.props.kind_detail ?? ""}`; unmapped[k] = (unmapped[k] ?? 0) + 1; continue; }
					if (l.name === "earth") land.push(...f.parts);
					// lines that look the same become one feature
					const key = f.kind === "line" && JSON.stringify(props), same = key && lines.get(key);
					if (same) { for (const p of f.parts) same.parts.push(p); continue; }
					const o = { type: f.kind, parts: [...f.parts], props };
					if (key) lines.set(key, o);
					layers[props.plane].push(o);
				}
			}
			const sea = seaOf(Clip, land), sum = (rings) => rings.reduce((a, r) => a + area(r), 0), wet = sum(sea.flat());
			// where rings of the land overlap, a reader that counts crossings sees a hole there
			if (Math.abs(sum(land) + wet - E ** 2) > 0.5) {
				layers.zone = layers.zone.filter((f) => f.props.class !== "land");
				for (const parts of seaOf(Clip, land, true)) layers.zone.push({ type: "polygon", parts, props: { plane: "zone", class: "land", level: 0, state: "surface" } });
				mended++;
			}
			for (const parts of sea) layers.zone.push({ type: "polygon", parts, props: { plane: "zone", class: "water", level: 0, state: "surface" } });
			layers.label = names(t.z, t.x, t.y);
			await put({ face, order: t.z, ix: t.x, iy: t.y }, layers, 1 - wet / E ** 2);
		}
		await file.close();
	}
	// the one tile of open sea, for every cell that the source does not have
	const sea = index === 0 ? gzipSync(deltaVertices(encodeCell([{ name: "zone", extent: E, features: [{ type: "polygon", parts: [square()], props: { plane: "zone", class: "water", level: 0, state: "surface" } }] }])), { level: 9 }) : null;
	if (sea) await out.write(sea);
	await out.close();
	parentPort.postMessage({ tiles, unmapped, sum: total, mended, sea: sea && { src: index, offset: at, length: sea.length } });
}

// --- the whole ---

async function main() {
	const pos = [], opt = {};
	for (let a = process.argv.slice(2), i = 0; i < a.length; i++) if (a[i].startsWith("--")) opt[a[i].slice(2)] = a[++i]; else pos.push(a[i]);
	if (pos.length !== 3) throw new Error("usage: node tools/world_bake.mjs EQUAT SRC OUT.equat [--orders 0,2,4,6,8] [--parent face/order/ix/iy]");
	const [equat, src, output] = pos.map((p) => path.resolve(p)), orders = (opt.orders ?? "0,2,4,6,8").split(",").map(Number), parent = opt.parent?.split("/").map(Number);
	const load = (f) => import(pathToFileURL(path.join(equat, "packages", f)).href);
	const [{ writeEquat }, { tileRecord }, { faceIxIyToTileId, orderBase, tileIdToFaceIxIy }] = await Promise.all([load("writer/dist/pack.js"), load("writer/dist/tilepack.js"), load("core/dist/index.js")]);
	const tmp = await fs.mkdtemp(output + ".tmp-"), count = availableParallelism();
	try {
		const done = await Promise.all(Array.from({ length: count }, (_, index) => new Promise((ok, no) => {
			const w = new Worker(new URL(import.meta.url), { workerData: { equat, src, tmp, orders, parent, index, count } });
			w.on("message", ok); w.on("error", no); w.on("exit", (c) => c && no(new Error(`worker ${index} ended with ${c}`)));
		})));
		const unmapped = {}, sum = {}, sea = done[0].sea, at = new Map();
		for (const d of done) {
			for (const [k, n] of Object.entries(d.unmapped)) unmapped[k] = (unmapped[k] ?? 0) + n;
			for (const t of d.tiles) at.set(faceIxIyToTileId(t.face, t.order, t.ix, t.iy), t);
			for (const [o, s] of Object.entries(d.sum)) {
				const a = (sum[o] ??= { tiles: 0, bytes: 0, maxRaw: 0, land: 0, features: {} });
				a.tiles += s.tiles; a.bytes += s.bytes; a.land += s.land;
				if (s.maxRaw > a.maxRaw) { a.maxRaw = s.maxRaw; a.maxTile = s.maxTile; }
				for (const [k, n] of Object.entries(s.features)) a.features[k] = (a.features[k] ?? 0) + n;
			}
		}
		// Each worker counts unmapped places: that is count times too many, but any one of them stops the run
		if (Object.keys(unmapped).length) throw new Error("no row in mappings/equaltiles-osm.csv for: " + JSON.stringify(unmapped));

		// Every cell of every order gets a tile. Where the source has none it is open sea, unless the cell above has land there.
		const records = [], doubt = [];
		for (const o of orders) {
			for (let id = orderBase(o); id < orderBase(o + 1); id++) {
				const t = at.get(id);
				if (!t && parent) continue;
				if (!t) {
					const c = tileIdToFaceIxIy(id), k = orders[orders.indexOf(o) - 1], n = 2 ** (o - k);
					const up = k === undefined ? null : at.get(faceIxIyToTileId(c.face, k, Math.floor(c.ix / n), Math.floor(c.iy / n)));
					if (up?.land > 0.999) doubt.push(`${c.face}/${o}/${c.ix}/${c.iy}`);
				}
				const s = t ?? sea;
				records.push(tileRecord(id, s.src, s.offset, s.length));
			}
			sum[o].landShare = +(sum[o].land / (12 * 4 ** o)).toFixed(4); delete sum[o].land;
		}
		await fs.writeFile(path.join(tmp, "order.bin"), Buffer.concat(records));
		const files = await Promise.all(done.map((_, i) => fs.open(path.join(tmp, `${i}.bin`), "r")));
		const made = new Date(process.env.SOURCE_DATE_EPOCH ? process.env.SOURCE_DATE_EPOCH * 1000 : Date.now()).toISOString();
		const minOrder = orders[0], maxOrder = orders.at(-1);
		const result = await writeEquat({
			orderFile: path.join(tmp, "order.bin"), count: records.length, dir: tmp, memory: 64 << 20, output,
			faceMask: parent ? 1 << parent[0] : 4095, tileType: 6, tileCompression: 2, minOrder, maxOrder, bbox: [-180, -90, 180, 90],
			read: async (i, offset, length) => { const b = Buffer.alloc(length); await files[i].read(b, 0, length, offset); return b; },
			section: { scheme: "healpix-face", z: "Norder", x: "ix", y: "iy", extent: E, tileY: "up" },
			meta: {
				attribution: ATTRIBUTION, license: "ODbL-1.0", made, source: "https://huggingface.co/datasets/KenjiYoshida/equaltiles-osm-mlt",
				layers: LAYERS, format: "mlt", extent: E, lat: "authalic", ellipsoid: "WGS84", minOrder, maxOrder, orders, tiles: records.length,
				vector_layers: LAYERS.map((id) => ({ id, minzoom: minOrder, maxzoom: maxOrder, fields: FIELDS })),
			},
			log: console.log,
		});
		await Promise.all(files.map((f) => f.close()));
		const report = { ...result, orders: sum, landMended: done.reduce((a, d) => a + d.mended, 0), seaCellsUnderLand: doubt.length, examples: doubt.slice(0, 20) };
		await fs.writeFile(output + ".report.json", JSON.stringify(report, null, 1) + "\n");
		console.log(JSON.stringify(report, null, 1));
	} finally { await fs.rm(tmp, { recursive: true, force: true }); }
}

if (!isMainThread && workerData?.equat) await work(workerData);
else if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
