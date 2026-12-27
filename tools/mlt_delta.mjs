// Makes an MLT tile smaller without changing it: @maplibre/mlt writes every vertex as x, y from 0. Here each vertex becomes
// the step from the one before it (COMPONENTWISE_DELTA in the MLT format), which all MLT decoders read.
// Only for tiles as encodeTile of @maplibre/mlt 1.6 writes them, without ids: the geometry is the first column, and its
// vertices are varints in its last stream. Anything else is an error, not a guess.

const VERTICES = 0x13, PLAIN = 0x02, DELTA = 0x42;   // stream type DATA/VERTEX; NONE and COMPONENTWISE_DELTA, each with varints
const TAG = 1, GEOMETRY = 4;

export function deltaVertices(tile) {
	let p = 0;
	const read = () => { let v = 0, m = 1, c; do { c = tile[p++]; v += (c & 127) * m; m *= 128; } while (c > 127); return v; };
	const skip = () => { const n = read(); p += n; };   // a length, then so many bytes
	const varint = (out, v) => { while (v > 127) { out.push((v & 127) | 128); v >>>= 7; } out.push(v); };
	const blocks = [];
	while (p < tile.length) {
		const size = read(), start = p, end = p + size;
		if (read() !== TAG) throw new Error("not a layer of an MLT tile");
		skip();                                       // name
		read();                                       // extent
		const columns = read();
		if (read() !== GEOMETRY) throw new Error("the geometry is not the first column");
		for (let i = 1; i < columns; i++) { read(); skip(); }   // type, name
		const streams = read();
		for (let i = 1; i < streams; i++) { p += 2; read(); skip(); }
		const head = p;
		if (tile[p] !== VERTICES || tile[p + 1] !== PLAIN) throw new Error("the vertices are not plain varints");
		p += 2;
		const count = read(), bytes = read(), data = p, steps = [], last = [0, 0];
		for (let i = 0; i < count; i++) {
			const z = read(), v = (z >>> 1) ^ -(z & 1), d = v - last[i & 1];
			last[i & 1] = v;
			varint(steps, ((d << 1) ^ (d >> 31)) >>> 0);
		}
		if (p !== data + bytes) throw new Error("the vertex stream has another length than it says");
		const top = [VERTICES, DELTA];
		varint(top, count); varint(top, steps.length);
		const body = [tile.subarray(start, head), Uint8Array.from(top), Uint8Array.from(steps), tile.subarray(p, end)], length = [];
		varint(length, body.reduce((a, b) => a + b.length, 0));
		blocks.push(Uint8Array.from(length), ...body);
		p = end;
	}
	return Buffer.concat(blocks);
}
