// node_modules/fflate/esm/browser.js
var e = Uint8Array, t = Uint16Array, n = Int32Array, r = new e([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), i = new e([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), a = new e([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), o = function(e, r) {
	for (var i = new t(31), a = 0; a < 31; ++a) i[a] = r += 1 << e[a - 1];
	for (var o = new n(i[30]), a = 1; a < 30; ++a) for (var s = i[a]; s < i[a + 1]; ++s) o[s] = s - i[a] << 5 | a;
	return {
		b: i,
		r: o
	};
}, s = o(r, 2), c = s.b, l = s.r;
c[28] = 258, l[258] = 28;
var u = o(i, 0), d = u.b;
u.r;
for (var f = new t(32768), p = 0; p < 32768; ++p) {
	var m = (p & 43690) >> 1 | (p & 21845) << 1;
	m = (m & 52428) >> 2 | (m & 13107) << 2, m = (m & 61680) >> 4 | (m & 3855) << 4, f[p] = ((m & 65280) >> 8 | (m & 255) << 8) >> 1;
}
for (var h = (function(e, n, r) {
	for (var i = e.length, a = 0, o = new t(n); a < i; ++a) e[a] && ++o[e[a] - 1];
	var s = new t(n);
	for (a = 1; a < n; ++a) s[a] = s[a - 1] + o[a - 1] << 1;
	var c;
	if (r) {
		c = new t(1 << n);
		var l = 15 - n;
		for (a = 0; a < i; ++a) if (e[a]) for (var u = a << 4 | e[a], d = n - e[a], p = s[e[a] - 1]++ << d, m = p | (1 << d) - 1; p <= m; ++p) c[f[p] >> l] = u;
	} else for (c = new t(i), a = 0; a < i; ++a) e[a] && (c[a] = f[s[e[a] - 1]++] >> 15 - e[a]);
	return c;
}), g = new e(288), p = 0; p < 144; ++p) g[p] = 8;
for (var p = 144; p < 256; ++p) g[p] = 9;
for (var p = 256; p < 280; ++p) g[p] = 7;
for (var p = 280; p < 288; ++p) g[p] = 8;
for (var _ = new e(32), p = 0; p < 32; ++p) _[p] = 5;
var v = /*#__PURE__*/ h(g, 9, 1), y = /*#__PURE__*/ h(_, 5, 1), b = function(e) {
	for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
	return t;
}, x = function(e, t, n) {
	var r = t / 8 | 0;
	return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, S = function(e, t) {
	var n = t / 8 | 0;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, C = function(e) {
	return (e + 7) / 8 | 0;
}, ee = function(t, n, r) {
	return (n == null || n < 0) && (n = 0), (r == null || r > t.length) && (r = t.length), new e(t.subarray(n, r));
}, w = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"invalid extra field",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data",
	"comment too long"
], T = function(e, t, n) {
	var r = Error(t || w[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, T), !n) throw r;
	return r;
}, E = function(t, n, o, s) {
	var l = t.length, u = s ? s.length : 0, f = l * 8, p = !o, m = n.i, g = p || m != 2, _ = n.f || 0, w = n.p || 0, E = n.b || 0, D = n.l, O = n.d, k = n.m, A = n.n;
	if (!l || _ && !D) return p ? new e(0) : o.subarray(0, n.b || 0);
	p && (o = new e(l * 3));
	var te = function(t) {
		var n = o.length;
		if (t > n) {
			var r = new e(Math.max(n * 2, t));
			r.set(o), o = r;
		}
	};
	do {
		if (!D) {
			_ = x(t, w, 1);
			var ne = x(t, w + 1, 3);
			if (w += 3, !ne) {
				var j = C(w) + 4, re = t[j - 4] | t[j - 3] << 8, ie = j + re;
				if (ie > l) {
					m && T(0);
					break;
				}
				g && te(E + re), o.set(t.subarray(j, Math.min(ie, j + o.length - E)), E), n.b = E += re, n.p = w = ie * 8, n.f = _;
				continue;
			}
			if (ne == 1) D = v, O = y, k = 9, A = 5;
			else if (ne == 2) {
				var ae = x(t, w, 31) + 257, oe = x(t, w + 10, 15) + 4, M = ae + x(t, w + 5, 31) + 1;
				w += 14;
				for (var N = new e(M), se = new e(19), P = 0; P < oe; ++P) se[a[P]] = x(t, w + P * 3, 7);
				w += oe * 3;
				for (var ce = b(se), le = (1 << ce) - 1, ue = h(se, ce, 1), P = 0; P < M;) {
					var de = ue[x(t, w, le)];
					w += de & 15;
					var j = de >> 4;
					if (j < 16) N[P++] = j;
					else {
						var fe = 0, pe = 0;
						for (j == 16 ? (pe = 3 + x(t, w, 3), w += 2, fe = N[P - 1]) : j == 17 ? (pe = 3 + x(t, w, 7), w += 3) : j == 18 && (pe = 11 + x(t, w, 127), w += 7); pe--;) N[P++] = fe;
					}
				}
				var me = N.subarray(0, ae), F = N.subarray(ae);
				k = b(me), A = b(F), D = h(me, k, 1), O = h(F, A, 1);
			} else T(1);
			if (w > f) {
				m && T(0);
				break;
			}
		}
		g && te(E + 131072);
		for (var he = (1 << k) - 1, ge = (1 << A) - 1, _e = w;; _e = w) {
			var fe = D[S(t, w) & he], ve = fe >> 4;
			if (w += fe & 15, w > f) {
				m && T(0);
				break;
			}
			if (fe || T(2), ve < 256) o[E++] = ve;
			else if (ve == 256) {
				_e = w, D = null;
				break;
			} else {
				var ye = ve - 254;
				if (ve > 264) {
					var P = ve - 257, be = r[P];
					ye = x(t, w, (1 << be) - 1) + c[P], w += be;
				}
				var I = O[S(t, w) & ge], xe = I >> 4;
				I || T(3), w += I & 15;
				var F = d[xe];
				if (xe > 3) {
					var be = i[xe];
					F += S(t, w) & (1 << be) - 1, w += be;
				}
				if (w > f) {
					m && T(0);
					break;
				}
				g && te(E + 131072);
				var Se = E + ye;
				if (E < F) {
					var Ce = u - F, we = Math.min(F, Se);
					for (Ce + E < 0 && T(3); E < we; ++E) o[E] = s[Ce + E];
				}
				for (; E < Se; ++E) o[E] = o[E - F];
			}
		}
		n.l = D, n.p = _e, n.b = E, n.f = _, D && (_ = 1, n.m = k, n.d = O, n.n = A);
	} while (!_ && (g || E < o.length));
	return E != o.length && p ? ee(o, 0, E) : o.subarray(0, E);
}, D = /*#__PURE__*/ new e(0), O = function(e) {
	(e[0] != 31 || e[1] != 139 || e[2] != 8) && T(6, "invalid gzip data");
	var t = e[3], n = 10;
	t & 4 && (n += (e[10] | e[11] << 8) + 2);
	for (var r = (t >> 3 & 1) + (t >> 4 & 1); r > 0; r -= !e[n++]);
	return n + (t & 2);
}, k = function(e) {
	var t = e.length;
	return (e[t - 4] | e[t - 3] << 8 | e[t - 2] << 16 | e[t - 1] << 24) >>> 0;
}, A = function(e, t) {
	return ((e[0] & 15) != 8 || e[0] >> 4 > 7 || (e[0] << 8 | e[1]) % 31) && T(6, "invalid zlib data"), (e[1] >> 5 & 1) == +!t && T(6, "invalid zlib data: " + (e[1] & 32 ? "need" : "unexpected") + " dictionary"), (e[1] >> 3 & 4) + 2;
};
function te(e, t) {
	return E(e, { i: 2 }, t && t.out, t && t.dictionary);
}
function ne(t, n) {
	var r = O(t), i = t.length - r - 8, a = k(t);
	return (i < 0 || a > i * 1032) && T(6, "invalid gzip data"), E(t.subarray(r, -8), { i: 2 }, n && n.out || new e(a), n && n.dictionary);
}
function j(e, t) {
	return E(e.subarray(A(e, t && t.dictionary), -4), { i: 2 }, t && t.out, t && t.dictionary);
}
function re(e, t) {
	return e[0] == 31 && e[1] == 139 && e[2] == 8 ? ne(e, t) : (e[0] & 15) != 8 || e[0] >> 4 > 7 || (e[0] << 8 | e[1]) % 31 ? te(e, t) : j(e, t);
}
var ie = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	ie.decode(D, { stream: !0 });
} catch {}
// node_modules/pmtiles/dist/esm/index.js
var ae = Object.defineProperty, oe = Math.pow, M = (e, t) => ae(e, "name", {
	value: t,
	configurable: !0
}), N = (e, t, n) => new Promise((r, i) => {
	var a = (e) => {
		try {
			s(n.next(e));
		} catch (e) {
			i(e);
		}
	}, o = (e) => {
		try {
			s(n.throw(e));
		} catch (e) {
			i(e);
		}
	}, s = (e) => e.done ? r(e.value) : Promise.resolve(e.value).then(a, o);
	s((n = n.apply(e, t)).next());
});
M((e, t) => {
	let n = !1, r = "";
	return new (L.GridLayer.extend({
		createTile: M((t, i) => {
			let a = document.createElement("img"), o = new AbortController(), s = o.signal;
			return a.cancel = () => {
				o.abort();
			}, n ||= (e.getHeader().then((e) => {
				e.tileType === 1 || e.tileType === 6 ? console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details.") : e.tileType === 2 ? r = "image/png" : e.tileType === 3 ? r = "image/jpeg" : e.tileType === 4 ? r = "image/webp" : e.tileType === 5 && (r = "image/avif");
			}), !0), e.getZxy(t.z, t.x, t.y, s).then((e) => {
				if (e) {
					let t = new Blob([e.data], { type: r }), n = window.URL.createObjectURL(t);
					a.src = n;
				} else a.style.display = "none";
				a.cancel = void 0, i(void 0, a);
			}).catch((e) => {
				if (e.name !== "AbortError") throw e;
			}), a;
		}, "createTile"),
		_removeTile: M(function(e) {
			let t = this._tiles[e];
			t && (t.el.cancel && t.el.cancel(), t.el.src && window.URL.revokeObjectURL(t.el.src), t.el.width = 0, t.el.height = 0, t.el.deleted = !0, L.DomUtil.remove(t.el), delete this._tiles[e], this.fire("tileunload", {
				tile: t.el,
				coords: this._keyToTileCoords(e)
			}));
		}, "_removeTile")
	}))(t);
}, "leafletRasterLayer");
var se = M((e) => (t, n) => {
	if (n instanceof AbortController) return e(t, n);
	let r = new AbortController();
	return e(t, r).then((e) => n(void 0, e.data, e.cacheControl || "", e.expires || ""), (e) => n(e)).catch((e) => n(e)), { cancel: M(() => r.abort(), "cancel") };
}, "v3compat");
M(class {
	constructor(e) {
		this.tilev4 = M((e, t) => N(this, null, function* () {
			if (e.type === "json") {
				let n = e.url.substr(10), r = this.tiles.get(n);
				if (r || (r = new Ae(n), this.tiles.set(n, r)), this.metadata) {
					let n = yield r.getTileJson(e.url);
					return t.signal.throwIfAborted(), { data: n };
				}
				let i = yield r.getHeader();
				return t.signal.throwIfAborted(), (i.minLon >= i.maxLon || i.minLat >= i.maxLat) && console.error(`Bounds of PMTiles archive ${i.minLon},${i.minLat},${i.maxLon},${i.maxLat} are not valid.`), { data: {
					tiles: [`${e.url}/{z}/{x}/{y}`],
					minzoom: i.minZoom,
					maxzoom: i.maxZoom,
					bounds: [
						i.minLon,
						i.minLat,
						i.maxLon,
						i.maxLat
					]
				} };
			}
			let n = /* @__PURE__ */ new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/), r = e.url.match(n);
			if (!r) throw Error("Invalid PMTiles protocol URL");
			let i = r[1], a = this.tiles.get(i);
			a || (a = new Ae(i), this.tiles.set(i, a));
			let o = r[2], s = r[3], c = r[4], l = yield a?.getZxy(+o, +s, +c, t.signal);
			if (t.signal.throwIfAborted(), l) return {
				data: new Uint8Array(l.data),
				cacheControl: l.cacheControl,
				expires: l.expires
			};
			let u = yield a.getHeader();
			if (u.tileType === 1 || u.tileType === 6) {
				if (this.errorOnMissingTile) throw Error("Tile not found.");
				return { data: /* @__PURE__ */ new Uint8Array() };
			}
			return { data: null };
		}), "tilev4"), this.tile = se(this.tilev4), this.tiles = /* @__PURE__ */ new Map(), this.metadata = e?.metadata || !1, this.errorOnMissingTile = e?.errorOnMissingTile || !1;
	}
	add(e) {
		this.tiles.set(e.source.getKey(), e);
	}
	get(e) {
		return this.tiles.get(e);
	}
}, "Protocol");
function P(e, t) {
	return (t >>> 0) * 4294967296 + (e >>> 0);
}
M(P, "toNum");
function ce(e, t) {
	let n = t.buf, r = n[t.pos++], i = (r & 112) >> 4;
	if (r < 128 || (r = n[t.pos++], i |= (r & 127) << 3, r < 128) || (r = n[t.pos++], i |= (r & 127) << 10, r < 128) || (r = n[t.pos++], i |= (r & 127) << 17, r < 128) || (r = n[t.pos++], i |= (r & 127) << 24, r < 128) || (r = n[t.pos++], i |= (r & 1) << 31, r < 128)) return P(e, i);
	throw Error("Expected varint not more than 10 bytes");
}
M(ce, "readVarintRemainder");
function le(e) {
	let t = e.buf, n = t[e.pos++], r = n & 127;
	return n < 128 || (n = t[e.pos++], r |= (n & 127) << 7, n < 128) || (n = t[e.pos++], r |= (n & 127) << 14, n < 128) || (n = t[e.pos++], r |= (n & 127) << 21, n < 128) ? r : (n = t[e.pos], r |= (n & 15) << 28, ce(r, e));
}
M(le, "readVarint");
function ue(e, t, n, r, i) {
	return i === 0 ? r === 0 ? [n, t] : [e - 1 - n, e - 1 - t] : [t, n];
}
M(ue, "rotate");
function de(e, t, n) {
	if (e > 26) throw Error("Tile zoom level exceeds max safe number limit (26)");
	if (t >= 1 << e || n >= 1 << e) throw Error("tile x/y outside zoom level bounds");
	let r = ((1 << e) * (1 << e) - 1) / 3, i = e - 1, [a, o] = [t, n];
	for (let e = 1 << i; e > 0; e >>= 1) {
		let t = a & e, n = o & e;
		r += (3 * t ^ n) * (1 << i), [a, o] = ue(e, a, o, t, n), i--;
	}
	return r;
}
M(de, "zxyToTileId");
function fe(e) {
	let t = 3 * e + 1;
	return t < 4294967296 ? 31 - Math.clz32(t) : 63 - Math.clz32(t / 4294967296);
}
M(fe, "tileIdToZ");
function pe(e) {
	let t = fe(e) >> 1;
	if (t > 26) throw Error("Tile zoom level exceeds max safe number limit (26)");
	let n = e - ((1 << t) * (1 << t) - 1) / 3, r = 0, i = 0, a = 1 << t;
	for (let e = 1; e < a; e <<= 1) {
		let t = e & n / 2, a = e & (n ^ t);
		[r, i] = ue(e, r, i, t, a), n /= 2, r += t, i += a;
	}
	return [
		t,
		r,
		i
	];
}
M(pe, "tileIdToZxy");
var me = ((e) => (e[e.Unknown = 0] = "Unknown", e[e.None = 1] = "None", e[e.Gzip = 2] = "Gzip", e[e.Brotli = 3] = "Brotli", e[e.Zstd = 4] = "Zstd", e))(me || {});
function F(e, t) {
	return N(this, null, function* () {
		if (t === 1 || t === 0) return e;
		if (t === 2) {
			if (globalThis.DecompressionStream === void 0) return re(new Uint8Array(e));
			let t = new Response(e).body;
			if (!t) throw Error("Failed to read response stream");
			let n = t.pipeThrough(new globalThis.DecompressionStream("gzip"));
			return new Response(n).arrayBuffer();
		}
		throw Error("Compression method not supported");
	});
}
M(F, "defaultDecompress");
var he = ((e) => (e[e.Unknown = 0] = "Unknown", e[e.Mvt = 1] = "Mvt", e[e.Png = 2] = "Png", e[e.Jpeg = 3] = "Jpeg", e[e.Webp = 4] = "Webp", e[e.Avif = 5] = "Avif", e[e.Mlt = 6] = "Mlt", e))(he || {});
function ge(e) {
	return e === 1 ? ".mvt" : e === 2 ? ".png" : e === 3 ? ".jpg" : e === 4 ? ".webp" : e === 5 ? ".avif" : e === 6 ? ".mlt" : "";
}
M(ge, "tileTypeExt");
var _e = 127;
function ve(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = r + n >> 1, a = t - e[i].tileId;
		if (a > 0) n = i + 1;
		else if (a < 0) r = i - 1;
		else return e[i];
	}
	return r >= 0 && (e[r].runLength === 0 || t - e[r].tileId < e[r].runLength) ? e[r] : null;
}
M(ve, "findTile"), M(class {
	constructor(e) {
		this.file = e;
	}
	getKey() {
		return this.file.name;
	}
	getBytes(e, t) {
		return N(this, null, function* () {
			return { data: yield this.file.slice(e, e + t).arrayBuffer() };
		});
	}
}, "FileSource");
var ye = class {
	constructor(e, t = new Headers(), n = void 0) {
		this.url = e, this.customHeaders = t, this.credentials = n, this.mustReload = !1;
		let r = "";
		"navigator" in globalThis && (r = globalThis.navigator?.userAgent ?? "");
		let i = r.indexOf("Windows") > -1, a = /Chrome|Chromium|Edg|OPR|Brave/.test(r);
		this.chromeWindowsNoCache = !1, i && a && (this.chromeWindowsNoCache = !0);
	}
	getKey() {
		return this.url;
	}
	setHeaders(e) {
		this.customHeaders = e;
	}
	getBytes(e, t, n, r) {
		return N(this, null, function* () {
			let i, a;
			n ? a = n : (i = new AbortController(), a = i.signal);
			let o = new Headers(this.customHeaders);
			o.set("range", `bytes=${e}-${e + t - 1}`);
			let s;
			this.mustReload ? s = "reload" : this.chromeWindowsNoCache && (s = "no-store");
			let c = yield fetch(this.url, {
				signal: a,
				cache: s,
				headers: o,
				credentials: this.credentials
			});
			if (e === 0 && c.status === 416) {
				let e = c.headers.get("Content-Range");
				if (!e || !e.startsWith("bytes */")) throw Error("Missing content-length on 416 response");
				let t = +e.substr(8);
				o.set("range", `bytes=0-${t - 1}`), c = yield fetch(this.url, {
					signal: a,
					cache: "reload",
					headers: o,
					credentials: this.credentials
				});
			}
			let l = c.headers.get("Etag");
			if (l != null && l.startsWith("W/") && (l = null), c.status === 416 || r && l && l !== r) throw this.mustReload = !0, new we(`Server returned non-matching ETag ${r} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);
			if (c.status >= 300) throw Error(`Bad response code: ${c.status}`);
			let u = c.headers.get("Content-Length");
			if (c.status === 200 && (!u || +u > t)) throw i && i.abort(), /* @__PURE__ */ Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");
			return {
				data: yield c.arrayBuffer(),
				etag: l || void 0,
				cacheControl: c.headers.get("Cache-Control") || void 0,
				expires: c.headers.get("Expires") || void 0
			};
		});
	}
};
M(ye, "FetchSource");
var be = ye;
function I(e, t) {
	let n = e.getUint32(t + 4, !0), r = e.getUint32(t + 0, !0);
	return n * oe(2, 32) + r;
}
M(I, "getUint64");
function xe(e, t) {
	let n = new DataView(e), r = n.getUint8(7);
	if (r > 3) throw Error(`Archive is spec version ${r} but this library supports up to spec version 3`);
	return {
		specVersion: r,
		rootDirectoryOffset: I(n, 8),
		rootDirectoryLength: I(n, 16),
		jsonMetadataOffset: I(n, 24),
		jsonMetadataLength: I(n, 32),
		leafDirectoryOffset: I(n, 40),
		leafDirectoryLength: I(n, 48),
		tileDataOffset: I(n, 56),
		tileDataLength: I(n, 64),
		numAddressedTiles: I(n, 72),
		numTileEntries: I(n, 80),
		numTileContents: I(n, 88),
		clustered: n.getUint8(96) === 1,
		internalCompression: n.getUint8(97),
		tileCompression: n.getUint8(98),
		tileType: n.getUint8(99),
		minZoom: n.getUint8(100),
		maxZoom: n.getUint8(101),
		minLon: n.getInt32(102, !0) / 1e7,
		minLat: n.getInt32(106, !0) / 1e7,
		maxLon: n.getInt32(110, !0) / 1e7,
		maxLat: n.getInt32(114, !0) / 1e7,
		centerZoom: n.getUint8(118),
		centerLon: n.getInt32(119, !0) / 1e7,
		centerLat: n.getInt32(123, !0) / 1e7,
		etag: t
	};
}
M(xe, "bytesToHeader");
function Se(e) {
	let t = {
		buf: new Uint8Array(e),
		pos: 0
	}, n = le(t), r = [], i = 0;
	for (let e = 0; e < n; e++) {
		let e = le(t);
		r.push({
			tileId: i + e,
			offset: 0,
			length: 0,
			runLength: 1
		}), i += e;
	}
	for (let e = 0; e < n; e++) r[e].runLength = le(t);
	for (let e = 0; e < n; e++) r[e].length = le(t);
	for (let e = 0; e < n; e++) {
		let n = le(t);
		n === 0 && e > 0 ? r[e].offset = r[e - 1].offset + r[e - 1].length : r[e].offset = n - 1;
	}
	return r;
}
M(Se, "deserializeIndex");
var Ce = class extends Error {};
M(Ce, "EtagMismatch");
var we = Ce;
function Te(e, t) {
	return N(this, null, function* () {
		let n = yield e.getBytes(0, 16384);
		if (new DataView(n.data).getUint16(0, !0) !== 19792) throw Error("Wrong magic number for PMTiles archive");
		let r = xe(n.data.slice(0, _e), n.etag), i = n.data.slice(r.rootDirectoryOffset, r.rootDirectoryOffset + r.rootDirectoryLength), a = `${e.getKey()}|${r.etag || ""}|${r.rootDirectoryOffset}|${r.rootDirectoryLength}`, o = Se(yield t(i, r.internalCompression));
		return [r, [
			a,
			o.length,
			o
		]];
	});
}
M(Te, "getHeaderAndRoot");
function Ee(e, t, n, r, i, a) {
	return N(this, null, function* () {
		let o = Se(yield t((yield e.getBytes(n, r, a, i.etag)).data, i.internalCompression));
		if (o.length === 0) throw Error("Empty directory is invalid");
		return o;
	});
}
M(Ee, "getDirectory"), M(class {
	constructor(e = 100, t = !0, n = F) {
		this.cache = /* @__PURE__ */ new Map(), this.maxCacheEntries = e, this.counter = 1, this.decompress = n;
	}
	getHeader(e) {
		return N(this, null, function* () {
			let t = e.getKey(), n = this.cache.get(t);
			if (n) return n.lastUsed = this.counter++, n.data;
			let r = yield Te(e, this.decompress);
			return r[1] && this.cache.set(r[1][0], {
				lastUsed: this.counter++,
				data: r[1][2]
			}), this.cache.set(t, {
				lastUsed: this.counter++,
				data: r[0]
			}), this.prune(), r[0];
		});
	}
	getDirectory(e, t, n, r, i) {
		return N(this, null, function* () {
			let a = `${e.getKey()}|${r.etag || ""}|${t}|${n}`, o = this.cache.get(a);
			if (o) return o.lastUsed = this.counter++, o.data;
			let s = yield Ee(e, this.decompress, t, n, r, i);
			return this.cache.set(a, {
				lastUsed: this.counter++,
				data: s
			}), this.prune(), s;
		});
	}
	prune() {
		if (this.cache.size > this.maxCacheEntries) {
			let e = 1 / 0, t;
			this.cache.forEach((n, r) => {
				n.lastUsed < e && (e = n.lastUsed, t = r);
			}), t && this.cache.delete(t);
		}
	}
	invalidate(e) {
		return N(this, null, function* () {
			this.cache.delete(e.getKey());
		});
	}
}, "ResolvedValueCache");
var De = class {
	constructor(e = 100, t = !0, n = F) {
		this.cache = /* @__PURE__ */ new Map(), this.invalidations = /* @__PURE__ */ new Map(), this.pendingFetches = /* @__PURE__ */ new Map(), this.maxCacheEntries = e, this.counter = 1, this.decompress = n;
	}
	getHeader(e) {
		return N(this, null, function* () {
			let t = e.getKey(), n = this.cache.get(t);
			if (n) return n.lastUsed = this.counter++, yield n.data;
			let r = new Promise((t, n) => {
				Te(e, this.decompress).then((e) => {
					e[1] && this.cache.set(e[1][0], {
						lastUsed: this.counter++,
						data: Promise.resolve(e[1][2])
					}), t(e[0]), this.prune();
				}).catch((e) => {
					n(e);
				});
			});
			return this.cache.set(t, {
				lastUsed: this.counter++,
				data: r
			}), r;
		});
	}
	trackSignal(e, t, n) {
		t.refs++, n.addEventListener("abort", () => {
			--t.refs <= 0 && this.pendingFetches.get(e) === t && (t.controller.abort(), this.cache.delete(e), this.pendingFetches.delete(e));
		}, { once: !0 });
	}
	getDirectory(e, t, n, r, i) {
		return N(this, null, function* () {
			let a = `${e.getKey()}|${r.etag || ""}|${t}|${n}`, o = this.cache.get(a);
			if (o) {
				o.lastUsed = this.counter++;
				let e = this.pendingFetches.get(a);
				return e && this.trackSignal(a, e, i ?? new AbortController().signal), yield o.data;
			}
			let s = new AbortController(), c = {
				controller: s,
				refs: 0
			};
			this.trackSignal(a, c, i ?? new AbortController().signal), this.pendingFetches.set(a, c);
			let l = new Promise((i, o) => {
				Ee(e, this.decompress, t, n, r, s.signal).then((e) => {
					this.pendingFetches.delete(a), i(e), this.prune();
				}).catch((e) => {
					o(e);
				});
			});
			return this.cache.set(a, {
				lastUsed: this.counter++,
				data: l
			}), l;
		});
	}
	prune() {
		if (this.cache.size >= this.maxCacheEntries) {
			let e = 1 / 0, t;
			this.cache.forEach((n, r) => {
				n.lastUsed < e && (e = n.lastUsed, t = r);
			}), t && this.cache.delete(t);
		}
	}
	invalidate(e) {
		return N(this, null, function* () {
			let t = e.getKey();
			if (this.invalidations.get(t)) return yield this.invalidations.get(t);
			this.cache.delete(e.getKey());
			let n = new Promise((n, r) => {
				this.getHeader(e).then((e) => {
					n(), this.invalidations.delete(t);
				}).catch((e) => {
					r(e);
				});
			});
			this.invalidations.set(t, n);
		});
	}
};
M(De, "SharedPromiseCache");
var Oe = De, ke = class {
	constructor(e, t, n) {
		this.source = typeof e == "string" ? new be(e) : e, this.decompress = n || F, this.cache = t || new Oe();
	}
	getHeader() {
		return N(this, null, function* () {
			return yield this.cache.getHeader(this.source);
		});
	}
	getZxyAttempt(e, t, n, r) {
		return N(this, null, function* () {
			let i = de(e, t, n), a = yield this.cache.getHeader(this.source);
			if (r?.throwIfAborted(), e < a.minZoom || e > a.maxZoom) return;
			let o = a.rootDirectoryOffset, s = a.rootDirectoryLength;
			for (let e = 0; e <= 3; e++) {
				let e = yield this.cache.getDirectory(this.source, o, s, a, r);
				r?.throwIfAborted();
				let t = ve(e, i);
				if (t) {
					if (t.runLength > 0) {
						let e = yield this.source.getBytes(a.tileDataOffset + t.offset, t.length, r, a.etag);
						return {
							data: yield this.decompress(e.data, a.tileCompression),
							cacheControl: e.cacheControl,
							expires: e.expires
						};
					}
					o = a.leafDirectoryOffset + t.offset, s = t.length;
				} else return;
			}
			throw Error("Maximum directory depth exceeded");
		});
	}
	getZxy(e, t, n, r) {
		return N(this, null, function* () {
			try {
				return yield this.getZxyAttempt(e, t, n, r);
			} catch (i) {
				if (i instanceof we) return this.cache.invalidate(this.source), yield this.getZxyAttempt(e, t, n, r);
				throw i;
			}
		});
	}
	getMetadataAttempt() {
		return N(this, null, function* () {
			let e = yield this.cache.getHeader(this.source), t = yield this.source.getBytes(e.jsonMetadataOffset, e.jsonMetadataLength, void 0, e.etag), n = yield this.decompress(t.data, e.internalCompression), r = new TextDecoder("utf-8");
			return JSON.parse(r.decode(n));
		});
	}
	getMetadata() {
		return N(this, null, function* () {
			try {
				return yield this.getMetadataAttempt();
			} catch (e) {
				if (e instanceof we) return this.cache.invalidate(this.source), yield this.getMetadataAttempt();
				throw e;
			}
		});
	}
	getTileJson(e) {
		return N(this, null, function* () {
			let t = yield this.getHeader(), n = yield this.getMetadata();
			return {
				tilejson: "3.0.0",
				scheme: "xyz",
				tiles: [`${e}/{z}/{x}/{y}${ge(t.tileType)}`],
				vector_layers: n.vector_layers,
				attribution: n.attribution,
				description: n.description,
				name: n.name,
				version: n.version,
				bounds: [
					t.minLon,
					t.minLat,
					t.maxLon,
					t.maxLat
				],
				center: [
					t.centerLon,
					t.centerLat,
					t.centerZoom
				],
				minzoom: t.minZoom,
				maxzoom: t.maxZoom
			};
		});
	}
};
M(ke, "PMTiles");
var Ae = ke, je = class {
	pm;
	queue = [];
	scheduled = !1;
	inFlight = 0;
	waiting = [];
	maxGap;
	maxSpan;
	maxRequests;
	stats = {
		requests: 0,
		bytes: 0,
		tiles: 0
	};
	constructor(e, t = {}) {
		this.pm = e, this.maxGap = t.maxGap ?? 131072, this.maxSpan = t.maxSpan ?? 8388608, this.maxRequests = t.maxRequests ?? 16;
	}
	read(e, t, n) {
		return new Promise((r, i) => {
			this.queue.push({
				z: e,
				x: t,
				y: n,
				resolve: r,
				reject: i
			}), this.scheduled || (this.scheduled = !0, setTimeout(() => void this.flush(), 0));
		});
	}
	async locate(e, t, n, r) {
		if (t < e.minZoom || t > e.maxZoom) return;
		let i = de(t, n, r), a = e.rootDirectoryOffset, o = e.rootDirectoryLength;
		for (let t = 0; t <= 3; t++) {
			let t = ve(await this.pm.cache.getDirectory(this.pm.source, a, o, e), i);
			if (!t) return;
			if (t.runLength > 0) return {
				offset: t.offset,
				length: t.length
			};
			a = e.leafDirectoryOffset + t.offset, o = t.length;
		}
		throw Error("PMTiles: maximum directory depth exceeded");
	}
	async flush() {
		let e = this.queue;
		this.queue = [], this.scheduled = !1;
		let t;
		try {
			t = await this.pm.getHeader();
		} catch (t) {
			for (let n of e) n.reject(t);
			return;
		}
		let n = await Promise.all(e.map((e) => this.locate(t, e.z, e.x, e.y).then((t) => ({
			w: e,
			r: t
		}), (t) => (e.reject(t), null)))), r = [];
		for (let e of n) e && (e.r ? r.push({
			w: e.w,
			offset: e.r.offset,
			length: e.r.length
		}) : e.w.resolve(void 0));
		r.sort((e, t) => e.offset - t.offset);
		let i = [];
		for (let e of r) {
			let t = i[i.length - 1];
			if (t) {
				let n = t[0].offset, r = Math.max(...t.map((e) => e.offset + e.length));
				if (e.offset - r <= this.maxGap && e.offset + e.length - n <= this.maxSpan) {
					t.push(e);
					continue;
				}
			}
			i.push([e]);
		}
		await Promise.all(i.map((e) => this.fetchGroup(t, e)));
	}
	async fetchGroup(e, t) {
		let n = t[0].offset, r = Math.max(...t.map((e) => e.offset + e.length));
		for (; this.inFlight >= this.maxRequests;) await new Promise((e) => this.waiting.push(e));
		this.inFlight++;
		let i;
		try {
			i = (await this.pm.source.getBytes(e.tileDataOffset + n, r - n, void 0, e.etag)).data, this.stats.requests++, this.stats.bytes += r - n, this.stats.tiles += t.length;
		} catch (e) {
			for (let n of t) n.w.reject(e);
			return;
		} finally {
			this.inFlight--, this.waiting.shift()?.();
		}
		await Promise.all(t.map(async (t) => {
			try {
				let r = i.slice(t.offset - n, t.offset - n + t.length);
				t.w.resolve(new Uint8Array(await this.pm.decompress(r, e.tileCompression)));
			} catch (e) {
				t.w.reject(e);
			}
		}));
	}
}, Me = class {
	constructor(e, t, n) {
		this._name = e, this.dataBuffer = t, typeof n == "number" ? this._size = n : (this.nullabilityBuffer = n, this._size = n.size());
	}
	getValue(e) {
		return this.nullabilityBuffer && !this.nullabilityBuffer.get(e) ? null : this.getValueFromBuffer(e);
	}
	has(e) {
		return this.nullabilityBuffer?.get(e) || !this.nullabilityBuffer;
	}
	get name() {
		return this._name;
	}
	get size() {
		return this._size;
	}
}, Ne = class extends Me {}, Pe = class extends Ne {
	getValueFromBuffer(e) {
		return this.dataBuffer[e];
	}
}, Fe = class extends Ne {
	getValueFromBuffer(e) {
		return this.dataBuffer[e];
	}
}, Ie = class extends Me {
	constructor(e, t, n, r) {
		super(e, t, r), this.delta = n;
	}
}, Le = class extends Ie {
	constructor(e, t, n, r, i) {
		super(e, i ? Int32Array.of(t) : Uint32Array.of(t), n, r);
	}
	getValueFromBuffer(e) {
		return this.dataBuffer[0] + e * this.delta;
	}
}, Re = class extends Me {
	constructor(e, t, n, r) {
		super(e, r ? Int32Array.of(t) : Uint32Array.of(t), n);
	}
	getValueFromBuffer(e) {
		return this.dataBuffer[0];
	}
}, ze = class {
	constructor(e, t, n, r, i = 4096) {
		if (this._name = e, this._geometryVector = t, this._idVector = n, this._propertyVectors = r, this._extent = i, e.length === 0) throw Error("Missing layer name");
	}
	get name() {
		return this._name;
	}
	get idVector() {
		return this._idVector;
	}
	get geometryVector() {
		return this._geometryVector;
	}
	get propertyVectors() {
		return this._propertyVectors ?? [];
	}
	getPropertyVector(e) {
		return this.propertyVectorsMap ||= new Map(this.propertyVectors.map((e) => [e.name, e])), this.propertyVectorsMap.get(e);
	}
	get numFeatures() {
		return this.geometryVector.numGeometries;
	}
	get extent() {
		return this._extent;
	}
	getFeatures() {
		let e = [], t = this.geometryVector.getGeometries();
		for (let n = 0; n < this.numFeatures; n++) {
			let r;
			if (this.idVector) {
				let e = this.idVector.getValue(n);
				e !== null && (r = this.containsMaxSafeIntegerValues(this.idVector) ? Number(e) : e);
			}
			let i = {
				coordinates: t[n],
				type: this.geometryVector.geometryType(n)
			}, a = {};
			for (let e of this.propertyVectors) {
				if (!e) continue;
				let t = e.name, r = e.getValue(n);
				r !== null && (a[t] = r);
			}
			e.push({
				id: r,
				geometry: i,
				properties: a
			});
		}
		return e;
	}
	containsMaxSafeIntegerValues(e) {
		return e instanceof Pe || e instanceof Re || e instanceof Le || e instanceof Fe;
	}
}, Be = {
	FEATURE: 0,
	VERTEX: 1
}, R = {
	BOOLEAN: 0,
	INT_8: 1,
	UINT_8: 2,
	INT_32: 3,
	UINT_32: 4,
	INT_64: 5,
	UINT_64: 6,
	FLOAT: 7,
	DOUBLE: 8,
	STRING: 9
}, Ve = {
	GEOMETRY: 0,
	STRUCT: 1,
	MAP: 2
}, He = { ID: 0 }, Ue = class {
	constructor(e) {
		this.value = e;
	}
	get() {
		return this.value;
	}
	set(e) {
		this.value = e;
	}
	increment() {
		return this.value++;
	}
	add(e) {
		this.value += e;
	}
}, z;
(function(e) {
	e.NONE = "NONE", e.DELTA = "DELTA", e.COMPONENTWISE_DELTA = "COMPONENTWISE_DELTA", e.RLE = "RLE", e.MORTON = "MORTON";
})(z ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/physicalLevelTechnique.js
var B;
(function(e) {
	e.NONE = "NONE", e.FAST_PFOR = "FAST_PFOR", e.VARINT = "VARINT";
})(B ||= {});
// node_modules/@maplibre/mlt/dist/decoding/fastPforShared.js
var We = /* @__PURE__ */ new Uint32Array(33);
We[0] = 0;
for (let e = 1; e <= 32; e++) We[e] = e === 32 ? 0xffffffff : 0xffffffff >>> 32 - e;
var Ge = We, Ke = 65536;
function qe(e, t) {
	return e - e % t;
}
function Je(e) {
	return qe(e + 31, 32);
}
function Ye(e) {
	if (!Number.isFinite(e) || e <= 0) return Ke;
	let t = qe(Math.floor(e), 256);
	return t === 0 ? 256 : t;
}
function Xe(e) {
	let t = e >>> 0;
	return ((t & 255) << 24 | (t & 65280) << 8 | t >>> 8 & 65280 | t >>> 24 & 255) >>> 0;
}
// node_modules/@maplibre/mlt/dist/decoding/fastPforUnpack.js
function Ze(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0;
	n[i++] = a >>> 0 & 3, n[i++] = a >>> 2 & 3, n[i++] = a >>> 4 & 3, n[i++] = a >>> 6 & 3, n[i++] = a >>> 8 & 3, n[i++] = a >>> 10 & 3, n[i++] = a >>> 12 & 3, n[i++] = a >>> 14 & 3, n[i++] = a >>> 16 & 3, n[i++] = a >>> 18 & 3, n[i++] = a >>> 20 & 3, n[i++] = a >>> 22 & 3, n[i++] = a >>> 24 & 3, n[i++] = a >>> 26 & 3, n[i++] = a >>> 28 & 3, n[i++] = a >>> 30 & 3, n[i++] = o >>> 0 & 3, n[i++] = o >>> 2 & 3, n[i++] = o >>> 4 & 3, n[i++] = o >>> 6 & 3, n[i++] = o >>> 8 & 3, n[i++] = o >>> 10 & 3, n[i++] = o >>> 12 & 3, n[i++] = o >>> 14 & 3, n[i++] = o >>> 16 & 3, n[i++] = o >>> 18 & 3, n[i++] = o >>> 20 & 3, n[i++] = o >>> 22 & 3, n[i++] = o >>> 24 & 3, n[i++] = o >>> 26 & 3, n[i++] = o >>> 28 & 3, n[i] = o >>> 30 & 3;
}
function Qe(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0;
	n[i++] = a >>> 0 & 7, n[i++] = a >>> 3 & 7, n[i++] = a >>> 6 & 7, n[i++] = a >>> 9 & 7, n[i++] = a >>> 12 & 7, n[i++] = a >>> 15 & 7, n[i++] = a >>> 18 & 7, n[i++] = a >>> 21 & 7, n[i++] = a >>> 24 & 7, n[i++] = a >>> 27 & 7, n[i++] = (a >>> 30 | (o & 1) << 2) & 7, n[i++] = o >>> 1 & 7, n[i++] = o >>> 4 & 7, n[i++] = o >>> 7 & 7, n[i++] = o >>> 10 & 7, n[i++] = o >>> 13 & 7, n[i++] = o >>> 16 & 7, n[i++] = o >>> 19 & 7, n[i++] = o >>> 22 & 7, n[i++] = o >>> 25 & 7, n[i++] = o >>> 28 & 7, n[i++] = (o >>> 31 | (s & 3) << 1) & 7, n[i++] = s >>> 2 & 7, n[i++] = s >>> 5 & 7, n[i++] = s >>> 8 & 7, n[i++] = s >>> 11 & 7, n[i++] = s >>> 14 & 7, n[i++] = s >>> 17 & 7, n[i++] = s >>> 20 & 7, n[i++] = s >>> 23 & 7, n[i++] = s >>> 26 & 7, n[i] = s >>> 29 & 7;
}
function $e(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0;
	n[i++] = a >>> 0 & 15, n[i++] = a >>> 4 & 15, n[i++] = a >>> 8 & 15, n[i++] = a >>> 12 & 15, n[i++] = a >>> 16 & 15, n[i++] = a >>> 20 & 15, n[i++] = a >>> 24 & 15, n[i++] = a >>> 28 & 15, n[i++] = o >>> 0 & 15, n[i++] = o >>> 4 & 15, n[i++] = o >>> 8 & 15, n[i++] = o >>> 12 & 15, n[i++] = o >>> 16 & 15, n[i++] = o >>> 20 & 15, n[i++] = o >>> 24 & 15, n[i++] = o >>> 28 & 15, n[i++] = s >>> 0 & 15, n[i++] = s >>> 4 & 15, n[i++] = s >>> 8 & 15, n[i++] = s >>> 12 & 15, n[i++] = s >>> 16 & 15, n[i++] = s >>> 20 & 15, n[i++] = s >>> 24 & 15, n[i++] = s >>> 28 & 15, n[i++] = c >>> 0 & 15, n[i++] = c >>> 4 & 15, n[i++] = c >>> 8 & 15, n[i++] = c >>> 12 & 15, n[i++] = c >>> 16 & 15, n[i++] = c >>> 20 & 15, n[i++] = c >>> 24 & 15, n[i] = c >>> 28 & 15;
}
function et(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0;
	n[i++] = a >>> 0 & 31, n[i++] = a >>> 5 & 31, n[i++] = a >>> 10 & 31, n[i++] = a >>> 15 & 31, n[i++] = a >>> 20 & 31, n[i++] = a >>> 25 & 31, n[i++] = (a >>> 30 | (o & 7) << 2) & 31, n[i++] = o >>> 3 & 31, n[i++] = o >>> 8 & 31, n[i++] = o >>> 13 & 31, n[i++] = o >>> 18 & 31, n[i++] = o >>> 23 & 31, n[i++] = (o >>> 28 | (s & 1) << 4) & 31, n[i++] = s >>> 1 & 31, n[i++] = s >>> 6 & 31, n[i++] = s >>> 11 & 31, n[i++] = s >>> 16 & 31, n[i++] = s >>> 21 & 31, n[i++] = s >>> 26 & 31, n[i++] = (s >>> 31 | (c & 15) << 1) & 31, n[i++] = c >>> 4 & 31, n[i++] = c >>> 9 & 31, n[i++] = c >>> 14 & 31, n[i++] = c >>> 19 & 31, n[i++] = c >>> 24 & 31, n[i++] = (c >>> 29 | (l & 3) << 3) & 31, n[i++] = l >>> 2 & 31, n[i++] = l >>> 7 & 31, n[i++] = l >>> 12 & 31, n[i++] = l >>> 17 & 31, n[i++] = l >>> 22 & 31, n[i] = l >>> 27 & 31;
}
function tt(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0;
	n[i++] = a >>> 0 & 63, n[i++] = a >>> 6 & 63, n[i++] = a >>> 12 & 63, n[i++] = a >>> 18 & 63, n[i++] = a >>> 24 & 63, n[i++] = (a >>> 30 | (o & 15) << 2) & 63, n[i++] = o >>> 4 & 63, n[i++] = o >>> 10 & 63, n[i++] = o >>> 16 & 63, n[i++] = o >>> 22 & 63, n[i++] = (o >>> 28 | (s & 3) << 4) & 63, n[i++] = s >>> 2 & 63, n[i++] = s >>> 8 & 63, n[i++] = s >>> 14 & 63, n[i++] = s >>> 20 & 63, n[i++] = s >>> 26 & 63, n[i++] = c >>> 0 & 63, n[i++] = c >>> 6 & 63, n[i++] = c >>> 12 & 63, n[i++] = c >>> 18 & 63, n[i++] = c >>> 24 & 63, n[i++] = (c >>> 30 | (l & 15) << 2) & 63, n[i++] = l >>> 4 & 63, n[i++] = l >>> 10 & 63, n[i++] = l >>> 16 & 63, n[i++] = l >>> 22 & 63, n[i++] = (l >>> 28 | (u & 3) << 4) & 63, n[i++] = u >>> 2 & 63, n[i++] = u >>> 8 & 63, n[i++] = u >>> 14 & 63, n[i++] = u >>> 20 & 63, n[i] = u >>> 26 & 63;
}
function nt(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0;
	n[i++] = a >>> 0 & 127, n[i++] = a >>> 7 & 127, n[i++] = a >>> 14 & 127, n[i++] = a >>> 21 & 127, n[i++] = (a >>> 28 | (o & 7) << 4) & 127, n[i++] = o >>> 3 & 127, n[i++] = o >>> 10 & 127, n[i++] = o >>> 17 & 127, n[i++] = o >>> 24 & 127, n[i++] = (o >>> 31 | (s & 63) << 1) & 127, n[i++] = s >>> 6 & 127, n[i++] = s >>> 13 & 127, n[i++] = s >>> 20 & 127, n[i++] = (s >>> 27 | (c & 3) << 5) & 127, n[i++] = c >>> 2 & 127, n[i++] = c >>> 9 & 127, n[i++] = c >>> 16 & 127, n[i++] = c >>> 23 & 127, n[i++] = (c >>> 30 | (l & 31) << 2) & 127, n[i++] = l >>> 5 & 127, n[i++] = l >>> 12 & 127, n[i++] = l >>> 19 & 127, n[i++] = (l >>> 26 | (u & 1) << 6) & 127, n[i++] = u >>> 1 & 127, n[i++] = u >>> 8 & 127, n[i++] = u >>> 15 & 127, n[i++] = u >>> 22 & 127, n[i++] = (u >>> 29 | (d & 15) << 3) & 127, n[i++] = d >>> 4 & 127, n[i++] = d >>> 11 & 127, n[i++] = d >>> 18 & 127, n[i] = d >>> 25 & 127;
}
function rt(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0;
	n[i++] = a >>> 0 & 255, n[i++] = a >>> 8 & 255, n[i++] = a >>> 16 & 255, n[i++] = a >>> 24 & 255, n[i++] = o >>> 0 & 255, n[i++] = o >>> 8 & 255, n[i++] = o >>> 16 & 255, n[i++] = o >>> 24 & 255, n[i++] = s >>> 0 & 255, n[i++] = s >>> 8 & 255, n[i++] = s >>> 16 & 255, n[i++] = s >>> 24 & 255, n[i++] = c >>> 0 & 255, n[i++] = c >>> 8 & 255, n[i++] = c >>> 16 & 255, n[i++] = c >>> 24 & 255, n[i++] = l >>> 0 & 255, n[i++] = l >>> 8 & 255, n[i++] = l >>> 16 & 255, n[i++] = l >>> 24 & 255, n[i++] = u >>> 0 & 255, n[i++] = u >>> 8 & 255, n[i++] = u >>> 16 & 255, n[i++] = u >>> 24 & 255, n[i++] = d >>> 0 & 255, n[i++] = d >>> 8 & 255, n[i++] = d >>> 16 & 255, n[i++] = d >>> 24 & 255, n[i++] = f >>> 0 & 255, n[i++] = f >>> 8 & 255, n[i++] = f >>> 16 & 255, n[i] = f >>> 24 & 255;
}
function it(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0;
	n[i++] = a >>> 0 & 511, n[i++] = a >>> 9 & 511, n[i++] = a >>> 18 & 511, n[i++] = (a >>> 27 | (o & 15) << 5) & 511, n[i++] = o >>> 4 & 511, n[i++] = o >>> 13 & 511, n[i++] = o >>> 22 & 511, n[i++] = (o >>> 31 | (s & 255) << 1) & 511, n[i++] = s >>> 8 & 511, n[i++] = s >>> 17 & 511, n[i++] = (s >>> 26 | (c & 7) << 6) & 511, n[i++] = c >>> 3 & 511, n[i++] = c >>> 12 & 511, n[i++] = c >>> 21 & 511, n[i++] = (c >>> 30 | (l & 127) << 2) & 511, n[i++] = l >>> 7 & 511, n[i++] = l >>> 16 & 511, n[i++] = (l >>> 25 | (u & 3) << 7) & 511, n[i++] = u >>> 2 & 511, n[i++] = u >>> 11 & 511, n[i++] = u >>> 20 & 511, n[i++] = (u >>> 29 | (d & 63) << 3) & 511, n[i++] = d >>> 6 & 511, n[i++] = d >>> 15 & 511, n[i++] = (d >>> 24 | (f & 1) << 8) & 511, n[i++] = f >>> 1 & 511, n[i++] = f >>> 10 & 511, n[i++] = f >>> 19 & 511, n[i++] = (f >>> 28 | (p & 31) << 4) & 511, n[i++] = p >>> 5 & 511, n[i++] = p >>> 14 & 511, n[i] = p >>> 23 & 511;
}
function at(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0, m = e[t + 9] >>> 0;
	n[i++] = a >>> 0 & 1023, n[i++] = a >>> 10 & 1023, n[i++] = a >>> 20 & 1023, n[i++] = (a >>> 30 | (o & 255) << 2) & 1023, n[i++] = o >>> 8 & 1023, n[i++] = o >>> 18 & 1023, n[i++] = (o >>> 28 | (s & 63) << 4) & 1023, n[i++] = s >>> 6 & 1023, n[i++] = s >>> 16 & 1023, n[i++] = (s >>> 26 | (c & 15) << 6) & 1023, n[i++] = c >>> 4 & 1023, n[i++] = c >>> 14 & 1023, n[i++] = (c >>> 24 | (l & 3) << 8) & 1023, n[i++] = l >>> 2 & 1023, n[i++] = l >>> 12 & 1023, n[i++] = l >>> 22 & 1023, n[i++] = u >>> 0 & 1023, n[i++] = u >>> 10 & 1023, n[i++] = u >>> 20 & 1023, n[i++] = (u >>> 30 | (d & 255) << 2) & 1023, n[i++] = d >>> 8 & 1023, n[i++] = d >>> 18 & 1023, n[i++] = (d >>> 28 | (f & 63) << 4) & 1023, n[i++] = f >>> 6 & 1023, n[i++] = f >>> 16 & 1023, n[i++] = (f >>> 26 | (p & 15) << 6) & 1023, n[i++] = p >>> 4 & 1023, n[i++] = p >>> 14 & 1023, n[i++] = (p >>> 24 | (m & 3) << 8) & 1023, n[i++] = m >>> 2 & 1023, n[i++] = m >>> 12 & 1023, n[i] = m >>> 22 & 1023;
}
function ot(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0, m = e[t + 9] >>> 0, h = e[t + 10] >>> 0;
	n[i++] = a >>> 0 & 2047, n[i++] = a >>> 11 & 2047, n[i++] = (a >>> 22 | (o & 1) << 10) & 2047, n[i++] = o >>> 1 & 2047, n[i++] = o >>> 12 & 2047, n[i++] = (o >>> 23 | (s & 3) << 9) & 2047, n[i++] = s >>> 2 & 2047, n[i++] = s >>> 13 & 2047, n[i++] = (s >>> 24 | (c & 7) << 8) & 2047, n[i++] = c >>> 3 & 2047, n[i++] = c >>> 14 & 2047, n[i++] = (c >>> 25 | (l & 15) << 7) & 2047, n[i++] = l >>> 4 & 2047, n[i++] = l >>> 15 & 2047, n[i++] = (l >>> 26 | (u & 31) << 6) & 2047, n[i++] = u >>> 5 & 2047, n[i++] = u >>> 16 & 2047, n[i++] = (u >>> 27 | (d & 63) << 5) & 2047, n[i++] = d >>> 6 & 2047, n[i++] = d >>> 17 & 2047, n[i++] = (d >>> 28 | (f & 127) << 4) & 2047, n[i++] = f >>> 7 & 2047, n[i++] = f >>> 18 & 2047, n[i++] = (f >>> 29 | (p & 255) << 3) & 2047, n[i++] = p >>> 8 & 2047, n[i++] = p >>> 19 & 2047, n[i++] = (p >>> 30 | (m & 511) << 2) & 2047, n[i++] = m >>> 9 & 2047, n[i++] = m >>> 20 & 2047, n[i++] = (m >>> 31 | (h & 1023) << 1) & 2047, n[i++] = h >>> 10 & 2047, n[i] = h >>> 21 & 2047;
}
function st(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0, m = e[t + 9] >>> 0, h = e[t + 10] >>> 0, g = e[t + 11] >>> 0;
	n[i++] = a >>> 0 & 4095, n[i++] = a >>> 12 & 4095, n[i++] = (a >>> 24 | (o & 15) << 8) & 4095, n[i++] = o >>> 4 & 4095, n[i++] = o >>> 16 & 4095, n[i++] = (o >>> 28 | (s & 255) << 4) & 4095, n[i++] = s >>> 8 & 4095, n[i++] = s >>> 20 & 4095, n[i++] = c >>> 0 & 4095, n[i++] = c >>> 12 & 4095, n[i++] = (c >>> 24 | (l & 15) << 8) & 4095, n[i++] = l >>> 4 & 4095, n[i++] = l >>> 16 & 4095, n[i++] = (l >>> 28 | (u & 255) << 4) & 4095, n[i++] = u >>> 8 & 4095, n[i++] = u >>> 20 & 4095, n[i++] = d >>> 0 & 4095, n[i++] = d >>> 12 & 4095, n[i++] = (d >>> 24 | (f & 15) << 8) & 4095, n[i++] = f >>> 4 & 4095, n[i++] = f >>> 16 & 4095, n[i++] = (f >>> 28 | (p & 255) << 4) & 4095, n[i++] = p >>> 8 & 4095, n[i++] = p >>> 20 & 4095, n[i++] = m >>> 0 & 4095, n[i++] = m >>> 12 & 4095, n[i++] = (m >>> 24 | (h & 15) << 8) & 4095, n[i++] = h >>> 4 & 4095, n[i++] = h >>> 16 & 4095, n[i++] = (h >>> 28 | (g & 255) << 4) & 4095, n[i++] = g >>> 8 & 4095, n[i] = g >>> 20 & 4095;
}
function ct(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0, m = e[t + 9] >>> 0, h = e[t + 10] >>> 0, g = e[t + 11] >>> 0, _ = e[t + 12] >>> 0, v = e[t + 13] >>> 0, y = e[t + 14] >>> 0, b = e[t + 15] >>> 0;
	n[i++] = a >>> 0 & 65535, n[i++] = a >>> 16 & 65535, n[i++] = o >>> 0 & 65535, n[i++] = o >>> 16 & 65535, n[i++] = s >>> 0 & 65535, n[i++] = s >>> 16 & 65535, n[i++] = c >>> 0 & 65535, n[i++] = c >>> 16 & 65535, n[i++] = l >>> 0 & 65535, n[i++] = l >>> 16 & 65535, n[i++] = u >>> 0 & 65535, n[i++] = u >>> 16 & 65535, n[i++] = d >>> 0 & 65535, n[i++] = d >>> 16 & 65535, n[i++] = f >>> 0 & 65535, n[i++] = f >>> 16 & 65535, n[i++] = p >>> 0 & 65535, n[i++] = p >>> 16 & 65535, n[i++] = m >>> 0 & 65535, n[i++] = m >>> 16 & 65535, n[i++] = h >>> 0 & 65535, n[i++] = h >>> 16 & 65535, n[i++] = g >>> 0 & 65535, n[i++] = g >>> 16 & 65535, n[i++] = _ >>> 0 & 65535, n[i++] = _ >>> 16 & 65535, n[i++] = v >>> 0 & 65535, n[i++] = v >>> 16 & 65535, n[i++] = y >>> 0 & 65535, n[i++] = y >>> 16 & 65535, n[i++] = b >>> 0 & 65535, n[i] = b >>> 16 & 65535;
}
function lt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0;
		n[i++] = t >>> 0 & 1, n[i++] = t >>> 1 & 1, n[i++] = t >>> 2 & 1, n[i++] = t >>> 3 & 1, n[i++] = t >>> 4 & 1, n[i++] = t >>> 5 & 1, n[i++] = t >>> 6 & 1, n[i++] = t >>> 7 & 1, n[i++] = t >>> 8 & 1, n[i++] = t >>> 9 & 1, n[i++] = t >>> 10 & 1, n[i++] = t >>> 11 & 1, n[i++] = t >>> 12 & 1, n[i++] = t >>> 13 & 1, n[i++] = t >>> 14 & 1, n[i++] = t >>> 15 & 1, n[i++] = t >>> 16 & 1, n[i++] = t >>> 17 & 1, n[i++] = t >>> 18 & 1, n[i++] = t >>> 19 & 1, n[i++] = t >>> 20 & 1, n[i++] = t >>> 21 & 1, n[i++] = t >>> 22 & 1, n[i++] = t >>> 23 & 1, n[i++] = t >>> 24 & 1, n[i++] = t >>> 25 & 1, n[i++] = t >>> 26 & 1, n[i++] = t >>> 27 & 1, n[i++] = t >>> 28 & 1, n[i++] = t >>> 29 & 1, n[i++] = t >>> 30 & 1, n[i++] = t >>> 31 & 1;
	}
}
function ut(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0;
		n[i++] = t >>> 0 & 3, n[i++] = t >>> 2 & 3, n[i++] = t >>> 4 & 3, n[i++] = t >>> 6 & 3, n[i++] = t >>> 8 & 3, n[i++] = t >>> 10 & 3, n[i++] = t >>> 12 & 3, n[i++] = t >>> 14 & 3, n[i++] = t >>> 16 & 3, n[i++] = t >>> 18 & 3, n[i++] = t >>> 20 & 3, n[i++] = t >>> 22 & 3, n[i++] = t >>> 24 & 3, n[i++] = t >>> 26 & 3, n[i++] = t >>> 28 & 3, n[i++] = t >>> 30 & 3, n[i++] = r >>> 0 & 3, n[i++] = r >>> 2 & 3, n[i++] = r >>> 4 & 3, n[i++] = r >>> 6 & 3, n[i++] = r >>> 8 & 3, n[i++] = r >>> 10 & 3, n[i++] = r >>> 12 & 3, n[i++] = r >>> 14 & 3, n[i++] = r >>> 16 & 3, n[i++] = r >>> 18 & 3, n[i++] = r >>> 20 & 3, n[i++] = r >>> 22 & 3, n[i++] = r >>> 24 & 3, n[i++] = r >>> 26 & 3, n[i++] = r >>> 28 & 3, n[i++] = r >>> 30 & 3;
	}
}
function dt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0;
		n[i++] = t >>> 0 & 7, n[i++] = t >>> 3 & 7, n[i++] = t >>> 6 & 7, n[i++] = t >>> 9 & 7, n[i++] = t >>> 12 & 7, n[i++] = t >>> 15 & 7, n[i++] = t >>> 18 & 7, n[i++] = t >>> 21 & 7, n[i++] = t >>> 24 & 7, n[i++] = t >>> 27 & 7, n[i++] = (t >>> 30 | (r & 1) << 2) & 7, n[i++] = r >>> 1 & 7, n[i++] = r >>> 4 & 7, n[i++] = r >>> 7 & 7, n[i++] = r >>> 10 & 7, n[i++] = r >>> 13 & 7, n[i++] = r >>> 16 & 7, n[i++] = r >>> 19 & 7, n[i++] = r >>> 22 & 7, n[i++] = r >>> 25 & 7, n[i++] = r >>> 28 & 7, n[i++] = (r >>> 31 | (o & 3) << 1) & 7, n[i++] = o >>> 2 & 7, n[i++] = o >>> 5 & 7, n[i++] = o >>> 8 & 7, n[i++] = o >>> 11 & 7, n[i++] = o >>> 14 & 7, n[i++] = o >>> 17 & 7, n[i++] = o >>> 20 & 7, n[i++] = o >>> 23 & 7, n[i++] = o >>> 26 & 7, n[i++] = o >>> 29 & 7;
	}
}
function ft(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0;
		n[i++] = t >>> 0 & 15, n[i++] = t >>> 4 & 15, n[i++] = t >>> 8 & 15, n[i++] = t >>> 12 & 15, n[i++] = t >>> 16 & 15, n[i++] = t >>> 20 & 15, n[i++] = t >>> 24 & 15, n[i++] = t >>> 28 & 15, n[i++] = r >>> 0 & 15, n[i++] = r >>> 4 & 15, n[i++] = r >>> 8 & 15, n[i++] = r >>> 12 & 15, n[i++] = r >>> 16 & 15, n[i++] = r >>> 20 & 15, n[i++] = r >>> 24 & 15, n[i++] = r >>> 28 & 15, n[i++] = o >>> 0 & 15, n[i++] = o >>> 4 & 15, n[i++] = o >>> 8 & 15, n[i++] = o >>> 12 & 15, n[i++] = o >>> 16 & 15, n[i++] = o >>> 20 & 15, n[i++] = o >>> 24 & 15, n[i++] = o >>> 28 & 15, n[i++] = s >>> 0 & 15, n[i++] = s >>> 4 & 15, n[i++] = s >>> 8 & 15, n[i++] = s >>> 12 & 15, n[i++] = s >>> 16 & 15, n[i++] = s >>> 20 & 15, n[i++] = s >>> 24 & 15, n[i++] = s >>> 28 & 15;
	}
}
function pt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0, c = e[a++] >>> 0;
		n[i++] = t >>> 0 & 31, n[i++] = t >>> 5 & 31, n[i++] = t >>> 10 & 31, n[i++] = t >>> 15 & 31, n[i++] = t >>> 20 & 31, n[i++] = t >>> 25 & 31, n[i++] = (t >>> 30 | (r & 7) << 2) & 31, n[i++] = r >>> 3 & 31, n[i++] = r >>> 8 & 31, n[i++] = r >>> 13 & 31, n[i++] = r >>> 18 & 31, n[i++] = r >>> 23 & 31, n[i++] = (r >>> 28 | (o & 1) << 4) & 31, n[i++] = o >>> 1 & 31, n[i++] = o >>> 6 & 31, n[i++] = o >>> 11 & 31, n[i++] = o >>> 16 & 31, n[i++] = o >>> 21 & 31, n[i++] = o >>> 26 & 31, n[i++] = (o >>> 31 | (s & 15) << 1) & 31, n[i++] = s >>> 4 & 31, n[i++] = s >>> 9 & 31, n[i++] = s >>> 14 & 31, n[i++] = s >>> 19 & 31, n[i++] = s >>> 24 & 31, n[i++] = (s >>> 29 | (c & 3) << 3) & 31, n[i++] = c >>> 2 & 31, n[i++] = c >>> 7 & 31, n[i++] = c >>> 12 & 31, n[i++] = c >>> 17 & 31, n[i++] = c >>> 22 & 31, n[i++] = c >>> 27 & 31;
	}
}
function mt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0, c = e[a++] >>> 0, l = e[a++] >>> 0;
		n[i++] = t >>> 0 & 63, n[i++] = t >>> 6 & 63, n[i++] = t >>> 12 & 63, n[i++] = t >>> 18 & 63, n[i++] = t >>> 24 & 63, n[i++] = (t >>> 30 | (r & 15) << 2) & 63, n[i++] = r >>> 4 & 63, n[i++] = r >>> 10 & 63, n[i++] = r >>> 16 & 63, n[i++] = r >>> 22 & 63, n[i++] = (r >>> 28 | (o & 3) << 4) & 63, n[i++] = o >>> 2 & 63, n[i++] = o >>> 8 & 63, n[i++] = o >>> 14 & 63, n[i++] = o >>> 20 & 63, n[i++] = o >>> 26 & 63, n[i++] = s >>> 0 & 63, n[i++] = s >>> 6 & 63, n[i++] = s >>> 12 & 63, n[i++] = s >>> 18 & 63, n[i++] = s >>> 24 & 63, n[i++] = (s >>> 30 | (c & 15) << 2) & 63, n[i++] = c >>> 4 & 63, n[i++] = c >>> 10 & 63, n[i++] = c >>> 16 & 63, n[i++] = c >>> 22 & 63, n[i++] = (c >>> 28 | (l & 3) << 4) & 63, n[i++] = l >>> 2 & 63, n[i++] = l >>> 8 & 63, n[i++] = l >>> 14 & 63, n[i++] = l >>> 20 & 63, n[i++] = l >>> 26 & 63;
	}
}
function ht(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0, c = e[a++] >>> 0, l = e[a++] >>> 0, u = e[a++] >>> 0;
		n[i++] = t >>> 0 & 127, n[i++] = t >>> 7 & 127, n[i++] = t >>> 14 & 127, n[i++] = t >>> 21 & 127, n[i++] = (t >>> 28 | (r & 7) << 4) & 127, n[i++] = r >>> 3 & 127, n[i++] = r >>> 10 & 127, n[i++] = r >>> 17 & 127, n[i++] = r >>> 24 & 127, n[i++] = (r >>> 31 | (o & 63) << 1) & 127, n[i++] = o >>> 6 & 127, n[i++] = o >>> 13 & 127, n[i++] = o >>> 20 & 127, n[i++] = (o >>> 27 | (s & 3) << 5) & 127, n[i++] = s >>> 2 & 127, n[i++] = s >>> 9 & 127, n[i++] = s >>> 16 & 127, n[i++] = s >>> 23 & 127, n[i++] = (s >>> 30 | (c & 31) << 2) & 127, n[i++] = c >>> 5 & 127, n[i++] = c >>> 12 & 127, n[i++] = c >>> 19 & 127, n[i++] = (c >>> 26 | (l & 1) << 6) & 127, n[i++] = l >>> 1 & 127, n[i++] = l >>> 8 & 127, n[i++] = l >>> 15 & 127, n[i++] = l >>> 22 & 127, n[i++] = (l >>> 29 | (u & 15) << 3) & 127, n[i++] = u >>> 4 & 127, n[i++] = u >>> 11 & 127, n[i++] = u >>> 18 & 127, n[i++] = u >>> 25 & 127;
	}
}
function gt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0, c = e[a++] >>> 0, l = e[a++] >>> 0, u = e[a++] >>> 0, d = e[a++] >>> 0;
		n[i++] = t >>> 0 & 255, n[i++] = t >>> 8 & 255, n[i++] = t >>> 16 & 255, n[i++] = t >>> 24 & 255, n[i++] = r >>> 0 & 255, n[i++] = r >>> 8 & 255, n[i++] = r >>> 16 & 255, n[i++] = r >>> 24 & 255, n[i++] = o >>> 0 & 255, n[i++] = o >>> 8 & 255, n[i++] = o >>> 16 & 255, n[i++] = o >>> 24 & 255, n[i++] = s >>> 0 & 255, n[i++] = s >>> 8 & 255, n[i++] = s >>> 16 & 255, n[i++] = s >>> 24 & 255, n[i++] = c >>> 0 & 255, n[i++] = c >>> 8 & 255, n[i++] = c >>> 16 & 255, n[i++] = c >>> 24 & 255, n[i++] = l >>> 0 & 255, n[i++] = l >>> 8 & 255, n[i++] = l >>> 16 & 255, n[i++] = l >>> 24 & 255, n[i++] = u >>> 0 & 255, n[i++] = u >>> 8 & 255, n[i++] = u >>> 16 & 255, n[i++] = u >>> 24 & 255, n[i++] = d >>> 0 & 255, n[i++] = d >>> 8 & 255, n[i++] = d >>> 16 & 255, n[i++] = d >>> 24 & 255;
	}
}
function _t(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 128; t++) {
		let t = e[a++] >>> 0;
		n[i++] = t & 65535, n[i++] = t >>> 16 & 65535;
	}
}
function vt(e, t, n, r, i) {
	let a = Ge[i] >>> 0, o = t, s = 0, c = e[o] >>> 0, l = r;
	for (let t = 0; t < 8; t++) {
		for (let t = 0; t < 32; t++) if (s + i <= 32) {
			let r = c >>> s & a;
			n[l + t] = r | 0, s += i, s === 32 && (s = 0, o++, t !== 31 && (c = e[o] >>> 0));
		} else {
			let r = 32 - s, u = c >>> s;
			o++, c = e[o] >>> 0;
			let d = i - r, f = -1 >>> 32 - d >>> 0, p = (u | (c & f) << r) & a;
			n[l + t] = p | 0, s = d;
		}
		l += 32, s = 0, t < 7 && (c = e[o] >>> 0);
	}
}
// node_modules/@maplibre/mlt/dist/decoding/fastPforDecoder.js
var yt = 32, bt = 33, xt = Ye(Ke), St = 3 * xt / 256 + xt | 0;
function Ct() {
	let e = new Uint8Array(St);
	return {
		dataToBePacked: Array(bt),
		dataPointers: new Int32Array(bt),
		byteContainer: e,
		byteContainerI32: new Int32Array(e.buffer, e.byteOffset, e.byteLength >>> 2),
		exceptionSizes: new Int32Array(bt)
	};
}
function wt(e = 16) {
	if (e < 0) throw RangeError(`initialEncodedWordCapacity must be >= 0, got ${e}`);
	let t = Math.max(16, e | 0);
	return {
		encodedWords: new Uint32Array(t),
		decoderWorkspace: Ct()
	};
}
function Tt(e, t) {
	if (t <= e.encodedWords.length) return e.encodedWords;
	let n = new Uint32Array(Math.max(16, t * 2));
	return e.encodedWords = n, n;
}
function Et(e, t, n, r) {
	r.byteContainer.length < n && (r.byteContainer = new Uint8Array(n * 2), r.byteContainerI32 = void 0);
	let i = r.byteContainer, a = n >>> 2;
	if (i.byteOffset & 3) for (let n = 0; n < a; n = n + 1 | 0) {
		let r = e[t + n | 0] | 0, a = n << 2;
		i[a] = r & 255, i[a + 1 | 0] = r >>> 8 & 255, i[a + 2 | 0] = r >>> 16 & 255, i[a + 3 | 0] = r >>> 24 & 255;
	}
	else {
		let n = r.byteContainerI32;
		(!n || n.buffer !== i.buffer || n.byteOffset !== i.byteOffset || n.length < a) && (n = r.byteContainerI32 = new Int32Array(i.buffer, i.byteOffset, i.byteLength >>> 2)), n.set(e.subarray(t, t + a));
	}
	let o = n & 3;
	if (o > 0) {
		let n = e[t + a | 0] | 0, r = a << 2;
		for (let e = 0; e < o; e = e + 1 | 0) i[r + e | 0] = n >>> (e << 3) & 255;
	}
	return i;
}
function Dt(e, t, n) {
	let r = e[t++] | 0, i = n.dataToBePacked;
	for (let a = 2; a <= yt; a = a + 1 | 0) {
		if (!(r >>> a - 1 & 1)) continue;
		if (t >= e.length) throw Error(`FastPFOR decode: truncated exception stream header (bitWidth=${a}, streamWordIndex=${t}, needWords=1, availableWords=${e.length - t}, encodedWords=${e.length})`);
		let o = e[t++] >>> 0, s = Je(o), c = o * a + 31 >>> 5;
		if (t + c > e.length) throw Error(`FastPFOR decode: truncated exception stream (bitWidth=${a}, size=${o}, streamWordIndex=${t}, needWords=${c}, availableWords=${e.length - t}, encodedWords=${e.length})`);
		let l = i[a];
		(!l || l.length < s) && (l = i[a] = new Uint32Array(s));
		let u = 0;
		for (; u < o; u = u + 32 | 0) Lt(e, t, l, u, a), t = t + a | 0;
		let d = u - o | 0;
		t = t - (d * a >>> 5) | 0, n.exceptionSizes[a] = o;
	}
	return t;
}
function Ot(e, t, n, r, i) {
	switch (i) {
		case 1:
			lt(e, t, n, r);
			break;
		case 2:
			ut(e, t, n, r);
			break;
		case 3:
			dt(e, t, n, r);
			break;
		case 4:
			ft(e, t, n, r);
			break;
		case 5:
			pt(e, t, n, r);
			break;
		case 6:
			mt(e, t, n, r);
			break;
		case 7:
			ht(e, t, n, r);
			break;
		case 8:
			gt(e, t, n, r);
			break;
		case 16:
			_t(e, t, n, r);
			break;
		default: vt(e, t, n, r, i);
	}
	return t + (i << 3) | 0;
}
function kt(e, t, n, r) {
	if (n + 2 > t) throw Error(`FastPFOR decode: byteContainer underflow at block=${r} (need 2 bytes for [bitWidth, exceptionCount], bytePos=${n}, byteSize=${t})`);
	let i = e[n++], a = e[n++];
	if (i > yt) throw Error(`FastPFOR decode: invalid bitWidth=${i} at block=${r} (expected 0..${yt}). This likely indicates corrupted or truncated input.`);
	return {
		bitWidth: i,
		exceptionCount: a,
		bytePosIn: n
	};
}
function At(e, t, n, r, i, a) {
	if (n + 1 > t) throw Error(`FastPFOR decode: exception header underflow at block=${a} (need 1 byte for maxBits, bytePos=${n}, byteSize=${t})`);
	let o = e[n++];
	if (o < r || o > yt) throw Error(`FastPFOR decode: invalid maxBits=${o} at block=${a} (bitWidth=${r}, expected ${r}..${yt})`);
	let s = o - r | 0;
	if (s < 1 || s > yt) throw Error(`FastPFOR decode: invalid exceptionBitWidth=${s} at block=${a} (bitWidth=${r}, maxBits=${o})`);
	if (n + i > t) throw Error(`FastPFOR decode: exception positions underflow at block=${a} (need=${i}, have=${t - n})`);
	return {
		maxBits: o,
		exceptionBitWidth: s,
		bytePosIn: n
	};
}
function jt(e, t, n, r, i, a, o, s, c) {
	let { maxBits: l, exceptionBitWidth: u, bytePosIn: d } = At(i, a, o, n, r, c);
	if (o = d, u === 1) {
		let a = 1 << n;
		for (let n = 0; n < r; n = n + 1 | 0) {
			let n = i[o++];
			e[n + t | 0] |= a;
		}
		return o;
	}
	let f = s.dataToBePacked[u];
	if (!f) throw Error(`FastPFOR decode: missing exception stream for exceptionBitWidth=${u} (bitWidth=${n}, maxBits=${l}) at block ${c}`);
	let p = s.dataPointers, m = p[u] | 0, h = s.exceptionSizes[u] | 0;
	if (m + r > h) throw Error(`FastPFOR decode: exception stream overflow for exceptionBitWidth=${u} (ptr=${m}, need ${r}, size=${h}) at block ${c}`);
	for (let a = 0; a < r; a = a + 1 | 0) {
		let r = i[o++], a = f[m++] | 0;
		e[r + t | 0] |= a << n;
	}
	return p[u] = m, o;
}
function Mt(e, t, n, r, i, a, o, s, c, l) {
	let u = n | 0, d = 0;
	for (let t = 0; t < o; t = t + 1 | 0) {
		let n = kt(s, c, d, t);
		d = n.bytePosIn;
		let r = n.bitWidth, o = n.exceptionCount, f = a + t * 256 | 0;
		switch (r) {
			case 0:
				i.fill(0, f, f + 256);
				break;
			case 32:
				for (let t = 0; t < 256; t = t + 1 | 0) i[f + t | 0] = e[u + t | 0] | 0;
				u = u + 256 | 0;
				break;
			default: u = Ot(e, u, i, f, r);
		}
		o > 0 && (d = jt(i, f, r, o, s, c, d, l, t));
	}
	if (u !== r) throw Error(`FastPFOR decode: packed region mismatch (pageStart=${t}, packedStart=${n}, consumedPackedEnd=${u}, expectedPackedEnd=${r}, packedWords=${r - n}, encoded.length=${e.length})`);
}
function Nt(e, t, n, r, i, a) {
	let o = n | 0, s = e[o] | 0;
	if (s <= 0 || o + s > e.length - 1) throw Error(`FastPFOR decode: invalid whereMeta=${s} at pageStart=${o} (expected > 0 and pageStart+whereMeta < encoded.length=${e.length})`);
	let c = o + 1 | 0, l = o + s | 0, u = e[l] >>> 0, d = u + 3 >>> 2, f = l + 1, p = f + d;
	if (p >= e.length) throw Error(`FastPFOR decode: invalid byteSize=${u} (metaInts=${d}, pageStart=${o}, packedEnd=${l}, byteContainerStart=${f}) causes bitmapPos=${p} out of bounds (encoded.length=${e.length})`);
	let m = Et(e, f, u, a), h = u, g = Dt(e, p, a);
	return a.dataPointers.fill(0), Mt(e, o, c, l, t, r | 0, i / 256 | 0, m, h, a), g;
}
function Pt(e, t, n, r, i, a) {
	let o = r + qe(i, 256), s = r, c = n;
	for (; s !== o;) {
		let n = Math.min(xt, o - s);
		c = Nt(e, t, c, s, n, a), s = s + n | 0;
	}
	return c;
}
function Ft(e, t, n, r, i, a) {
	if (a === 0) return t;
	let o = 0, s = t, c = t + n, l = i, u = i, d = i + a, f = 0, p = 0;
	for (; s < c && u < d;) {
		let t = e[s] >>> o & 255;
		if (o += 8, s += o >>> 5, o &= 31, f |= (t & 127) << p, t & 128) r[u++] = f | 0, f = 0, p = 0;
		else if (p += 7, p > 28) throw Error(`FastPFOR VByte: unterminated value (expected MSB=1 terminator within 5 bytes; shift=${p}, partial=${f}, decoded=${u - l}/${a}, inPos=${s}, inEnd=${c})`);
	}
	if (u !== d) throw Error(`FastPFOR VByte: truncated stream (decoded=${u - l}, expected=${a}, consumedWords=${s - t}/${n}, vbyteStart=${t}, vbyteEnd=${c})`);
	return s;
}
function It(e, t, n) {
	let r = 0, i = 0, a = new Uint32Array(t), o = n ?? Ct();
	if (e.length > 0) {
		let t = e[r] | 0;
		if (r = r + 1 | 0, t & 255) throw Error(`FastPFOR decode: invalid alignedLength=${t} (expected multiple of 256)`);
		if (i + t > a.length) throw Error(`FastPFOR decode: output buffer too small (outPos=${i}, alignedLength=${t}, out.length=${a.length})`);
		r = Pt(e, a, r, i, t, o), i = i + t | 0;
	}
	let s = e.length - r | 0, c = t - i | 0;
	return Ft(e, r, s, a, i, c), a;
}
function Lt(e, t, n, r, i) {
	switch (i) {
		case 2:
			Ze(e, t, n, r);
			return;
		case 3:
			Qe(e, t, n, r);
			return;
		case 4:
			$e(e, t, n, r);
			return;
		case 5:
			et(e, t, n, r);
			return;
		case 6:
			tt(e, t, n, r);
			return;
		case 7:
			nt(e, t, n, r);
			return;
		case 8:
			rt(e, t, n, r);
			return;
		case 9:
			it(e, t, n, r);
			return;
		case 10:
			at(e, t, n, r);
			return;
		case 11:
			ot(e, t, n, r);
			return;
		case 12:
			st(e, t, n, r);
			return;
		case 16:
			ct(e, t, n, r);
			return;
		case 32:
			for (let i = 0; i < 32; i = i + 1 | 0) n[r + i | 0] = e[t + i | 0] | 0;
			return;
	}
	let a = Ge[i] >>> 0, o = t, s = 0, c = e[o] >>> 0;
	for (let t = 0; t < 32; t++) if (s + i <= 32) {
		let l = c >>> s & a;
		n[r + t] = l | 0, s += i, s === 32 && (s = 0, o++, t !== 31 && (c = e[o] >>> 0));
	} else {
		let l = 32 - s, u = c >>> s;
		o++, c = e[o] >>> 0;
		let d = Ge[i - l] >>> 0, f = (u | (c & d) << l) & a;
		n[r + t] = f | 0, s = i - l;
	}
}
// node_modules/@maplibre/mlt/dist/decoding/bigEndianDecode.js
function Rt(e, t, n, r) {
	if (t < 0 || n < 0 || t + n > e.length) throw RangeError(`decodeBigEndianInt32sInto: out of bounds (offset=${t}, byteLength=${n}, bytes.length=${e.length})`);
	let i = Math.floor(n / 4), a = n % 4 != 0, o = a ? i + 1 : i;
	if (r.length < o) throw RangeError(`decodeBigEndianInt32sInto: out.length=${r.length} < ${o}`);
	if (i > 0) {
		let n = e.byteOffset + t;
		if (n & 3) for (let n = 0; n < i; n++) {
			let i = t + n * 4;
			r[n] = e[i] << 24 | e[i + 1] << 16 | e[i + 2] << 8 | e[i + 3];
		}
		else {
			let t = new Uint32Array(e.buffer, n, i);
			for (let e = 0; e < i; e++) r[e] = Xe(t[e]) | 0;
		}
	}
	if (a) {
		let a = t + i * 4, o = n - i * 4, s = 0;
		for (let t = 0; t < o; t++) s |= e[a + t] << 24 - t * 8;
		r[i] = s | 0;
	}
	return o;
}
// node_modules/@maplibre/mlt/dist/decoding/integerDecodingUtils.js
function V(e, t, n) {
	let r = new Uint32Array(n), i = 0, a = t.get();
	for (let t = 0; t < r.length; t++) {
		let t = e[a++], n = t & 127;
		t < 128 || (t = e[a++], n |= (t & 127) << 7, t < 128 || (t = e[a++], n |= (t & 127) << 14, t < 128 || (t = e[a++], n |= (t & 127) << 21, t < 128 || (t = e[a++], n |= (t & 15) << 28)))), r[i++] = n;
	}
	return t.set(a), r;
}
function zt(e, t, n) {
	let r = new BigUint64Array(n);
	for (let n = 0; n < r.length; n++) r[n] = Bt(e, t);
	return r;
}
function Bt(e, t) {
	let n = 0n, r = 0, i = t.get();
	for (; i < e.length;) {
		let t = e[i++];
		if (n |= BigInt(t & 127) << BigInt(r), !(t & 128)) break;
		if (r += 7, r >= 64) throw Error("Varint too long");
	}
	return t.set(i), n;
}
function Vt(e, t, n) {
	let r = t.get();
	if (n > e.length - r) throw Ht(e, n);
	let i = new Float64Array(n);
	for (let t = 0; t < n; t++) {
		let n = e[r++], a = n & 127;
		if (n < 128 || (n = e[r++], a |= (n & 127) << 7, n < 128) || (n = e[r++], a |= (n & 127) << 14, n < 128) || (n = e[r++], a |= (n & 127) << 21, n < 128)) {
			i[t] = a;
			continue;
		}
		n = e[r++], a |= (n & 15) << 28;
		let o = (n & 112) >> 4;
		for (let t = 3; n >= 128; t += 7) {
			if (t > 31) throw Error("Expected varint not more than 10 bytes");
			n = e[r++], o |= (n & 127) << t;
		}
		i[t] = (o >>> 0) * 4294967296 + (a >>> 0);
	}
	if (r > e.length) throw Ht(e, n);
	return t.set(r), i;
}
function Ht(e, t) {
	return /* @__PURE__ */ Error(`Unexpected end of buffer while decoding varints (expected ${t} values, buffer length ${e.length})`);
}
function Ut(e, t, n, r) {
	return Wt(e, t, n, r, wt(n >>> 2));
}
function Wt(e, t, n, r, i) {
	let a = r.get();
	if (n & 3) throw Error(`FastPFOR: invalid encodedByteLength=${n} at offset=${a} (encodedBytes.length=${e.length}; expected a multiple of 4 bytes for an int32 big-endian word stream)`);
	let o = n >>> 2, s = Tt(i, o);
	Rt(e, a, n, s);
	let c = It(s.subarray(0, o), t, i.decoderWorkspace);
	return r.add(n), c;
}
function H(e) {
	return e >>> 1 ^ -(e & 1);
}
function U(e) {
	return e >> 1n ^ -(e & 1n);
}
function Gt(e) {
	return e % 2 == 1 ? (e + 1) / -2 : e / 2;
}
function Kt(e) {
	let t = new Int32Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = H(e[n]);
	return t;
}
function qt(e) {
	let t = new BigInt64Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = U(e[n]);
	return t;
}
function Jt(e) {
	for (let t = 0; t < e.length; t++) e[t] = Gt(e[t]);
}
function Yt(e, t, n) {
	if (n === void 0) {
		n = 0;
		for (let r = 0; r < t; r++) n += e[r];
	}
	let r = new Uint32Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = e[n], o = e[n + t];
		r.fill(o, i, i + a), i += a;
	}
	return r;
}
function Xt(e, t, n) {
	if (n === void 0) {
		n = 0;
		for (let r = 0; r < t; r++) n += Number(e[r]);
	}
	let r = new BigUint64Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = Number(e[n]), o = e[n + t];
		r.fill(o, i, i + a), i += a;
	}
	return r;
}
function Zt(e, t, n) {
	let r = new Float64Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = e[n], o = e[n + t];
		r.fill(o, i, i + a), i += a;
	}
	return r;
}
function Qt(e) {
	let t = new Int32Array(e.length);
	t[0] = H(e[0]);
	let n = e.length / 4 * 4, r = 1;
	if (n >= 4) for (; r < n - 4; r += 4) {
		let n = e[r], i = e[r + 1], a = e[r + 2], o = e[r + 3];
		t[r] = H(n) + t[r - 1], t[r + 1] = H(i) + t[r], t[r + 2] = H(a) + t[r + 1], t[r + 3] = H(o) + t[r + 2];
	}
	for (; r !== e.length; ++r) t[r] = H(e[r]) + t[r - 1];
	return t;
}
function $t(e) {
	let t = new BigInt64Array(e.length);
	t[0] = U(e[0]);
	let n = e.length / 4 * 4, r = 1;
	if (n >= 4) for (; r < n - 4; r += 4) {
		let n = e[r], i = e[r + 1], a = e[r + 2], o = e[r + 3];
		t[r] = U(n) + t[r - 1], t[r + 1] = U(i) + t[r], t[r + 2] = U(a) + t[r + 1], t[r + 3] = U(o) + t[r + 2];
	}
	for (; r !== t.length; ++r) t[r] = U(e[r]) + t[r - 1];
	return t;
}
function en(e) {
	e[0] = Gt(e[0]);
	let t = e.length / 4 * 4, n = 1;
	if (t >= 4) for (; n < t - 4; n += 4) {
		let t = e[n], r = e[n + 1], i = e[n + 2], a = e[n + 3];
		e[n] = Gt(t) + e[n - 1], e[n + 1] = Gt(r) + e[n], e[n + 2] = Gt(i) + e[n + 1], e[n + 3] = Gt(a) + e[n + 2];
	}
	for (; n !== e.length; ++n) e[n] = Gt(e[n]) + e[n - 1];
}
function tn(e, t, n) {
	if (n === void 0) {
		n = 0;
		for (let r = 0; r < t; r++) n += e[r];
	}
	let r = new Int32Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = e[n], o = e[n + t];
		o = H(o), r.fill(o, i, i + a), i += a;
	}
	return r;
}
function nn(e, t, n) {
	if (n === void 0) {
		n = 0;
		for (let r = 0; r < t; r++) n += Number(e[r]);
	}
	let r = new BigInt64Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = Number(e[n]), o = e[n + t];
		o = U(o), r.fill(o, i, i + a), i += a;
	}
	return r;
}
function rn(e, t, n) {
	let r = new Float64Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = e[n], o = e[n + t];
		o = Gt(o), r.fill(o, i, i + a), i += a;
	}
	return r;
}
function an(e) {
	let t = e.length / 4 * 4, n = 1;
	if (t >= 4) for (let r = e[0]; n < t - 4; n += 4) r = e[n] += r, r = e[n + 1] += r, r = e[n + 2] += r, r = e[n + 3] += r;
	for (; n !== e.length;) e[n] += e[n - 1], ++n;
}
function on(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) e[n] += t, t = e[n];
}
function sn(e) {
	if (e.length < 2) return new Int32Array(e);
	let t = new Int32Array(e.length);
	t[0] = H(e[0]), t[1] = H(e[1]);
	let n = e.length / 4 * 4, r = 2;
	if (n >= 4) for (; r < n - 4; r += 4) {
		let n = e[r], i = e[r + 1], a = e[r + 2], o = e[r + 3];
		t[r] = H(n) + t[r - 2], t[r + 1] = H(i) + t[r - 1], t[r + 2] = H(a) + t[r], t[r + 3] = H(o) + t[r + 1];
	}
	for (; r !== e.length; r += 2) t[r] = H(e[r]) + t[r - 2], t[r + 1] = H(e[r + 1]) + t[r - 1];
	return t;
}
function cn(e, t, n, r) {
	if (e.length < 2) return new Int32Array(e);
	let i = new Int32Array(e.length), a = H(e[0]), o = H(e[1]);
	i[0] = ln(Math.round(a * t), n, r), i[1] = ln(Math.round(o * t), n, r);
	let s = e.length / 16, c = 2;
	if (s >= 4) for (; c < s - 4; c += 4) {
		let s = e[c], l = e[c + 1], u = H(s) + a, d = H(l) + o;
		i[c] = ln(Math.round(u * t), n, r), i[c + 1] = ln(Math.round(d * t), n, r);
		let f = e[c + 2], p = e[c + 3];
		a = H(f) + u, o = H(p) + d, i[c + 2] = ln(Math.round(a * t), n, r), i[c + 3] = ln(Math.round(o * t), n, r);
	}
	for (; c !== e.length; c += 2) a += H(e[c]), o += H(e[c + 1]), i[c] = ln(Math.round(a * t), n, r), i[c + 1] = ln(Math.round(o * t), n, r);
	return i;
}
function ln(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function un(e) {
	let t = new Int32Array(e.length + 1);
	t[0] = 0, t[1] = H(e[0]);
	let n = t[1];
	for (let r = 2; r !== t.length; ++r) {
		let i = H(e[r - 1]);
		n += i, t[r] = t[r - 1] + n;
	}
	return new Uint32Array(t);
}
function dn(e, t, n) {
	let r = new Int32Array(n + 1);
	r[0] = 0;
	let i = 1, a = r[0];
	for (let n = 0; n < t; n++) {
		let o = e[n], s = e[n + t];
		s = H(s);
		for (let e = i; e < i + o; e++) r[e] = s + a, a = r[e];
		i += o;
	}
	return r;
}
function fn(e, t, n) {
	let r = new Uint32Array(n + 1);
	r[0] = 0;
	let i = 1, a = r[0];
	for (let n = 0; n < t; n++) {
		let o = e[n], s = e[n + t];
		for (let e = i; e < i + o; e++) r[e] = s + a, a = r[e];
		i += o;
	}
	return r;
}
function pn(e, t, n) {
	let r = new Int32Array(n), i = 0, a = 0;
	for (let n = 0; n < t; n++) {
		let o = e[n], s = H(e[n + t]);
		for (let e = 0; e < o; e++) a += s, r[i++] = a;
	}
	return r;
}
function mn(e, t, n) {
	let r = new BigInt64Array(n), i = 0, a = 0n;
	for (let n = 0; n < t; n++) {
		let o = Number(e[n]), s = U(e[n + t]);
		for (let e = 0; e < o; e++) a += s, r[i++] = a;
	}
	return r;
}
function hn(e) {
	let t = new Uint32Array(e.length);
	t[0] = H(e[0]) >>> 0;
	for (let n = 1; n < e.length; n++) t[n] = t[n - 1] + H(e[n]) >>> 0;
	return t;
}
function gn(e) {
	let t = new BigUint64Array(e.length);
	t[0] = BigInt.asUintN(64, U(e[0]));
	for (let n = 1; n < e.length; n++) t[n] = BigInt.asUintN(64, t[n - 1] + U(e[n]));
	return t;
}
function _n(e) {
	if (e.length < 2) return new Uint32Array(e);
	let t = new Uint32Array(e.length);
	t[0] = H(e[0]) >>> 0, t[1] = H(e[1]) >>> 0;
	for (let n = 2; n < e.length; n += 2) t[n] = t[n - 2] + H(e[n]) >>> 0, t[n + 1] = t[n - 1] + H(e[n + 1]) >>> 0;
	return t;
}
function vn(e, t, n, r) {
	let i = cn(e, t, n, r);
	return new Uint32Array(i);
}
function yn(e) {
	return e[1];
}
function bn(e) {
	return H(e[1]);
}
function xn(e) {
	if (e.length === 2) {
		let t = H(e[1]);
		return [t, t];
	}
	return [H(e[2]), H(e[3])];
}
function Sn(e) {
	return e[1];
}
function Cn(e) {
	return U(e[1]);
}
function wn(e) {
	if (e.length === 2) {
		let t = U(e[1]);
		return [t, t];
	}
	return [U(e[2]), U(e[3])];
}
// node_modules/@maplibre/mlt/dist/metadata/tile/physicalStreamType.js
var W;
(function(e) {
	e.PRESENT = "PRESENT", e.DATA = "DATA", e.OFFSET = "OFFSET", e.LENGTH = "LENGTH";
})(W ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/dictionaryType.js
var G;
(function(e) {
	e.NONE = "NONE", e.SINGLE = "SINGLE", e.SHARED = "SHARED", e.VERTEX = "VERTEX", e.MORTON = "MORTON", e.FSST = "FSST";
})(G ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/offsetType.js
var Tn;
(function(e) {
	e.VERTEX = "VERTEX", e.INDEX = "INDEX", e.STRING = "STRING", e.KEY = "KEY";
})(Tn ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/lengthType.js
var K;
(function(e) {
	e.VAR_BINARY = "VAR_BINARY", e.GEOMETRIES = "GEOMETRIES", e.PARTS = "PARTS", e.RINGS = "RINGS", e.TRIANGLES = "TRIANGLES", e.SYMBOL = "SYMBOL", e.DICTIONARY = "DICTIONARY";
})(K ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/streamMetadataDecoder.js
var En = [
	W.PRESENT,
	W.DATA,
	W.OFFSET,
	W.LENGTH
], Dn = [
	z.NONE,
	z.DELTA,
	z.COMPONENTWISE_DELTA,
	z.RLE,
	z.MORTON
], On = [
	B.NONE,
	B.FAST_PFOR,
	B.VARINT
], kn = [
	G.NONE,
	G.SINGLE,
	G.SHARED,
	G.VERTEX,
	G.MORTON,
	G.FSST
], An = [
	Tn.VERTEX,
	Tn.INDEX,
	Tn.STRING,
	Tn.KEY
], jn = [
	K.VAR_BINARY,
	K.GEOMETRIES,
	K.PARTS,
	K.RINGS,
	K.TRIANGLES,
	K.SYMBOL,
	K.DICTIONARY
];
function q(e, t) {
	let n = Pn(e, t);
	return n.logicalLevelTechnique1 === z.MORTON ? Mn(n, e, t) : (z.RLE === n.logicalLevelTechnique1 || z.RLE === n.logicalLevelTechnique2) && B.NONE !== n.physicalLevelTechnique ? Nn(n, e, t) : n;
}
function Mn(e, t, n) {
	let r = V(t, n, 2);
	return {
		physicalStreamType: e.physicalStreamType,
		logicalStreamType: e.logicalStreamType,
		logicalLevelTechnique1: e.logicalLevelTechnique1,
		logicalLevelTechnique2: e.logicalLevelTechnique2,
		physicalLevelTechnique: e.physicalLevelTechnique,
		numValues: e.numValues,
		byteLength: e.byteLength,
		decompressedCount: e.decompressedCount,
		numBits: r[0],
		coordinateShift: r[1]
	};
}
function Nn(e, t, n) {
	let r = V(t, n, 2);
	return {
		physicalStreamType: e.physicalStreamType,
		logicalStreamType: e.logicalStreamType,
		logicalLevelTechnique1: e.logicalLevelTechnique1,
		logicalLevelTechnique2: e.logicalLevelTechnique2,
		physicalLevelTechnique: e.physicalLevelTechnique,
		numValues: e.numValues,
		byteLength: e.byteLength,
		decompressedCount: r[1],
		runs: r[0],
		numRleValues: r[1]
	};
}
function Pn(e, t) {
	let n = e[t.get()], r = En[n >> 4], i = {};
	switch (r) {
		case W.DATA:
			i = { dictionaryType: kn[n & 15] };
			break;
		case W.OFFSET:
			i = { offsetType: An[n & 15] };
			break;
		case W.LENGTH: i = { lengthType: jn[n & 15] };
	}
	t.increment();
	let a = e[t.get()], o = Dn[a >> 5], s = Dn[a >> 2 & 7], c = On[a & 3];
	t.increment();
	let l = V(e, t, 2), u = l[0], d = l[1];
	return {
		physicalStreamType: r,
		logicalStreamType: i,
		logicalLevelTechnique1: o,
		logicalLevelTechnique2: s,
		physicalLevelTechnique: c,
		numValues: u,
		byteLength: d,
		decompressedCount: u
	};
}
// node_modules/@maplibre/mlt/dist/vector/vectorType.js
var J;
(function(e) {
	e[e.FLAT = 0] = "FLAT", e[e.CONST = 1] = "CONST", e[e.SEQUENCE = 2] = "SEQUENCE", e[e.DICTIONARY = 3] = "DICTIONARY", e[e.FSST_DICTIONARY = 4] = "FSST_DICTIONARY";
})(J ||= {});
// node_modules/@maplibre/mlt/dist/vector/flat/bitVector.js
var Y = class {
	constructor(e, t) {
		this.values = e, this._size = t;
	}
	get(e) {
		let t = Math.floor(e / 8), n = e % 8;
		return (this.values[t] >> n & 1) == 1;
	}
	set(e, t) {
		let n = Math.floor(e / 8), r = e % 8;
		this.values[n] = this.values[n] | +!!t << r;
	}
	getInt(e) {
		let t = Math.floor(e / 8), n = e % 8;
		return this.values[t] >> n & 1;
	}
	size() {
		return this._size;
	}
	getBuffer() {
		return this.values;
	}
};
// node_modules/@maplibre/mlt/dist/decoding/unpackNullableUtils.js
function Fn(e, t, n) {
	if (!t) return e;
	let r = t.size(), i = new e.constructor(r);
	n !== 0 && n !== 0n && i.fill(n);
	let a = t.getBuffer(), o = r + 7 >> 3, s = 255 >> (o << 3) - r, c = 0;
	for (let t = 0; t < o; t++) {
		let n = t << 3, r = a[t] & (t === o - 1 ? s : 255);
		for (; r !== 0;) {
			let t = 31 - Math.clz32(r & -r);
			i[n + t] = e[c++], r &= r - 1;
		}
	}
	return i;
}
function In(e, t, n) {
	if (!n) return e;
	let r = n.size(), i = new Y(e, t), a = new Y(new Uint8Array(Math.ceil(r / 8)), r), o = 0;
	for (let e = 0; e < r; e++) {
		let t = n.get(e) ? i.get(o++) : !1;
		a.set(e, t);
	}
	return a.getBuffer();
}
// node_modules/@maplibre/mlt/dist/decoding/decodingUtils.js
function Ln(e, t, n) {
	for (let r = 0; r < e; r++) {
		let e = q(t, n);
		n.add(e.byteLength);
	}
}
function Rn(e, t, n, r, i) {
	let a = zn(e, Math.ceil(t / 8), n, r);
	return i ? In(a, t, i) : a;
}
function zn(e, t, n, r) {
	let i = new Uint8Array(t), a = 0, o = r.get() + n;
	for (; a < t && !(r.get() >= o);) {
		let n = e[r.increment()];
		if (n <= 127) {
			let o = n + 3, s = e[r.increment()], c = Math.min(a + o, t);
			i.fill(s, a, c), a = c;
		} else {
			let o = 256 - n;
			for (let n = 0; n < o && a < t; n++) i[a++] = e[r.increment()];
		}
	}
	return r.set(o), i;
}
function Bn(e, t, n, r) {
	let i = t.get(), a = i + n * Float32Array.BYTES_PER_ELEMENT, o = new Uint8Array(e.subarray(i, a)).buffer, s = new Float32Array(o);
	return t.set(a), r ? Fn(s, r, 0) : s;
}
function Vn(e, t, n, r) {
	let i = t.get(), a = i + n * Float64Array.BYTES_PER_ELEMENT, o = new Uint8Array(e.subarray(i, a)).buffer, s = new Float64Array(o);
	return t.set(a), r ? Fn(s, r, 0) : s;
}
function Hn(e, t, n) {
	let r = t.get(), i = n * Uint32Array.BYTES_PER_ELEMENT, a = new DataView(e.buffer, e.byteOffset, e.byteLength), o = new Uint32Array(n);
	for (let e = 0; e < n; e++) o[e] = a.getUint32(r + e * Uint32Array.BYTES_PER_ELEMENT, !0);
	return t.add(i), o;
}
function Un(e, t, n) {
	let r = t.get(), i = n * BigUint64Array.BYTES_PER_ELEMENT, a = new DataView(e.buffer, e.byteOffset, e.byteLength), o = new BigUint64Array(n);
	for (let e = 0; e < n; e++) o[e] = a.getBigUint64(r + e * BigUint64Array.BYTES_PER_ELEMENT, !0);
	return t.add(i), o;
}
var Wn = 12, Gn = new TextDecoder("utf-8", { ignoreBOM: !0 });
function Kn(e, t, n) {
	return n - t >= Wn ? Gn.decode(e.subarray(t, n)) : qn(e, t, n);
}
function qn(e, t, n) {
	let r = "", i = t;
	for (; i < n;) {
		let t = e[i], a = null, o = t > 239 ? 4 : t > 223 ? 3 : t > 191 ? 2 : 1;
		if (i + o > n) break;
		let s, c, l;
		o === 1 ? t < 128 && (a = t) : o === 2 ? (s = e[i + 1], (s & 192) == 128 && (a = (t & 31) << 6 | s & 63, a <= 127 && (a = null))) : o === 3 ? (s = e[i + 1], c = e[i + 2], (s & 192) == 128 && (c & 192) == 128 && (a = (t & 15) << 12 | (s & 63) << 6 | c & 63, (a <= 2047 || a >= 55296 && a <= 57343) && (a = null))) : o === 4 && (s = e[i + 1], c = e[i + 2], l = e[i + 3], (s & 192) == 128 && (c & 192) == 128 && (l & 192) == 128 && (a = (t & 15) << 18 | (s & 63) << 12 | (c & 63) << 6 | l & 63, (a <= 65535 || a >= 1114112) && (a = null))), a === null ? (a = 65533, o = 1) : a > 65535 && (a -= 65536, r += String.fromCharCode(a >>> 10 & 1023 | 55296), a = 56320 | a & 1023), r += String.fromCharCode(a), i += o;
	}
	return r;
}
// node_modules/@maplibre/mlt/dist/decoding/integerStreamDecoder.js
function Jn(e, t, n, r, i) {
	return cr(Xn(e, t, n), n, r, i);
}
function X(e, t, n, r, i) {
	return lr(Xn(e, t, n), n, r, i);
}
function Yn(e, t, n) {
	return pr(Xn(e, t, n), n);
}
function Xn(e, t, n) {
	let r = n.physicalLevelTechnique;
	switch (r) {
		case B.FAST_PFOR: return Ut(e, n.numValues, n.byteLength, t);
		case B.VARINT: return V(e, t, n.numValues);
		case B.NONE: return Hn(e, t, n.numValues);
		default: throw Error(`Specified physicalLevelTechnique ${r} is not supported (yet).`);
	}
}
function Zn(e, t, n) {
	let r = n.physicalLevelTechnique;
	switch (r) {
		case B.VARINT: return zt(e, t, n.numValues);
		case B.NONE: return Un(e, t, n.numValues);
		default: throw Error(`Specified physicalLevelTechnique ${r} is not supported (yet).`);
	}
}
function Qn(e, t, n) {
	let r = Xn(e, t, n);
	return r.length === 1 ? H(r[0]) : bn(r);
}
function $n(e, t, n) {
	let r = Xn(e, t, n);
	return r.length === 1 ? n.logicalLevelTechnique1 === z.DELTA ? H(r[0]) : r[0] : yn(r);
}
function er(e, t, n) {
	return xn(Xn(e, t, n));
}
function tr(e, t, n) {
	return wn(zt(e, t, n.numValues));
}
function nr(e, t, n, r) {
	return ur(Zn(e, t, n), n, r);
}
function rr(e, t, n, r) {
	return dr(Zn(e, t, n), n, r);
}
function ir(e, t, n, r) {
	let i = ar(e, t, n, !1);
	return r ? Fn(i, r, 0) : i;
}
function ar(e, t, n, r) {
	if (n.physicalLevelTechnique === B.VARINT) return fr(Vt(e, t, n.numValues), n, r);
	let i = Zn(e, t, n), a = r ? ur(i, n) : dr(i, n);
	return Float64Array.from(a, Number);
}
function or(e, t, n) {
	let r = Zn(e, t, n);
	return r.length === 1 ? U(r[0]) : Cn(r);
}
function sr(e, t, n) {
	let r = Zn(e, t, n);
	return r.length === 1 ? n.logicalLevelTechnique1 === z.DELTA ? U(r[0]) : r[0] : Sn(r);
}
function cr(e, t, n, r) {
	let i;
	switch (t.logicalLevelTechnique1) {
		case z.DELTA:
			if (t.logicalLevelTechnique2 === z.RLE) {
				let n = t;
				if (!r) return pn(e, n.runs, n.numRleValues);
				e = Yt(e, n.runs, n.numRleValues), i = Qt(e);
			} else i = Qt(e);
			break;
		case z.RLE:
			i = tn(e, t.runs, t.numRleValues);
			break;
		case z.MORTON:
			an(e), i = new Int32Array(e);
			break;
		case z.COMPONENTWISE_DELTA:
			if (n && !r) return cn(e, n.scale, n.min, n.max);
			i = sn(e);
			break;
		case z.NONE:
			i = Kt(e);
			break;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
	return r ? Fn(i, r, 0) : i;
}
function lr(e, t, n, r) {
	let i;
	switch (t.logicalLevelTechnique1) {
		case z.DELTA:
			if (t.logicalLevelTechnique2 === z.RLE) {
				let n = t;
				i = hn(Yt(e, n.runs, n.numRleValues));
			} else i = hn(e);
			break;
		case z.RLE:
			i = Yt(e, t.runs, t.numRleValues);
			break;
		case z.MORTON:
			an(e), i = e;
			break;
		case z.COMPONENTWISE_DELTA:
			i = n && !r ? vn(e, n.scale, n.min, n.max) : _n(e);
			break;
		case z.NONE:
			i = e;
			break;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
	return r ? Fn(i, r, 0) : i;
}
function ur(e, t, n) {
	let r;
	switch (t.logicalLevelTechnique1) {
		case z.DELTA:
			if (t.logicalLevelTechnique2 === z.RLE) {
				let i = t;
				if (!n) return mn(e, i.runs, i.numRleValues);
				e = Xt(e, i.runs, i.numRleValues), r = $t(e);
			} else r = $t(e);
			break;
		case z.RLE:
			r = nn(e, t.runs, t.numRleValues);
			break;
		case z.NONE:
			r = qt(e);
			break;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
	return n ? Fn(r, n, 0n) : r;
}
function dr(e, t, n) {
	let r;
	switch (t.logicalLevelTechnique1) {
		case z.DELTA:
			if (t.logicalLevelTechnique2 === z.RLE) {
				let n = t;
				r = gn(Xt(e, n.runs, n.numRleValues));
			} else r = gn(e);
			break;
		case z.RLE:
			r = Xt(e, t.runs, t.numRleValues);
			break;
		case z.NONE:
			r = e;
			break;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
	return n ? Fn(r, n, 0n) : r;
}
function fr(e, t, n) {
	switch (t.logicalLevelTechnique1) {
		case z.DELTA:
			if (t.logicalLevelTechnique2 === z.RLE) {
				let n = t;
				e = Zt(e, n.runs, n.numRleValues);
			}
			return en(e), e;
		case z.RLE: return gr(e, t, n);
		case z.NONE: return n && Jt(e), e;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
}
function pr(e, t) {
	if (t.logicalLevelTechnique1 === z.DELTA && t.logicalLevelTechnique2 === z.NONE) return un(e);
	if (t.logicalLevelTechnique1 === z.RLE && t.logicalLevelTechnique2 === z.NONE) {
		let n = t;
		return fn(e, n.runs, n.numRleValues);
	}
	if (t.logicalLevelTechnique1 === z.NONE && t.logicalLevelTechnique2 === z.NONE) {
		on(e);
		let n = new Uint32Array(t.numValues + 1);
		return n[0] = 0, n.set(e, 1), n;
	}
	if (t.logicalLevelTechnique1 === z.DELTA && t.logicalLevelTechnique2 === z.RLE) {
		let n = t, r = dn(e, n.runs, n.numRleValues);
		return an(r), new Uint32Array(r);
	}
	throw Error("Only delta encoding is supported for transforming length to offset streams yet.");
}
function mr(e, t, n, r, i = "int32") {
	let a = e.logicalLevelTechnique1;
	if (a === z.RLE) return e.runs === 1 ? J.CONST : J.FLAT;
	if (a !== z.DELTA || e.logicalLevelTechnique2 !== z.RLE) return e.numValues === 1 ? J.CONST : J.FLAT;
	let o = t instanceof Y ? t.size() : t, s = e;
	if (s.numRleValues !== o) return J.FLAT;
	if (s.runs === 1) return J.SEQUENCE;
	if (s.runs !== 2) return e.numValues === 1 ? J.CONST : J.FLAT;
	let c = r.get();
	if (e.physicalLevelTechnique === B.VARINT) return hr(n, r, i) ? J.SEQUENCE : e.numValues === 1 ? J.CONST : J.FLAT;
	let l = Xn(n, r, e);
	return r.set(c), l[2] === 2 && l[3] === 2 ? J.SEQUENCE : e.numValues === 1 ? J.CONST : J.FLAT;
}
function hr(e, t, n) {
	let r = new Ue(t.get());
	if (n === "int64") {
		let t = zt(e, r, 4);
		return t[2] === 2n && t[3] === 2n;
	}
	let i = V(e, r, 4);
	return i[2] === 2 && i[3] === 2;
}
function gr(e, t, n) {
	return n ? rn(e, t.runs, t.numRleValues) : Zt(e, t.runs, t.numRleValues);
}
// node_modules/@maplibre/mlt/dist/vector/flat/int64FlatVector.js
var _r = class extends Ne {
	getValueFromBuffer(e) {
		return this.dataBuffer[e];
	}
}, vr = class extends Ie {
	constructor(e, t, n, r, i) {
		super(e, i ? BigInt64Array.of(t) : BigUint64Array.of(t), n, r);
	}
	getValueFromBuffer(e) {
		return this.dataBuffer[0] + BigInt(e) * this.delta;
	}
};
// node_modules/@maplibre/mlt/dist/vector/geometry/zOrderCurve.js
function yr(e, t, n) {
	return {
		x: br(e, t) - n,
		y: br(e >> 1, t) - n
	};
}
function br(e, t) {
	let n = 0;
	for (let r = 0; r < t; r++) n |= (e & 1 << 2 * r) >> r;
	return n;
}
// node_modules/@maplibre/mlt/dist/vector/geometry/geometryType.js
var Z;
(function(e) {
	e[e.POINT = 0] = "POINT", e[e.LINESTRING = 1] = "LINESTRING", e[e.POLYGON = 2] = "POLYGON", e[e.MULTIPOINT = 3] = "MULTIPOINT", e[e.MULTILINESTRING = 4] = "MULTILINESTRING", e[e.MULTIPOLYGON = 5] = "MULTIPOLYGON";
})(Z ||= {});
var xr;
(function(e) {
	e[e.POINT = 0] = "POINT", e[e.LINESTRING = 1] = "LINESTRING", e[e.POLYGON = 2] = "POLYGON";
})(xr ||= {});
// node_modules/@maplibre/mlt/dist/vector/geometry/vertexBufferType.js
var Sr;
(function(e) {
	e[e.MORTON = 0] = "MORTON", e[e.VEC_2 = 1] = "VEC_2", e[e.VEC_3 = 2] = "VEC_3";
})(Sr ||= {});
// node_modules/@mapbox/point-geometry/index.js
function Q(e, t) {
	this.x = e, this.y = t;
}
Q.prototype = {
	clone() {
		return new Q(this.x, this.y);
	},
	add(e) {
		return this.clone()._add(e);
	},
	sub(e) {
		return this.clone()._sub(e);
	},
	multByPoint(e) {
		return this.clone()._multByPoint(e);
	},
	divByPoint(e) {
		return this.clone()._divByPoint(e);
	},
	mult(e) {
		return this.clone()._mult(e);
	},
	div(e) {
		return this.clone()._div(e);
	},
	rotate(e) {
		return this.clone()._rotate(e);
	},
	rotateAround(e, t) {
		return this.clone()._rotateAround(e, t);
	},
	matMult(e) {
		return this.clone()._matMult(e);
	},
	unit() {
		return this.clone()._unit();
	},
	perp() {
		return this.clone()._perp();
	},
	round() {
		return this.clone()._round();
	},
	mag() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	},
	equals(e) {
		return this.x === e.x && this.y === e.y;
	},
	dist(e) {
		return Math.sqrt(this.distSqr(e));
	},
	distSqr(e) {
		let t = e.x - this.x, n = e.y - this.y;
		return t * t + n * n;
	},
	angle() {
		return Math.atan2(this.y, this.x);
	},
	angleTo(e) {
		return Math.atan2(this.y - e.y, this.x - e.x);
	},
	angleWith(e) {
		return this.angleWithSep(e.x, e.y);
	},
	angleWithSep(e, t) {
		return Math.atan2(this.x * t - this.y * e, this.x * e + this.y * t);
	},
	_matMult(e) {
		let t = e[0] * this.x + e[1] * this.y, n = e[2] * this.x + e[3] * this.y;
		return this.x = t, this.y = n, this;
	},
	_add(e) {
		return this.x += e.x, this.y += e.y, this;
	},
	_sub(e) {
		return this.x -= e.x, this.y -= e.y, this;
	},
	_mult(e) {
		return this.x *= e, this.y *= e, this;
	},
	_div(e) {
		return this.x /= e, this.y /= e, this;
	},
	_multByPoint(e) {
		return this.x *= e.x, this.y *= e.y, this;
	},
	_divByPoint(e) {
		return this.x /= e.x, this.y /= e.y, this;
	},
	_unit() {
		return this._div(this.mag()), this;
	},
	_perp() {
		let e = this.y;
		return this.y = this.x, this.x = -e, this;
	},
	_rotate(e) {
		let t = Math.cos(e), n = Math.sin(e), r = t * this.x - n * this.y, i = n * this.x + t * this.y;
		return this.x = r, this.y = i, this;
	},
	_rotateAround(e, t) {
		let n = Math.cos(e), r = Math.sin(e), i = t.x + n * (this.x - t.x) - r * (this.y - t.y), a = t.y + r * (this.x - t.x) + n * (this.y - t.y);
		return this.x = i, this.y = a, this;
	},
	_round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
	},
	constructor: Q
}, Q.convert = function(e) {
	if (e instanceof Q) return e;
	if (Array.isArray(e)) return new Q(+e[0], +e[1]);
	if (e.x !== void 0 && e.y !== void 0) return new Q(+e.x, +e.y);
	throw Error("Expected [x, y] or {x, y} point format");
};
// node_modules/@maplibre/mlt/dist/vector/geometry/geometryVectorConverter.js
function Cr(e) {
	let t = Array(e.numGeometries), n = 1, r = 1, i = 1, a = 0, o = 0, s = 0, c = e.mortonSettings, l = e.topologyVector, u = l.geometryOffsets, d = l.partOffsets, f = l.ringOffsets, p = e.vertexOffsets, m = !p || p.length === 0, h = e.containsPolygonGeometry(), g = e.vertexBuffer;
	for (let l = 0; l < e.numGeometries; l++) {
		let _ = e.geometryType(l);
		switch (_) {
			case Z.POINT:
				{
					let l, h;
					if (m) l = g[o++], h = g[o++];
					else if (e.vertexBufferType === Sr.MORTON) {
						let e = yr(g[p[s++]], c.numBits, c.coordinateShift);
						l = e.x, h = e.y;
					} else {
						let e = p[s++] * 2;
						l = g[e], h = g[e + 1];
					}
					t[a++] = [[new Q(l, h)]], u && i++, d && n++, f && r++;
				}
				break;
			case Z.MULTIPOINT:
				{
					let l = u[i] - u[i - 1];
					i++;
					let d;
					if (m) {
						d = Array(l);
						for (let e = 0; e < l; e++) {
							let t = g[o++], n = g[o++];
							d[e] = new Q(t, n);
						}
					} else d = wr(e.vertexBufferType, g, p, s, l, !1, c), s += l;
					t[a++] = d.map((e) => [e]), n += l, r += l;
				}
				break;
			case Z.LINESTRING:
				{
					let l;
					h ? (l = f[r] - f[r - 1], r++) : l = d[n] - d[n - 1], n++;
					let _;
					m ? (_ = Tr(g, o, l, !1), o += l * 2) : (_ = wr(e.vertexBufferType, g, p, s, l, !1, c), s += l), t[a++] = [_], u && i++;
				}
				break;
			case Z.POLYGON:
				{
					let l = d[n] - d[n - 1];
					n++;
					let h = Array(l - 1), _, v = f[r] - f[r - 1];
					if (r++, m) {
						_ = Tr(g, o, v, !0), o += v * 2;
						for (let e = 0; e < h.length; e++) v = f[r] - f[r - 1], r++, h[e] = Tr(g, o, v, !0), o += v * 2;
					} else {
						_ = wr(e.vertexBufferType, g, p, s, v, !0, c), s += v;
						for (let t = 0; t < h.length; t++) v = f[r] - f[r - 1], r++, h[t] = wr(e.vertexBufferType, g, p, s, v, !0, c), s += v;
					}
					t[a++] = [_].concat(h), u && i++;
				}
				break;
			case Z.MULTILINESTRING:
				{
					let l = u[i] - u[i - 1];
					i++;
					let _ = Array(l);
					for (let t = 0; t < l; t++) {
						let i;
						if (h ? (i = f[r] - f[r - 1], r++) : i = d[n] - d[n - 1], n++, m) _[t] = Tr(g, o, i, !1), o += i * 2;
						else {
							let n = wr(e.vertexBufferType, g, p, s, i, !1, c);
							_[t] = n, s += i;
						}
					}
					t[a++] = _;
				}
				break;
			case Z.MULTIPOLYGON:
				{
					let l = u[i] - u[i - 1];
					i++;
					let h = Array(l);
					for (let t = 0; t < l; t++) {
						let i = d[n] - d[n - 1];
						n++;
						let a, l = Array(i - 1), u = f[r] - f[r - 1];
						r++, m ? (a = Tr(g, o, u, !0), o += u * 2) : (a = wr(e.vertexBufferType, g, p, s, u, !0, c), s += u);
						for (let t = 0; t < l.length; t++) {
							let n = f[r] - f[r - 1];
							r++, m ? (l[t] = Tr(g, o, n, !0), o += n * 2) : (l[t] = wr(e.vertexBufferType, g, p, s, n, !0, c), s += n);
						}
						h[t] = [a].concat(l);
					}
					t[a++] = h.flat();
				}
				break;
			default: throw Error(`The specified geometry type (${_}) is currently not supported.`);
		}
	}
	return t;
}
function wr(e, t, n, r, i, a, o) {
	return e === Sr.MORTON ? Dr(t, n, r, i, a, o) : Er(t, n, r, i, a);
}
function Tr(e, t, n, r) {
	let i = Array(r ? n + 1 : n);
	for (let r = 0; r < n * 2; r += 2) {
		let n = e[t + r], a = e[t + r + 1];
		i[r / 2] = new Q(n, a);
	}
	return r && (i[i.length - 1] = i[0]), i;
}
function Er(e, t, n, r, i) {
	let a = Array(i ? r + 1 : r);
	for (let i = 0; i < r * 2; i += 2) {
		let r = t[n + i / 2] * 2, o = e[r], s = e[r + 1];
		a[i / 2] = new Q(o, s);
	}
	return i && (a[a.length - 1] = a[0]), a;
}
function Dr(e, t, n, r, i, a) {
	let o = Array(i ? r + 1 : r);
	for (let i = 0; i < r; i++) {
		let r = yr(e[t[n + i]], a.numBits, a.coordinateShift);
		o[i] = new Q(r.x, r.y);
	}
	return i && (o[o.length - 1] = o[0]), o;
}
// node_modules/@maplibre/mlt/dist/vector/geometry/geometryVector.js
var Or = class {
	constructor(e, t, n, r, i) {
		this._vertexBufferType = e, this._topologyVector = t, this._vertexOffsets = n, this._vertexBuffer = r, this._mortonSettings = i;
	}
	get vertexBufferType() {
		return this._vertexBufferType;
	}
	get topologyVector() {
		return this._topologyVector;
	}
	get vertexOffsets() {
		return this._vertexOffsets;
	}
	get vertexBuffer() {
		return this._vertexBuffer;
	}
	getSimpleEncodedVertex(e) {
		let t = this.vertexOffsets ? this.vertexOffsets[e] * 2 : e * 2;
		return [this.vertexBuffer[t], this.vertexBuffer[t + 1]];
	}
	getVertex(e) {
		if (this.vertexOffsets && this.mortonSettings) {
			let t = this.vertexOffsets[e], n = yr(this.vertexBuffer[t], this.mortonSettings.numBits, this.mortonSettings.coordinateShift);
			return [n.x, n.y];
		}
		let t = this.vertexOffsets ? this.vertexOffsets[e] * 2 : e * 2;
		return [this.vertexBuffer[t], this.vertexBuffer[t + 1]];
	}
	getGeometries() {
		return Cr(this);
	}
	get mortonSettings() {
		return this._mortonSettings;
	}
};
// node_modules/@maplibre/mlt/dist/vector/geometry/constGeometryVector.js
function kr(e, t, n, r, i) {
	return new jr(e, t, Sr.VEC_2, n, r, i);
}
function Ar(e, t, n, r, i, a) {
	return new jr(e, t, Sr.MORTON, n, r, i, a);
}
var jr = class extends Or {
	constructor(e, t, n, r, i, a, o) {
		super(n, r, i, a, o), this._numGeometries = e, this._geometryType = t;
	}
	geometryType(e) {
		return this._geometryType;
	}
	get numGeometries() {
		return this._numGeometries;
	}
	containsPolygonGeometry() {
		return this._geometryType === Z.POLYGON || this._geometryType === Z.MULTIPOLYGON;
	}
	containsSingleGeometryType() {
		return !0;
	}
};
// node_modules/@maplibre/mlt/dist/vector/geometry/flatGeometryVector.js
function Mr(e, t, n, r) {
	return new Pr(Sr.VEC_2, e, t, n, r);
}
function Nr(e, t, n, r, i) {
	return new Pr(Sr.MORTON, e, t, n, r, i);
}
var Pr = class extends Or {
	constructor(e, t, n, r, i, a) {
		super(e, n, r, i, a), this._geometryTypes = t;
	}
	geometryType(e) {
		return this._geometryTypes[e];
	}
	get numGeometries() {
		return this._geometryTypes.length;
	}
	containsPolygonGeometry() {
		for (let e = 0; e < this.numGeometries; e++) if (this.geometryType(e) === Z.POLYGON || this.geometryType(e) === Z.MULTIPOLYGON) return !0;
		return !1;
	}
	containsSingleGeometryType() {
		return !1;
	}
}, Fr = class {
	constructor(e, t, n, r) {
		this._triangleOffsets = e, this._indexBuffer = t, this._vertexBuffer = n, this._topologyVector = r;
	}
	get triangleOffsets() {
		return this._triangleOffsets;
	}
	get indexBuffer() {
		return this._indexBuffer;
	}
	get vertexBuffer() {
		return this._vertexBuffer;
	}
	get topologyVector() {
		return this._topologyVector;
	}
	getGeometries() {
		if (!this._topologyVector) throw Error("Cannot convert GpuVector to coordinates without topology information");
		let e = new Uint32Array(this.numGeometries);
		for (let t = 0; t < this.numGeometries; t++) e[t] = this.geometryType(t);
		return Mr(e, this._topologyVector, void 0, this._vertexBuffer).getGeometries();
	}
	[Symbol.iterator]() {
		return null;
	}
};
// node_modules/@maplibre/mlt/dist/vector/geometry/constGpuVector.js
function Ir(e, t, n, r, i, a) {
	return new Lr(e, t, n, r, i, a);
}
var Lr = class extends Fr {
	constructor(e, t, n, r, i, a) {
		super(n, r, i, a), this._numGeometries = e, this._geometryType = t;
	}
	geometryType(e) {
		return this._geometryType;
	}
	get numGeometries() {
		return this._numGeometries;
	}
	containsSingleGeometryType() {
		return !0;
	}
};
// node_modules/@maplibre/mlt/dist/vector/geometry/flatGpuVector.js
function Rr(e, t, n, r, i) {
	return new zr(e, t, n, r, i);
}
var zr = class extends Fr {
	constructor(e, t, n, r, i) {
		super(t, n, r, i), this._geometryTypes = e;
	}
	geometryType(e) {
		return this._geometryTypes[e];
	}
	get numGeometries() {
		return this._geometryTypes.length;
	}
	containsSingleGeometryType() {
		return !1;
	}
};
// node_modules/@maplibre/mlt/dist/decoding/geometryDecoder.js
function Br(e, t, n, r, i) {
	let a = q(e, n), o = mr(a, r, e, n), s, c, l, u;
	if (o === J.CONST) {
		let o = $n(e, n, a), d, f, p, m;
		for (let r = 0; r < t - 1; r++) {
			let t = q(e, n);
			switch (t.physicalStreamType) {
				case W.LENGTH:
					switch (t.logicalStreamType.lengthType) {
						case K.GEOMETRIES:
							d = Yn(e, n, t);
							break;
						case K.PARTS:
							f = Yn(e, n, t);
							break;
						case K.RINGS:
							p = Yn(e, n, t);
							break;
						case K.TRIANGLES: m = Yn(e, n, t);
					}
					break;
				case W.OFFSET:
					switch (t.logicalStreamType.offsetType) {
						case Tn.VERTEX:
							s = X(e, n, t);
							break;
						case Tn.INDEX: u = X(e, n, t);
					}
					break;
				case W.DATA: if (G.VERTEX === t.logicalStreamType.dictionaryType) c = Jn(e, n, t, i);
				else {
					let r = t;
					l = {
						numBits: r.numBits,
						coordinateShift: r.coordinateShift
					}, c = X(e, n, t, i);
				}
			}
		}
		return u ? d !== void 0 || f !== void 0 ? Ir(r, o, m, u, c, {
			geometryOffsets: d,
			partOffsets: f,
			ringOffsets: p
		}) : Ir(r, o, m, u, c) : l === void 0 ? kr(r, o, {
			geometryOffsets: d,
			partOffsets: f,
			ringOffsets: p
		}, s, c) : Ar(r, o, {
			geometryOffsets: d,
			partOffsets: f,
			ringOffsets: p
		}, s, c, l);
	}
	let d = X(e, n, a), f, p, m, h;
	for (let r = 0; r < t - 1; r++) {
		let t = q(e, n);
		switch (t.physicalStreamType) {
			case W.LENGTH:
				switch (t.logicalStreamType.lengthType) {
					case K.GEOMETRIES:
						f = X(e, n, t);
						break;
					case K.PARTS:
						p = X(e, n, t);
						break;
					case K.RINGS:
						m = X(e, n, t);
						break;
					case K.TRIANGLES: h = Yn(e, n, t);
				}
				break;
			case W.OFFSET:
				switch (t.logicalStreamType.offsetType) {
					case Tn.VERTEX:
						s = X(e, n, t);
						break;
					case Tn.INDEX: u = X(e, n, t);
				}
				break;
			case W.DATA: if (G.VERTEX === t.logicalStreamType.dictionaryType) c = Jn(e, n, t, i);
			else {
				let r = t;
				l = {
					numBits: r.numBits,
					coordinateShift: r.coordinateShift
				}, c = X(e, n, t, i);
			}
		}
	}
	let g, _, v;
	return f ? (g = Vr(d, f, 2), p && m ? (_ = Hr(d, g, p, !1), v = Wr(d, g, _, m)) : p && (_ = Ur(d, g, p))) : p && m ? (_ = Vr(d, p, 1), v = Hr(d, _, m, !0)) : p && (_ = Vr(d, p, 0)), u && !_ ? Rr(d, h, u, c) : u ? Rr(d, h, u, c, {
		geometryOffsets: g,
		partOffsets: _,
		ringOffsets: v
	}) : l === void 0 ? Mr(d, {
		geometryOffsets: g,
		partOffsets: _,
		ringOffsets: v
	}, s, c) : Nr(d, {
		geometryOffsets: g,
		partOffsets: _,
		ringOffsets: v
	}, s, c, l);
}
function Vr(e, t, n) {
	let r = new Uint32Array(e.length + 1), i = 0;
	r[0] = i;
	let a = 0;
	for (let o = 0; o < e.length; o++) i = r[o + 1] = i + (e[o] > n ? t[a++] : 1);
	return r;
}
function Hr(e, t, n, r) {
	let i = new Uint32Array(t[t.length - 1] + 1), a = 0;
	i[0] = a;
	let o = 1, s = 0;
	for (let c = 0; c < e.length; c++) {
		let l = e[c], u = t[c + 1] - t[c];
		if (l === 5 || l === 2 || r && (l === 4 || l === 1)) for (let e = 0; e < u; e++) a = i[o++] = a + n[s++];
		else for (let e = 0; e < u; e++) i[o++] = ++a;
	}
	return i;
}
function Ur(e, t, n) {
	let r = new Uint32Array(t[t.length - 1] + 1), i = 0;
	r[0] = i;
	let a = 1, o = 0;
	for (let s = 0; s < e.length; s++) {
		let c = e[s], l = t[s + 1] - t[s];
		if (c === 4 || c === 1) for (let e = 0; e < l; e++) i = r[a++] = i + n[o++];
		else for (let e = 0; e < l; e++) r[a++] = ++i;
	}
	return r;
}
function Wr(e, t, n, r) {
	let i = new Uint32Array(n[n.length - 1] + 1), a = 0;
	i[0] = a;
	let o = 1, s = 1, c = 0;
	for (let l = 0; l < e.length; l++) {
		let u = e[l], d = t[l + 1] - t[l];
		if (u !== 0 && u !== 3) for (let e = 0; e < d; e++) {
			let e = n[o] - n[o - 1];
			o++;
			for (let t = 0; t < e; t++) a = i[s++] = a + r[c++];
		}
		else for (let e = 0; e < d; e++) i[s++] = ++a, o++;
	}
	return i;
}
// node_modules/@maplibre/mlt/dist/vector/flat/booleanFlatVector.js
var Gr = class extends Me {
	constructor(e, t, n) {
		super(e, t.getBuffer(), n), this.dataVector = t;
	}
	getValueFromBuffer(e) {
		return this.dataVector.get(e);
	}
}, Kr = class extends Ne {
	getValueFromBuffer(e) {
		return this.dataBuffer[e];
	}
}, qr = class extends Me {
	constructor(e, t, n, r) {
		super(e, r ? BigInt64Array.of(t) : BigUint64Array.of(t), n);
	}
	getValueFromBuffer(e) {
		return this.dataBuffer[0];
	}
}, Jr = class extends Me {
	constructor(e, t, n, r) {
		super(e, n, r), this.offsetBuffer = t;
	}
}, Yr = class extends Jr {
	constructor(e, t, n, r) {
		super(e, t, n, r ?? t.length - 1);
	}
	getValueFromBuffer(e) {
		let t = this.offsetBuffer[e], n = this.offsetBuffer[e + 1];
		return Kn(this.dataBuffer, t, n);
	}
}, Xr = class extends Jr {
	constructor(e, t, n, r, i) {
		super(e, n, r, i ?? t.length), this.indexBuffer = t, this.indexBuffer = t;
	}
	getValueFromBuffer(e) {
		let t = this.indexBuffer[e], n = this.offsetBuffer[t], r = this.offsetBuffer[t + 1];
		return Kn(this.dataBuffer, n, r);
	}
};
// node_modules/@maplibre/mlt/dist/decoding/fsstDecoder.js
function Zr(e, t) {
	let n = 0;
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		i === 255 ? (n++, r++) : n += e[i];
	}
	return n;
}
function Qr(e, t, n) {
	let r = new Uint32Array(t.length);
	for (let e = 1; e < t.length; e++) r[e] = r[e - 1] + t[e - 1];
	let i = new Uint8Array(Zr(t, n)), a = 0;
	for (let o = 0; o < n.length; o++) {
		let s = n[o];
		if (s === 255) o++, i[a++] = n[o];
		else {
			let n = t[s], o = r[s];
			for (; n-- > 0;) i[a++] = e[o++];
		}
	}
	return i;
}
// node_modules/@maplibre/mlt/dist/vector/fsst-dictionary/stringFsstDictionaryVector.js
var $r = class extends Jr {
	constructor(e, t, n, r, i, a, o, s) {
		super(e, n, r, o ?? t.length), this.indexBuffer = t, this.symbolOffsetBuffer = i, this.symbolTableBuffer = a, this.sharedDictionaryCache = s;
	}
	getValueFromBuffer(e) {
		this.decodedDictionary ?? (this.decodedDictionary = this.sharedDictionaryCache?.decodedDictionary, this.decodedDictionary ?? (this.decodedDictionary = this.decodeDictionary(), this.sharedDictionaryCache && (this.sharedDictionaryCache.decodedDictionary = this.decodedDictionary)));
		let t = this.indexBuffer[e], n = this.offsetBuffer[t], r = this.offsetBuffer[t + 1];
		return Kn(this.decodedDictionary, n, r);
	}
	decodeDictionary() {
		return this.symbolLengthBuffer ??= this.offsetToLengthBuffer(this.symbolOffsetBuffer), Qr(this.symbolTableBuffer, this.symbolLengthBuffer, this.dataBuffer);
	}
	offsetToLengthBuffer(e) {
		let t = new Uint32Array(e.length - 1), n = e[0];
		for (let r = 1; r < e.length; r++) {
			let i = e[r];
			t[r - 1] = i - n, n = i;
		}
		return t;
	}
};
// node_modules/@maplibre/mlt/dist/decoding/stringDecoder.js
function ei(e, t, n, r, i) {
	let a, o, s, c, l, u = i, d, f;
	for (let e = 0; e < r; e++) {
		let e = q(t, n);
		switch (e.physicalStreamType) {
			case W.PRESENT: {
				let r = new Y(Rn(t, e.numValues, e.byteLength, n), e.numValues);
				u = i ?? r;
				break;
			}
			case W.OFFSET:
				o = X(t, n, e, void 0, u);
				break;
			case W.LENGTH: {
				let r = Yn(t, n, e);
				K.DICTIONARY === e.logicalStreamType.lengthType ? a = r : K.SYMBOL === e.logicalStreamType.lengthType ? c = r : d = r;
				break;
			}
			case W.DATA: {
				let r = t.subarray(n.get(), n.get() + e.byteLength);
				n.add(e.byteLength);
				let i = e.logicalStreamType.dictionaryType;
				G.FSST === i ? l = r : G.SINGLE === i || G.SHARED === i ? s = r : G.NONE === i && (f = r);
				break;
			}
		}
	}
	return ti(e, l, o, a, s, c, u) ?? ni(e, s, o, a, u) ?? ri(e, d, f, o, u);
}
function ti(e, t, n, r, i, a, o) {
	if (t) {
		if (!n || !r || !i || !a) throw Error(`Incomplete FSST dictionary string column "${e}"`);
		return new $r(e, n, r, i, a, t, o);
	}
}
function ni(e, t, n, r, i) {
	if (t) {
		if (!n || !r) throw Error(`Incomplete dictionary string column "${e}"`);
		return i ? new Xr(e, n, r, t, i) : new Xr(e, n, r, t);
	}
}
function ri(e, t, n, r, i) {
	if (t && n) {
		if (r) return i ? new Xr(e, r, t, n, i) : new Xr(e, r, t, n);
		if (i && i.size() !== t.length - 1) {
			let r = new Uint32Array(i.size()), a = 0;
			for (let e = 0; e < i.size(); e++) i.get(e) ? r[e] = a++ : r[e] = 0;
			return new Xr(e, r, t, n, i);
		}
		return i ? new Yr(e, t, n, i) : new Yr(e, t, n);
	}
}
function ii(e, t, n, r) {
	let i, a, o, s, c = !1;
	for (; !c;) {
		let n = q(e, t);
		switch (n.physicalStreamType) {
			case W.LENGTH:
				K.DICTIONARY === n.logicalStreamType.lengthType ? i = Yn(e, t, n) : o = Yn(e, t, n);
				break;
			case W.DATA: G.SINGLE === n.logicalStreamType.dictionaryType || G.SHARED === n.logicalStreamType.dictionaryType ? (a = e.subarray(t.get(), t.get() + n.byteLength), c = !0) : s = e.subarray(t.get(), t.get() + n.byteLength), t.add(n.byteLength);
		}
	}
	if (n.type !== "complexType") throw Error(`Shared dictionary column ${n.name} must be a complex (struct) column.`);
	if (!i || !a) throw Error(`Incomplete shared dictionary for column "${n.name}"`);
	let l = n.complexType.children, u = [], d = s ? {} : void 0, f = 0;
	for (let c of l) {
		let l = V(e, t, 1)[0];
		if (l === 0) continue;
		let p = c.name ? `${n.name}${c.name}` : n.name;
		if (r && !r.has(p)) {
			Ln(l, e, t);
			continue;
		}
		if (c.type !== "scalarField" || c.scalarField.physicalType !== R.STRING) throw Error("Currently only scalar string fields are implemented for a struct.");
		if (l > 1 && !c.nullable || l === 1 && c.nullable) throw Error(`The number of streams for the child field ${c.name} does not match its nullability. nullibilty: ${c.nullable}, numStreams: ${l}`);
		let m;
		if (c.nullable) {
			let n = q(e, t);
			m = new Y(Rn(e, n.numValues, n.byteLength, t), n.numValues);
		}
		let h = X(e, t, q(e, t), void 0, m);
		if (s) {
			if (!o) throw Error(`Incomplete shared FSST dictionary for column "${p}"`);
			u[f++] = new $r(p, h, i, a, o, s, m, d);
		} else u[f++] = new Xr(p, h, i, a, m);
	}
	return u;
}
// node_modules/@maplibre/mlt/dist/vector/flat/objectFlatVector.js
var ai = class extends Me {
	constructor(e, t, n) {
		super(e, /* @__PURE__ */ new Uint8Array(), n ?? t.length), this.values = t;
	}
	getValueFromBuffer(e) {
		return this.values[e];
	}
}, oi;
(function(e) {
	e[e.STRING = 1] = "STRING", e[e.INT32 = 2] = "INT32", e[e.UINT32 = 4] = "UINT32", e[e.INT64 = 8] = "INT64", e[e.UINT64 = 16] = "UINT64", e[e.FLOAT = 32] = "FLOAT", e[e.DOUBLE = 64] = "DOUBLE", e[e.PRESENCE = 128] = "PRESENCE";
})(oi ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/mapControlValue.js
var si;
(function(e) {
	e[e.FALSE = 0] = "FALSE", e[e.TRUE = 1] = "TRUE", e[e.START_MAP = 2] = "START_MAP", e[e.START_LIST = 3] = "START_LIST", e[e.COUNT = 4] = "COUNT";
})(si ||= {});
// node_modules/@maplibre/mlt/dist/decoding/mapPropertyDecoder.js
function ci(e, t, n, r) {
	let i = li(n);
	if (r === 0) return i.map((e) => new ai(e, []));
	let a = ui(e, t, r), o = (a.presentStream ? a.presentCount : a.lengthStream.length) / i.length, s = [], c = 0, l = 0;
	for (let e = 0; e < i.length; e++) {
		let t = hi(a, e, o, c, l);
		s.push(new ai(i[e], t.value, t.nullabilityBuffer)), c = t.countsEnd, l = t.valuesEnd;
	}
	return s;
}
function li(e) {
	let t = e.type === "complexType" ? e.complexType.children : void 0;
	return !t || t.length === 0 ? [e.name] : t.map((t) => e.name + (t.name ?? ""));
}
function ui(e, t, n) {
	let r = e[t.get()];
	t.add(1);
	let i = X(e, t, q(e, t)), a = n - 1, o = [];
	r & oi.STRING && (a -= di(e, t, o)), a -= fi(e, t, r, o), a -= pi(e, t, r, o);
	let s, c = 0;
	if (r & oi.PRESENCE) {
		let n = mi(e, t);
		s = n.value, c = n.count, a--;
	}
	let l = /* @__PURE__ */ new Uint32Array();
	if (a > 0 && (l = X(e, t, q(e, t)), a--), a !== 0) throw Error(`Unexpected number of remaining streams while decoding map column: ${a}`);
	return {
		lengthStream: i,
		dictionary: o,
		presentStream: s,
		presentCount: c,
		flattenedValues: l
	};
}
function di(e, t, n) {
	let r = e[t.get()];
	t.add(1);
	let i = ei("", e, t, r);
	if (i) for (let e = 0; e < i.size; e++) n.push(i.getValue(e));
	return r;
}
function fi(e, t, n, r) {
	let i = 0;
	return n & oi.INT32 ? (xi(r, Jn(e, t, q(e, t))), i++) : n & oi.INT64 && (xi(r, nr(e, t, q(e, t))), i++), n & oi.UINT32 ? (xi(r, X(e, t, q(e, t))), i++) : n & oi.UINT64 && (xi(r, rr(e, t, q(e, t))), i++), i;
}
function pi(e, t, n, r) {
	let i = 0;
	return n & oi.FLOAT && (xi(r, Bn(e, t, q(e, t).numValues)), i++), n & oi.DOUBLE && (xi(r, Vn(e, t, q(e, t).numValues)), i++), i;
}
function mi(e, t) {
	let n = q(e, t);
	if (n.physicalStreamType !== W.PRESENT) throw Error(`Expected PRESENT stream for map column but found: ${n.physicalStreamType}`);
	let r = n.numValues, i = t.get(), a = new Y(Rn(e, r, n.byteLength, t), r);
	return t.set(i + n.byteLength), {
		value: a,
		count: r
	};
}
function hi(e, t, n, r, i) {
	let { lengthStream: a, flattenedValues: o, presentStream: s, dictionary: c } = e, l = t * n, u = n, d;
	if (s) {
		d = new Y(new Uint8Array(Math.ceil(n / 8)), n), u = 0;
		for (let e = 0; e < n; e++) s.get(l + e) && (d.set(e, !0), u++);
	}
	let f = r + u;
	if (f > a.length) throw Error("Merged map counts underflow while decoding child streams");
	let p = Array(n), m = r, h = i;
	for (let e = 0; e < n; e++) {
		if (s && !s.get(l + e)) {
			p[e] = null;
			continue;
		}
		let t = h + a[m++];
		if (t > o.length) throw Error("Map value stream underflow while decoding feature payload");
		let n = gi(o, h, t, c);
		p[e] = n.value, h = n.nextIndex;
	}
	let g = 0;
	for (let e = r; e < f; e++) g += a[e];
	let _ = i + g;
	if (h !== _) throw Error("Unused flattened map values remain after decode");
	return {
		value: p,
		nullabilityBuffer: d,
		countsEnd: f,
		valuesEnd: _
	};
}
function gi(e, t, n, r) {
	return n - t === 1 || e[t] === si.START_LIST ? vi(e, t, n, r) : _i(e, t, n, r);
}
function _i(e, t, n, r) {
	let i = Object.create(null), a = t;
	for (; a < n;) {
		let t = bi(e[a++], r);
		if (typeof t != "string") throw Error(`Map key dictionary index does not resolve to a string: ${t}`);
		let o = vi(e, a, n, r);
		i[t] = o.value, a = o.nextIndex;
	}
	return {
		value: i,
		nextIndex: a
	};
}
function vi(e, t, n, r) {
	if (t >= n) throw Error("Unexpected end of map value stream");
	let i = e[t];
	if (i === si.FALSE) return {
		value: !1,
		nextIndex: t + 1
	};
	if (i === si.TRUE) return {
		value: !0,
		nextIndex: t + 1
	};
	if (i === si.START_MAP) {
		let i = yi(e, t, n);
		return {
			value: _i(e, t + 2, i, r).value,
			nextIndex: i
		};
	}
	if (i === si.START_LIST) {
		let i = yi(e, t, n), a = [], o = t + 2;
		for (; o < i;) {
			let t = vi(e, o, i, r);
			a.push(t.value), o = t.nextIndex;
		}
		return {
			value: a,
			nextIndex: i
		};
	}
	return {
		value: bi(i, r),
		nextIndex: t + 1
	};
}
function yi(e, t, n) {
	if (t + 1 >= n) throw Error("Missing length for nested map/list payload");
	let r = e[t + 1];
	if (r < 2) throw Error(`Invalid nested payload length: ${r}`);
	let i = t + r;
	if (i > n) throw Error("Nested payload exceeds containing payload bounds");
	return i;
}
function bi(e, t) {
	let n = e - si.COUNT;
	if (n < 0 || n >= t.length) throw Error(`Scalar dictionary index out of range: ${e}`);
	return t[n];
}
function xi(e, t) {
	for (let n of t) e.push(n);
}
// node_modules/@maplibre/mlt/dist/decoding/propertyDecoder.js
function Si(e, t, n, r, i, a) {
	return n.type === "scalarType" ? a && !a.has(n.name) ? (Ln(r, e, t), null) : Ci(r, e, t, i, n.scalarType, n) : n.complexType?.physicalType === Ve.MAP ? ci(e, t, n, r) : r === 0 ? null : ii(e, t, n, a);
}
function Ci(e, t, n, r, i, a) {
	let o;
	if (e === 0) return null;
	if (a.nullable) {
		let e = q(t, n), r = e.numValues, i = n.get(), a = Rn(t, r, e.byteLength, n);
		n.set(i + e.byteLength), o = new Y(a, e.numValues);
	}
	let s = o ?? r;
	switch (i.physicalType) {
		case R.UINT_32:
		case R.INT_32: return Oi(t, n, a, i, s);
		case R.STRING: {
			let r = a.nullable ? e - 1 : e;
			return ei(a.name, t, n, r, o) ?? null;
		}
		case R.BOOLEAN: return wi(t, n, a, r, s);
		case R.UINT_64:
		case R.INT_64: return Di(t, n, a, s, i);
		case R.FLOAT: return Ti(t, n, a, s);
		case R.DOUBLE: return Ei(t, n, a, s);
		default: throw Error(`The specified data type for the field is currently not supported: ${i}`);
	}
}
function wi(e, t, n, r, i) {
	let a = q(e, t), o = a.numValues, s = t.get(), c = ki(i) ? i : void 0, l = Rn(e, o, a.byteLength, t, c);
	t.set(s + a.byteLength);
	let u = new Y(l, o);
	return new Gr(n.name, u, i);
}
function Ti(e, t, n, r) {
	let i = q(e, t), a = ki(r) ? r : void 0, o = Bn(e, t, i.numValues, a);
	return new Kr(n.name, o, r);
}
function Ei(e, t, n, r) {
	let i = q(e, t), a = ki(r) ? r : void 0, o = Vn(e, t, i.numValues, a);
	return new Fe(n.name, o, r);
}
function Di(e, t, n, r, i) {
	let a = q(e, t), o = mr(a, r, e, t, "int64"), s = i.physicalType === R.INT_64;
	if (o === J.FLAT) {
		let i = ki(r) ? r : void 0, o = s ? nr(e, t, a, i) : rr(e, t, a, i);
		return new _r(n.name, o, r);
	}
	if (o === J.SEQUENCE) {
		let r = tr(e, t, a);
		return new vr(n.name, r[0], r[1], a.numRleValues, s);
	}
	let c = s ? or(e, t, a) : sr(e, t, a);
	return new qr(n.name, c, r, s);
}
function Oi(e, t, n, r, i) {
	let a = q(e, t), o = mr(a, i, e, t), s = r.physicalType === R.INT_32;
	if (o === J.FLAT) {
		let r = ki(i) ? i : void 0, o = s ? Jn(e, t, a, void 0, r) : X(e, t, a, void 0, r);
		return new Pe(n.name, o, i);
	}
	if (o === J.SEQUENCE) {
		let r = er(e, t, a);
		return new Le(n.name, r[0], r[1], a.numRleValues, s);
	}
	let c = s ? Qn(e, t, a) : $n(e, t, a);
	return new Re(n.name, c, i, s);
}
function ki(e) {
	return e instanceof Y;
}
// node_modules/@maplibre/mlt/dist/metadata/tileset/typeMap.js
var $ = {
	ID: 0,
	ID_NULLABLE: 1,
	ID_LONG: 2,
	GEOMETRY: 4,
	SCALAR_BASE: 10,
	STRUCT: 30,
	MAP: 31
};
function Ai(e) {
	switch (e) {
		case $.ID:
		case $.ID | $.ID_NULLABLE:
		case $.ID | $.ID_LONG:
		case $.ID | $.ID_LONG | $.ID_NULLABLE: return {
			nullable: (e & $.ID_NULLABLE) !== 0,
			columnScope: Be.FEATURE,
			type: "scalarType",
			scalarType: {
				longID: (e & $.ID_LONG) !== 0,
				type: "logicalType",
				logicalType: He.ID
			}
		};
		case $.GEOMETRY: return {
			nullable: !1,
			columnScope: Be.FEATURE,
			type: "complexType",
			complexType: {
				type: "physicalType",
				physicalType: Ve.GEOMETRY,
				children: []
			}
		};
		case $.STRUCT: return {
			nullable: !1,
			columnScope: Be.FEATURE,
			type: "complexType",
			complexType: {
				type: "physicalType",
				physicalType: Ve.STRUCT,
				children: []
			}
		};
		case $.MAP: return {
			nullable: !0,
			columnScope: Be.FEATURE,
			type: "complexType",
			complexType: {
				type: "physicalType",
				physicalType: Ve.MAP,
				children: []
			}
		};
		default: return Ii(e);
	}
}
function ji(e) {
	return e >= $.SCALAR_BASE;
}
function Mi(e) {
	return e === $.STRUCT || e === $.MAP;
}
function Ni(e) {
	if (e.type === "scalarType") {
		let t = e.scalarType;
		if (t.type === "physicalType") switch (t.physicalType) {
			case R.BOOLEAN:
			case R.INT_8:
			case R.UINT_8:
			case R.INT_32:
			case R.UINT_32:
			case R.INT_64:
			case R.UINT_64:
			case R.FLOAT:
			case R.DOUBLE: return !1;
			case R.STRING: return !0;
			default: return !1;
		}
		if (t.type === "logicalType") return !1;
	} else if (e.type === "complexType") {
		let t = e.complexType;
		if (t.type === "physicalType") switch (t.physicalType) {
			case Ve.GEOMETRY:
			case Ve.STRUCT:
			case Ve.MAP: return !0;
			default: return !1;
		}
	}
	return console.warn("Unexpected column type in hasStreamCount", e), !1;
}
function Pi(e) {
	return e.type === "scalarType" && e.scalarType?.type === "logicalType" && e.scalarType.logicalType === He.ID;
}
function Fi(e) {
	return e.type === "complexType" && e.complexType?.type === "physicalType" && e.complexType.physicalType === Ve.GEOMETRY;
}
function Ii(e) {
	let t;
	switch (e) {
		case 10:
		case 11:
			t = R.BOOLEAN;
			break;
		case 12:
		case 13:
			t = R.INT_8;
			break;
		case 14:
		case 15:
			t = R.UINT_8;
			break;
		case 16:
		case 17:
			t = R.INT_32;
			break;
		case 18:
		case 19:
			t = R.UINT_32;
			break;
		case 20:
		case 21:
			t = R.INT_64;
			break;
		case 22:
		case 23:
			t = R.UINT_64;
			break;
		case 24:
		case 25:
			t = R.FLOAT;
			break;
		case 26:
		case 27:
			t = R.DOUBLE;
			break;
		case 28:
		case 29:
			t = R.STRING;
			break;
		default: return null;
	}
	return {
		nullable: !!(e & 1),
		columnScope: Be.FEATURE,
		type: "scalarType",
		scalarType: {
			longID: !1,
			type: "physicalType",
			physicalType: t
		}
	};
}
// node_modules/@maplibre/mlt/dist/metadata/tileset/embeddedTilesetMetadataDecoder.js
var Li = new TextDecoder("utf-8", { ignoreBOM: !0 }), Ri = "0-3(ID), 4(GEOMETRY), 10-29(scalars), 30(STRUCT), 31(MAP)", zi = "10-29(scalars), 30(STRUCT), 31(MAP)";
function Bi(e, t) {
	let n = V(e, t, 1)[0];
	if (n === 0) return "";
	let r = t.get(), i = r + n, a = e.subarray(r, i);
	return t.add(n), Li.decode(a);
}
function Vi(e) {
	let t = e.name, n = e.nullable;
	return e.type === "scalarType" ? {
		type: "scalarField",
		scalarField: e.scalarType,
		name: t,
		nullable: n
	} : {
		type: "complexField",
		complexField: e.complexType,
		name: t,
		nullable: n
	};
}
function Hi(e, t) {
	let n = V(e, t, 1)[0] >>> 0, r = n >= $.SCALAR_BASE ? Ai(n) : null;
	if (!r) throw Error(`Unsupported field type code ${n}. Supported: ${zi}`);
	let i = {
		...r,
		name: Bi(e, t)
	};
	if (i.type === "complexType" && Mi(n)) {
		let n = i.complexType, r = V(e, t, 1)[0] >>> 0;
		n.children = Array(r);
		for (let i = 0; i < r; i++) n.children[i] = Hi(e, t);
	}
	return Vi(i);
}
function Ui(e, t) {
	let n = V(e, t, 1)[0] >>> 0, r = Ai(n);
	if (!r) throw Error(`Unsupported column type code ${n}. Supported: ${Ri}`);
	let i;
	if (ji(n)) i = Bi(e, t);
	else if (n < $.GEOMETRY) i = "id";
	else if (n === $.GEOMETRY) i = "geometry";
	else throw Error(`Unsupported column type code ${n}. Supported: ${Ri}`);
	let a = {
		...r,
		name: i
	};
	if (a.type === "complexType" && Mi(n)) {
		let n = V(e, t, 1)[0] >>> 0, r = a.complexType;
		r.children = Array(n);
		for (let i = 0; i < n; i++) r.children[i] = Hi(e, t);
	}
	return a;
}
function Wi(e, t) {
	let n = {};
	n.featureTables = [];
	let r = {};
	if (r.name = Bi(e, t), r.name.length === 0) throw Error("Missing layer name");
	let i = V(e, t, 1)[0] >>> 0, a = V(e, t, 1)[0] >>> 0;
	r.columns = Array(a);
	for (let n = 0; n < a; n++) r.columns[n] = Ui(e, t);
	return n.featureTables.push(r), [n, i];
}
// node_modules/@maplibre/mlt/dist/mltDecoder.js
function Gi(e, t, n = !0) {
	let r = new Ue(0), i = [];
	for (; r.get() < e.length;) {
		let a = V(e, r, 1)[0] >>> 0, o = r.get() + a;
		if (o > e.length) throw Error(`Block overruns tile: ${o} > ${e.length}`);
		let s = V(e, r, 1)[0] >>> 0;
		if (s !== 1 && s !== 2) {
			r.set(o);
			continue;
		}
		let [c, l] = Wi(e, r), u = c.featureTables[0], d = null, f = null, p = [], m = 0;
		for (let i of u.columns) {
			let a = i.name;
			if (Pi(i)) {
				let t = null;
				if (i.nullable) {
					let n = q(e, r), i = r.get(), a = Rn(e, n.numValues, n.byteLength, r);
					r.set(i + n.byteLength), t = new Y(a, n.numValues);
				}
				let o = q(e, r);
				m = t ? t.size() : o.decompressedCount, d = Ki(e, i, r, a, o, t ?? m, n);
			} else if (Fi(i)) {
				let n = V(e, r, 1)[0];
				if (m === 0) {
					let t = r.get();
					m = q(e, r).decompressedCount, r.set(t);
				}
				t && (t.scale = t.extent / l), f = Br(e, n, r, m, t);
			} else {
				let t = Ni(i) ? V(e, r, 1)[0] : 1;
				if (t === 0) continue;
				let n = Si(e, r, i, t, m, void 0);
				if (n) {
					if (Array.isArray(n)) for (let e of n) p.push(e);
					else p.push(n);
				}
			}
		}
		let h = new ze(u.name, f, d, p, l);
		i.push(h), r.set(o);
	}
	return i;
}
function Ki(e, t, n, r, i, a, o = !1) {
	let s = t.scalarType?.longID ? R.UINT_64 : R.UINT_32, c = typeof a == "number" ? void 0 : a, l = mr(i, a, e, n, s === R.UINT_64 ? "int64" : "int32");
	if (s === R.UINT_32) switch (l) {
		case J.FLAT: return new Pe(r, X(e, n, i, void 0, c), a);
		case J.SEQUENCE: {
			let t = er(e, n, i);
			return new Le(r, t[0], t[1], i.numRleValues, !1);
		}
		case J.CONST: return new Re(r, $n(e, n, i), a, !1);
	}
	switch (l) {
		case J.FLAT: return o ? new Fe(r, ir(e, n, i, c), a) : new _r(r, rr(e, n, i, c), a);
		case J.SEQUENCE: {
			let t = tr(e, n, i);
			return new vr(r, t[0], t[1], i.numRleValues, !1);
		}
		case J.CONST: return new qr(r, sr(e, n, i), a, !1);
	}
	throw Error("Vector type not supported for id column.");
}
new TextEncoder();
// node_modules/@maplibre/mlt/dist/encoding/fastPforEncoder.js
var qi = Ye(Ke);
qi / 32 * 4, 3 * qi / 256 + qi | 0, BigInt(2 ** 53 - 1);
// node_modules/@mapbox/vector-tile/index.js
var Ji = class {
	constructor(e, t, n, r, i) {
		for (this.properties = Object.create(null), this.extent = n, this.type = 0, this.id = void 0, this._pbf = e, this._geometry = -1, this._keys = r, this._values = i; e.pos < t;) {
			let t = e.readVarint();
			if (t === 8) this.id = e.readVarint();
			else if (t === 18) {
				let t = e.readVarint() + e.pos;
				for (; e.pos < t;) {
					let t = r[e.readVarint()], n = i[e.readVarint()];
					this.properties[t] = n;
				}
			} else t === 24 ? this.type = e.readVarint() : (t === 34 && (this._geometry = e.pos), e.skip(t));
		}
	}
	loadGeometry() {
		if (this._geometry < 0) throw Error("feature has no geometry");
		let e = this._pbf;
		e.pos = this._geometry;
		let t = e.readVarint() + e.pos, n = [], r, i = 1, a = 0, o = 0, s = 0;
		for (; e.pos < t;) {
			if (a <= 0) {
				let t = e.readVarint();
				if (i = t & 7, a = t >> 3, a === 0) continue;
			}
			if (a--, i === 1) o += e.readSVarint(), s += e.readSVarint(), r && n.push(r), r = [new Q(o, s)];
			else if (i === 2) o += e.readSVarint(), s += e.readSVarint(), r && r.push(new Q(o, s));
			else if (i === 7) r && r.push(r[0].clone());
			else throw Error(`unknown command ${i}`);
		}
		return r && n.push(r), n;
	}
	bbox() {
		if (this._geometry < 0) throw Error("feature has no geometry");
		let e = this._pbf;
		e.pos = this._geometry;
		let t = e.readVarint() + e.pos, n = 1, r = 0, i = 0, a = 0, o = 1e400, s = -1e400, c = 1e400, l = -1e400;
		for (; e.pos < t;) {
			if (r <= 0) {
				let t = e.readVarint();
				if (n = t & 7, r = t >> 3, r === 0) continue;
			}
			if (r--, n === 1 || n === 2) i += e.readSVarint(), a += e.readSVarint(), i < o && (o = i), i > s && (s = i), a < c && (c = a), a > l && (l = a);
			else if (n !== 7) throw Error(`unknown command ${n}`);
		}
		return [
			o,
			c,
			s,
			l
		];
	}
	toGeoJSON(e, t, n) {
		let r = this.extent * 2 ** n, i = this.extent * e, a = this.extent * t, o = this.loadGeometry();
		function s(e) {
			return [(e.x + i) * 360 / r - 180, 360 / Math.PI * Math.atan(Math.exp((1 - (e.y + a) * 2 / r) * Math.PI)) - 90];
		}
		function c(e) {
			return e.map(s);
		}
		let l;
		if (this.type === 1) {
			let e = [];
			for (let t of o) e.push(t[0]);
			let t = c(e);
			l = e.length === 1 ? {
				type: "Point",
				coordinates: t[0]
			} : {
				type: "MultiPoint",
				coordinates: t
			};
		} else if (this.type === 2) {
			let e = o.map(c);
			l = e.length === 1 ? {
				type: "LineString",
				coordinates: e[0]
			} : {
				type: "MultiLineString",
				coordinates: e
			};
		} else if (this.type === 3) {
			let e = Yi(o), t = [];
			for (let n of e) t.push(n.map(c));
			l = t.length === 1 ? {
				type: "Polygon",
				coordinates: t[0]
			} : {
				type: "MultiPolygon",
				coordinates: t
			};
		} else throw Error("unknown feature type");
		let u = {
			type: "Feature",
			geometry: l,
			properties: this.properties
		};
		return this.id != null && (u.id = this.id), u;
	}
};
Ji.types = [
	"Unknown",
	"Point",
	"LineString",
	"Polygon"
];
function Yi(e) {
	let t = e.length;
	if (t <= 1) return [e];
	let n = [], r, i;
	for (let a = 0; a < t; a++) {
		let t = Xi(e[a]);
		t !== 0 && (i === void 0 && (i = t < 0), i === t < 0 ? (r && n.push(r), r = [e[a]]) : r && r.push(e[a]));
	}
	return r && n.push(r), n;
}
function Xi(e) {
	let t = 0;
	for (let n = 0, r = e.length, i = r - 1, a, o; n < r; i = n++) a = e[n], o = e[i], t += (o.x - a.x) * (a.y + o.y);
	return t;
}
var Zi = class {
	constructor(e, t) {
		for (this.version = 1, this.name = "", this.extent = 4096, this.length = 0, this._pbf = e, this._keys = [], this._values = [], this._features = [], t === void 0 && (t = e.length); e.pos < t;) {
			let t = e.readVarint();
			t === 10 ? this.name = e.readString() : t === 18 ? (this._features.push(e.pos), e.skip(t)) : t === 26 ? this._keys.push(e.readString()) : t === 34 ? this._values.push(Qi(e)) : t === 40 ? this.extent = e.readVarint() : t === 120 ? this.version = e.readVarint() : e.skip(t);
		}
		this.length = this._features.length;
	}
	feature(e) {
		if (e < 0 || e >= this._features.length) throw Error("feature index out of bounds");
		this._pbf.pos = this._features[e];
		let t = this._pbf.readVarint() + this._pbf.pos;
		return new Ji(this._pbf, t, this.extent, this._keys, this._values);
	}
};
function Qi(e) {
	let t = null, n = e.readVarint() + e.pos;
	for (; e.pos < n;) {
		let n = e.readVarint();
		t = n === 10 ? e.readString() : n === 21 ? e.readFloat() : n === 25 ? e.readDouble() : n === 32 ? e.readVarint(!0) : n === 40 ? e.readVarint() : n === 48 ? e.readSVarint() : n === 56 ? e.readBoolean() : (e.skip(n), null);
	}
	if (t == null) throw Error("unknown feature value");
	return t;
}
var $i = class {
	constructor(e, t = e.length) {
		let n = Object.create(null);
		for (; e.pos < t;) {
			let t = e.readVarint();
			if (t === 26) {
				let t = new Zi(e, e.readVarint() + e.pos);
				t.length && (n[t.name] = t);
			} else e.skip(t);
		}
		this.layers = n;
	}
}, ea = 4294967296, ta = 1 / ea, na = 12, ra = 32, ia = new TextDecoder(), aa = 0, oa = 1, sa = 2, ca = 5, la = class {
	constructor(e) {
		this.buf = ArrayBuffer.isView(e) ? e : new Uint8Array(e), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.type = 0, this._valueStart = -1, this.length = this.buf.length;
	}
	readFields(e, t, n = this.length) {
		let r;
		for (; r = this.nextField(n);) e(r, t, this);
		return t;
	}
	readMessage(e, t) {
		return this.readFields(e, t, this.readVarint() + this.pos);
	}
	readFixed32() {
		let e = this.dataView.getUint32(this.pos, !0);
		return this.pos += 4, e;
	}
	readSFixed32() {
		let e = this.dataView.getInt32(this.pos, !0);
		return this.pos += 4, e;
	}
	readFixed64() {
		let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * ea;
		return this.pos += 8, e;
	}
	readSFixed64() {
		let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * ea;
		return this.pos += 8, e;
	}
	readFloat() {
		let e = this.dataView.getFloat32(this.pos, !0);
		return this.pos += 4, e;
	}
	readDouble() {
		let e = this.dataView.getFloat64(this.pos, !0);
		return this.pos += 8, e;
	}
	readVarint(e) {
		let t = this.buf, n = t[this.pos++];
		if (n < 128) return n;
		let r = n & 127, i;
		return i = t[this.pos++], r |= (i & 127) << 7, i < 128 || (i = t[this.pos++], r |= (i & 127) << 14, i < 128) || (i = t[this.pos++], r |= (i & 127) << 21, i < 128) ? r : (i = t[this.pos], r |= (i & 15) << 28, da(r, e, this));
	}
	readSVarint() {
		let e = this.readVarint();
		return e < 4294967296 ? e >>> 1 ^ -(e & 1) : e % 2 == 1 ? (e + 1) / -2 : e / 2;
	}
	readBoolean() {
		return !!this.readVarint();
	}
	readString() {
		let e = this.readVarint() + this.pos, t = this.pos;
		return this.pos = e, e - t >= (this.buf[t] < 128 ? na : ra) ? ia.decode(this.buf.subarray(t, e)) : Ea(this.buf, t, e);
	}
	readBytes() {
		let e = this.readVarint() + this.pos, t = this.buf.subarray(this.pos, e);
		return this.pos = e, t;
	}
	readPackedVarint(e = [], t) {
		let n = this.readPackedEnd(), r = this.buf, i = this.pos;
		for (; i < n;) {
			let n = r[i];
			if (n < 128) {
				e.push(n), i++;
				continue;
			}
			let a = r[i + 1];
			a < 128 ? (e.push(n & 127 | a << 7), i += 2) : (this.pos = i, e.push(this.readVarint(t)), i = this.pos);
		}
		return this.pos = i, e;
	}
	readPackedSVarint(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readSVarint());
		return e;
	}
	readPackedBoolean(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readBoolean());
		return e;
	}
	readPackedFloat(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readFloat());
		return e;
	}
	readPackedDouble(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readDouble());
		return e;
	}
	readPackedFixed32(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readFixed32());
		return e;
	}
	readPackedSFixed32(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readSFixed32());
		return e;
	}
	readPackedFixed64(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readFixed64());
		return e;
	}
	readPackedSFixed64(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readSFixed64());
		return e;
	}
	readPackedEnd() {
		return this.type === sa ? this.readVarint() + this.pos : this.pos + 1;
	}
	nextField(e = this.length) {
		if (this.pos === this._valueStart && this.skip(this.type), this.pos >= e) return 0;
		let t = this.readVarint();
		return this.type = t & 7, this._valueStart = this.pos, t >>> 3;
	}
	skip(e) {
		let t = e & 7;
		if (t === aa) for (; this.buf[this.pos++] > 127;);
		else if (t === sa) this.pos = this.readVarint() + this.pos;
		else if (t === ca) this.pos += 4;
		else if (t === oa) this.pos += 8;
		else throw Error(`Unimplemented type: ${t}`);
	}
}, ua = class {
	constructor(e = /* @__PURE__ */ new Uint8Array(16)) {
		this.buf = ArrayBuffer.isView(e) ? e : new Uint8Array(e), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.length = this.buf.length;
	}
	writeTag(e, t) {
		this.writeVarint(e << 3 | t);
	}
	realloc(e) {
		let t = this.length || 16;
		for (; t < this.pos + e;) t *= 2;
		if (t !== this.length) {
			let e = new Uint8Array(t);
			e.set(this.buf), this.buf = e, this.dataView = new DataView(e.buffer), this.length = t;
		}
	}
	finish() {
		return this.length = this.pos, this.pos = 0, this.buf.subarray(0, this.length);
	}
	writeFixed32(e) {
		this.realloc(4), this.dataView.setInt32(this.pos, e, !0), this.pos += 4;
	}
	writeSFixed32(e) {
		this.realloc(4), this.dataView.setInt32(this.pos, e, !0), this.pos += 4;
	}
	writeFixed64(e) {
		this.realloc(8), this.dataView.setInt32(this.pos, e & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(e * ta), !0), this.pos += 8;
	}
	writeSFixed64(e) {
		this.realloc(8), this.dataView.setInt32(this.pos, e & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(e * ta), !0), this.pos += 8;
	}
	writeVarint(e) {
		if (e = +e || 0, e >= 0 && e < 128) this.pos >= this.length && this.realloc(1), this.buf[this.pos++] = e;
		else if (e > 0xfffffff || e < 0) pa(e, this);
		else {
			for (this.realloc(4); e > 127;) this.buf[this.pos++] = e & 127 | 128, e >>>= 7;
			this.buf[this.pos++] = e;
		}
	}
	writeSVarint(e) {
		this.writeVarint(e < 0 ? -e * 2 - 1 : e * 2);
	}
	writeBoolean(e) {
		this.writeVarint(+e);
	}
	writeString(e) {
		e = String(e), this.realloc(e.length * 4), this.pos++;
		let t = this.pos;
		this.pos = Da(this.buf, e, this.pos);
		let n = this.pos - t;
		n >= 128 && ga(t, n, this), this.pos = t - 1, this.writeVarint(n), this.pos += n;
	}
	writeFloat(e) {
		this.realloc(4), this.dataView.setFloat32(this.pos, e, !0), this.pos += 4;
	}
	writeDouble(e) {
		this.realloc(8), this.dataView.setFloat64(this.pos, e, !0), this.pos += 8;
	}
	writeBytes(e) {
		let t = e.length;
		this.writeVarint(t), this.realloc(t), this.buf.set(e, this.pos), this.pos += t;
	}
	writeRawMessage(e, t) {
		this.pos++;
		let n = this.pos;
		e(t, this);
		let r = this.pos - n;
		r >= 128 && ga(n, r, this), this.pos = n - 1, this.writeVarint(r), this.pos += r;
	}
	writeMessage(e, t, n) {
		this.writeTag(e, sa), this.writeRawMessage(t, n);
	}
	writePackedVarint(e, t) {
		t.length && this.writeMessage(e, _a, t);
	}
	writePackedSVarint(e, t) {
		t.length && this.writeMessage(e, va, t);
	}
	writePackedBoolean(e, t) {
		t.length && this.writeMessage(e, xa, t);
	}
	writePackedFloat(e, t) {
		t.length && this.writeMessage(e, ya, t);
	}
	writePackedDouble(e, t) {
		t.length && this.writeMessage(e, ba, t);
	}
	writePackedFixed32(e, t) {
		t.length && this.writeMessage(e, Sa, t);
	}
	writePackedSFixed32(e, t) {
		t.length && this.writeMessage(e, Ca, t);
	}
	writePackedFixed64(e, t) {
		t.length && this.writeMessage(e, wa, t);
	}
	writePackedSFixed64(e, t) {
		t.length && this.writeMessage(e, Ta, t);
	}
	writeBytesField(e, t) {
		this.writeTag(e, sa), this.writeBytes(t);
	}
	writeFixed32Field(e, t) {
		this.writeTag(e, ca), this.writeFixed32(t);
	}
	writeSFixed32Field(e, t) {
		this.writeTag(e, ca), this.writeSFixed32(t);
	}
	writeFixed64Field(e, t) {
		this.writeTag(e, oa), this.writeFixed64(t);
	}
	writeSFixed64Field(e, t) {
		this.writeTag(e, oa), this.writeSFixed64(t);
	}
	writeVarintField(e, t) {
		this.writeTag(e, aa), this.writeVarint(t);
	}
	writeSVarintField(e, t) {
		this.writeTag(e, aa), this.writeSVarint(t);
	}
	writeStringField(e, t) {
		this.writeTag(e, sa), this.writeString(t);
	}
	writeFloatField(e, t) {
		this.writeTag(e, ca), this.writeFloat(t);
	}
	writeDoubleField(e, t) {
		this.writeTag(e, oa), this.writeDouble(t);
	}
	writeBooleanField(e, t) {
		this.writeVarintField(e, +t);
	}
};
function da(e, t, n) {
	let r = n.buf, i, a;
	if (a = r[n.pos++], i = (a & 112) >> 4, a < 128 || (a = r[n.pos++], i |= (a & 127) << 3, a < 128) || (a = r[n.pos++], i |= (a & 127) << 10, a < 128) || (a = r[n.pos++], i |= (a & 127) << 17, a < 128) || (a = r[n.pos++], i |= (a & 127) << 24, a < 128) || (a = r[n.pos++], i |= (a & 1) << 31, a < 128)) return fa(e, i, t);
	throw Error("Expected varint not more than 10 bytes");
}
function fa(e, t, n) {
	return n ? t * 4294967296 + (e >>> 0) : (t >>> 0) * 4294967296 + (e >>> 0);
}
function pa(e, t) {
	let n, r;
	if (e >= 0 ? (n = e % 4294967296 | 0, r = e / 4294967296 | 0) : (n = ~(-e % 4294967296), r = ~(-e / 4294967296), n ^ 0xffffffff ? n = n + 1 | 0 : (n = 0, r = r + 1 | 0)), e >= 0x10000000000000000 || e < -0x10000000000000000) throw Error("Given varint doesn't fit into 10 bytes");
	t.realloc(10), ma(n, r, t), ha(r, t);
}
function ma(e, t, n) {
	n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos] = e & 127;
}
function ha(e, t) {
	let n = (e & 7) << 4;
	t.buf[t.pos++] |= n | ((e >>>= 3) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127)))));
}
function ga(e, t, n) {
	let r = t <= 16383 ? 1 : t <= 2097151 ? 2 : t <= 0xfffffff ? 3 : 4;
	n.realloc(r), n.buf.copyWithin(e + r, e, n.pos);
}
function _a(e, t) {
	let n = e.length, r = t.buf, i = t.pos, a = t.length;
	for (let o = 0; o < n; o++) {
		let n = e[o];
		if (n < 0 || i + 10 > a) t.pos = i, t.writeVarint(n), r = t.buf, i = t.pos, a = t.length;
		else {
			for (; n > 127;) r[i++] = n % 128 | 128, n = Math.floor(n / 128);
			r[i++] = n;
		}
	}
	t.pos = i;
}
function va(e, t) {
	for (let n = 0; n < e.length; n++) t.writeSVarint(e[n]);
}
function ya(e, t) {
	for (let n = 0; n < e.length; n++) t.writeFloat(e[n]);
}
function ba(e, t) {
	for (let n = 0; n < e.length; n++) t.writeDouble(e[n]);
}
function xa(e, t) {
	for (let n = 0; n < e.length; n++) t.writeBoolean(e[n]);
}
function Sa(e, t) {
	for (let n = 0; n < e.length; n++) t.writeFixed32(e[n]);
}
function Ca(e, t) {
	for (let n = 0; n < e.length; n++) t.writeSFixed32(e[n]);
}
function wa(e, t) {
	for (let n = 0; n < e.length; n++) t.writeFixed64(e[n]);
}
function Ta(e, t) {
	for (let n = 0; n < e.length; n++) t.writeSFixed64(e[n]);
}
function Ea(e, t, n) {
	let r = "";
	for (let i = t; i < n; i++) {
		let a = e[i];
		if (a > 127) {
			let r = e[i + 1] ^ 128, o = e[i + 2] ^ 128;
			if (a >= 194 && a < 224 && r < 64 && i + 1 < n) a = (a & 31) << 6 | r, i++;
			else if ((a & 240) == 224 && r < 64 && o < 64 && i + 2 < n && (a = (a & 15) << 12 | r << 6 | o) >= 2048 && (a < 55296 || a > 57343)) i += 2;
			else return ia.decode(e.subarray(t, n));
		}
		r += String.fromCharCode(a);
	}
	return r;
}
function Da(e, t, n) {
	for (let r = 0; r < t.length; r++) {
		let i = t.charCodeAt(r);
		if (i >= 128) return Oa(e, t, n, r);
		e[n++] = i;
	}
	return n;
}
function Oa(e, t, n, r) {
	let i;
	for (let a; r < t.length; r++) {
		if (a = t.charCodeAt(r), a > 55295 && a < 57344) {
			if (i) {
				if (a < 56320) {
					e[n++] = 239, e[n++] = 191, e[n++] = 189, i = a;
					continue;
				}
				a = (i - 55296 << 10 | a - 56320) + 65536, i = null;
			} else {
				a > 56319 ? (e[n++] = 239, e[n++] = 191, e[n++] = 189) : i = a;
				continue;
			}
		} else i &&= (e[n++] = 239, e[n++] = 191, e[n++] = 189, null);
		a < 128 ? e[n++] = a : (a < 2048 ? e[n++] = a >> 6 | 192 : (a < 65536 ? e[n++] = a >> 12 | 224 : (e[n++] = a >> 18 | 240, e[n++] = a >> 12 & 63 | 128), e[n++] = a >> 6 & 63 | 128), e[n++] = a & 63 | 128);
	}
	return i && (e[n++] = 239, e[n++] = 191, e[n++] = 189), n;
}
// src/vendor/healpix.ts
var ka = Math.PI / 180, Aa = 180 / Math.PI, ja = 2 * Math.PI, Ma = [
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4
], Na = [
	1,
	3,
	5,
	7,
	0,
	2,
	4,
	6,
	1,
	3,
	5,
	7
], Pa = (e) => Math.sin(Math.max(-90, Math.min(90, e)) * ka), Fa = (e) => Math.asin(Math.max(-1, Math.min(1, e))) * Aa, Ia = (e) => (e = (e | e << 8) & 0xff00ff, e = (e | e << 4) & 0xf0f0f0f, e = (e | e << 2) & 858993459, (e | e << 1) & 0x55555555), La = (e) => (e &= 0x55555555, e = (e | e >> 1) & 858993459, e = (e | e >> 2) & 0xf0f0f0f, e = (e | e >> 4) & 0xff00ff, (e | e >> 8) & 8191), Ra = 67108864;
function za(e, t) {
	let n = Ia(e & 8191) | Ia(t & 8191) << 1;
	return (Ia(e >>> 13) | Ia(t >>> 13) << 1) * Ra + n;
}
function Ba(e, t = [0, 0]) {
	let n = e % Ra, r = Math.floor(e / Ra);
	return t[0] = La(n) | La(r) << 13, t[1] = La(n >>> 1) | La(r >>> 1) << 13, t;
}
function Va(e, t, n = {
	face: 0,
	x: 0,
	y: 0
}) {
	let r = Math.abs(e), i = t * 2 / Math.PI % 4;
	if (i < 0 && (i += 4), i >= 4 && (i = 0), r <= 2 / 3) {
		let t = .5 + i - .75 * e, r = .5 + i + .75 * e, a = Math.floor(t), o = Math.floor(r);
		n.face = a === o ? a | 4 : a < o ? a : o + 8, n.x = r - o, n.y = 1 - (t - a);
	} else {
		let t = Math.min(3, Math.floor(i)), a = i - t, o = Math.sqrt(3 * (1 - r)), s = a * o, c = (1 - a) * o;
		e > 0 ? (n.face = t, n.x = 1 - c, n.y = 1 - s) : (n.face = t + 8, n.x = s, n.y = c);
	}
	return n.x = n.x < 0 ? 0 : n.x >= 1 ? 1 - 2 ** -53 : n.x, n.y = n.y < 0 ? 0 : n.y >= 1 ? 1 - 2 ** -53 : n.y, n;
}
function Ha(e, t, n, r = [0, 0]) {
	let i = Ma[e] - t - n, a = e >= 4 && e < 8, o, s;
	i < 1 && !a ? (o = i, s = 1 - o * o / 3) : i > 3 && !a ? (o = 4 - i, s = o * o / 3 - 1) : (o = 1, s = (2 - i) * 2 / 3);
	let c = Na[e] * o + t - n;
	return c < 0 && (c += 8 * o), c >= 8 * o && (c -= 8 * o), r[0] = s, r[1] = o < 1e-15 ? 0 : Math.PI / 4 * c / o, r;
}
function Ua(e, t, n) {
	let r = e * ka % ja;
	return r < 0 && (r += ja), Va(Pa(t), r, n);
}
function Wa(e, t, n, r = [0, 0]) {
	Ha(e, t, n, r);
	let i = r[0], a = r[1] * Aa;
	return r[0] = a >= 180 ? a - 360 : a, r[1] = Fa(i), r;
}
var Ga = (e, t, n, r) => t * 4 ** e + za(n, r);
function Ka(e, t, n = {
	face: 0,
	ix: 0,
	iy: 0
}) {
	let r = 4 ** e, i = Math.floor(t / r), a = Ba(t - i * r);
	return n.face = i, n.ix = a[0], n.iy = a[1], n;
}
function qa(e, t, n) {
	let r = Ua(e, t), i = 2 ** n;
	return Ga(n, r.face, Math.min(i - 1, Math.floor(r.x * i)), Math.min(i - 1, Math.floor(r.y * i)));
}
function Ja(e, t, n = 1) {
	let r = Ka(e, t), i = 2 ** e, a = r.ix / i, o = r.iy / i, s = 1 / i, c = [], l = (e, t) => {
		let n = Wa(r.face, e, t);
		c.push([n[0], n[1]]);
	};
	for (let e = 0; e < n; e++) l(a + s * e / n, o);
	for (let e = 0; e < n; e++) l(a + s, o + s * e / n);
	for (let e = 0; e < n; e++) l(a + s - s * e / n, o + s);
	for (let e = 0; e < n; e++) l(a, o + s - s * e / n);
	return c;
}
var Ya = [
	[
		8,
		9,
		10,
		11,
		-1,
		-1,
		-1,
		-1,
		10,
		11,
		8,
		9
	],
	[
		5,
		6,
		7,
		4,
		8,
		9,
		10,
		11,
		9,
		10,
		11,
		8
	],
	[
		-1,
		-1,
		-1,
		-1,
		5,
		6,
		7,
		4,
		-1,
		-1,
		-1,
		-1
	],
	[
		4,
		5,
		6,
		7,
		11,
		8,
		9,
		10,
		11,
		8,
		9,
		10
	],
	[
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11
	],
	[
		1,
		2,
		3,
		0,
		0,
		1,
		2,
		3,
		5,
		6,
		7,
		4
	],
	[
		-1,
		-1,
		-1,
		-1,
		7,
		4,
		5,
		6,
		-1,
		-1,
		-1,
		-1
	],
	[
		3,
		0,
		1,
		2,
		3,
		0,
		1,
		2,
		4,
		5,
		6,
		7
	],
	[
		2,
		3,
		0,
		1,
		-1,
		-1,
		-1,
		-1,
		0,
		1,
		2,
		3
	]
], Xa = [
	[
		0,
		0,
		3
	],
	[
		0,
		0,
		6
	],
	[
		0,
		0,
		0
	],
	[
		0,
		0,
		5
	],
	[
		0,
		0,
		0
	],
	[
		5,
		0,
		0
	],
	[
		0,
		0,
		0
	],
	[
		6,
		0,
		0
	],
	[
		3,
		0,
		0
	]
];
function Za(e, t, n, r, i = {
	face: 0,
	ix: 0,
	iy: 0
}) {
	let a = 2 ** e, o = 4;
	n < 0 ? (n += a, --o) : n >= a && (n -= a, o += 1), r < 0 ? (r += a, o -= 3) : r >= a && (r -= a, o += 3);
	let s = Ya[o][t];
	if (s < 0) return null;
	let c = Xa[o][t >> 2];
	if (c & 1 && (n = a - n - 1), c & 2 && (r = a - r - 1), c & 4) {
		let e = n;
		n = r, r = e;
	}
	return i.face = s, i.ix = n, i.iy = r, i;
}
var Qa = [
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	-1
], $a = [
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1
];
function eo(e, t) {
	return e <= 14 ? no(e, t) : to(e, t);
}
function to(e, t) {
	let n = Ka(e, t), r = {
		face: 0,
		ix: 0,
		iy: 0
	}, i = [];
	for (let t = 0; t < 8; t++) i.push(Za(e, n.face, n.ix + Qa[t], n.iy + $a[t], r) ? Ga(e, r.face, r.ix, r.iy) : -1);
	return i;
}
function no(e, t) {
	let n = 2 * e, r = 2 ** n, i = Math.floor(t / r), a = t - i * r | 0, o = 2 ** n - 1, s = 0x55555555 & o, c = 0xaaaaaaaa & o, l = a & s, u = a & c, d = (a | c) + 1 & s, f = l - 1 & s, p = (a | s) + 1 & c, m = u - 1 & c, h = l === s, g = l === 0, _ = u === c, v = u === 0, y = [];
	for (let e = 0; e < 8; e++) {
		let t = Qa[e], n = $a[e], a = (t > 0 ? d : t < 0 ? f : l) | (n > 0 ? p : n < 0 ? m : u), o = 4 + (t > 0 && h ? 1 : t < 0 && g ? -1 : 0) + (n > 0 && _ ? 3 : n < 0 && v ? -3 : 0);
		if (o === 4) {
			y.push(i * r + a);
			continue;
		}
		let b = Ya[o][i];
		if (b < 0) {
			y.push(-1);
			continue;
		}
		let x = Xa[o][i >> 2];
		x & 1 && (a ^= s), x & 2 && (a ^= c), x & 4 && (a = (a & s) << 1 | (a & c) >>> 1), y.push(b * r + a);
	}
	return y;
}
// src/cover.ts
var ro = Math.sqrt(Math.PI / 3);
function io(e, t, n, r, i = 0) {
	let a = Math.max(Math.cos(t * Math.PI / 180), 1e-6), o = Math.round(e + Math.log2(ro / (2 * Math.PI * a)) + i);
	return Math.max(n, Math.min(r, o));
}
var ao = 8;
function oo(e, t) {
	let n = [], r = t;
	for (let [t, i] of e) {
		let e = t + 360 * Math.round((r - t) / 360);
		n.push([e, i]), r = e;
	}
	let i = 360 * Math.round((t - n[0][0]) / 360);
	if (i !== 0) for (let e of n) e[0] += i;
	return n;
}
function so(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function co(e, t, n, r) {
	let i = (e, t, n) => Math.sign((t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]));
	return i(e, t, n) !== i(e, t, r) && i(n, r, e) !== i(n, r, t);
}
function lo(e, t) {
	if (e.some(([e, n]) => e >= t.west && e <= t.east && n >= t.south && n <= t.north)) return !0;
	let n = [
		[t.west, t.south],
		[t.east, t.south],
		[t.east, t.north],
		[t.west, t.north]
	];
	if (n.some(([t, n]) => so(t, n, e))) return !0;
	for (let t = 0; t < e.length; t++) {
		let r = e[t], i = e[(t + 1) % e.length];
		for (let e = 0; e < 4; e++) if (co(r, i, n[e], n[(e + 1) % 4])) return !0;
	}
	return !1;
}
function uo(e, t) {
	let n = (t.west + t.east) / 2, r = qa(n, (t.south + t.north) / 2, e), i = /* @__PURE__ */ new Set([r]), a = [], o = [r];
	for (; o.length;) {
		let s = o.shift(), c = oo(Ja(e, s, ao), n);
		if (s === r || lo(c, t)) {
			a.push(s);
			for (let t of eo(e, s)) t >= 0 && !i.has(t) && (i.add(t), o.push(t));
		}
	}
	return a.sort((e, t) => e - t);
}
// src/mercator.ts
var fo = 85.0511287798066, po = (e, t) => e / t * 360 - 180, mo = (e, t) => {
	let n = Math.PI * (1 - 2 * e / t);
	return Math.atan(Math.sinh(n)) * 180 / Math.PI;
};
function ho(e, t, n) {
	let r = 2 ** e;
	return {
		west: po(t, r),
		east: po(t + 1, r),
		north: mo(n, r),
		south: mo(n + 1, r)
	};
}
var go = (e) => e << 1 ^ e >> 31;
function _o(e) {
	let t = [], n = 0, r = 0, i = (e, i) => {
		t.push(go(e - n), go(i - r)), n = e, r = i;
	};
	if (e.type === 1) {
		let n = 0;
		for (let t of e.geometry) n += t instanceof Int32Array ? t.length >> 1 : t.length;
		t.push(n << 3 | 1);
		for (let t of e.geometry) if (t instanceof Int32Array) for (let e = 0; e < t.length; e += 2) i(t[e], t[e + 1]);
		else for (let e of t) i(e[0], e[1]);
		return t;
	}
	for (let n of e.geometry) {
		if (t.push(9), n instanceof Int32Array) {
			let e = n.length >> 1;
			i(n[0], n[1]), t.push(e - 1 << 3 | 2);
			for (let t = 1; t < e; t++) i(n[2 * t], n[2 * t + 1]);
		} else {
			i(n[0][0], n[0][1]), t.push(n.length - 1 << 3 | 2);
			for (let e = 1; e < n.length; e++) i(n[e][0], n[e][1]);
		}
		e.type === 3 && t.push(15);
	}
	return t;
}
function vo(e, t) {
	typeof e == "string" ? t.writeStringField(1, e) : typeof e == "boolean" ? t.writeBooleanField(7, e) : Number.isInteger(e) && Math.abs(e) <= 2 ** 53 - 1 ? e < 0 ? t.writeSVarintField(6, e) : t.writeVarintField(5, e) : t.writeDoubleField(3, e);
}
function yo(e, t) {
	t.writeVarintField(15, 2), t.writeStringField(1, e.name);
	let n = [], r = /* @__PURE__ */ new Map(), i = [], a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = [void 0, void 0], c = [], l = (e) => {
		c.length = 0;
		for (let t in e) {
			let l = e[t];
			if (l == null) continue;
			let u = r.get(t);
			u === void 0 && (u = n.length, n.push(t), r.set(t, u));
			let d;
			if (typeof l == "string") d = a.get(l), d === void 0 && (d = i.length, i.push(l), a.set(l, d));
			else if (typeof l == "number") d = o.get(l), d === void 0 && (d = i.length, i.push(l), o.set(l, d));
			else {
				let e = +!!l;
				d = s[e], d === void 0 && (d = i.length, i.push(l), s[e] = d);
			}
			c.push(u, d);
		}
		return c;
	};
	for (let n of e.features) {
		let e = l(n.properties), r = _o(n);
		t.writeMessage(2, (t, i) => {
			n.id !== void 0 && n.id >= 0 && i.writeVarintField(1, n.id), i.writePackedVarint(2, e), i.writeVarintField(3, n.type), i.writePackedVarint(4, r);
		}, null);
	}
	for (let e of n) t.writeStringField(3, e);
	for (let e of i) t.writeMessage(4, (e, t) => vo(e, t), e);
	t.writeVarintField(5, e.extent);
}
function bo(e) {
	let t = new ua();
	for (let n of e) n.features.length && t.writeMessage(3, yo, n);
	return t.finish();
}
// src/flatgeom.ts
var xo = class {
	a;
	n = 0;
	constructor(e) {
		this.a = e;
	}
	clear() {
		return this.n = 0, this;
	}
	push(e, t) {
		if (2 * this.n + 2 > this.a.length) {
			let e = new this.a.constructor(this.a.length * 2);
			e.set(this.a), this.a = e;
		}
		this.a[2 * this.n] = e, this.a[2 * this.n + 1] = t, this.n++;
	}
	x(e) {
		return this.a[2 * e];
	}
	y(e) {
		return this.a[2 * e + 1];
	}
	copy(e = 0, t = this.n) {
		return Int32Array.from(this.a.subarray(2 * e, 2 * t));
	}
}, So = new xo(/* @__PURE__ */ new Float64Array(4096)), Co = new xo(/* @__PURE__ */ new Float64Array(4096));
function wo(e, t, n) {
	let r = So.clear();
	for (let t = 0; t < e.n; t++) r.push(e.x(t), e.y(t));
	let i = Co;
	for (let e = 0; e < 4 && r.n !== 0; e++) {
		let a = e >> 1, o = e & 1 ? n : t, s = !(e & 1);
		i.clear();
		let c = r.n, l = r.a;
		for (let e = 0; e < c; e++) {
			let t = e + 1 === c ? 0 : e + 1, n = l[2 * e], r = l[2 * e + 1], u = l[2 * t], d = l[2 * t + 1], f = a === 0 ? n : r, p = a === 0 ? u : d, m = s ? f >= o : f <= o, h = s ? p >= o : p <= o;
			if (m && i.push(n, r), m !== h) {
				let e = (o - f) / (p - f);
				a === 0 ? i.push(o, r + e * (d - r)) : i.push(n + e * (u - n), o);
			}
		}
		let u = r;
		r = i, i = u;
	}
	return r;
}
function To(e, t, n, r) {
	let i = So.clear();
	for (let a = 0; a + 1 < e.n; a++) {
		let o = e.x(a), s = e.y(a), c = e.x(a + 1), l = e.y(a + 1), u = c - o, d = l - s, f = 0, p = 1, m = !0;
		for (let e = 0; e < 4; e++) {
			let r = e === 0 ? -u : e === 1 ? u : e === 2 ? -d : d, i = e === 0 ? o - t : e === 1 ? n - o : e === 2 ? s - t : n - s;
			if (r === 0) {
				if (i < 0) {
					m = !1;
					break;
				}
				continue;
			}
			let a = i / r;
			if (r < 0) {
				if (a > p) {
					m = !1;
					break;
				}
				a > f && (f = a);
			} else {
				if (a < f) {
					m = !1;
					break;
				}
				a < p && (p = a);
			}
		}
		m ? (i.n === 0 && (f === 0 ? i.push(o, s) : i.push(o + f * u, s + f * d)), p === 1 ? i.push(c, l) : i.push(o + p * u, s + p * d), p < 1 && (i.n > 1 && r(i), i.clear())) : (i.n > 1 && r(i), i.clear());
	}
	i.n > 1 && r(i);
}
function Eo(e, t, n) {
	n.clear();
	for (let t = 0; t < e.n; t++) {
		let r = Math.round(e.x(t)), i = Math.round(e.y(t));
		(n.n === 0 || n.x(n.n - 1) !== r || n.y(n.n - 1) !== i) && n.push(r, i);
	}
	return t && n.n > 1 && n.x(0) === n.x(n.n - 1) && n.y(0) === n.y(n.n - 1) && n.n--, n;
}
var Do = /* @__PURE__ */ new Uint8Array(4096), Oo = /* @__PURE__ */ new Int32Array(4096);
function ko(e, t, n, r) {
	n > Do.length && (Do = new Uint8Array(Math.max(n, Do.length * 2))), Do.fill(0, 0, n), Do[0] = Do[n - 1] = 1;
	let i = 0, a = (e, t) => {
		if (i + 2 > Oo.length) {
			let e = new Int32Array(Oo.length * 2);
			e.set(Oo), Oo = e;
		}
		Oo[i++] = e, Oo[i++] = t;
	};
	for (a(0, n - 1); i;) {
		let n = Oo[--i], o = Oo[--i], s = e[2 * (t + o)], c = e[2 * (t + o) + 1], l = e[2 * (t + n)], u = e[2 * (t + n) + 1], d = 0, f = -1;
		for (let r = o + 1; r < n; r++) {
			let n = e[2 * (t + r)], i = e[2 * (t + r) + 1], a = s, o = c, p = l - a, m = u - o;
			if (p !== 0 || m !== 0) {
				let e = ((n - a) * p + (i - o) * m) / (p * p + m * m);
				e > 1 ? (a = l, o = u) : e > 0 && (a += p * e, o += m * e);
			}
			p = n - a, m = i - o;
			let h = p * p + m * m;
			h > d && (d = h, f = r);
		}
		f >= 0 && d > r && (Do[f] = 1, a(o, f), a(f, n));
	}
	return Do;
}
function Ao(e, t, n) {
	if (n.clear(), e.n <= 2 || t <= 0) {
		for (let t = 0; t < e.n; t++) n.push(e.x(t), e.y(t));
		return n;
	}
	let r = ko(e.a, 0, e.n, t * t);
	for (let t = 0; t < e.n; t++) r[t] && n.push(e.x(t), e.y(t));
	return n;
}
var jo = new xo(/* @__PURE__ */ new Int32Array(4096));
function Mo(e, t, n) {
	n.clear();
	let r = e.n;
	if (r <= 3 || t <= 0) {
		for (let t = 0; t < r; t++) n.push(e.x(t), e.y(t));
		return n;
	}
	let i = 0, a = -1;
	for (let t = 1; t < r; t++) {
		let n = (e.x(t) - e.x(0)) ** 2 + (e.y(t) - e.y(0)) ** 2;
		n > a && (a = n, i = t);
	}
	let o = t * t, s = ko(e.a, 0, i + 1, o);
	for (let t = 0; t <= i; t++) s[t] && n.push(e.x(t), e.y(t));
	jo.clear();
	for (let t = i; t < r; t++) jo.push(e.x(t), e.y(t));
	if (jo.push(e.x(0), e.y(0)), jo.n <= 2) return n;
	s = ko(jo.a, 0, jo.n, o);
	for (let e = 1; e < jo.n - 1; e++) s[e] && n.push(jo.x(e), jo.y(e));
	return n;
}
function No(e, t = e instanceof Int32Array ? e.length >> 1 : e.n) {
	let n = e instanceof Int32Array ? e : e.a, r = 0;
	for (let e = 0, i = t - 1; e < t; i = e++) r += n[2 * i] * n[2 * e + 1] - n[2 * e] * n[2 * i + 1];
	return r / 2;
}
// src/flat.ts
var Po = class {
	coords = /* @__PURE__ */ new Int32Array(4096);
	parts = /* @__PURE__ */ new Uint32Array(1024);
	feats = /* @__PURE__ */ new Uint32Array(256);
	nv = 0;
	np = 0;
	nf = 0;
	features = [];
	vertex(e, t) {
		if (2 * this.nv + 2 > this.coords.length) {
			let e = new Int32Array(this.coords.length * 2);
			e.set(this.coords), this.coords = e;
		}
		this.coords[2 * this.nv] = e, this.coords[2 * this.nv + 1] = t, this.nv++;
	}
	again(e) {
		this.vertex(this.coords[2 * e], this.coords[2 * e + 1]);
	}
	part() {
		if (this.np + 2 > this.parts.length) {
			let e = new Uint32Array(this.parts.length * 2);
			e.set(this.parts), this.parts = e;
		}
		this.parts[this.np++] = this.nv;
	}
	feature(e) {
		if (this.nf + 2 > this.feats.length) {
			let e = new Uint32Array(this.feats.length * 2);
			e.set(this.feats), this.feats = e;
		}
		this.feats[this.nf++] = this.np, this.features.push(e);
	}
	finish(e, t) {
		let n = new Uint32Array(this.nf + 1), r = new Uint32Array(this.np + 1);
		return n.set(this.feats.subarray(0, this.nf)), n[this.nf] = this.np, r.set(this.parts.subarray(0, this.np)), r[this.np] = this.nv, {
			name: e,
			extent: t,
			features: this.features,
			featureStart: n,
			partStart: r,
			coords: this.coords.slice(0, 2 * this.nv)
		};
	}
};
function Fo(e) {
	return e.map((e) => {
		let t = new Po();
		for (let n of e.features) {
			t.feature({
				id: n.id,
				type: n.type,
				properties: n.properties
			});
			for (let e of n.parts) {
				t.part();
				for (let n of e) t.vertex(n.x, n.y);
			}
		}
		return t.finish(e.name, e.extent);
	});
}
function Io(e) {
	let t = new la(e), n = /* @__PURE__ */ new Map();
	for (; t.pos < t.length;) {
		let e = t.readVarint();
		if (e !== 26) {
			t.skip(e);
			continue;
		}
		let r = t.readVarint() + t.pos, i = "", a = 4096, o = [], s = [], c = [];
		for (; t.pos < r;) {
			let e = t.readVarint();
			e === 10 ? i = t.readString() : e === 18 ? (c.push(t.pos), t.skip(e)) : e === 26 ? o.push(t.readString()) : e === 34 ? s.push(Lo(t)) : e === 40 ? a = t.readVarint() : t.skip(e);
		}
		if (!c.length) continue;
		let l = new Po();
		for (let e of c) {
			t.pos = e;
			let n = t.readVarint() + t.pos, r = Object.create(null), i, a = 0, c = -1;
			for (; t.pos < n;) {
				let e = t.readVarint();
				if (e === 8) i = t.readVarint();
				else if (e === 18) {
					let e = t.readVarint() + t.pos;
					for (; t.pos < e;) {
						let e = o[t.readVarint()];
						r[e] = s[t.readVarint()];
					}
				} else e === 24 ? a = t.readVarint() : (e === 34 && (c = t.pos), t.skip(e));
			}
			if (l.feature({
				id: i,
				type: a === 1 ? 3 : a === 2 ? 4 : a === 3 ? 5 : -1,
				properties: r
			}), c < 0) continue;
			t.pos = c;
			let u = t.readVarint() + t.pos, d = 1, f = 0, p = 0, m = 0, h = -1;
			for (; t.pos < u;) {
				if (f <= 0) {
					let e = t.readVarint();
					if (d = e & 7, f = e >> 3, f === 0) continue;
				}
				if (f--, d === 1 || d === 2) {
					if (p += t.readSVarint(), m += t.readSVarint(), d === 1) l.part(), h = l.nv;
					else if (h < 0) continue;
					l.vertex(p, m);
				} else if (d === 7) h >= 0 && l.again(h);
				else throw Error(`unknown command ${d}`);
			}
		}
		t.pos = r, n.set(i, l.finish(i, a));
	}
	return [...n.values()];
}
function Lo(e) {
	let t = null, n = e.readVarint() + e.pos;
	for (; e.pos < n;) {
		let n = e.readVarint();
		t = n === 10 ? e.readString() : n === 21 ? e.readFloat() : n === 25 ? e.readDouble() : n === 32 ? e.readVarint(!0) : n === 40 ? e.readVarint() : n === 48 ? e.readSVarint() : n === 56 ? e.readBoolean() : (e.skip(n), null);
	}
	if (t == null) throw Error("unknown feature value");
	return t;
}
function Ro(e) {
	return Gi(e).map((e) => {
		let t = new Po();
		for (let n of e.getFeatures()) {
			t.feature({
				id: n.id,
				type: n.geometry.type,
				properties: n.properties
			});
			for (let e of n.geometry.coordinates) {
				t.part();
				for (let n of e) t.vertex(n.x, n.y);
			}
		}
		return t.finish(e.name, e.extent);
	});
}
// src/projected.ts
function zo(e) {
	let t = [], n = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (r.type !== 3) {
			t.push(r);
			continue;
		}
		let e = JSON.stringify(Object.entries(r.properties).sort(([e], [t]) => e < t ? -1 : 1)), i = n.get(e);
		if (i) i.geometry.push(...r.geometry);
		else {
			let i = {
				type: r.type,
				geometry: [...r.geometry],
				properties: r.properties
			};
			n.set(e, i), t.push(i);
		}
	}
	return t;
}
function Bo(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		typeof r == "string" || typeof r == "boolean" ? t[n] = r : typeof r == "number" ? Number.isFinite(r) && (t[n] = r) : typeof r == "bigint" ? t[n] = Number.isSafeInteger(Number(r)) ? Number(r) : r.toString() : r != null && (t[n] = JSON.stringify(r));
	}
	return t;
}
var Vo = Math.sin(Math.PI / 180 * fo), Ho = 1 / (4 * Math.PI), Uo = 1 / (2 * Math.PI), Wo = [0, 0];
function Go(e, t, n, r) {
	Ha(e, t, n, Wo);
	let i = Wo[1] * Uo + .5;
	i >= 1 && --i;
	let a = Wo[0] > Vo ? Vo : Wo[0] < -Vo ? -Vo : Wo[0];
	return r[0] = i, r[1] = .5 - Math.log((1 + a) / (1 - a)) * Ho, r;
}
var Ko = 256;
function qo(e, t, n, r) {
	let i = Jo(e) ? e : Fo(e), a = 2 ** t, o = [0, 0];
	Go(n.face, (n.ix + .5) / a, (n.iy + .5) / a, o);
	let s = o[0], c = o[1], l = n.face, u = n.ix, d = n.iy, f = 1 / a, p = 0, m = 1e400, h = -1e400, g = [];
	for (let e of i) {
		if (r && !r(e.name)) continue;
		let t = 1 / e.extent, n = e.coords, i = e.partStart, _ = e.featureStart, v = (e) => e === 0 || e === 3 ? 1 : e === 1 || e === 4 ? 2 : e === 2 || e === 5 ? 3 : 0, y = (e, t) => {
			let r = i[e], a = i[e + 1] - r;
			return t && a > 1 && n[2 * r] === n[2 * (r + a - 1)] && n[2 * r + 1] === n[2 * (r + a - 1) + 1] ? a - 1 : a;
		}, b = (e, t, r) => Math.max(1, Math.ceil(Math.max(Math.abs(n[2 * (e + r)] - n[2 * (e + t)]), Math.abs(n[2 * (e + r) + 1] - n[2 * (e + t) + 1])) / Ko)), x = 0, S = 0;
		for (let t = 0; t < e.features.length; t++) {
			let n = v(e.features[t].type);
			if (n) for (let e = _[t]; e < _[t + 1]; e++) {
				if (n === 1) {
					let t = i[e + 1] - i[e];
					x += t, S += t;
					continue;
				}
				let t = n === 3, r = y(e, t), a = i[e];
				x++, S += r;
				for (let e = 0; e < (t ? r : r - 1); e++) S += b(a, e, e + 1 === r ? 0 : e + 1) - 1;
			}
		}
		let C = [], ee = new Uint32Array(e.features.length + 1), w = new Uint32Array(x + 1), T = new Float32Array(2 * S), E = new Float32Array(4 * x), D = new Uint8Array(x), O = 0, k = 0, A = s, te = (e, n) => {
			Go(l, (u + e * t) * f, (d + n * t) * f, o);
			let r = o[0];
			r += Math.round(A - r), A = r, T[O] = (r - s) * a, T[O + 1] = (o[1] - c) * a, O += 2;
		}, ne = (e) => {
			let t = 1e400, n = 1e400, r = -1e400, i = -1e400;
			for (let a = e; a < O; a += 2) {
				let e = T[a], o = T[a + 1];
				e < t && (t = e), e > r && (r = e), o < n && (n = o), o > i && (i = o);
			}
			E[4 * k] = t, E[4 * k + 1] = n, E[4 * k + 2] = r, E[4 * k + 3] = i, t < m && (m = t), r > h && (h = r), k++, w[k] = O >> 1;
		};
		for (let t = 0; t < e.features.length; t++) {
			let r = e.features[t], a = v(r.type);
			if (!a) continue;
			ee[C.length] = k;
			for (let e = _[t]; e < _[t + 1]; e++) {
				let t = i[e];
				if (a === 1) {
					for (let r = t; r < i[e + 1]; r++) {
						let e = O;
						A = s, te(n[2 * r], n[2 * r + 1]), ne(e);
					}
					continue;
				}
				let r = a === 3, o = y(e, r), c = O;
				A = s;
				let l = 0;
				for (let e = 0; e < o; e++) {
					let i = n[2 * (t + e)], a = n[2 * (t + e) + 1];
					if (te(i, a), r) {
						let r = t + (e === 0 ? o - 1 : e - 1);
						l += (n[2 * r] - i) * (a + n[2 * r + 1]);
					}
					if (!r && e === o - 1) continue;
					let s = e + 1 === o ? 0 : e + 1, c = n[2 * (t + s)], u = n[2 * (t + s) + 1], d = b(t, e, s);
					for (let e = 1; e < d; e++) te(i + (c - i) * e / d, a + (u - a) * e / d);
				}
				r && (D[k] = +(l > 0)), ne(c);
			}
			let o = typeof r.id == "bigint" ? Number.isSafeInteger(Number(r.id)) ? Number(r.id) : void 0 : r.id, c = r.id !== void 0 && !Number.isSafeInteger(o);
			C.push({
				id: o,
				...c ? { unsafeId: !0 } : {},
				type: a,
				properties: Bo(r.properties)
			});
		}
		ee[C.length] = k, p += S, g.push({
			name: e.name,
			features: C,
			featureStart: ee.subarray(0, C.length + 1),
			partStart: w,
			coords: T,
			bbox: E,
			outer: D
		});
	}
	return {
		order: t,
		ax: s,
		ay: c,
		minX: m,
		maxX: h,
		layers: g,
		vertices: p
	};
}
var Jo = (e) => e.length > 0 && "coords" in e[0], Yo = new xo(/* @__PURE__ */ new Int32Array(4096)), Xo = new xo(/* @__PURE__ */ new Int32Array(4096)), Zo = new xo(/* @__PURE__ */ new Int32Array(4096));
function Qo(e, t, n, r, i, a, o, s) {
	s.clear();
	let c = NaN, l = NaN;
	for (let o = t; o < n; o++) {
		let t = Math.round(r + e[2 * o] * a), n = Math.round(i + e[2 * o + 1] * a);
		(t !== c || n !== l) && (s.push(t, n), c = t, l = n);
	}
	return o && s.n > 1 && s.x(0) === c && s.y(0) === l && s.n--, s;
}
function $o(e) {
	let t = new Int32Array(2 * e.n);
	for (let n = 0, r = e.n - 1; n < e.n; n++, r--) t[2 * n] = e.a[2 * r], t[2 * n + 1] = e.a[2 * r + 1];
	return t;
}
function es(e, t, n = /* @__PURE__ */ new Map()) {
	let r = 2 ** t.z, i = t.extent * r / 2 ** e.order, a = -t.buffer, o = t.extent + t.buffer, s = t.simplify ?? 0;
	for (let c of [
		0,
		-1,
		1
	]) {
		let l = ((e.ax + c) * r - t.x) * t.extent, u = (e.ay * r - t.y) * t.extent;
		if (l + e.maxX * i < a || l + e.minX * i > o) continue;
		let d = (a - l) / i, f = (o - l) / i, p = (a - u) / i, m = (o - u) / i;
		for (let r of e.layers) {
			let e = r.bbox, c = r.coords, h = r.partStart, g = (t) => e[t * 4] >= d && e[t * 4 + 2] <= f && e[t * 4 + 1] >= p && e[t * 4 + 3] <= m, _ = (t) => e[t * 4 + 2] < d || e[t * 4] > f || e[t * 4 + 3] < p || e[t * 4 + 1] > m, v = [];
			for (let e = 0; e < r.features.length; e++) {
				let n = r.features[e], d = r.featureStart[e], f = r.featureStart[e + 1], p = [];
				if (n.type === 1) for (let e = d; e < f; e++) {
					let n = h[e], r = Math.round(l + c[2 * n] * i), a = Math.round(u + c[2 * n + 1] * i);
					if (r >= 0 && r < t.extent && a >= 0 && a < t.extent) {
						let e = /* @__PURE__ */ new Int32Array(2);
						e[0] = r, e[1] = a, p.push(e);
					}
				}
				else if (n.type === 2) for (let e = d; e < f; e++) {
					if (_(e)) continue;
					let t = Qo(c, h[e], h[e + 1], l, u, i, !1, Yo), n = (e) => {
						let t = s > 0 ? Ao(e, s, Zo) : e;
						t.n > 1 && p.push(t.copy());
					};
					g(e) ? n(t) : To(t, a, o, (e) => n(Eo(e, !1, Xo)));
				}
				else {
					let e = !1;
					for (let t = d; t < f; t++) {
						let n = r.outer[t] === 1;
						if (!n && !e) continue;
						if (_(t)) {
							n && (e = !1);
							continue;
						}
						let d = Qo(c, h[t], h[t + 1], l, u, i, !0, Yo);
						g(t) || (d = Eo(wo(d, a, o), !0, Xo)), s > 0 && (d = Mo(d, s, Zo)), d.n < 3 || s > 0 && Math.abs(No(d)) < s * s ? n && (e = !1) : (n && (e = !0), p.push($o(d)));
					}
				}
				p.length && v.push({
					id: n.id,
					...n.unsafeId ? { unsafeId: n.unsafeId } : {},
					type: n.type,
					geometry: p,
					properties: n.properties
				});
			}
			if (!v.length) continue;
			let y = n.get(r.name);
			y ? y.push(...v) : n.set(r.name, v);
		}
	}
	return n;
}
function ts(e) {
	return e.map((e) => ({
		...e,
		geometry: e.geometry.map((e) => {
			let t = [];
			for (let n = 0; n < e.length; n += 2) t.push([e[n], e[n + 1]]);
			return t;
		})
	}));
}
// src/healpix-crs.ts
var ns = [
	[1, 0],
	[2, -1],
	[3, -2],
	[4, -3],
	[0, 0],
	[1, -1],
	[2, -2],
	[3, -3],
	[0, -1],
	[1, -2],
	[2, -3],
	[3, -4]
], rs = 3, is = 8, as = 0, os = 1, ss = 6371008.8 * Math.sqrt(Math.PI / 3), cs = new Map(ns.map(([e, t], n) => [`${e},${t}`, n]));
function ls(e, t) {
	let n = Ua(e, t), [r, i] = ns[n.face];
	return [r + n.x, i + n.y];
}
function us(e, t) {
	let n = Math.floor(e), r = Math.floor(t), i = cs.get(`${n},${r}`);
	if (i === void 0) return null;
	let a = Wa(i, e - n, t - r);
	return [a[0], a[1]];
}
function ds(e, t, n) {
	let r = e - 3;
	if (r < 0) return null;
	let i = 2 ** r, a = t + as * i, o = os * i - n - 1, s = Math.floor(a / i), c = Math.floor(o / i), l = cs.get(`${s},${c}`);
	return l === void 0 ? null : {
		face: l,
		order: r,
		ix: a - s * i,
		iy: o - c * i
	};
}
function fs(e = "custom:healpix") {
	return {
		name: e,
		projection: {
			forward([e, t]) {
				let [n, r] = ls(e, t);
				return [n * ss, r * ss];
			},
			inverse([e, t]) {
				return us(e / ss, t / ss);
			}
		},
		tileMatrixSet: {
			origin: [as * ss, os * ss],
			extentAtZoom0: is * ss
		}
	};
}
// src/native.ts
function ps(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		typeof r == "string" || typeof r == "boolean" ? t[n] = r : typeof r == "number" ? Number.isFinite(r) && (t[n] = r) : typeof r == "bigint" ? t[n] = Number.isSafeInteger(Number(r)) ? Number(r) : r.toString() : r != null && (t[n] = JSON.stringify(r));
	}
	return t;
}
function ms(e) {
	return e.map((e) => {
		let t = e.extent, n = [];
		for (let r of e.features) {
			let e = r.type === 0 || r.type === 3 ? 1 : r.type === 1 || r.type === 4 ? 2 : r.type === 2 || r.type === 5 ? 3 : 0;
			if (!e) continue;
			let i = r.parts.map((n) => {
				let r = n.map((e) => [e.x, t - e.y]);
				if (e === 3) {
					let e = r[0], t = r[r.length - 1];
					r.length > 1 && e[0] === t[0] && e[1] === t[1] && r.pop(), r.reverse();
				}
				return r;
			}).filter((t) => t.length > (e === 3 ? 2 : +(e === 2)));
			if (!i.length) continue;
			let a = typeof r.id == "bigint" ? Number.isSafeInteger(Number(r.id)) ? Number(r.id) : void 0 : r.id;
			n.push({
				id: a,
				type: e,
				geometry: e === 1 ? i.flat().map((e) => [e]) : i,
				properties: ps(r.properties)
			});
		}
		return {
			name: e.name,
			extent: t,
			features: n
		};
	});
}
// src/simplify.ts
function hs(e, t, n) {
	let r = t[0], i = t[1], a = n[0] - r, o = n[1] - i;
	if (a !== 0 || o !== 0) {
		let t = ((e[0] - r) * a + (e[1] - i) * o) / (a * a + o * o);
		t > 1 ? (r = n[0], i = n[1]) : t > 0 && (r += a * t, i += o * t);
	}
	return a = e[0] - r, o = e[1] - i, a * a + o * o;
}
function gs(e, t) {
	if (e.length <= 2 || t <= 0) return e;
	let n = t * t, r = new Uint8Array(e.length);
	r[0] = r[e.length - 1] = 1;
	let i = [[0, e.length - 1]];
	for (; i.length;) {
		let [t, a] = i.pop(), o = 0, s = -1;
		for (let n = t + 1; n < a; n++) {
			let r = hs(e[n], e[t], e[a]);
			r > o && (o = r, s = n);
		}
		s >= 0 && o > n && (r[s] = 1, i.push([t, s], [s, a]));
	}
	return e.filter((e, t) => r[t]);
}
function _s(e, t) {
	if (e.length <= 3 || t <= 0) return e;
	let n = 0, r = -1;
	for (let t = 1; t < e.length; t++) {
		let i = (e[t][0] - e[0][0]) ** 2 + (e[t][1] - e[0][1]) ** 2;
		i > r && (r = i, n = t);
	}
	let i = gs(e.slice(0, n + 1), t), a = gs([...e.slice(n), e[0]], t);
	return [...i, ...a.slice(1, -1)];
}
// src/clip.ts
function vs(e, t, n) {
	let r = e;
	for (let [e, i, a] of [
		[
			0,
			t,
			!0
		],
		[
			0,
			n,
			!1
		],
		[
			1,
			t,
			!0
		],
		[
			1,
			n,
			!1
		]
	]) {
		if (r.length === 0) break;
		let t = [], n = (t) => a ? t[e] >= i : t[e] <= i;
		for (let a = 0; a < r.length; a++) {
			let o = r[a], s = r[(a + 1) % r.length], c = n(o), l = n(s);
			if (c && t.push(o), c !== l) {
				let n = (i - o[e]) / (s[e] - o[e]), r = e === 0 ? [i, o[1] + n * (s[1] - o[1])] : [o[0] + n * (s[0] - o[0]), i];
				t.push(r);
			}
		}
		r = t;
	}
	return r;
}
function ys(e, t, n) {
	let r = [], i = [];
	for (let a = 0; a + 1 < e.length; a++) {
		let o = e[a], s = e[a + 1], c = s[0] - o[0], l = s[1] - o[1], u = 0, d = 1, f = !0;
		for (let [e, r] of [
			[-c, o[0] - t],
			[c, n - o[0]],
			[-l, o[1] - t],
			[l, n - o[1]]
		]) {
			if (e === 0) {
				if (r < 0) {
					f = !1;
					break;
				}
				continue;
			}
			let t = r / e;
			if (e < 0) {
				if (t > d) {
					f = !1;
					break;
				}
				t > u && (u = t);
			} else {
				if (t < u) {
					f = !1;
					break;
				}
				t < d && (d = t);
			}
		}
		if (!f) {
			i.length > 1 && r.push(i), i = [];
			continue;
		}
		let p = u === 0 ? o : [o[0] + u * c, o[1] + u * l], m = d === 1 ? s : [o[0] + d * c, o[1] + d * l];
		i.length === 0 && i.push(p), i.push(m), d < 1 && (i.length > 1 && r.push(i), i = []);
	}
	return i.length > 1 && r.push(i), r;
}
// src/stitch.ts
var bs = ([e, t]) => `${e},${t}`;
function xs(e, t, n) {
	let r = e.get(t);
	r ? r.push(n) : e.set(t, [n]);
}
function Ss(e, t) {
	if (e.unsafeId || t.unsafeId || e.id !== t.id) return !1;
	let n = Object.keys(e.properties);
	return n.length === Object.keys(t.properties).length && n.every((n) => Object.hasOwn(t.properties, n) && Object.is(e.properties[n], t.properties[n]));
}
function Cs(e, t) {
	return e.feature - t.feature || e.part - t.part;
}
function ws(e) {
	let t = [], n = /* @__PURE__ */ new Map();
	e.forEach((e, r) => {
		e.type === 2 && e.geometry.forEach((e, i) => {
			if (e.length < 2) return;
			let a = bs(e[0]), o = bs(e[e.length - 1]), s = {
				feature: r,
				part: i,
				points: e,
				closed: a === o,
				links: []
			};
			t.push(s), xs(n, a, {
				line: s,
				side: 0
			}), xs(n, o, {
				line: s,
				side: 1
			});
		});
	});
	for (let t of n.values()) {
		if (t.length !== 2) continue;
		let [n, r] = t;
		n.line.closed || r.line.closed || !Ss(e[n.line.feature], e[r.line.feature]) || (n.line.links[n.side] = r, r.line.links[r.side] = n);
	}
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	for (let n of t) {
		let [t, a] = n.links;
		if (!!t == !!a || r.get(n.feature)?.has(n.part)) continue;
		let o = [], s = n, c = {
			line: n,
			side: +!!t
		};
		for (; c;) {
			let e = c.line, t = c.side;
			Cs(e, s) < 0 && (s = e);
			let n = r.get(e.feature);
			n || r.set(e.feature, n = /* @__PURE__ */ new Set()), n.add(e.part);
			let i = t === 0 ? e.points : e.points.slice().reverse();
			for (let e = +!!o.length; e < i.length; e++) o.push(i[e]);
			c = e.links[+(t === 0)];
		}
		xs(i, s.feature, {
			part: s.part,
			feature: {
				...e[s.feature],
				geometry: [o]
			}
		});
	}
	return r.size === 0 ? e : e.flatMap((e, t) => {
		let n = r.get(t);
		if (!n) return [e];
		let a = i.get(t) ?? [], o = e.geometry.filter((e, t) => !n.has(t));
		return o.length && a.push({
			part: e.geometry.findIndex((e, t) => !n.has(t)),
			feature: {
				...e,
				geometry: o
			}
		}), a.sort((e, t) => e.part - t.part).map((e) => e.feature);
	});
}
function Ts(e) {
	let t = 0n;
	for (let n = 0, r = e[e.length - 1]; n < e.length; n++) {
		let i = e[n];
		t += BigInt(r[0]) * BigInt(i[1]) - BigInt(r[1]) * BigInt(i[0]), r = i;
	}
	return t;
}
function Es(e) {
	let t = Array.from(e);
	return [t.sort((e, t) => e[0] - t[0]), t.slice().sort((e, t) => e[1] - t[1])];
}
function Ds(e, t, n, r) {
	let i = 0, a = e.length;
	for (; i < a;) {
		let o = i + Math.floor((a - i) / 2), s = e[o][t];
		s < n || !r && s === n ? i = o + 1 : a = o;
	}
	return i;
}
function* Os(e, t, n) {
	let r = Math.min(e[0], t[0]), i = Math.max(e[0], t[0]), a = Math.min(e[1], t[1]), o = Math.max(e[1], t[1]), s = Ds(n[0], 0, r, !0), c = Ds(n[0], 0, i, !1), l = Ds(n[1], 1, a, !0), u = Ds(n[1], 1, o, !1), d = BigInt(t[0]) - BigInt(e[0]), f = BigInt(t[1]) - BigInt(e[1]), p = c - s <= u - l, m = n[+!p];
	for (let n = p ? s : l, h = p ? c : u; n < h; n++) {
		let s = m[n];
		s === e || s === t || s[0] < r || s[0] > i || s[1] < a || s[1] > o || (BigInt(s[0]) - BigInt(e[0])) * f === (BigInt(s[1]) - BigInt(e[1])) * d && (yield s);
	}
}
function ks(e, t, n) {
	return (BigInt(t[0]) - BigInt(e[0])) * (BigInt(n[1]) - BigInt(e[1])) - (BigInt(t[1]) - BigInt(e[1])) * (BigInt(n[0]) - BigInt(e[0]));
}
function As(e, t, n) {
	return (e[0] - t[0]) * (e[0] - n[0]) <= 0 && (e[1] - t[1]) * (e[1] - n[1]) <= 0;
}
function js(e) {
	let t = e.map((t, n) => {
		let r = e[(n + 1) % e.length];
		return {
			a: t,
			b: r,
			minX: Math.min(t[0], r[0]),
			maxX: Math.max(t[0], r[0]),
			minY: Math.min(t[1], r[1]),
			maxY: Math.max(t[1], r[1])
		};
	}).sort((e, t) => e.minX - t.minX);
	for (let e = 0; e < t.length; e++) {
		let { a: n, b: r, maxX: i, minY: a, maxY: o } = t[e];
		for (let s = e + 1; s < t.length && t[s].minX <= i; s++) {
			let { a: e, b: i, minY: c, maxY: l } = t[s];
			if (c > o || l < a) continue;
			let u = ks(n, r, e), d = ks(n, r, i), f = ks(e, i, n), p = ks(e, i, r);
			if (u === 0n && e !== n && e !== r && As(e, n, r) || d === 0n && i !== n && i !== r && As(i, n, r) || f === 0n && n !== e && n !== i && As(n, e, i) || p === 0n && r !== e && r !== i && As(r, e, i) || u * d < 0n && f * p < 0n) return !1;
		}
	}
	return !0;
}
function Ms(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	e.forEach((e, i) => {
		if (e.type === 3) for (let a of e.geometry) {
			if (!a.every((e) => e.every(Number.isSafeInteger))) continue;
			let o = a.map(bs);
			o.forEach((e, t) => n.set(e, a[t]));
			let s = [];
			for (let e = 0; e < o.length; e++) {
				let t = o[e], n = o[(e + 1) % o.length];
				if (t === n) continue;
				let a = {
					feature: i,
					from: t,
					to: n
				};
				s.push(a), xs(r, t < n ? `${t}:${n}` : `${n}:${t}`, a);
			}
			if (e.geometry.length === 1 && o.length >= 3 && new Set(o).size === o.length) {
				let e = Ts(a);
				e > 0n && t.set(i, {
					edges: s,
					area: e
				});
			}
		}
	});
	let i = [], a = /* @__PURE__ */ new Map();
	for (let o of r.values()) {
		if (o.length !== 2) continue;
		let [r, s] = o;
		r.feature !== s.feature && r.from === s.to && t.has(r.feature) && t.has(s.feature) && Ss(e[r.feature], e[s.feature]) && (i.push([r, s]), a.set(r.from, n.get(r.from)), a.set(r.to, n.get(r.to)));
	}
	if (i.length === 0) return e;
	let o = Es(n.values()), s = Es(a.values()), c = /* @__PURE__ */ new Set();
	for (let [e] of r.values()) for (let t of Os(n.get(e.from), n.get(e.to), s)) c.add(t);
	let l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
	for (let [e, t] of i) {
		let r = n.get(e.from), i = n.get(e.to);
		c.has(r) || c.has(i) || !Os(r, i, o).next().done || (l.add(e), l.add(t), xs(u, e.feature, t.feature), xs(u, t.feature, e.feature));
	}
	let d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Set();
	for (let r of u.keys()) {
		if (d.has(r)) continue;
		let i = [r];
		d.add(r);
		for (let e of i) for (let t of u.get(e)) d.has(t) || (d.add(t), i.push(t));
		let a = /* @__PURE__ */ new Map(), o = 0n, s = 0, c = r;
		for (let e of i) {
			c = Math.min(c, e);
			let n = t.get(e);
			o += n.area;
			for (let e of n.edges) l.has(e) || (s++, a.set(e.from, e.to));
		}
		if (s < 3 || a.size !== s) continue;
		let m = a.keys().next().value, h = [], g = m;
		do
			h.push(n.get(g)), g = a.get(g);
		while (g !== void 0 && g !== m && h.length < s);
		if (g === m && h.length === s && Ts(h) === o && js(h)) {
			f.set(c, {
				...e[c],
				geometry: [h]
			});
			for (let e of i) e !== c && p.add(e);
		}
	}
	return p.size === 0 ? e : e.flatMap((e, t) => p.has(t) ? [] : [f.get(t) ?? e]);
}
function Ns(e) {
	let t = /* @__PURE__ */ new Map();
	return Ms(ws(e.map((e) => {
		let n = e.type === 2 || e.type === 3 ? e.geometry.map((e) => Array.from({ length: e.length / 2 }, (t, n) => [e[n * 2], e[n * 2 + 1]])) : [], r = {
			...e,
			geometry: n
		};
		return t.set(r, e), r;
	}))).map((e) => t.get(e) ?? {
		...e,
		geometry: e.geometry.map((e) => Int32Array.from(e.flat()))
	});
}
// src/archive.ts
function Ps(e) {
	return Gi(e).map((e) => ({
		name: e.name,
		extent: e.extent,
		features: e.getFeatures().map((e) => ({
			id: e.id,
			type: e.geometry.type,
			parts: e.geometry.coordinates,
			properties: e.properties
		}))
	}));
}
function Fs(e) {
	let t = new $i(new la(e));
	return Object.values(t.layers).map((e) => {
		let t = [];
		for (let n = 0; n < e.length; n++) {
			let r = e.feature(n);
			t.push({
				id: r.id,
				type: r.type === 1 ? 3 : r.type === 2 ? 4 : r.type === 3 ? 5 : -1,
				parts: r.loadGeometry(),
				properties: r.properties
			});
		}
		return {
			name: e.name,
			extent: e.extent,
			features: t
		};
	});
}
function Is(e) {
	let t = 0;
	for (; t < e.length && e[t] & 128;) t++;
	return e[t + 1] === 1;
}
function Ls(e) {
	return e.length === 0 ? [] : Is(e) ? Ps(e) : Fs(e);
}
function Rs(e) {
	return e.length === 0 ? [] : Is(e) ? Ro(e) : Io(e);
}
function zs(e, t) {
	let n = [];
	for (let r of e) {
		if (r.type !== 3) {
			n.push(r);
			continue;
		}
		let e = [], i = !1;
		for (let n of r.geometry) {
			let r;
			if (n instanceof Int32Array) r = No(n);
			else {
				r = 0;
				for (let e = 0, t = n.length - 1; e < n.length; t = e++) r += n[t][0] * n[e][1] - n[e][0] * n[t][1];
				r /= 2;
			}
			r > 0 && (i = r >= t), i && e.push(n);
		}
		e.length && n.push({
			...r,
			geometry: e
		});
	}
	return n;
}
function Bs(e, t) {
	return e === !1 || t > 6 ? !1 : {
		minZoom: e?.minZoom ?? 0,
		layers: e?.layers
	};
}
function Vs(e, t) {
	let n = .06 * (Math.sqrt(Math.PI / 3) / 2 ** t * (180 / Math.PI)), r = Math.max(Math.abs(e.north), Math.abs(e.south)), i = n / Math.max(Math.cos(r * Math.PI / 180), .01);
	return {
		west: Math.max(-180, e.west - i),
		east: Math.min(180, e.east + i),
		south: Math.max(-90, e.south - n),
		north: Math.min(90, e.north + n)
	};
}
async function Hs(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`EqualTiles: ${e} returned ${t.status}`);
	let n = new Uint8Array(await t.arrayBuffer()), r;
	if (n[0] === 31 && n[1] === 139) {
		let e = new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));
		r = await new Response(e).text();
	} else r = new TextDecoder().decode(n);
	return JSON.parse(r);
}
var Us = class {
	baseUrl;
	opts;
	layerMinOrder;
	decoded = /* @__PURE__ */ new Map();
	built = /* @__PURE__ */ new Map();
	builtBytes = 0;
	building = /* @__PURE__ */ new Map();
	reading = /* @__PURE__ */ new Map();
	overview;
	overviewOption;
	minZoom;
	cachedVertices = 0;
	cacheSizes = /* @__PURE__ */ new Map();
	layerMaxOrder;
	readTile;
	indexPromise;
	loadedIndex;
	faces = /* @__PURE__ */ new Map();
	cache = /* @__PURE__ */ new Map();
	constructor(e, t = {}) {
		this.baseUrl = e.replace(/\/+$/, "");
		let n = {
			...t,
			...t.bundles?.[this.baseUrl] ?? {}
		};
		this.opts = {
			orderOffset: n.orderOffset ?? -.5,
			maxSourceTiles: n.maxSourceTiles ?? 32,
			cacheSize: n.cacheSize ?? 256,
			extent: n.extent ?? 4096,
			buffer: n.buffer ?? 64,
			simplify: n.simplify ?? 1,
			stitchFeatures: n.stitchFeatures ?? !1,
			maxRequests: n.maxRequests ?? 16,
			cacheVertices: n.cacheVertices ?? 8e6,
			wholeFeatures: n.wholeFeatures ?? !1,
			cacheTileBytes: n.cacheTileBytes ?? 67108864,
			floorMaxTiles: n.floorMaxTiles ?? 64,
			floorMinArea: n.floorMinArea ?? 36
		}, this.overviewOption = n.overview, this.minZoom = n.minZoom, this.overview = !1, this.layerMaxOrder = n.layerMaxOrder ?? {}, this.layerMinOrder = n.layerMinOrder ?? {}, this.indexPromise = (n.index ? Promise.resolve(n.index) : Hs(`${this.baseUrl}/index.json`)).then((e) => (this.loadedIndex = e, e)), this.indexPromise.catch(() => {}), this.readTile = n.readTile ?? ((e, t, n, r) => this.readFromPmtiles(e, t, n, r));
	}
	index() {
		return this.indexPromise;
	}
	async readFromPmtiles(e, t, n, r) {
		let i = (await this.indexPromise).faces.find((t) => t.face === e);
		if (!i) return;
		let a = this.faces.get(e);
		return a || (a = new je(new Ae(`${this.baseUrl}/${i.file}`), { maxRequests: this.opts.maxRequests }), this.faces.set(e, a)), a.read(t, n, r);
	}
	readRaw(e, t, n, r) {
		return this.readTile(e, t, n, r);
	}
	requestStats() {
		let e = {
			requests: 0,
			bytes: 0,
			tiles: 0
		};
		for (let t of this.faces.values()) e.requests += t.stats.requests, e.bytes += t.stats.bytes, e.tiles += t.stats.tiles;
		return e;
	}
	projectedTile(e, t, n) {
		let r = `${e}/${t}${n ? "/" + n.join(",") : ""}`, i = this.cache.get(r);
		if (i) return this.cache.delete(r), this.cache.set(r, i), i;
		let a = Ka(e, t), o = n ? (e) => n.includes(e) : void 0, s = this.readTile(a.face, e, a.ix, a.iy);
		this.reading.set(r, s);
		let c = () => {
			this.reading.get(r) === s && this.reading.delete(r);
		};
		s.then(c, c);
		let l = s.then((t) => t ? qo(Rs(t), e, a, o) : null);
		return this.cache.set(r, l), l.then((e) => {
			this.cache.get(r) === l && e && (this.cacheSizes.set(r, e.vertices), this.cachedVertices += e.vertices, this.evict());
		}, () => this.drop(r)), this.evict(), l;
	}
	readDone(e, t, n) {
		return this.reading.get(`${e}/${t}${n ? "/" + n.join(",") : ""}`)?.catch(() => {}) ?? Promise.resolve();
	}
	drop(e) {
		this.cache.delete(e);
		let t = this.cacheSizes.get(e);
		t !== void 0 && (this.cachedVertices -= t, this.cacheSizes.delete(e));
	}
	evict() {
		for (; this.cache.size > this.opts.cacheSize || this.cachedVertices > this.opts.cacheVertices && this.cache.size > 1;) this.drop(this.cache.keys().next().value);
	}
	async plan(e, t, n) {
		let r = await this.indexPromise, i = ho(e, t, n), a = this.orderFor(e, i, r);
		return {
			order: a,
			tiles: uo(a, this.opts.wholeFeatures ? Vs(i, a) : i)
		};
	}
	orderFor(e, t, n, r = this.opts.orderOffset) {
		return io(e, (t.north + t.south) / 2, n.minOrder, n.maxOrder, r);
	}
	waitForIndex(e) {
		return e ? new Promise((t, n) => {
			let r = () => n(e.reason);
			e.addEventListener("abort", r, { once: !0 }), this.indexPromise.then(t, n).then(() => e.removeEventListener("abort", r));
		}) : this.indexPromise;
	}
	async mercatorTile(e, t, n, r, i, a) {
		r?.throwIfAborted();
		let o = this.loadedIndex ?? await this.waitForIndex(r);
		r?.throwIfAborted();
		let s = ho(e, t, n), c = this.orderFor(e, s, o, a);
		return this.shared(`${e}/${t}/${n}/${c}`, (r, i) => this.buildMercatorTile(e, t, n, s, o, c, r, i), r, i);
	}
	shared(e, t, n, r) {
		let i = this.built.get(e);
		if (i) return this.built.delete(e), this.built.set(e, i), r?.(), Promise.resolve(i);
		let a = this.building.get(e);
		if (!a) {
			let n = new AbortController(), r, i = new Promise((e) => {
				r = e;
			}), o = t(n.signal, r).then((t) => (this.keep(e, t), t));
			o.then(r, r), a = {
				promise: o,
				fetched: i,
				ac: n,
				waiters: 0,
				pinned: !1
			}, this.building.set(e, a);
			let s = () => {
				this.building.get(e) === a && this.building.delete(e);
			};
			o.then(s, s);
		}
		let o = a;
		return r && o.fetched.then(r), n ? n.aborted ? Promise.reject(n.reason ?? new DOMException("Aborted", "AbortError")) : (o.waiters++, new Promise((t, r) => {
			let i = () => {
				o.waiters--, o.waiters === 0 && !o.pinned && (this.building.get(e) === o && this.building.delete(e), o.ac.abort()), r(n.reason ?? new DOMException("Aborted", "AbortError"));
			};
			n.addEventListener("abort", i, { once: !0 }), o.promise.then((e) => {
				n.removeEventListener("abort", i), o.waiters--, t(e);
			}, (e) => {
				n.removeEventListener("abort", i), o.waiters--, r(e);
			});
		})) : (o.pinned = !0, o.promise);
	}
	hasMercatorTile(e, t, n, r) {
		if (!this.loadedIndex) return !1;
		let i = this.orderFor(e, ho(e, t, n), this.loadedIndex, r);
		return this.built.has(`${e}/${t}/${n}/${i}`);
	}
	keep(e, t) {
		for (this.built.set(e, t), this.builtBytes += t.byteLength + 64; this.builtBytes > this.opts.cacheTileBytes && this.built.size > 1;) {
			let [e, t] = this.built.entries().next().value;
			this.built.delete(e), this.builtBytes -= t.byteLength + 64;
		}
	}
	async buildMercatorTile(e, t, n, r, i, a, o, s) {
		let c = uo(a, this.opts.wholeFeatures ? Vs(r, a) : r);
		this.overview = Bs(this.overviewOption, i.minOrder);
		let l = e < i.minOrder + 2 && !!this.overview;
		if (l && this.overview && e < this.overview.minZoom) return /* @__PURE__ */ new Uint8Array();
		let u = !l && e < i.minOrder + 1;
		if (u && (this.minZoom === void 0 || e < this.minZoom || c.length > this.opts.floorMaxTiles) || !l && !u && c.length > this.opts.maxSourceTiles) return /* @__PURE__ */ new Uint8Array();
		let d = /* @__PURE__ */ new Map();
		for (let [e, t] of Object.entries(this.layerMaxOrder)) t >= a || (d.has(t) || d.set(t, /* @__PURE__ */ new Set()), d.get(t).add(e));
		let f = /* @__PURE__ */ new Map();
		for (let [e, t] of Object.entries(this.layerMinOrder)) t <= a || (f.has(t) || f.set(t, /* @__PURE__ */ new Set()), f.get(t).add(e));
		let p = (await this.index()).layers, m = new Set([...d.values(), ...f.values()].flatMap((e) => [...e])), h = m.size && p ? p.filter((e) => !m.has(e)) : void 0, g = [{
			order: a,
			tiles: c,
			layers: l && this.overview ? this.overview.layers ?? h : h
		}];
		for (let [e, t] of d) g.push({
			order: e,
			tiles: uo(e, r),
			layers: [...t].sort()
		});
		let _ = /* @__PURE__ */ new Set();
		for (let [e, t] of f) {
			let n = uo(e, r);
			if (!(n.length > this.opts.floorMaxTiles)) {
				g.push({
					order: e,
					tiles: n,
					layers: [...t].sort()
				});
				for (let e of t) _.add(e);
			}
		}
		let v = g.map((e) => Promise.all(e.tiles.map((t) => this.projectedTile(e.order, t, e.layers))));
		Promise.all(g.flatMap((e) => e.tiles.map((t) => this.readDone(e.order, t, e.layers)))).then(s);
		let y = await Promise.all(v);
		o.throwIfAborted();
		let b = /* @__PURE__ */ new Map(), x = {
			z: e,
			x: t,
			y: n,
			extent: this.opts.extent,
			buffer: this.opts.buffer,
			simplify: this.opts.simplify
		};
		for (let e of y) for (let t of e) t && es(t, x, b);
		let S = this.opts.floorMinArea * (this.opts.extent / 512) ** 2, C = [];
		for (let [e, t] of b) {
			let n = _.has(e), r = n || u ? zs(t, S) : t;
			this.opts.stitchFeatures && (r = Ns(r)), n && (r = zo(r)), n && u && (r = zs(r, S)), l && (r = zo(r)), r.length && C.push({
				name: e,
				extent: this.opts.extent,
				features: r
			});
		}
		return bo(C);
	}
	async gridTileBelow(e, t, n, r, i) {
		if (this.minZoom === void 0 || e < this.minZoom) return /* @__PURE__ */ new Uint8Array();
		let a = 2 ** (r - e);
		if (a * a > this.opts.floorMaxTiles) return /* @__PURE__ */ new Uint8Array();
		let o = +!!this.opts.wholeFeatures, s = [], c = [];
		for (let e = -o; e < a + o; e++) for (let i = -o; i < a + o; i++) {
			let o = ds(r, t * a + i, n * a + e);
			o && (i >= 0 && i < a && e >= 0 && e < a && s.push({
				face: o.face,
				a: i,
				b: e
			}), c.push(this.decodedTile(o.face, o.order, o.ix, o.iy).then((t) => ({
				a: i,
				b: e,
				layers: t
			}))));
		}
		let l = await Promise.all(c);
		i?.throwIfAborted();
		let u = Ws(l, a, this.opts.buffer), d = this.opts.floorMinArea * (this.opts.extent / 512) ** 2;
		return d > 0 && (u = u.map((e) => ({
			...e,
			features: zs(e.features, d)
		})).filter((e) => e.features.length)), s.length && u.push(qs(s, a)), bo(u);
	}
	decodedTile(e, t, n, r) {
		let i = `${e}/${t}/${n}/${r}`, a = this.decoded.get(i);
		if (a) return this.decoded.delete(i), this.decoded.set(i, a), a;
		let o = this.readTile(e, t, n, r).then((e) => e ? Ls(e) : null);
		for (o.catch(() => this.decoded.delete(i)), this.decoded.set(i, o); this.decoded.size > 64;) this.decoded.delete(this.decoded.keys().next().value);
		return o;
	}
	healpixTile(e, t, n, r, i) {
		return this.shared(`healpix/${e}/${t}/${n}`, (r) => this.buildHealpixTile(e, t, n, r), r, i);
	}
	async buildHealpixTile(e, t, n, r) {
		let i = (await this.index()).minOrder + 3;
		if (e >= i) {
			let i = ds(e, t, n);
			if (!i) return /* @__PURE__ */ new Uint8Array();
			let a;
			if (this.opts.wholeFeatures) {
				let e = 2 ** i.order, t = [];
				await Promise.all([
					-1,
					0,
					1
				].flatMap((n) => [
					-1,
					0,
					1
				].map(async (r) => {
					let a = i.ix + r, o = i.iy + n;
					a < 0 || o < 0 || a >= e || o >= e || t.push({
						dx: r,
						dy: n,
						layers: await this.decodedTile(i.face, i.order, a, o)
					});
				}))), r?.throwIfAborted(), a = Gs(t, this.opts.buffer);
			} else {
				let e = await this.readTile(i.face, i.order, i.ix, i.iy);
				r?.throwIfAborted(), a = e ? ms(Ls(e)) : [];
			}
			return a.push(qs([{
				face: i.face,
				a: 0,
				b: 0
			}], 1)), bo(a);
		}
		if (this.overview = Bs(this.overviewOption, (await this.index()).minOrder), !this.overview) return this.gridTileBelow(e, t, n, i, r);
		if (e < this.overview.minZoom) return /* @__PURE__ */ new Uint8Array();
		let a = 2 ** (i - e), o = this.overview.layers, s = [], c = [];
		for (let e = 0; e < a; e++) for (let r = 0; r < a; r++) {
			let l = ds(i, t * a + r, n * a + e);
			l && (c.push({
				face: l.face,
				a: r,
				b: e
			}), s.push(this.readTile(l.face, l.order, l.ix, l.iy).then((t) => t ? {
				a: r,
				b: e,
				layers: ms(Ls(t).filter((e) => !o || o.includes(e.name)))
			} : null)));
		}
		let l = await Promise.all(s);
		r?.throwIfAborted();
		let u = /* @__PURE__ */ new Map();
		for (let e of l) if (e) for (let t of e.layers) {
			let n = u.get(t.name);
			n || (n = {
				name: t.name,
				extent: t.extent,
				features: []
			}, u.set(t.name, n));
			let r = t.extent;
			for (let i of t.features) n.features.push({
				...i,
				geometry: i.geometry.map((t) => t.map(([t, n]) => [(e.a * r + t) / a, (e.b * r + n) / a]))
			});
		}
		let d = [...u.values()].map((e) => ({
			...e,
			features: zo(Js(e.features, this.opts.simplify))
		}));
		return c.length && d.push(qs(c, a)), bo(d);
	}
};
function Ws(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of e) {
		if (!i.layers) continue;
		let e = i.a >= 0 && i.a < t && i.b >= 0 && i.b < t;
		for (let a of ms(i.layers)) {
			let o = a.extent, s = -n, c = o + n, l = r.get(a.name);
			l || (l = {
				name: a.name,
				extent: o,
				features: []
			}, r.set(a.name, l));
			for (let n of a.features) {
				if (n.type === 1) {
					e && l.features.push({
						...n,
						geometry: n.geometry.map((e) => e.map(([e, n]) => [Math.round((e + i.a * o) / t), Math.round((n + i.b * o) / t)]))
					});
					continue;
				}
				let r = n.geometry.map((e) => e.map(([e, n]) => [(e + i.a * o) / t, (n + i.b * o) / t])), a = 1e400, u = -1e400, d = 1e400, f = -1e400;
				for (let e of r) for (let [t, n] of e) t < a && (a = t), t > u && (u = t), n < d && (d = n), n > f && (f = n);
				if (u < s || a > c || f < s || d > c) continue;
				let p = [];
				if (n.type === 2) for (let e of r) for (let t of ys(e, s, c)) {
					let e = t.map(([e, t]) => [Math.round(e), Math.round(t)]);
					e.length > 1 && p.push(e);
				}
				else {
					let e = !1;
					for (let t of r) {
						let n = 0;
						for (let e = 0, r = t.length - 1; e < t.length; r = e++) n += t[r][0] * t[e][1] - t[e][0] * t[r][1];
						let r = n > 0;
						if (!r && !e) continue;
						let i = vs(t, s, c).map(([e, t]) => [Math.round(e), Math.round(t)]), a = i.length >= 3;
						r && (e = a), a && p.push(i);
					}
				}
				p.length && l.features.push({
					...n,
					geometry: p
				});
			}
		}
	}
	return [...r.values()].filter((e) => e.features.length);
}
function Gs(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) if (r.layers) for (let e of ms(r.layers)) {
		let i = e.extent, a = r.dx * i, o = -r.dy * i, s = -t, c = i + t, l = n.get(e.name);
		l || (l = {
			name: e.name,
			extent: i,
			features: []
		}, n.set(e.name, l));
		for (let t of e.features) {
			if (t.type === 1) {
				r.dx === 0 && r.dy === 0 && l.features.push(t);
				continue;
			}
			let e = t.geometry.map((e) => e.map(([e, t]) => [e + a, t + o]));
			if (e.every((e) => e.every(([e, t]) => e < s || e > c || t < s || t > c)) && (r.dx !== 0 || r.dy !== 0)) {
				let t = e.flat().map((e) => e[0]), n = e.flat().map((e) => e[1]);
				if (Math.max(...t) < s || Math.min(...t) > c || Math.max(...n) < s || Math.min(...n) > c) continue;
			}
			let n = [];
			if (t.type === 2) for (let t of e) for (let e of ys(t, s, c)) {
				let t = e.map(([e, t]) => [Math.round(e), Math.round(t)]);
				t.length > 1 && n.push(t);
			}
			else {
				let t = !1;
				for (let r of e) {
					let e = 0;
					for (let t = 0, n = r.length - 1; t < r.length; n = t++) e += r[n][0] * r[t][1] - r[t][0] * r[n][1];
					let i = e > 0;
					if (!i && !t) continue;
					let a = vs(r, s, c).map(([e, t]) => [Math.round(e), Math.round(t)]), o = a.length >= 3;
					i && (t = o), o && n.push(a);
				}
			}
			n.length && l.features.push({
				...t,
				geometry: n
			});
		}
	}
	return [...n.values()].filter((e) => e.features.length);
}
var Ks = "healpix";
function qs(e, t) {
	let n = 4096, r = /* @__PURE__ */ new Map();
	for (let i of e) {
		let e = Math.round(i.a * n / t), a = Math.round((i.a + 1) * n / t), o = Math.round(i.b * n / t), s = Math.round((i.b + 1) * n / t), c = [
			[e, o],
			[a, o],
			[a, s],
			[e, s]
		];
		r.has(i.face) || r.set(i.face, []), r.get(i.face).push(c);
	}
	return {
		name: Ks,
		extent: n,
		features: [...r].map(([e, t]) => ({
			type: 3,
			geometry: t,
			properties: { face: e }
		}))
	};
}
function Js(e, t) {
	let n = [];
	for (let r of e) {
		let e = [], i = !1;
		for (let n of r.geometry) {
			let a = [];
			for (let [e, t] of n) {
				let n = Math.round(e), r = Math.round(t), i = a[a.length - 1];
				i && i[0] === n && i[1] === r || a.push([n, r]);
			}
			if (r.type === 3) {
				a.length > 1 && a[0][0] === a[a.length - 1][0] && a[0][1] === a[a.length - 1][1] && a.pop();
				let n = t > 0 ? _s(a, t) : a, r = 0;
				for (let e = 0, t = n.length - 1; e < n.length; t = e++) r += n[t][0] * n[e][1] - n[e][0] * n[t][1];
				let o = r > 0;
				if (!o && !i) continue;
				let s = n.length >= 3 && Math.abs(r / 2) >= Math.max(t * t, .5);
				o && (i = s), s && e.push(n);
			} else if (r.type === 2) {
				let n = t > 0 ? gs(a, t) : a;
				n.length > 1 && e.push(n);
			} else e.push(a);
		}
		e.length && n.push({
			...r,
			geometry: e
		});
	}
	return n;
}
// src/png.ts
var Ys = (() => {
	let e = /* @__PURE__ */ new Uint32Array(256);
	for (let t = 0; t < 256; t++) {
		let n = t;
		for (let e = 0; e < 8; e++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1;
		e[t] = n >>> 0;
	}
	return e;
})();
function Xs(e, t, n) {
	let r = 0xffffffff;
	for (let i = t; i < n; i++) r = Ys[(r ^ e[i]) & 255] ^ r >>> 8;
	return (r ^ 0xffffffff) >>> 0;
}
function Zs(e, t, n) {
	let r = 3 * e + 1, i = r * t, a = Math.max(1, Math.ceil(i / 65535)), o = 2 + i + 5 * a + 4, s = new Uint8Array(33 + (12 + o) + 12), c = new DataView(s.buffer);
	s.set([
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	], 0);
	let l = 8, u = (e, t, n) => {
		c.setUint32(l, t);
		for (let t = 0; t < 4; t++) s[l + 4 + t] = e.charCodeAt(t);
		n(l + 8), c.setUint32(l + 8 + t, Xs(s, l + 4, l + 8 + t)), l += 12 + t;
	};
	return u("IHDR", 13, (n) => {
		c.setUint32(n, e), c.setUint32(n + 4, t), s.set([
			8,
			2,
			0,
			0,
			0
		], n + 8);
	}), u("IDAT", o, (t) => {
		s[t] = 120, s[t + 1] = 1;
		let a = t + 2, o = 0, l = 1, u = 0, d = 0, f = 0;
		for (; o < i || o === 0;) {
			let t = Math.min(65535, i - o);
			s[a] = +(o + t === i), s[a + 1] = t & 255, s[a + 2] = t >> 8, s[a + 3] = ~t & 255, s[a + 4] = ~t >> 8 & 255, a += 5;
			for (let i = 0; i < t; i++) {
				let t = f === 0 ? 0 : n[d * 3 * e + f - 1];
				s[a++] = t, l = (l + t) % 65521, u = (u + l) % 65521, ++f === r && (f = 0, d++);
			}
			if (o += t, t === 0) break;
		}
		c.setUint32(a, (u << 16 | l) >>> 0);
	}), u("IEND", 0, () => {}), s;
}
// src/dem.ts
async function Qs(e) {
	let t = new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
	return new Uint8Array(await new Response(t).arrayBuffer());
}
function $s(e) {
	if (e[0] !== 72 || e[1] !== 68) throw Error("hpxd: bad magic");
	let t = e[2], n = e[3], r = e[4], i = e[5] | e[6] << 8;
	if (t !== 1 && t !== 2) throw Error(`hpxd: unknown version ${t}`);
	let a = 7, o = 1;
	t === 2 && (o = e[a++]);
	let s = i * i, c = null, l = s;
	if (n & 1) {
		c = new Uint8Array(s), l = 0;
		for (let t = 0; t < s >> 3; t++) {
			let n = e[a + t];
			if (n !== 0) for (let e = 0; e < 8; e++) n >> e & 1 && (c[t << 3 | e] = 1, l++);
		}
		a += s >> 3;
	}
	let u = new Int32Array(l), d = e.length;
	for (let t = 0; t < l; t++) {
		if (a >= d) throw Error("hpxd: truncated");
		let n = e[a++], r;
		if (n < 128) r = n;
		else {
			r = n & 127;
			let t = 7;
			do {
				if (a >= d) throw Error("hpxd: truncated");
				n = e[a++], r += (n & 127) * 2 ** t, t += 7;
			} while (n & 128);
		}
		u[t] = r < 0x80000000 ? r >>> 1 ^ -(r & 1) : r % 2 == 1 ? -(r + 1) / 2 : r / 2;
	}
	if (a !== e.length) throw Error(`hpxd: ${e.length - a} bytes left over`);
	return {
		version: t,
		tol: r,
		width: i,
		div: o,
		valid: c,
		q: u
	};
}
function ec(e, t, n, r = 1, i = null) {
	let a = new Float32Array(t * t), o = (n & 1) * (t / 2), s = (n >> 1) * (t / 2), c = new Int32Array(t), l = new Int32Array(t), u = new Float64Array(t);
	for (let e = 0; e < t; e++) {
		let n = o + e / 2 - .25;
		n < 0 ? n = 0 : n > t - 1 && (n = t - 1), c[e] = Math.floor(n), l[e] = Math.min(t - 1, c[e] + 1), u[e] = n - c[e];
	}
	for (let n = 0; n < t; n++) {
		let o = s + n / 2 - .25;
		o < 0 ? o = 0 : o > t - 1 && (o = t - 1);
		let d = Math.floor(o), f = Math.min(t - 1, d + 1), p = o - d;
		for (let o = 0; o < t; o++) {
			let s = c[o], m = l[o], h = u[o], g = d * t + s, _ = d * t + m, v = f * t + s, y = f * t + m;
			if (i && !(i[g] && i[_] && i[v] && i[y])) {
				a[n * t + o] = 0;
				continue;
			}
			let b = (e[g] * (1 - h) + e[_] * h) * (1 - p) + (e[v] * (1 - h) + e[y] * h) * p;
			a[n * t + o] = Number.isNaN(b) ? 0 : r > 0 ? Math.round(b / r) * r : b;
		}
	}
	return a;
}
function tc(e, t) {
	let n = e.width * e.width, r = new Float32Array(n), i = (2 * e.tol + 1) / e.div, a = 0;
	for (let o = 0; o < n; o++) e.valid && !e.valid[o] ? r[o] = NaN : r[o] = (t ? t[o] : 0) + e.q[a++] * i;
	return r;
}
function nc(e, t, n) {
	let r = e + 32768;
	r > 0 ? r > 65535.99 && (r = 65535.99) : r = 0;
	let i = Math.floor(r);
	t[n] = i >> 8, t[n + 1] = i & 255, t[n + 2] = Math.floor((r - i) * 256);
}
function rc(e, t, n, r, i, a = 0) {
	let o = 2 ** e, s = Math.atan(Math.sinh(Math.PI * (1 - 2 * (t + .5) / o))), c = Math.sqrt(Math.PI / 3) * n * o / (r * 2 * Math.PI * Math.cos(s));
	return Math.max(0, Math.min(i, Math.ceil(Math.log2(c) + a - 1e-9)));
}
var ic = class {
	read;
	index;
	tileSize;
	orderOffset;
	cacheTiles;
	cacheOutput;
	grids = /* @__PURE__ */ new Map();
	built = /* @__PURE__ */ new Map();
	building = /* @__PURE__ */ new Map();
	constructor(e, t, n = {}) {
		this.read = e, this.index = t, this.tileSize = n.tileSize ?? 512, this.orderOffset = n.orderOffset ?? -1, this.cacheTiles = n.cacheTiles ?? 64, this.cacheOutput = n.cacheOutput ?? 32;
	}
	grid(e, t, n, r) {
		let i = `${e}/${t}/${n}/${r}`, a = this.grids.get(i);
		if (a) return this.grids.delete(i), this.grids.set(i, a), a;
		let o = (async () => {
			let i = (await this.index).rootOrder ?? 2, a = this.read(e, t, n, r), o = t > i ? this.grid(e, t - 1, n >> 1, r >> 1) : Promise.resolve(null), [s, c] = await Promise.all([a, o]);
			if (!s || t > i && !c) return null;
			let l = $s(await Qs(s)), u = l.width;
			if (t <= i) {
				let e = tc(l, null);
				for (let t = 0; t < e.length; t++) Number.isNaN(e[t]) && (e[t] = 0);
				return {
					order: t,
					width: u,
					fill: e,
					valid: l.valid
				};
			}
			let d = n & 1 | (r & 1) << 1, f = tc(l, ec(c.fill, u, d, 1 / l.div, c.valid));
			if (l.valid) {
				let e = ec(c.fill, u, d, 0);
				for (let t = 0; t < f.length; t++) l.valid[t] || (f[t] = e[t]);
			}
			return {
				order: t,
				width: u,
				fill: f,
				valid: l.valid
			};
		})();
		for (this.grids.set(i, o), o.catch(() => this.grids.delete(i)); this.grids.size > this.cacheTiles;) this.grids.delete(this.grids.keys().next().value);
		return o;
	}
	async resolve(e, t, n, r) {
		for (let i = t; i >= 0; i--) {
			let a = await this.grid(e, i, n >> t - i, r >> t - i);
			if (a) return a;
		}
		return null;
	}
	hasMercatorTile(e, t, n) {
		return this.built.has(`${e}/${t}/${n}`);
	}
	mercatorTile(e, t, n, r) {
		let i = `${e}/${t}/${n}`, a = this.built.get(i);
		if (a) return this.built.delete(i), this.built.set(i, a), Promise.resolve(a);
		let o = this.building.get(i);
		return o || (o = this.buildMercatorTile(e, t, n).then((e) => {
			for (this.built.set(i, e); this.built.size > this.cacheOutput;) this.built.delete(this.built.keys().next().value);
			return e;
		}).finally(() => this.building.delete(i)), this.building.set(i, o)), r ? new Promise((e, t) => {
			let n = () => t(Object.assign(/* @__PURE__ */ Error("aborted"), { name: "AbortError" }));
			r.aborted ? n() : (r.addEventListener("abort", n, { once: !0 }), o.then(e, t));
		}) : o;
	}
	healpixTile(e, t, n) {
		let r = `healpix/${e}/${t}/${n}`, i = this.built.get(r);
		if (i) return this.built.delete(r), this.built.set(r, i), Promise.resolve(i);
		let a = this.building.get(r);
		return a || (a = this.buildHealpixTile(e, t, n).then((e) => {
			for (this.built.set(r, e); this.built.size > this.cacheOutput;) this.built.delete(this.built.keys().next().value);
			return e;
		}).finally(() => this.building.delete(r)), this.building.set(r, a)), a;
	}
	async buildHealpixTile(e, t, n) {
		let r = await this.index, i = r.width ?? 512, a = ds(e, t, n), o = a ? await this.resolve(a.face, Math.min(a.order, r.maxOrder), a.ix >> Math.max(0, a.order - r.maxOrder), a.iy >> Math.max(0, a.order - r.maxOrder)) : null, s = new Uint8Array(i * i * 3);
		if (!a || !o) {
			for (let e = 0; e < i * i; e++) nc(0, s, e * 3);
			return Zs(i, i, s);
		}
		let c = a.order - o.order, l = 2 ** c, u = o.width, d = o.fill, f = a.ix - (a.ix >> c << c), p = a.iy - (a.iy >> c << c);
		for (let e = 0; e < i; e++) {
			let t = (p + 1 - (e + .5) / i) / l * u - .5;
			t = t < 0 ? 0 : t > u - 1 ? u - 1 : t;
			let n = Math.floor(t), r = Math.min(u - 1, n + 1), a = t - n;
			for (let t = 0; t < i; t++) {
				let o = (f + (t + .5) / i) / l * u - .5;
				o = o < 0 ? 0 : o > u - 1 ? u - 1 : o;
				let c = Math.floor(o), p = Math.min(u - 1, c + 1), m = o - c;
				nc(m === 0 && a === 0 ? d[n * u + c] : (d[n * u + c] * (1 - m) + d[n * u + p] * m) * (1 - a) + (d[r * u + c] * (1 - m) + d[r * u + p] * m) * a, s, (e * i + t) * 3);
			}
		}
		return Zs(i, i, s);
	}
	async buildMercatorTile(e, t, n) {
		let r = await this.index, i = r.width ?? 512, a = this.tileSize, o = 2 ** e, s = rc(e, n, a, i, r.maxOrder, this.orderOffset), c = 2 ** s, l = c * i, u = l - 1, d = (e, t, n) => (e * c + n) * c + t, f = new Uint8Array(a * a), p = new Float64Array(a * a), m = new Float64Array(a * a), h = /* @__PURE__ */ new Map(), g = {
			face: 0,
			x: 0,
			y: 0
		}, _ = -1, v = (e, t, n) => {
			let r = Math.floor(t / i), a = Math.floor(n / i), o = d(e, r, a);
			o !== _ && (_ = o, h.has(o) || h.set(o, [
				e,
				r,
				a
			]));
		};
		for (let e = 0; e < a; e++) {
			let r = (n + (e + .5) / a) / o, s = Math.tanh(Math.PI * (1 - 2 * r));
			for (let n = 0; n < a; n++) {
				Va(s, ((t + (n + .5) / a) / o - .5) * 2 * Math.PI, g);
				let r = e * a + n, c = g.x * l - .5, d = g.y * l - .5;
				f[r] = g.face, p[r] = c, m[r] = d;
				let h = Math.max(0, Math.floor(c)), _ = Math.max(0, Math.floor(d)), y = Math.min(u, h + 1), b = Math.min(u, _ + 1);
				v(g.face, Math.min(u, h), Math.min(u, _)), (y % i === 0 || b % i === 0) && (v(g.face, y, _), v(g.face, h, b), v(g.face, y, b));
			}
		}
		let y = /* @__PURE__ */ new Map();
		await Promise.all([...h].map(async ([e, [t, n, r]]) => {
			y.set(e, await this.resolve(t, s, n, r));
		}));
		let b = (e, t, n) => {
			t = t < 0 ? 0 : t > u ? u : t, n = n < 0 ? 0 : n > u ? u : n;
			let r = Math.floor(t / i), a = Math.floor(n / i), o = y.get(d(e, r, a));
			if (!o) return 0;
			let c = s - o.order;
			if (c === 0) return o.fill[(n - a * i) * i + (t - r * i)];
			let l = 2 ** c, f = o.width, p = (t + .5) / l - .5 - (r >> c) * f, m = (n + .5) / l - .5 - (a >> c) * f;
			p = p < 0 ? 0 : p > f - 1 ? f - 1 : p, m = m < 0 ? 0 : m > f - 1 ? f - 1 : m;
			let h = Math.floor(p), g = Math.floor(m), _ = Math.min(f - 1, h + 1), v = Math.min(f - 1, g + 1), b = p - h, x = m - g, S = o.fill;
			return (S[g * f + h] * (1 - b) + S[g * f + _] * b) * (1 - x) + (S[v * f + h] * (1 - b) + S[v * f + _] * b) * x;
		}, x = new Uint8Array(a * a * 3), S = -1, C;
		for (let e = 0; e < a * a; e++) {
			let t = f[e], n = p[e], r = m[e], a = Math.floor(n), o = Math.floor(r), c = n - a, l = r - o, u, h = Math.floor(a / i), g = Math.floor(o / i), _ = a - h * i, v = o - g * i;
			if (a >= 0 && o >= 0 && _ < i - 1 && v < i - 1) {
				let n = d(t, h, g);
				n !== S && (S = n, C = y.get(n));
				let r = C;
				if (r && r.order === s) {
					let t = r.fill, n = v * i + _;
					u = (t[n] * (1 - c) + t[n + 1] * c) * (1 - l) + (t[n + i] * (1 - c) + t[n + i + 1] * c) * l, nc(u, x, e * 3);
					continue;
				}
			}
			u = (b(t, a, o) * (1 - c) + b(t, a + 1, o) * c) * (1 - l) + (b(t, a, o + 1) * (1 - c) + b(t, a + 1, o + 1) * c) * l, nc(u, x, e * 3);
		}
		return Zs(a, a, x);
	}
}, ac = class {
	options;
	archives = /* @__PURE__ */ new Map();
	dems = /* @__PURE__ */ new Map();
	constructor(e = {}) {
		this.options = e;
	}
	dem(e) {
		let t = this.dems.get(e);
		if (!t) {
			let n = this.archive(e);
			t = n.index().then((e) => e.kind === "raster-dem" ? new ic((e, t, r, i) => n.readRaw(e, t, r, i), Promise.resolve(e), {
				...this.options.dem,
				...this.options.bundles?.[n.baseUrl]?.dem
			}) : null), t.catch(() => this.dems.delete(e)), this.dems.set(e, t);
		}
		return t;
	}
	archive(e) {
		let t = this.archives.get(e);
		return t || (t = new Us(e, this.options), this.archives.set(e, t)), t;
	}
	add(e) {
		this.archives.set(e.baseUrl, e);
	}
	async tile(e, t, n, r, i, a, o) {
		let s = await this.dem(e), c = s ? await s.mercatorTile(t, n, r, i) : await this.archive(e).mercatorTile(t, n, r, i, a, o);
		return s && a?.(), c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength);
	}
	async healpixTile(e, t, n, r, i, a) {
		let o = await this.dem(e), s = o ? await o.healpixTile(t, n, r) : await this.archive(e).healpixTile(t, n, r, i, a);
		return o && a?.(), s.buffer.slice(s.byteOffset, s.byteOffset + s.byteLength);
	}
	async prefetch(e, t, n, r, i = !1, a) {
		let o = await this.dem(e);
		i ? o ? await o.healpixTile(t, n, r) : await this.archive(e).healpixTile(t, n, r) : o ? await o.mercatorTile(t, n, r) : await this.archive(e).mercatorTile(t, n, r, void 0, void 0, a);
	}
	index(e) {
		return this.archive(e).index();
	}
};
function oc(e, t = (e) => new ac(e)) {
	let n = t({}), r = /* @__PURE__ */ new Map();
	return async (i) => {
		if (i.type === "init") {
			n = t(i.options);
			return;
		}
		if (i.type === "cancel") {
			r.get(i.id)?.abort();
			return;
		}
		let a = new AbortController();
		r.set(i.id, a);
		try {
			if (i.type === "tile") {
				let t = await n.tile(i.base, i.z, i.x, i.y, a.signal, () => e({
					id: i.id,
					fetched: !0
				}), i.orderOffset);
				e({
					id: i.id,
					ok: !0,
					data: t
				}, [t]);
			} else if (i.type === "healpixTile") {
				let t = await n.healpixTile(i.base, i.z, i.x, i.y, a.signal, () => e({
					id: i.id,
					fetched: !0
				}));
				e({
					id: i.id,
					ok: !0,
					data: t
				}, [t]);
			} else i.type === "prefetch" ? (await n.prefetch(i.base, i.z, i.x, i.y, i.healpix, i.orderOffset), e({
				id: i.id,
				ok: !0,
				data: /* @__PURE__ */ new ArrayBuffer(0)
			})) : e({
				id: i.id,
				ok: !0,
				data: await n.index(i.base)
			});
		} catch (t) {
			let n = a.signal.aborted;
			e({
				id: i.id,
				ok: !1,
				error: t instanceof Error ? t.message : String(t),
				aborted: n
			});
		} finally {
			r.delete(i.id);
		}
	};
}
var sc = class {
	createWorker;
	options;
	demWorkers;
	workers;
	mapWorkers;
	demPool;
	nextId = 1;
	pending = /* @__PURE__ */ new Map();
	indexes = /* @__PURE__ */ new Map();
	constructor(e, t, n, r = 1) {
		this.createWorker = e, this.options = n, this.demWorkers = r, this.mapWorkers = Math.max(1, t), this.workers = Array.from({ length: this.mapWorkers }, () => this.spawn());
	}
	spawn() {
		let e = this.createWorker();
		return e.onmessage = (e) => {
			let t = e.data, n = this.pending.get(t.id);
			if (n) {
				if ("fetched" in t) n.onFetched?.();
				else if (this.pending.delete(t.id), t.ok) n.resolve(t.data);
				else {
					let e = Error(t.error);
					t.aborted && (e.name = "AbortError"), n.reject(e);
				}
			}
		}, e.postMessage({
			type: "init",
			options: this.options
		}), e;
	}
	async route(e, t, n, r) {
		if (this.demWorkers > 0 && (await this.index(e)).kind === "raster-dem") {
			this.demPool ??= Array.from({ length: this.demWorkers }, () => (this.workers.push(this.spawn()), this.workers.length - 1));
			let e = Math.max(0, t - 3), i = (n >> t - e) * 73856093 ^ (r >> t - e) * 19349663 ^ e * 83492791;
			return this.demPool[Math.abs(i) % this.demPool.length];
		}
		return this.workerFor(t, n, r, e);
	}
	bundleIndex = /* @__PURE__ */ new Map();
	workerFor(e, t, n, r = "") {
		let i = this.bundleIndex.get(r);
		i === void 0 && (i = this.bundleIndex.size, this.bundleIndex.set(r, i));
		let a = Math.max(0, e - 3), o = (t >> e - a) * 73856093 ^ (n >> e - a) * 19349663 ^ a * 83492791;
		return (Math.abs(o) + i) % this.mapWorkers;
	}
	send(e, t, n, r) {
		return new Promise((i, a) => {
			n?.aborted ? a(Object.assign(/* @__PURE__ */ Error("aborted"), { name: "AbortError" })) : (this.pending.set(t.id, {
				resolve: i,
				reject: a,
				onFetched: r
			}), n?.addEventListener("abort", () => {
				this.pending.delete(t.id) && (this.workers[e].postMessage({
					type: "cancel",
					id: t.id
				}), a(Object.assign(/* @__PURE__ */ Error("aborted"), { name: "AbortError" })));
			}, { once: !0 }), this.workers[e].postMessage(t));
		});
	}
	async tile(e, t, n, r, i, a, o) {
		return this.send(await this.route(e, t, n, r), {
			type: "tile",
			id: this.nextId++,
			base: e,
			z: t,
			x: n,
			y: r,
			orderOffset: o
		}, i, a);
	}
	async healpixTile(e, t, n, r, i, a) {
		return this.send(await this.route(e, t, n, r), {
			type: "healpixTile",
			id: this.nextId++,
			base: e,
			z: t,
			x: n,
			y: r
		}, i, a);
	}
	async prefetch(e, t, n, r, i = !1, a) {
		await this.send(await this.route(e, t, n, r), {
			type: "prefetch",
			id: this.nextId++,
			base: e,
			z: t,
			x: n,
			y: r,
			healpix: i,
			orderOffset: a
		});
	}
	index(e) {
		let t = this.indexes.get(e);
		return t || (t = this.send(0, {
			type: "index",
			id: this.nextId++,
			base: e
		}), t.catch(() => this.indexes.delete(e)), this.indexes.set(e, t)), t;
	}
	terminate() {
		for (let e of this.workers) e.terminate();
	}
};
// src/protocol.ts
function cc(e, t, n, r) {
	let i = [];
	for (let a = e - 1; a >= Math.max(0, r); a--) {
		let r = 2 ** a, o = 2 ** (e - a), s = Math.floor(t / o), c = Math.floor(n / o), l = (t + .5) / o - s < .5 ? -1 : 1, u = (n + .5) / o - c < .5 ? -1 : 1, d = /* @__PURE__ */ new Set();
		for (let [e, t] of [
			[0, 0],
			[l, 0],
			[0, u],
			[l, u]
		]) {
			let n = ((s + e) % r + r) % r, o = c + t;
			o < 0 || o >= r || d.has(`${n}/${o}`) || (d.add(`${n}/${o}`), i.push([
				a,
				n,
				o
			]));
		}
	}
	return i;
}
var lc = /^(.*)\/(\d+)\/(\d+)\/(\d+)(?:\.[a-z]+)?$/, uc = (e) => e.replace(/\/+$/, ""), dc = (e, t, n) => JSON.stringify([
	e,
	t,
	n
]) + "/", fc = class {
	scheme;
	backend;
	local;
	archiveOptions;
	orderOffsets = /* @__PURE__ */ new Map();
	prefetchMinZoom;
	active = 0;
	prefetching = 0;
	prefetchParallel;
	prefetchIdleMs;
	prefetchTimer;
	prefetchQueue = [];
	prefetchSeen = /* @__PURE__ */ new Set();
	running = /* @__PURE__ */ new Map();
	queued = [];
	seq = 0;
	center;
	parallelTiles;
	wakeScheduled = !1;
	constructor(e = {}) {
		let { scheme: t, workers: n, createWorker: r, prefetch: i, demWorkers: a, center: o, parallelTiles: s, ...c } = e;
		this.center = o, this.parallelTiles = s ?? (o ? 8 : 1e400), this.scheme = t ?? "equaltiles", this.prefetchMinZoom = i === !1 ? !1 : i?.minZoom ?? 4, this.prefetchParallel = i === !1 ? 0 : Math.max(1, i?.parallel ?? 16), this.prefetchIdleMs = i === !1 ? 0 : i?.idleMs ?? 500, this.archiveOptions = c;
		let l = n ?? (r && typeof Worker < "u" ? 1 : 0);
		if (l > 0) {
			if (!r) throw Error("EqualTiles: workers > 0 needs createWorker");
			this.backend = new sc(r, l, c, a ?? 1);
		} else this.local = new ac(c), this.backend = this.local;
	}
	optionsFor(e) {
		e = uc(e);
		let t = {
			...this.archiveOptions,
			...this.archiveOptions.bundles?.[e] ?? {}
		}, n = this.orderOffsets.get(e);
		return n === void 0 ? t : {
			...t,
			orderOffset: n
		};
	}
	setOrderOffset(e, t) {
		if (t !== void 0 && !Number.isFinite(t)) throw RangeError("EqualTiles: orderOffset must be finite");
		let n = uc(e);
		if (this.orderOffsets.get(n) !== t) {
			t === void 0 ? this.orderOffsets.delete(n) : this.orderOffsets.set(n, t);
			for (let e = this.prefetchQueue.length - 1; e >= 0; e--) {
				let t = this.prefetchQueue[e];
				t.base !== n || t.healpix || (this.prefetchQueue.splice(e, 1), this.prefetchSeen.delete(`${dc(n, !1, t.orderOffset)}${t.z}/${t.x}/${t.y}`));
			}
		}
	}
	add(e) {
		if (!this.local) throw Error("EqualTiles: add() works only with workers: 0");
		this.local.add(e);
	}
	tile = (e, t) => this.serve(!1, e, t);
	healpix = (e, t) => this.serve(!0, e, t);
	async serve(e, t, n) {
		let r = `${this.scheme}${e ? "-healpix" : ""}://`;
		if (!t.url.startsWith(r)) throw Error(`EqualTiles: not a ${r} URL: ${t.url}`);
		let i = t.url.slice(r.length), a = lc.exec(i);
		if (!a) return { data: e ? await this.healpixTileJson(i) : await this.tileJson(i) };
		let [, o, s, c, l] = a, u = uc(o);
		this.active++, clearTimeout(this.prefetchTimer);
		let d = this.optionsFor(u).priority ?? 0, f = e ? void 0 : this.orderOffsets.get(u), p = !1, m = () => {
			p && (p = !1, this.running.set(d, (this.running.get(d) ?? 1) - 1), this.scheduleWake());
		};
		try {
			await this.turnFor(d, +s, +c, +l, e, n?.signal), p = !0;
			let t = e ? await this.backend.healpixTile(u, +s, +c, +l, n?.signal, m) : await this.backend.tile(u, +s, +c, +l, n?.signal, m, f);
			return (e || this.orderOffsets.get(u) === f) && this.planPrefetch(u, +s, +c, +l, e, f), { data: t };
		} finally {
			m(), this.active--, this.active === 0 && this.prefetchQueue.length && (clearTimeout(this.prefetchTimer), this.prefetchTimer = setTimeout(() => this.pumpPrefetch(), this.prefetchIdleMs));
		}
	}
	turnFor(e, t, n, r, i, a) {
		return new Promise((o, s) => {
			let c = {
				priority: e,
				z: t,
				x: n,
				y: r,
				healpix: i,
				seq: this.seq++,
				start: () => {
					a?.removeEventListener("abort", l), this.running.set(e, (this.running.get(e) ?? 0) + 1), o();
				}
			}, l = () => {
				let e = this.queued.indexOf(c);
				e >= 0 && this.queued.splice(e, 1), s(Object.assign(/* @__PURE__ */ Error("aborted"), { name: "AbortError" })), this.scheduleWake();
			};
			a?.aborted ? l() : (a?.addEventListener("abort", l, { once: !0 }), this.queued.push(c), this.scheduleWake());
		});
	}
	scheduleWake() {
		this.wakeScheduled || (this.wakeScheduled = !0, setTimeout(() => {
			this.wakeScheduled = !1, this.wake();
		}, 0));
	}
	wake() {
		let e = this.center?.(), [t, n] = e ? Array.isArray(e) ? e : [e.lng, e.lat] : [0, 0], r = /* @__PURE__ */ new Map();
		for (let i of this.queued) r.set(i, e ? (i.healpix ? hc : mc)(i.z, i.x, i.y, t, n) : i.seq);
		this.queued.sort((e, t) => e.priority - t.priority || r.get(e) - r.get(t) || e.seq - t.seq);
		let i = [];
		for (; this.queued.length;) {
			let e = this.queued.shift(), t = e.priority, n = !1;
			for (let [e, r] of this.running) if (e < t && r > 0) {
				n = !0;
				break;
			}
			if (n) {
				i.push(e, ...this.queued), this.queued.length = 0;
				break;
			}
			(this.running.get(t) ?? 0) >= this.parallelTiles ? i.push(e) : e.start();
		}
		this.queued.push(...i);
	}
	planPrefetch(e, t, n, r, i, a) {
		if (this.prefetchMinZoom === !1) return;
		let o = dc(e, i, a);
		this.prefetchSeen.add(`${o}${t}/${n}/${r}`);
		let s = cc(t, n, r, this.prefetchMinZoom).filter(([e, t, n]) => !this.prefetchSeen.has(`${o}${e}/${t}/${n}`)).map(([t, n, r]) => (this.prefetchSeen.add(`${o}${t}/${n}/${r}`), {
			base: e,
			z: t,
			x: n,
			y: r,
			healpix: i,
			orderOffset: a
		}));
		this.prefetchQueue.unshift(...s), this.prefetchQueue.sort((e, t) => t.z - e.z), this.prefetchQueue.length > 4096 && (this.prefetchQueue.length = 4096), this.prefetchSeen.size > 1e5 && this.prefetchSeen.clear();
	}
	pumpPrefetch() {
		for (; this.prefetching < this.prefetchParallel && this.active === 0 && this.prefetchQueue.length;) {
			let e = this.prefetchQueue.shift();
			this.prefetching++, (async () => {
				try {
					let t = await this.backend.index(e.base), n = e.healpix ? this.healpixMinZoomFor(e.base, t) : this.minZoomFor(e.base, t);
					!e.healpix && this.orderOffsets.get(e.base) !== e.orderOffset ? this.prefetchSeen.delete(`${dc(e.base, !1, e.orderOffset)}${e.z}/${e.x}/${e.y}`) : (t.kind === "raster-dem" || e.z >= n) && await this.backend.prefetch(e.base, e.z, e.x, e.y, e.healpix, e.orderOffset);
				} catch {}
				this.prefetching--, this.pumpPrefetch();
			})();
		}
	}
	minZoomFor(e, t) {
		let n = this.optionsFor(e), r = pc(Bs(n.overview, t.minOrder), t.minOrder + 1);
		return n.minZoom === void 0 ? r : Math.min(r, n.minZoom);
	}
	healpixMinZoomFor(e, t) {
		let n = this.optionsFor(e), r = pc(Bs(n.overview, t.minOrder), t.minOrder + 3);
		return n.minZoom === void 0 ? r : Math.min(r, n.minZoom);
	}
	async healpixTileJson(e) {
		let t = `${this.scheme}-healpix://`, n = uc(e), r = await this.backend.index(n);
		return r.kind === "raster-dem" ? {
			tilejson: "3.0.0",
			tiles: [`${t}${n}/{z}/{x}/{y}`],
			minzoom: 0,
			maxzoom: r.maxOrder + 3,
			attribution: r.attribution,
			encoding: "terrarium"
		} : {
			tilejson: "3.0.0",
			tiles: [`${t}${n}/{z}/{x}/{y}`],
			minzoom: this.healpixMinZoomFor(n, r),
			maxzoom: r.maxOrder + 3,
			attribution: r.attribution,
			vector_layers: (r.layers ?? []).map((e) => ({
				id: e,
				fields: {}
			}))
		};
	}
	async tileJson(e) {
		let t = uc(e), n = await this.backend.index(t);
		return n.kind === "raster-dem" ? {
			tilejson: "3.0.0",
			tiles: [`${this.scheme}://${t}/{z}/{x}/{y}`],
			minzoom: 0,
			maxzoom: n.maxOrder + 2,
			attribution: n.attribution,
			encoding: "terrarium"
		} : {
			tilejson: "3.0.0",
			tiles: [`${this.scheme}://${t}/{z}/{x}/{y}`],
			minzoom: this.minZoomFor(t, n),
			maxzoom: n.maxOrder + 3,
			attribution: n.attribution,
			vector_layers: (n.layers ?? []).map((e) => ({
				id: e,
				fields: {}
			}))
		};
	}
};
function pc(e, t) {
	return e ? Math.min(t, e.minZoom) : t;
}
function mc(e, t, n, r, i) {
	let a = 2 ** e, o = (t + .5) / a * 360 - 180, s = Math.atan(Math.sinh(Math.PI * (1 - 2 * (n + .5) / a))) * 180 / Math.PI, c = Math.abs(o - r) % 360;
	return c > 180 && (c = 360 - c), Math.hypot(c * Math.cos((s + i) / 2 * Math.PI / 180), s - i);
}
function hc(e, t, n, r, i) {
	let a = 8 / 2 ** e, o = us((t + .5) * a, 1 - (n + .5) * a);
	if (!o) return 1e400;
	let s = Math.abs(o[0] - r) % 360;
	return s > 180 && (s = 360 - s), Math.hypot(s * Math.cos((o[1] + i) / 2 * Math.PI / 180), o[1] - i);
}
// src/worker.ts?worker&inline
var gc = "(function(){var e=Uint8Array,t=Uint16Array,n=Int32Array,r=new e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),o=function(e,r){for(var i=new t(31),a=0;a<31;++a)i[a]=r+=1<<e[a-1];for(var o=new n(i[30]),a=1;a<30;++a)for(var s=i[a];s<i[a+1];++s)o[s]=s-i[a]<<5|a;return{b:i,r:o}},s=o(r,2),c=s.b,l=s.r;c[28]=258,l[258]=28;var u=o(i,0),d=u.b;u.r;for(var f=new t(32768),p=0;p<32768;++p){var m=(p&43690)>>1|(p&21845)<<1;m=(m&52428)>>2|(m&13107)<<2,m=(m&61680)>>4|(m&3855)<<4,f[p]=((m&65280)>>8|(m&255)<<8)>>1}for(var h=(function(e,n,r){for(var i=e.length,a=0,o=new t(n);a<i;++a)e[a]&&++o[e[a]-1];var s=new t(n);for(a=1;a<n;++a)s[a]=s[a-1]+o[a-1]<<1;var c;if(r){c=new t(1<<n);var l=15-n;for(a=0;a<i;++a)if(e[a])for(var u=a<<4|e[a],d=n-e[a],p=s[e[a]-1]++<<d,m=p|(1<<d)-1;p<=m;++p)c[f[p]>>l]=u}else for(c=new t(i),a=0;a<i;++a)e[a]&&(c[a]=f[s[e[a]-1]++]>>15-e[a]);return c}),g=new e(288),p=0;p<144;++p)g[p]=8;for(var p=144;p<256;++p)g[p]=9;for(var p=256;p<280;++p)g[p]=7;for(var p=280;p<288;++p)g[p]=8;for(var _=new e(32),p=0;p<32;++p)_[p]=5;var v=/*#__PURE__*/ h(g,9,1),y=/*#__PURE__*/ h(_,5,1),b=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},x=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},S=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},C=function(e){return(e+7)/8|0},ee=function(t,n,r){return(n==null||n<0)&&(n=0),(r==null||r>t.length)&&(r=t.length),new e(t.subarray(n,r))},w=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],T=function(e,t,n){var r=Error(t||w[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,T),!n)throw r;return r},E=function(t,n,o,s){var l=t.length,u=s?s.length:0,f=l*8,p=!o,m=n.i,g=p||m!=2,_=n.f||0,w=n.p||0,E=n.b||0,D=n.l,O=n.d,k=n.m,A=n.n;if(!l||_&&!D)return p?new e(0):o.subarray(0,n.b||0);p&&(o=new e(l*3));var te=function(t){var n=o.length;if(t>n){var r=new e(Math.max(n*2,t));r.set(o),o=r}};do{if(!D){_=x(t,w,1);var ne=x(t,w+1,3);if(w+=3,!ne){var j=C(w)+4,re=t[j-4]|t[j-3]<<8,ie=j+re;if(ie>l){m&&T(0);break}g&&te(E+re),o.set(t.subarray(j,Math.min(ie,j+o.length-E)),E),n.b=E+=re,n.p=w=ie*8,n.f=_;continue}if(ne==1)D=v,O=y,k=9,A=5;else if(ne==2){var ae=x(t,w,31)+257,oe=x(t,w+10,15)+4,M=ae+x(t,w+5,31)+1;w+=14;for(var N=new e(M),se=new e(19),P=0;P<oe;++P)se[a[P]]=x(t,w+P*3,7);w+=oe*3;for(var ce=b(se),le=(1<<ce)-1,ue=h(se,ce,1),P=0;P<M;){var de=ue[x(t,w,le)];w+=de&15;var j=de>>4;if(j<16)N[P++]=j;else{var fe=0,pe=0;for(j==16?(pe=3+x(t,w,3),w+=2,fe=N[P-1]):j==17?(pe=3+x(t,w,7),w+=3):j==18&&(pe=11+x(t,w,127),w+=7);pe--;)N[P++]=fe}}var me=N.subarray(0,ae),F=N.subarray(ae);k=b(me),A=b(F),D=h(me,k,1),O=h(F,A,1)}else T(1);if(w>f){m&&T(0);break}}g&&te(E+131072);for(var he=(1<<k)-1,ge=(1<<A)-1,_e=w;;_e=w){var fe=D[S(t,w)&he],ve=fe>>4;if(w+=fe&15,w>f){m&&T(0);break}if(fe||T(2),ve<256)o[E++]=ve;else if(ve==256){_e=w,D=null;break}else{var ye=ve-254;if(ve>264){var P=ve-257,be=r[P];ye=x(t,w,(1<<be)-1)+c[P],w+=be}var I=O[S(t,w)&ge],xe=I>>4;I||T(3),w+=I&15;var F=d[xe];if(xe>3){var be=i[xe];F+=S(t,w)&(1<<be)-1,w+=be}if(w>f){m&&T(0);break}g&&te(E+131072);var Se=E+ye;if(E<F){var Ce=u-F,we=Math.min(F,Se);for(Ce+E<0&&T(3);E<we;++E)o[E]=s[Ce+E]}for(;E<Se;++E)o[E]=o[E-F]}}n.l=D,n.p=_e,n.b=E,n.f=_,D&&(_=1,n.m=k,n.d=O,n.n=A)}while(!_&&(g||E<o.length));return E!=o.length&&p?ee(o,0,E):o.subarray(0,E)},D=/*#__PURE__*/ new e(0),O=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&T(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},k=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},A=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&T(6,`invalid zlib data`),(e[1]>>5&1)==+!t&&T(6,`invalid zlib data: `+(e[1]&32?`need`:`unexpected`)+` dictionary`),(e[1]>>3&4)+2};function te(e,t){return E(e,{i:2},t&&t.out,t&&t.dictionary)}function ne(t,n){var r=O(t),i=t.length-r-8,a=k(t);return(i<0||a>i*1032)&&T(6,`invalid gzip data`),E(t.subarray(r,-8),{i:2},n&&n.out||new e(a),n&&n.dictionary)}function j(e,t){return E(e.subarray(A(e,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}function re(e,t){return e[0]==31&&e[1]==139&&e[2]==8?ne(e,t):(e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31?te(e,t):j(e,t)}var ie=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{ie.decode(D,{stream:!0})}catch{}var ae=Object.defineProperty,oe=Math.pow,M=(e,t)=>ae(e,`name`,{value:t,configurable:!0}),N=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())});M((e,t)=>{let n=!1,r=``;return new(L.GridLayer.extend({createTile:M((t,i)=>{let a=document.createElement(`img`),o=new AbortController,s=o.signal;return a.cancel=()=>{o.abort()},n||=(e.getHeader().then(e=>{e.tileType===1||e.tileType===6?console.error(`Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details.`):e.tileType===2?r=`image/png`:e.tileType===3?r=`image/jpeg`:e.tileType===4?r=`image/webp`:e.tileType===5&&(r=`image/avif`)}),!0),e.getZxy(t.z,t.x,t.y,s).then(e=>{if(e){let t=new Blob([e.data],{type:r}),n=window.URL.createObjectURL(t);a.src=n}else a.style.display=`none`;a.cancel=void 0,i(void 0,a)}).catch(e=>{if(e.name!==`AbortError`)throw e}),a},`createTile`),_removeTile:M(function(e){let t=this._tiles[e];t&&(t.el.cancel&&t.el.cancel(),t.el.src&&window.URL.revokeObjectURL(t.el.src),t.el.width=0,t.el.height=0,t.el.deleted=!0,L.DomUtil.remove(t.el),delete this._tiles[e],this.fire(`tileunload`,{tile:t.el,coords:this._keyToTileCoords(e)}))},`_removeTile`)}))(t)},`leafletRasterLayer`);var se=M(e=>(t,n)=>{if(n instanceof AbortController)return e(t,n);let r=new AbortController;return e(t,r).then(e=>n(void 0,e.data,e.cacheControl||``,e.expires||``),e=>n(e)).catch(e=>n(e)),{cancel:M(()=>r.abort(),`cancel`)}},`v3compat`);M(class{constructor(e){this.tilev4=M((e,t)=>N(this,null,function*(){if(e.type===`json`){let n=e.url.substr(10),r=this.tiles.get(n);if(r||(r=new Ae(n),this.tiles.set(n,r)),this.metadata){let n=yield r.getTileJson(e.url);return t.signal.throwIfAborted(),{data:n}}let i=yield r.getHeader();return t.signal.throwIfAborted(),(i.minLon>=i.maxLon||i.minLat>=i.maxLat)&&console.error(`Bounds of PMTiles archive ${i.minLon},${i.minLat},${i.maxLon},${i.maxLat} are not valid.`),{data:{tiles:[`${e.url}/{z}/{x}/{y}`],minzoom:i.minZoom,maxzoom:i.maxZoom,bounds:[i.minLon,i.minLat,i.maxLon,i.maxLat]}}}let n=/* @__PURE__ */ new RegExp(/pmtiles:\\/\\/(.+)\\/(\\d+)\\/(\\d+)\\/(\\d+)/),r=e.url.match(n);if(!r)throw Error(`Invalid PMTiles protocol URL`);let i=r[1],a=this.tiles.get(i);a||(a=new Ae(i),this.tiles.set(i,a));let o=r[2],s=r[3],c=r[4],l=yield a?.getZxy(+o,+s,+c,t.signal);if(t.signal.throwIfAborted(),l)return{data:new Uint8Array(l.data),cacheControl:l.cacheControl,expires:l.expires};let u=yield a.getHeader();if(u.tileType===1||u.tileType===6){if(this.errorOnMissingTile)throw Error(`Tile not found.`);return{data:/* @__PURE__ */ new Uint8Array}}return{data:null}}),`tilev4`),this.tile=se(this.tilev4),this.tiles=/* @__PURE__ */ new Map,this.metadata=e?.metadata||!1,this.errorOnMissingTile=e?.errorOnMissingTile||!1}add(e){this.tiles.set(e.source.getKey(),e)}get(e){return this.tiles.get(e)}},`Protocol`);function P(e,t){return(t>>>0)*4294967296+(e>>>0)}M(P,`toNum`);function ce(e,t){let n=t.buf,r=n[t.pos++],i=(r&112)>>4;if(r<128||(r=n[t.pos++],i|=(r&127)<<3,r<128)||(r=n[t.pos++],i|=(r&127)<<10,r<128)||(r=n[t.pos++],i|=(r&127)<<17,r<128)||(r=n[t.pos++],i|=(r&127)<<24,r<128)||(r=n[t.pos++],i|=(r&1)<<31,r<128))return P(e,i);throw Error(`Expected varint not more than 10 bytes`)}M(ce,`readVarintRemainder`);function le(e){let t=e.buf,n=t[e.pos++],r=n&127;return n<128||(n=t[e.pos++],r|=(n&127)<<7,n<128)||(n=t[e.pos++],r|=(n&127)<<14,n<128)||(n=t[e.pos++],r|=(n&127)<<21,n<128)?r:(n=t[e.pos],r|=(n&15)<<28,ce(r,e))}M(le,`readVarint`);function ue(e,t,n,r,i){return i===0?r===0?[n,t]:[e-1-n,e-1-t]:[t,n]}M(ue,`rotate`);function de(e,t,n){if(e>26)throw Error(`Tile zoom level exceeds max safe number limit (26)`);if(t>=1<<e||n>=1<<e)throw Error(`tile x/y outside zoom level bounds`);let r=((1<<e)*(1<<e)-1)/3,i=e-1,[a,o]=[t,n];for(let e=1<<i;e>0;e>>=1){let t=a&e,n=o&e;r+=(3*t^n)*(1<<i),[a,o]=ue(e,a,o,t,n),i--}return r}M(de,`zxyToTileId`);function fe(e){let t=3*e+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}M(fe,`tileIdToZ`);function pe(e){let t=fe(e)>>1;if(t>26)throw Error(`Tile zoom level exceeds max safe number limit (26)`);let n=e-((1<<t)*(1<<t)-1)/3,r=0,i=0,a=1<<t;for(let e=1;e<a;e<<=1){let t=e&n/2,a=e&(n^t);[r,i]=ue(e,r,i,t,a),n/=2,r+=t,i+=a}return[t,r,i]}M(pe,`tileIdToZxy`);var me=(e=>(e[e.Unknown=0]=`Unknown`,e[e.None=1]=`None`,e[e.Gzip=2]=`Gzip`,e[e.Brotli=3]=`Brotli`,e[e.Zstd=4]=`Zstd`,e))(me||{});function F(e,t){return N(this,null,function*(){if(t===1||t===0)return e;if(t===2){if(globalThis.DecompressionStream===void 0)return re(new Uint8Array(e));let t=new Response(e).body;if(!t)throw Error(`Failed to read response stream`);let n=t.pipeThrough(new globalThis.DecompressionStream(`gzip`));return new Response(n).arrayBuffer()}throw Error(`Compression method not supported`)})}M(F,`defaultDecompress`);var he=(e=>(e[e.Unknown=0]=`Unknown`,e[e.Mvt=1]=`Mvt`,e[e.Png=2]=`Png`,e[e.Jpeg=3]=`Jpeg`,e[e.Webp=4]=`Webp`,e[e.Avif=5]=`Avif`,e[e.Mlt=6]=`Mlt`,e))(he||{});function ge(e){return e===1?`.mvt`:e===2?`.png`:e===3?`.jpg`:e===4?`.webp`:e===5?`.avif`:e===6?`.mlt`:``}M(ge,`tileTypeExt`);var _e=127;function ve(e,t){let n=0,r=e.length-1;for(;n<=r;){let i=r+n>>1,a=t-e[i].tileId;if(a>0)n=i+1;else if(a<0)r=i-1;else return e[i]}return r>=0&&(e[r].runLength===0||t-e[r].tileId<e[r].runLength)?e[r]:null}M(ve,`findTile`),M(class{constructor(e){this.file=e}getKey(){return this.file.name}getBytes(e,t){return N(this,null,function*(){return{data:yield this.file.slice(e,e+t).arrayBuffer()}})}},`FileSource`);var ye=class{constructor(e,t=new Headers,n=void 0){this.url=e,this.customHeaders=t,this.credentials=n,this.mustReload=!1;let r=``;`navigator`in globalThis&&(r=globalThis.navigator?.userAgent??``);let i=r.indexOf(`Windows`)>-1,a=/Chrome|Chromium|Edg|OPR|Brave/.test(r);this.chromeWindowsNoCache=!1,i&&a&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(e){this.customHeaders=e}getBytes(e,t,n,r){return N(this,null,function*(){let i,a;n?a=n:(i=new AbortController,a=i.signal);let o=new Headers(this.customHeaders);o.set(`range`,`bytes=${e}-${e+t-1}`);let s;this.mustReload?s=`reload`:this.chromeWindowsNoCache&&(s=`no-store`);let c=yield fetch(this.url,{signal:a,cache:s,headers:o,credentials:this.credentials});if(e===0&&c.status===416){let e=c.headers.get(`Content-Range`);if(!e||!e.startsWith(`bytes */`))throw Error(`Missing content-length on 416 response`);let t=+e.substr(8);o.set(`range`,`bytes=0-${t-1}`),c=yield fetch(this.url,{signal:a,cache:`reload`,headers:o,credentials:this.credentials})}let l=c.headers.get(`Etag`);if(l!=null&&l.startsWith(`W/`)&&(l=null),c.status===416||r&&l&&l!==r)throw this.mustReload=!0,new we(`Server returned non-matching ETag ${r} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(c.status>=300)throw Error(`Bad response code: ${c.status}`);let u=c.headers.get(`Content-Length`);if(c.status===200&&(!u||+u>t))throw i&&i.abort(),/* @__PURE__ */ Error(`Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.`);return{data:yield c.arrayBuffer(),etag:l||void 0,cacheControl:c.headers.get(`Cache-Control`)||void 0,expires:c.headers.get(`Expires`)||void 0}})}};M(ye,`FetchSource`);var be=ye;function I(e,t){let n=e.getUint32(t+4,!0),r=e.getUint32(t+0,!0);return n*oe(2,32)+r}M(I,`getUint64`);function xe(e,t){let n=new DataView(e),r=n.getUint8(7);if(r>3)throw Error(`Archive is spec version ${r} but this library supports up to spec version 3`);return{specVersion:r,rootDirectoryOffset:I(n,8),rootDirectoryLength:I(n,16),jsonMetadataOffset:I(n,24),jsonMetadataLength:I(n,32),leafDirectoryOffset:I(n,40),leafDirectoryLength:I(n,48),tileDataOffset:I(n,56),tileDataLength:I(n,64),numAddressedTiles:I(n,72),numTileEntries:I(n,80),numTileContents:I(n,88),clustered:n.getUint8(96)===1,internalCompression:n.getUint8(97),tileCompression:n.getUint8(98),tileType:n.getUint8(99),minZoom:n.getUint8(100),maxZoom:n.getUint8(101),minLon:n.getInt32(102,!0)/1e7,minLat:n.getInt32(106,!0)/1e7,maxLon:n.getInt32(110,!0)/1e7,maxLat:n.getInt32(114,!0)/1e7,centerZoom:n.getUint8(118),centerLon:n.getInt32(119,!0)/1e7,centerLat:n.getInt32(123,!0)/1e7,etag:t}}M(xe,`bytesToHeader`);function Se(e){let t={buf:new Uint8Array(e),pos:0},n=le(t),r=[],i=0;for(let e=0;e<n;e++){let e=le(t);r.push({tileId:i+e,offset:0,length:0,runLength:1}),i+=e}for(let e=0;e<n;e++)r[e].runLength=le(t);for(let e=0;e<n;e++)r[e].length=le(t);for(let e=0;e<n;e++){let n=le(t);n===0&&e>0?r[e].offset=r[e-1].offset+r[e-1].length:r[e].offset=n-1}return r}M(Se,`deserializeIndex`);var Ce=class extends Error{};M(Ce,`EtagMismatch`);var we=Ce;function Te(e,t){return N(this,null,function*(){let n=yield e.getBytes(0,16384);if(new DataView(n.data).getUint16(0,!0)!==19792)throw Error(`Wrong magic number for PMTiles archive`);let r=xe(n.data.slice(0,_e),n.etag),i=n.data.slice(r.rootDirectoryOffset,r.rootDirectoryOffset+r.rootDirectoryLength),a=`${e.getKey()}|${r.etag||``}|${r.rootDirectoryOffset}|${r.rootDirectoryLength}`,o=Se(yield t(i,r.internalCompression));return[r,[a,o.length,o]]})}M(Te,`getHeaderAndRoot`);function Ee(e,t,n,r,i,a){return N(this,null,function*(){let o=Se(yield t((yield e.getBytes(n,r,a,i.etag)).data,i.internalCompression));if(o.length===0)throw Error(`Empty directory is invalid`);return o})}M(Ee,`getDirectory`),M(class{constructor(e=100,t=!0,n=F){this.cache=/* @__PURE__ */ new Map,this.maxCacheEntries=e,this.counter=1,this.decompress=n}getHeader(e){return N(this,null,function*(){let t=e.getKey(),n=this.cache.get(t);if(n)return n.lastUsed=this.counter++,n.data;let r=yield Te(e,this.decompress);return r[1]&&this.cache.set(r[1][0],{lastUsed:this.counter++,data:r[1][2]}),this.cache.set(t,{lastUsed:this.counter++,data:r[0]}),this.prune(),r[0]})}getDirectory(e,t,n,r,i){return N(this,null,function*(){let a=`${e.getKey()}|${r.etag||``}|${t}|${n}`,o=this.cache.get(a);if(o)return o.lastUsed=this.counter++,o.data;let s=yield Ee(e,this.decompress,t,n,r,i);return this.cache.set(a,{lastUsed:this.counter++,data:s}),this.prune(),s})}prune(){if(this.cache.size>this.maxCacheEntries){let e=1/0,t;this.cache.forEach((n,r)=>{n.lastUsed<e&&(e=n.lastUsed,t=r)}),t&&this.cache.delete(t)}}invalidate(e){return N(this,null,function*(){this.cache.delete(e.getKey())})}},`ResolvedValueCache`);var De=class{constructor(e=100,t=!0,n=F){this.cache=/* @__PURE__ */ new Map,this.invalidations=/* @__PURE__ */ new Map,this.pendingFetches=/* @__PURE__ */ new Map,this.maxCacheEntries=e,this.counter=1,this.decompress=n}getHeader(e){return N(this,null,function*(){let t=e.getKey(),n=this.cache.get(t);if(n)return n.lastUsed=this.counter++,yield n.data;let r=new Promise((t,n)=>{Te(e,this.decompress).then(e=>{e[1]&&this.cache.set(e[1][0],{lastUsed:this.counter++,data:Promise.resolve(e[1][2])}),t(e[0]),this.prune()}).catch(e=>{n(e)})});return this.cache.set(t,{lastUsed:this.counter++,data:r}),r})}trackSignal(e,t,n){t.refs++,n.addEventListener(`abort`,()=>{--t.refs<=0&&this.pendingFetches.get(e)===t&&(t.controller.abort(),this.cache.delete(e),this.pendingFetches.delete(e))},{once:!0})}getDirectory(e,t,n,r,i){return N(this,null,function*(){let a=`${e.getKey()}|${r.etag||``}|${t}|${n}`,o=this.cache.get(a);if(o){o.lastUsed=this.counter++;let e=this.pendingFetches.get(a);return e&&this.trackSignal(a,e,i??new AbortController().signal),yield o.data}let s=new AbortController,c={controller:s,refs:0};this.trackSignal(a,c,i??new AbortController().signal),this.pendingFetches.set(a,c);let l=new Promise((i,o)=>{Ee(e,this.decompress,t,n,r,s.signal).then(e=>{this.pendingFetches.delete(a),i(e),this.prune()}).catch(e=>{o(e)})});return this.cache.set(a,{lastUsed:this.counter++,data:l}),l})}prune(){if(this.cache.size>=this.maxCacheEntries){let e=1/0,t;this.cache.forEach((n,r)=>{n.lastUsed<e&&(e=n.lastUsed,t=r)}),t&&this.cache.delete(t)}}invalidate(e){return N(this,null,function*(){let t=e.getKey();if(this.invalidations.get(t))return yield this.invalidations.get(t);this.cache.delete(e.getKey());let n=new Promise((n,r)=>{this.getHeader(e).then(e=>{n(),this.invalidations.delete(t)}).catch(e=>{r(e)})});this.invalidations.set(t,n)})}};M(De,`SharedPromiseCache`);var Oe=De,ke=class{constructor(e,t,n){this.source=typeof e==`string`?new be(e):e,this.decompress=n||F,this.cache=t||new Oe}getHeader(){return N(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(e,t,n,r){return N(this,null,function*(){let i=de(e,t,n),a=yield this.cache.getHeader(this.source);if(r?.throwIfAborted(),e<a.minZoom||e>a.maxZoom)return;let o=a.rootDirectoryOffset,s=a.rootDirectoryLength;for(let e=0;e<=3;e++){let e=yield this.cache.getDirectory(this.source,o,s,a,r);r?.throwIfAborted();let t=ve(e,i);if(t){if(t.runLength>0){let e=yield this.source.getBytes(a.tileDataOffset+t.offset,t.length,r,a.etag);return{data:yield this.decompress(e.data,a.tileCompression),cacheControl:e.cacheControl,expires:e.expires}}o=a.leafDirectoryOffset+t.offset,s=t.length}else return}throw Error(`Maximum directory depth exceeded`)})}getZxy(e,t,n,r){return N(this,null,function*(){try{return yield this.getZxyAttempt(e,t,n,r)}catch(i){if(i instanceof we)return this.cache.invalidate(this.source),yield this.getZxyAttempt(e,t,n,r);throw i}})}getMetadataAttempt(){return N(this,null,function*(){let e=yield this.cache.getHeader(this.source),t=yield this.source.getBytes(e.jsonMetadataOffset,e.jsonMetadataLength,void 0,e.etag),n=yield this.decompress(t.data,e.internalCompression),r=new TextDecoder(`utf-8`);return JSON.parse(r.decode(n))})}getMetadata(){return N(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(e){if(e instanceof we)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw e}})}getTileJson(e){return N(this,null,function*(){let t=yield this.getHeader(),n=yield this.getMetadata();return{tilejson:`3.0.0`,scheme:`xyz`,tiles:[`${e}/{z}/{x}/{y}${ge(t.tileType)}`],vector_layers:n.vector_layers,attribution:n.attribution,description:n.description,name:n.name,version:n.version,bounds:[t.minLon,t.minLat,t.maxLon,t.maxLat],center:[t.centerLon,t.centerLat,t.centerZoom],minzoom:t.minZoom,maxzoom:t.maxZoom}})}};M(ke,`PMTiles`);var Ae=ke,je=class{pm;queue=[];scheduled=!1;inFlight=0;waiting=[];maxGap;maxSpan;maxRequests;stats={requests:0,bytes:0,tiles:0};constructor(e,t={}){this.pm=e,this.maxGap=t.maxGap??131072,this.maxSpan=t.maxSpan??8388608,this.maxRequests=t.maxRequests??16}read(e,t,n){return new Promise((r,i)=>{this.queue.push({z:e,x:t,y:n,resolve:r,reject:i}),this.scheduled||(this.scheduled=!0,setTimeout(()=>void this.flush(),0))})}async locate(e,t,n,r){if(t<e.minZoom||t>e.maxZoom)return;let i=de(t,n,r),a=e.rootDirectoryOffset,o=e.rootDirectoryLength;for(let t=0;t<=3;t++){let t=ve(await this.pm.cache.getDirectory(this.pm.source,a,o,e),i);if(!t)return;if(t.runLength>0)return{offset:t.offset,length:t.length};a=e.leafDirectoryOffset+t.offset,o=t.length}throw Error(`PMTiles: maximum directory depth exceeded`)}async flush(){let e=this.queue;this.queue=[],this.scheduled=!1;let t;try{t=await this.pm.getHeader()}catch(t){for(let n of e)n.reject(t);return}let n=await Promise.all(e.map(e=>this.locate(t,e.z,e.x,e.y).then(t=>({w:e,r:t}),t=>(e.reject(t),null)))),r=[];for(let e of n)e&&(e.r?r.push({w:e.w,offset:e.r.offset,length:e.r.length}):e.w.resolve(void 0));r.sort((e,t)=>e.offset-t.offset);let i=[];for(let e of r){let t=i[i.length-1];if(t){let n=t[0].offset,r=Math.max(...t.map(e=>e.offset+e.length));if(e.offset-r<=this.maxGap&&e.offset+e.length-n<=this.maxSpan){t.push(e);continue}}i.push([e])}await Promise.all(i.map(e=>this.fetchGroup(t,e)))}async fetchGroup(e,t){let n=t[0].offset,r=Math.max(...t.map(e=>e.offset+e.length));for(;this.inFlight>=this.maxRequests;)await new Promise(e=>this.waiting.push(e));this.inFlight++;let i;try{i=(await this.pm.source.getBytes(e.tileDataOffset+n,r-n,void 0,e.etag)).data,this.stats.requests++,this.stats.bytes+=r-n,this.stats.tiles+=t.length}catch(e){for(let n of t)n.w.reject(e);return}finally{this.inFlight--,this.waiting.shift()?.()}await Promise.all(t.map(async t=>{try{let r=i.slice(t.offset-n,t.offset-n+t.length);t.w.resolve(new Uint8Array(await this.pm.decompress(r,e.tileCompression)))}catch(e){t.w.reject(e)}}))}},Me=class{constructor(e,t,n){this._name=e,this.dataBuffer=t,typeof n==`number`?this._size=n:(this.nullabilityBuffer=n,this._size=n.size())}getValue(e){return this.nullabilityBuffer&&!this.nullabilityBuffer.get(e)?null:this.getValueFromBuffer(e)}has(e){return this.nullabilityBuffer?.get(e)||!this.nullabilityBuffer}get name(){return this._name}get size(){return this._size}},Ne=class extends Me{},Pe=class extends Ne{getValueFromBuffer(e){return this.dataBuffer[e]}},Fe=class extends Ne{getValueFromBuffer(e){return this.dataBuffer[e]}},Ie=class extends Me{constructor(e,t,n,r){super(e,t,r),this.delta=n}},Le=class extends Ie{constructor(e,t,n,r,i){super(e,i?Int32Array.of(t):Uint32Array.of(t),n,r)}getValueFromBuffer(e){return this.dataBuffer[0]+e*this.delta}},Re=class extends Me{constructor(e,t,n,r){super(e,r?Int32Array.of(t):Uint32Array.of(t),n)}getValueFromBuffer(e){return this.dataBuffer[0]}},ze=class{constructor(e,t,n,r,i=4096){if(this._name=e,this._geometryVector=t,this._idVector=n,this._propertyVectors=r,this._extent=i,e.length===0)throw Error(`Missing layer name`)}get name(){return this._name}get idVector(){return this._idVector}get geometryVector(){return this._geometryVector}get propertyVectors(){return this._propertyVectors??[]}getPropertyVector(e){return this.propertyVectorsMap||=new Map(this.propertyVectors.map(e=>[e.name,e])),this.propertyVectorsMap.get(e)}get numFeatures(){return this.geometryVector.numGeometries}get extent(){return this._extent}getFeatures(){let e=[],t=this.geometryVector.getGeometries();for(let n=0;n<this.numFeatures;n++){let r;if(this.idVector){let e=this.idVector.getValue(n);e!==null&&(r=this.containsMaxSafeIntegerValues(this.idVector)?Number(e):e)}let i={coordinates:t[n],type:this.geometryVector.geometryType(n)},a={};for(let e of this.propertyVectors){if(!e)continue;let t=e.name,r=e.getValue(n);r!==null&&(a[t]=r)}e.push({id:r,geometry:i,properties:a})}return e}containsMaxSafeIntegerValues(e){return e instanceof Pe||e instanceof Re||e instanceof Le||e instanceof Fe}};let Be={FEATURE:0,VERTEX:1},R={BOOLEAN:0,INT_8:1,UINT_8:2,INT_32:3,UINT_32:4,INT_64:5,UINT_64:6,FLOAT:7,DOUBLE:8,STRING:9},Ve={GEOMETRY:0,STRUCT:1,MAP:2},He={ID:0};var Ue=class{constructor(e){this.value=e}get(){return this.value}set(e){this.value=e}increment(){return this.value++}add(e){this.value+=e}},z;(function(e){e.NONE=`NONE`,e.DELTA=`DELTA`,e.COMPONENTWISE_DELTA=`COMPONENTWISE_DELTA`,e.RLE=`RLE`,e.MORTON=`MORTON`})(z||={});var B;(function(e){e.NONE=`NONE`,e.FAST_PFOR=`FAST_PFOR`,e.VARINT=`VARINT`})(B||={});let We=/* @__PURE__ */ new Uint32Array(33);We[0]=0;for(let e=1;e<=32;e++)We[e]=e===32?0xffffffff:0xffffffff>>>32-e;let Ge=We,Ke=65536;function qe(e,t){return e-e%t}function Je(e){return qe(e+31,32)}function Ye(e){if(!Number.isFinite(e)||e<=0)return Ke;let t=qe(Math.floor(e),256);return t===0?256:t}function Xe(e){let t=e>>>0;return((t&255)<<24|(t&65280)<<8|t>>>8&65280|t>>>24&255)>>>0}function Ze(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0;n[i++]=a>>>0&3,n[i++]=a>>>2&3,n[i++]=a>>>4&3,n[i++]=a>>>6&3,n[i++]=a>>>8&3,n[i++]=a>>>10&3,n[i++]=a>>>12&3,n[i++]=a>>>14&3,n[i++]=a>>>16&3,n[i++]=a>>>18&3,n[i++]=a>>>20&3,n[i++]=a>>>22&3,n[i++]=a>>>24&3,n[i++]=a>>>26&3,n[i++]=a>>>28&3,n[i++]=a>>>30&3,n[i++]=o>>>0&3,n[i++]=o>>>2&3,n[i++]=o>>>4&3,n[i++]=o>>>6&3,n[i++]=o>>>8&3,n[i++]=o>>>10&3,n[i++]=o>>>12&3,n[i++]=o>>>14&3,n[i++]=o>>>16&3,n[i++]=o>>>18&3,n[i++]=o>>>20&3,n[i++]=o>>>22&3,n[i++]=o>>>24&3,n[i++]=o>>>26&3,n[i++]=o>>>28&3,n[i]=o>>>30&3}function Qe(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0;n[i++]=a>>>0&7,n[i++]=a>>>3&7,n[i++]=a>>>6&7,n[i++]=a>>>9&7,n[i++]=a>>>12&7,n[i++]=a>>>15&7,n[i++]=a>>>18&7,n[i++]=a>>>21&7,n[i++]=a>>>24&7,n[i++]=a>>>27&7,n[i++]=(a>>>30|(o&1)<<2)&7,n[i++]=o>>>1&7,n[i++]=o>>>4&7,n[i++]=o>>>7&7,n[i++]=o>>>10&7,n[i++]=o>>>13&7,n[i++]=o>>>16&7,n[i++]=o>>>19&7,n[i++]=o>>>22&7,n[i++]=o>>>25&7,n[i++]=o>>>28&7,n[i++]=(o>>>31|(s&3)<<1)&7,n[i++]=s>>>2&7,n[i++]=s>>>5&7,n[i++]=s>>>8&7,n[i++]=s>>>11&7,n[i++]=s>>>14&7,n[i++]=s>>>17&7,n[i++]=s>>>20&7,n[i++]=s>>>23&7,n[i++]=s>>>26&7,n[i]=s>>>29&7}function $e(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0;n[i++]=a>>>0&15,n[i++]=a>>>4&15,n[i++]=a>>>8&15,n[i++]=a>>>12&15,n[i++]=a>>>16&15,n[i++]=a>>>20&15,n[i++]=a>>>24&15,n[i++]=a>>>28&15,n[i++]=o>>>0&15,n[i++]=o>>>4&15,n[i++]=o>>>8&15,n[i++]=o>>>12&15,n[i++]=o>>>16&15,n[i++]=o>>>20&15,n[i++]=o>>>24&15,n[i++]=o>>>28&15,n[i++]=s>>>0&15,n[i++]=s>>>4&15,n[i++]=s>>>8&15,n[i++]=s>>>12&15,n[i++]=s>>>16&15,n[i++]=s>>>20&15,n[i++]=s>>>24&15,n[i++]=s>>>28&15,n[i++]=c>>>0&15,n[i++]=c>>>4&15,n[i++]=c>>>8&15,n[i++]=c>>>12&15,n[i++]=c>>>16&15,n[i++]=c>>>20&15,n[i++]=c>>>24&15,n[i]=c>>>28&15}function et(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0;n[i++]=a>>>0&31,n[i++]=a>>>5&31,n[i++]=a>>>10&31,n[i++]=a>>>15&31,n[i++]=a>>>20&31,n[i++]=a>>>25&31,n[i++]=(a>>>30|(o&7)<<2)&31,n[i++]=o>>>3&31,n[i++]=o>>>8&31,n[i++]=o>>>13&31,n[i++]=o>>>18&31,n[i++]=o>>>23&31,n[i++]=(o>>>28|(s&1)<<4)&31,n[i++]=s>>>1&31,n[i++]=s>>>6&31,n[i++]=s>>>11&31,n[i++]=s>>>16&31,n[i++]=s>>>21&31,n[i++]=s>>>26&31,n[i++]=(s>>>31|(c&15)<<1)&31,n[i++]=c>>>4&31,n[i++]=c>>>9&31,n[i++]=c>>>14&31,n[i++]=c>>>19&31,n[i++]=c>>>24&31,n[i++]=(c>>>29|(l&3)<<3)&31,n[i++]=l>>>2&31,n[i++]=l>>>7&31,n[i++]=l>>>12&31,n[i++]=l>>>17&31,n[i++]=l>>>22&31,n[i]=l>>>27&31}function tt(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0;n[i++]=a>>>0&63,n[i++]=a>>>6&63,n[i++]=a>>>12&63,n[i++]=a>>>18&63,n[i++]=a>>>24&63,n[i++]=(a>>>30|(o&15)<<2)&63,n[i++]=o>>>4&63,n[i++]=o>>>10&63,n[i++]=o>>>16&63,n[i++]=o>>>22&63,n[i++]=(o>>>28|(s&3)<<4)&63,n[i++]=s>>>2&63,n[i++]=s>>>8&63,n[i++]=s>>>14&63,n[i++]=s>>>20&63,n[i++]=s>>>26&63,n[i++]=c>>>0&63,n[i++]=c>>>6&63,n[i++]=c>>>12&63,n[i++]=c>>>18&63,n[i++]=c>>>24&63,n[i++]=(c>>>30|(l&15)<<2)&63,n[i++]=l>>>4&63,n[i++]=l>>>10&63,n[i++]=l>>>16&63,n[i++]=l>>>22&63,n[i++]=(l>>>28|(u&3)<<4)&63,n[i++]=u>>>2&63,n[i++]=u>>>8&63,n[i++]=u>>>14&63,n[i++]=u>>>20&63,n[i]=u>>>26&63}function nt(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0;n[i++]=a>>>0&127,n[i++]=a>>>7&127,n[i++]=a>>>14&127,n[i++]=a>>>21&127,n[i++]=(a>>>28|(o&7)<<4)&127,n[i++]=o>>>3&127,n[i++]=o>>>10&127,n[i++]=o>>>17&127,n[i++]=o>>>24&127,n[i++]=(o>>>31|(s&63)<<1)&127,n[i++]=s>>>6&127,n[i++]=s>>>13&127,n[i++]=s>>>20&127,n[i++]=(s>>>27|(c&3)<<5)&127,n[i++]=c>>>2&127,n[i++]=c>>>9&127,n[i++]=c>>>16&127,n[i++]=c>>>23&127,n[i++]=(c>>>30|(l&31)<<2)&127,n[i++]=l>>>5&127,n[i++]=l>>>12&127,n[i++]=l>>>19&127,n[i++]=(l>>>26|(u&1)<<6)&127,n[i++]=u>>>1&127,n[i++]=u>>>8&127,n[i++]=u>>>15&127,n[i++]=u>>>22&127,n[i++]=(u>>>29|(d&15)<<3)&127,n[i++]=d>>>4&127,n[i++]=d>>>11&127,n[i++]=d>>>18&127,n[i]=d>>>25&127}function rt(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0;n[i++]=a>>>0&255,n[i++]=a>>>8&255,n[i++]=a>>>16&255,n[i++]=a>>>24&255,n[i++]=o>>>0&255,n[i++]=o>>>8&255,n[i++]=o>>>16&255,n[i++]=o>>>24&255,n[i++]=s>>>0&255,n[i++]=s>>>8&255,n[i++]=s>>>16&255,n[i++]=s>>>24&255,n[i++]=c>>>0&255,n[i++]=c>>>8&255,n[i++]=c>>>16&255,n[i++]=c>>>24&255,n[i++]=l>>>0&255,n[i++]=l>>>8&255,n[i++]=l>>>16&255,n[i++]=l>>>24&255,n[i++]=u>>>0&255,n[i++]=u>>>8&255,n[i++]=u>>>16&255,n[i++]=u>>>24&255,n[i++]=d>>>0&255,n[i++]=d>>>8&255,n[i++]=d>>>16&255,n[i++]=d>>>24&255,n[i++]=f>>>0&255,n[i++]=f>>>8&255,n[i++]=f>>>16&255,n[i]=f>>>24&255}function it(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0;n[i++]=a>>>0&511,n[i++]=a>>>9&511,n[i++]=a>>>18&511,n[i++]=(a>>>27|(o&15)<<5)&511,n[i++]=o>>>4&511,n[i++]=o>>>13&511,n[i++]=o>>>22&511,n[i++]=(o>>>31|(s&255)<<1)&511,n[i++]=s>>>8&511,n[i++]=s>>>17&511,n[i++]=(s>>>26|(c&7)<<6)&511,n[i++]=c>>>3&511,n[i++]=c>>>12&511,n[i++]=c>>>21&511,n[i++]=(c>>>30|(l&127)<<2)&511,n[i++]=l>>>7&511,n[i++]=l>>>16&511,n[i++]=(l>>>25|(u&3)<<7)&511,n[i++]=u>>>2&511,n[i++]=u>>>11&511,n[i++]=u>>>20&511,n[i++]=(u>>>29|(d&63)<<3)&511,n[i++]=d>>>6&511,n[i++]=d>>>15&511,n[i++]=(d>>>24|(f&1)<<8)&511,n[i++]=f>>>1&511,n[i++]=f>>>10&511,n[i++]=f>>>19&511,n[i++]=(f>>>28|(p&31)<<4)&511,n[i++]=p>>>5&511,n[i++]=p>>>14&511,n[i]=p>>>23&511}function at(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0,m=e[t+9]>>>0;n[i++]=a>>>0&1023,n[i++]=a>>>10&1023,n[i++]=a>>>20&1023,n[i++]=(a>>>30|(o&255)<<2)&1023,n[i++]=o>>>8&1023,n[i++]=o>>>18&1023,n[i++]=(o>>>28|(s&63)<<4)&1023,n[i++]=s>>>6&1023,n[i++]=s>>>16&1023,n[i++]=(s>>>26|(c&15)<<6)&1023,n[i++]=c>>>4&1023,n[i++]=c>>>14&1023,n[i++]=(c>>>24|(l&3)<<8)&1023,n[i++]=l>>>2&1023,n[i++]=l>>>12&1023,n[i++]=l>>>22&1023,n[i++]=u>>>0&1023,n[i++]=u>>>10&1023,n[i++]=u>>>20&1023,n[i++]=(u>>>30|(d&255)<<2)&1023,n[i++]=d>>>8&1023,n[i++]=d>>>18&1023,n[i++]=(d>>>28|(f&63)<<4)&1023,n[i++]=f>>>6&1023,n[i++]=f>>>16&1023,n[i++]=(f>>>26|(p&15)<<6)&1023,n[i++]=p>>>4&1023,n[i++]=p>>>14&1023,n[i++]=(p>>>24|(m&3)<<8)&1023,n[i++]=m>>>2&1023,n[i++]=m>>>12&1023,n[i]=m>>>22&1023}function ot(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0,m=e[t+9]>>>0,h=e[t+10]>>>0;n[i++]=a>>>0&2047,n[i++]=a>>>11&2047,n[i++]=(a>>>22|(o&1)<<10)&2047,n[i++]=o>>>1&2047,n[i++]=o>>>12&2047,n[i++]=(o>>>23|(s&3)<<9)&2047,n[i++]=s>>>2&2047,n[i++]=s>>>13&2047,n[i++]=(s>>>24|(c&7)<<8)&2047,n[i++]=c>>>3&2047,n[i++]=c>>>14&2047,n[i++]=(c>>>25|(l&15)<<7)&2047,n[i++]=l>>>4&2047,n[i++]=l>>>15&2047,n[i++]=(l>>>26|(u&31)<<6)&2047,n[i++]=u>>>5&2047,n[i++]=u>>>16&2047,n[i++]=(u>>>27|(d&63)<<5)&2047,n[i++]=d>>>6&2047,n[i++]=d>>>17&2047,n[i++]=(d>>>28|(f&127)<<4)&2047,n[i++]=f>>>7&2047,n[i++]=f>>>18&2047,n[i++]=(f>>>29|(p&255)<<3)&2047,n[i++]=p>>>8&2047,n[i++]=p>>>19&2047,n[i++]=(p>>>30|(m&511)<<2)&2047,n[i++]=m>>>9&2047,n[i++]=m>>>20&2047,n[i++]=(m>>>31|(h&1023)<<1)&2047,n[i++]=h>>>10&2047,n[i]=h>>>21&2047}function st(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0,m=e[t+9]>>>0,h=e[t+10]>>>0,g=e[t+11]>>>0;n[i++]=a>>>0&4095,n[i++]=a>>>12&4095,n[i++]=(a>>>24|(o&15)<<8)&4095,n[i++]=o>>>4&4095,n[i++]=o>>>16&4095,n[i++]=(o>>>28|(s&255)<<4)&4095,n[i++]=s>>>8&4095,n[i++]=s>>>20&4095,n[i++]=c>>>0&4095,n[i++]=c>>>12&4095,n[i++]=(c>>>24|(l&15)<<8)&4095,n[i++]=l>>>4&4095,n[i++]=l>>>16&4095,n[i++]=(l>>>28|(u&255)<<4)&4095,n[i++]=u>>>8&4095,n[i++]=u>>>20&4095,n[i++]=d>>>0&4095,n[i++]=d>>>12&4095,n[i++]=(d>>>24|(f&15)<<8)&4095,n[i++]=f>>>4&4095,n[i++]=f>>>16&4095,n[i++]=(f>>>28|(p&255)<<4)&4095,n[i++]=p>>>8&4095,n[i++]=p>>>20&4095,n[i++]=m>>>0&4095,n[i++]=m>>>12&4095,n[i++]=(m>>>24|(h&15)<<8)&4095,n[i++]=h>>>4&4095,n[i++]=h>>>16&4095,n[i++]=(h>>>28|(g&255)<<4)&4095,n[i++]=g>>>8&4095,n[i]=g>>>20&4095}function ct(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0,m=e[t+9]>>>0,h=e[t+10]>>>0,g=e[t+11]>>>0,_=e[t+12]>>>0,v=e[t+13]>>>0,y=e[t+14]>>>0,b=e[t+15]>>>0;n[i++]=a>>>0&65535,n[i++]=a>>>16&65535,n[i++]=o>>>0&65535,n[i++]=o>>>16&65535,n[i++]=s>>>0&65535,n[i++]=s>>>16&65535,n[i++]=c>>>0&65535,n[i++]=c>>>16&65535,n[i++]=l>>>0&65535,n[i++]=l>>>16&65535,n[i++]=u>>>0&65535,n[i++]=u>>>16&65535,n[i++]=d>>>0&65535,n[i++]=d>>>16&65535,n[i++]=f>>>0&65535,n[i++]=f>>>16&65535,n[i++]=p>>>0&65535,n[i++]=p>>>16&65535,n[i++]=m>>>0&65535,n[i++]=m>>>16&65535,n[i++]=h>>>0&65535,n[i++]=h>>>16&65535,n[i++]=g>>>0&65535,n[i++]=g>>>16&65535,n[i++]=_>>>0&65535,n[i++]=_>>>16&65535,n[i++]=v>>>0&65535,n[i++]=v>>>16&65535,n[i++]=y>>>0&65535,n[i++]=y>>>16&65535,n[i++]=b>>>0&65535,n[i]=b>>>16&65535}function lt(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0;n[i++]=t>>>0&1,n[i++]=t>>>1&1,n[i++]=t>>>2&1,n[i++]=t>>>3&1,n[i++]=t>>>4&1,n[i++]=t>>>5&1,n[i++]=t>>>6&1,n[i++]=t>>>7&1,n[i++]=t>>>8&1,n[i++]=t>>>9&1,n[i++]=t>>>10&1,n[i++]=t>>>11&1,n[i++]=t>>>12&1,n[i++]=t>>>13&1,n[i++]=t>>>14&1,n[i++]=t>>>15&1,n[i++]=t>>>16&1,n[i++]=t>>>17&1,n[i++]=t>>>18&1,n[i++]=t>>>19&1,n[i++]=t>>>20&1,n[i++]=t>>>21&1,n[i++]=t>>>22&1,n[i++]=t>>>23&1,n[i++]=t>>>24&1,n[i++]=t>>>25&1,n[i++]=t>>>26&1,n[i++]=t>>>27&1,n[i++]=t>>>28&1,n[i++]=t>>>29&1,n[i++]=t>>>30&1,n[i++]=t>>>31&1}}function ut(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0;n[i++]=t>>>0&3,n[i++]=t>>>2&3,n[i++]=t>>>4&3,n[i++]=t>>>6&3,n[i++]=t>>>8&3,n[i++]=t>>>10&3,n[i++]=t>>>12&3,n[i++]=t>>>14&3,n[i++]=t>>>16&3,n[i++]=t>>>18&3,n[i++]=t>>>20&3,n[i++]=t>>>22&3,n[i++]=t>>>24&3,n[i++]=t>>>26&3,n[i++]=t>>>28&3,n[i++]=t>>>30&3,n[i++]=r>>>0&3,n[i++]=r>>>2&3,n[i++]=r>>>4&3,n[i++]=r>>>6&3,n[i++]=r>>>8&3,n[i++]=r>>>10&3,n[i++]=r>>>12&3,n[i++]=r>>>14&3,n[i++]=r>>>16&3,n[i++]=r>>>18&3,n[i++]=r>>>20&3,n[i++]=r>>>22&3,n[i++]=r>>>24&3,n[i++]=r>>>26&3,n[i++]=r>>>28&3,n[i++]=r>>>30&3}}function dt(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0;n[i++]=t>>>0&7,n[i++]=t>>>3&7,n[i++]=t>>>6&7,n[i++]=t>>>9&7,n[i++]=t>>>12&7,n[i++]=t>>>15&7,n[i++]=t>>>18&7,n[i++]=t>>>21&7,n[i++]=t>>>24&7,n[i++]=t>>>27&7,n[i++]=(t>>>30|(r&1)<<2)&7,n[i++]=r>>>1&7,n[i++]=r>>>4&7,n[i++]=r>>>7&7,n[i++]=r>>>10&7,n[i++]=r>>>13&7,n[i++]=r>>>16&7,n[i++]=r>>>19&7,n[i++]=r>>>22&7,n[i++]=r>>>25&7,n[i++]=r>>>28&7,n[i++]=(r>>>31|(o&3)<<1)&7,n[i++]=o>>>2&7,n[i++]=o>>>5&7,n[i++]=o>>>8&7,n[i++]=o>>>11&7,n[i++]=o>>>14&7,n[i++]=o>>>17&7,n[i++]=o>>>20&7,n[i++]=o>>>23&7,n[i++]=o>>>26&7,n[i++]=o>>>29&7}}function ft(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0;n[i++]=t>>>0&15,n[i++]=t>>>4&15,n[i++]=t>>>8&15,n[i++]=t>>>12&15,n[i++]=t>>>16&15,n[i++]=t>>>20&15,n[i++]=t>>>24&15,n[i++]=t>>>28&15,n[i++]=r>>>0&15,n[i++]=r>>>4&15,n[i++]=r>>>8&15,n[i++]=r>>>12&15,n[i++]=r>>>16&15,n[i++]=r>>>20&15,n[i++]=r>>>24&15,n[i++]=r>>>28&15,n[i++]=o>>>0&15,n[i++]=o>>>4&15,n[i++]=o>>>8&15,n[i++]=o>>>12&15,n[i++]=o>>>16&15,n[i++]=o>>>20&15,n[i++]=o>>>24&15,n[i++]=o>>>28&15,n[i++]=s>>>0&15,n[i++]=s>>>4&15,n[i++]=s>>>8&15,n[i++]=s>>>12&15,n[i++]=s>>>16&15,n[i++]=s>>>20&15,n[i++]=s>>>24&15,n[i++]=s>>>28&15}}function pt(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0,c=e[a++]>>>0;n[i++]=t>>>0&31,n[i++]=t>>>5&31,n[i++]=t>>>10&31,n[i++]=t>>>15&31,n[i++]=t>>>20&31,n[i++]=t>>>25&31,n[i++]=(t>>>30|(r&7)<<2)&31,n[i++]=r>>>3&31,n[i++]=r>>>8&31,n[i++]=r>>>13&31,n[i++]=r>>>18&31,n[i++]=r>>>23&31,n[i++]=(r>>>28|(o&1)<<4)&31,n[i++]=o>>>1&31,n[i++]=o>>>6&31,n[i++]=o>>>11&31,n[i++]=o>>>16&31,n[i++]=o>>>21&31,n[i++]=o>>>26&31,n[i++]=(o>>>31|(s&15)<<1)&31,n[i++]=s>>>4&31,n[i++]=s>>>9&31,n[i++]=s>>>14&31,n[i++]=s>>>19&31,n[i++]=s>>>24&31,n[i++]=(s>>>29|(c&3)<<3)&31,n[i++]=c>>>2&31,n[i++]=c>>>7&31,n[i++]=c>>>12&31,n[i++]=c>>>17&31,n[i++]=c>>>22&31,n[i++]=c>>>27&31}}function mt(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0,c=e[a++]>>>0,l=e[a++]>>>0;n[i++]=t>>>0&63,n[i++]=t>>>6&63,n[i++]=t>>>12&63,n[i++]=t>>>18&63,n[i++]=t>>>24&63,n[i++]=(t>>>30|(r&15)<<2)&63,n[i++]=r>>>4&63,n[i++]=r>>>10&63,n[i++]=r>>>16&63,n[i++]=r>>>22&63,n[i++]=(r>>>28|(o&3)<<4)&63,n[i++]=o>>>2&63,n[i++]=o>>>8&63,n[i++]=o>>>14&63,n[i++]=o>>>20&63,n[i++]=o>>>26&63,n[i++]=s>>>0&63,n[i++]=s>>>6&63,n[i++]=s>>>12&63,n[i++]=s>>>18&63,n[i++]=s>>>24&63,n[i++]=(s>>>30|(c&15)<<2)&63,n[i++]=c>>>4&63,n[i++]=c>>>10&63,n[i++]=c>>>16&63,n[i++]=c>>>22&63,n[i++]=(c>>>28|(l&3)<<4)&63,n[i++]=l>>>2&63,n[i++]=l>>>8&63,n[i++]=l>>>14&63,n[i++]=l>>>20&63,n[i++]=l>>>26&63}}function ht(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0,c=e[a++]>>>0,l=e[a++]>>>0,u=e[a++]>>>0;n[i++]=t>>>0&127,n[i++]=t>>>7&127,n[i++]=t>>>14&127,n[i++]=t>>>21&127,n[i++]=(t>>>28|(r&7)<<4)&127,n[i++]=r>>>3&127,n[i++]=r>>>10&127,n[i++]=r>>>17&127,n[i++]=r>>>24&127,n[i++]=(r>>>31|(o&63)<<1)&127,n[i++]=o>>>6&127,n[i++]=o>>>13&127,n[i++]=o>>>20&127,n[i++]=(o>>>27|(s&3)<<5)&127,n[i++]=s>>>2&127,n[i++]=s>>>9&127,n[i++]=s>>>16&127,n[i++]=s>>>23&127,n[i++]=(s>>>30|(c&31)<<2)&127,n[i++]=c>>>5&127,n[i++]=c>>>12&127,n[i++]=c>>>19&127,n[i++]=(c>>>26|(l&1)<<6)&127,n[i++]=l>>>1&127,n[i++]=l>>>8&127,n[i++]=l>>>15&127,n[i++]=l>>>22&127,n[i++]=(l>>>29|(u&15)<<3)&127,n[i++]=u>>>4&127,n[i++]=u>>>11&127,n[i++]=u>>>18&127,n[i++]=u>>>25&127}}function gt(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0,c=e[a++]>>>0,l=e[a++]>>>0,u=e[a++]>>>0,d=e[a++]>>>0;n[i++]=t>>>0&255,n[i++]=t>>>8&255,n[i++]=t>>>16&255,n[i++]=t>>>24&255,n[i++]=r>>>0&255,n[i++]=r>>>8&255,n[i++]=r>>>16&255,n[i++]=r>>>24&255,n[i++]=o>>>0&255,n[i++]=o>>>8&255,n[i++]=o>>>16&255,n[i++]=o>>>24&255,n[i++]=s>>>0&255,n[i++]=s>>>8&255,n[i++]=s>>>16&255,n[i++]=s>>>24&255,n[i++]=c>>>0&255,n[i++]=c>>>8&255,n[i++]=c>>>16&255,n[i++]=c>>>24&255,n[i++]=l>>>0&255,n[i++]=l>>>8&255,n[i++]=l>>>16&255,n[i++]=l>>>24&255,n[i++]=u>>>0&255,n[i++]=u>>>8&255,n[i++]=u>>>16&255,n[i++]=u>>>24&255,n[i++]=d>>>0&255,n[i++]=d>>>8&255,n[i++]=d>>>16&255,n[i++]=d>>>24&255}}function _t(e,t,n,r){let i=r,a=t;for(let t=0;t<128;t++){let t=e[a++]>>>0;n[i++]=t&65535,n[i++]=t>>>16&65535}}function vt(e,t,n,r,i){let a=Ge[i]>>>0,o=t,s=0,c=e[o]>>>0,l=r;for(let t=0;t<8;t++){for(let t=0;t<32;t++)if(s+i<=32){let r=c>>>s&a;n[l+t]=r|0,s+=i,s===32&&(s=0,o++,t!==31&&(c=e[o]>>>0))}else{let r=32-s,u=c>>>s;o++,c=e[o]>>>0;let d=i-r,f=-1>>>32-d>>>0,p=(u|(c&f)<<r)&a;n[l+t]=p|0,s=d}l+=32,s=0,t<7&&(c=e[o]>>>0)}}let yt=Ye(Ke),bt=3*yt/256+yt|0;function xt(){let e=new Uint8Array(bt);return{dataToBePacked:Array(33),dataPointers:/* @__PURE__ */ new Int32Array(33),byteContainer:e,byteContainerI32:new Int32Array(e.buffer,e.byteOffset,e.byteLength>>>2),exceptionSizes:/* @__PURE__ */ new Int32Array(33)}}function St(e=16){if(e<0)throw RangeError(`initialEncodedWordCapacity must be >= 0, got ${e}`);let t=Math.max(16,e|0);return{encodedWords:new Uint32Array(t),decoderWorkspace:xt()}}function Ct(e,t){if(t<=e.encodedWords.length)return e.encodedWords;let n=new Uint32Array(Math.max(16,t*2));return e.encodedWords=n,n}function wt(e,t,n,r){r.byteContainer.length<n&&(r.byteContainer=new Uint8Array(n*2),r.byteContainerI32=void 0);let i=r.byteContainer,a=n>>>2;if(i.byteOffset&3)for(let n=0;n<a;n=n+1|0){let r=e[t+n|0]|0,a=n<<2;i[a]=r&255,i[a+1|0]=r>>>8&255,i[a+2|0]=r>>>16&255,i[a+3|0]=r>>>24&255}else{let n=r.byteContainerI32;(!n||n.buffer!==i.buffer||n.byteOffset!==i.byteOffset||n.length<a)&&(n=r.byteContainerI32=new Int32Array(i.buffer,i.byteOffset,i.byteLength>>>2)),n.set(e.subarray(t,t+a))}let o=n&3;if(o>0){let n=e[t+a|0]|0,r=a<<2;for(let e=0;e<o;e=e+1|0)i[r+e|0]=n>>>(e<<3)&255}return i}function Tt(e,t,n){let r=e[t++]|0,i=n.dataToBePacked;for(let a=2;a<=32;a=a+1|0){if(!(r>>>a-1&1))continue;if(t>=e.length)throw Error(`FastPFOR decode: truncated exception stream header (bitWidth=${a}, streamWordIndex=${t}, needWords=1, availableWords=${e.length-t}, encodedWords=${e.length})`);let o=e[t++]>>>0,s=Je(o),c=o*a+31>>>5;if(t+c>e.length)throw Error(`FastPFOR decode: truncated exception stream (bitWidth=${a}, size=${o}, streamWordIndex=${t}, needWords=${c}, availableWords=${e.length-t}, encodedWords=${e.length})`);let l=i[a];(!l||l.length<s)&&(l=i[a]=new Uint32Array(s));let u=0;for(;u<o;u=u+32|0)Ft(e,t,l,u,a),t=t+a|0;let d=u-o|0;t=t-(d*a>>>5)|0,n.exceptionSizes[a]=o}return t}function Et(e,t,n,r,i){switch(i){case 1:lt(e,t,n,r);break;case 2:ut(e,t,n,r);break;case 3:dt(e,t,n,r);break;case 4:ft(e,t,n,r);break;case 5:pt(e,t,n,r);break;case 6:mt(e,t,n,r);break;case 7:ht(e,t,n,r);break;case 8:gt(e,t,n,r);break;case 16:_t(e,t,n,r);break;default:vt(e,t,n,r,i)}return t+(i<<3)|0}function Dt(e,t,n,r){if(n+2>t)throw Error(`FastPFOR decode: byteContainer underflow at block=${r} (need 2 bytes for [bitWidth, exceptionCount], bytePos=${n}, byteSize=${t})`);let i=e[n++],a=e[n++];if(i>32)throw Error(`FastPFOR decode: invalid bitWidth=${i} at block=${r} (expected 0..32). This likely indicates corrupted or truncated input.`);return{bitWidth:i,exceptionCount:a,bytePosIn:n}}function Ot(e,t,n,r,i,a){if(n+1>t)throw Error(`FastPFOR decode: exception header underflow at block=${a} (need 1 byte for maxBits, bytePos=${n}, byteSize=${t})`);let o=e[n++];if(o<r||o>32)throw Error(`FastPFOR decode: invalid maxBits=${o} at block=${a} (bitWidth=${r}, expected ${r}..32)`);let s=o-r|0;if(s<1||s>32)throw Error(`FastPFOR decode: invalid exceptionBitWidth=${s} at block=${a} (bitWidth=${r}, maxBits=${o})`);if(n+i>t)throw Error(`FastPFOR decode: exception positions underflow at block=${a} (need=${i}, have=${t-n})`);return{maxBits:o,exceptionBitWidth:s,bytePosIn:n}}function kt(e,t,n,r,i,a,o,s,c){let{maxBits:l,exceptionBitWidth:u,bytePosIn:d}=Ot(i,a,o,n,r,c);if(o=d,u===1){let a=1<<n;for(let n=0;n<r;n=n+1|0){let n=i[o++];e[n+t|0]|=a}return o}let f=s.dataToBePacked[u];if(!f)throw Error(`FastPFOR decode: missing exception stream for exceptionBitWidth=${u} (bitWidth=${n}, maxBits=${l}) at block ${c}`);let p=s.dataPointers,m=p[u]|0,h=s.exceptionSizes[u]|0;if(m+r>h)throw Error(`FastPFOR decode: exception stream overflow for exceptionBitWidth=${u} (ptr=${m}, need ${r}, size=${h}) at block ${c}`);for(let a=0;a<r;a=a+1|0){let r=i[o++],a=f[m++]|0;e[r+t|0]|=a<<n}return p[u]=m,o}function At(e,t,n,r,i,a,o,s,c,l){let u=n|0,d=0;for(let t=0;t<o;t=t+1|0){let n=Dt(s,c,d,t);d=n.bytePosIn;let r=n.bitWidth,o=n.exceptionCount,f=a+t*256|0;switch(r){case 0:i.fill(0,f,f+256);break;case 32:for(let t=0;t<256;t=t+1|0)i[f+t|0]=e[u+t|0]|0;u=u+256|0;break;default:u=Et(e,u,i,f,r)}o>0&&(d=kt(i,f,r,o,s,c,d,l,t))}if(u!==r)throw Error(`FastPFOR decode: packed region mismatch (pageStart=${t}, packedStart=${n}, consumedPackedEnd=${u}, expectedPackedEnd=${r}, packedWords=${r-n}, encoded.length=${e.length})`)}function jt(e,t,n,r,i,a){let o=n|0,s=e[o]|0;if(s<=0||o+s>e.length-1)throw Error(`FastPFOR decode: invalid whereMeta=${s} at pageStart=${o} (expected > 0 and pageStart+whereMeta < encoded.length=${e.length})`);let c=o+1|0,l=o+s|0,u=e[l]>>>0,d=u+3>>>2,f=l+1,p=f+d;if(p>=e.length)throw Error(`FastPFOR decode: invalid byteSize=${u} (metaInts=${d}, pageStart=${o}, packedEnd=${l}, byteContainerStart=${f}) causes bitmapPos=${p} out of bounds (encoded.length=${e.length})`);let m=wt(e,f,u,a),h=u,g=Tt(e,p,a);return a.dataPointers.fill(0),At(e,o,c,l,t,r|0,i/256|0,m,h,a),g}function Mt(e,t,n,r,i,a){let o=r+qe(i,256),s=r,c=n;for(;s!==o;){let n=Math.min(yt,o-s);c=jt(e,t,c,s,n,a),s=s+n|0}return c}function Nt(e,t,n,r,i,a){if(a===0)return t;let o=0,s=t,c=t+n,l=i,u=i,d=i+a,f=0,p=0;for(;s<c&&u<d;){let t=e[s]>>>o&255;if(o+=8,s+=o>>>5,o&=31,f|=(t&127)<<p,t&128)r[u++]=f|0,f=0,p=0;else if(p+=7,p>28)throw Error(`FastPFOR VByte: unterminated value (expected MSB=1 terminator within 5 bytes; shift=${p}, partial=${f}, decoded=${u-l}/${a}, inPos=${s}, inEnd=${c})`)}if(u!==d)throw Error(`FastPFOR VByte: truncated stream (decoded=${u-l}, expected=${a}, consumedWords=${s-t}/${n}, vbyteStart=${t}, vbyteEnd=${c})`);return s}function Pt(e,t,n){let r=0,i=0,a=new Uint32Array(t),o=n??xt();if(e.length>0){let t=e[r]|0;if(r=r+1|0,t&255)throw Error(`FastPFOR decode: invalid alignedLength=${t} (expected multiple of 256)`);if(i+t>a.length)throw Error(`FastPFOR decode: output buffer too small (outPos=${i}, alignedLength=${t}, out.length=${a.length})`);r=Mt(e,a,r,i,t,o),i=i+t|0}let s=e.length-r|0,c=t-i|0;return Nt(e,r,s,a,i,c),a}function Ft(e,t,n,r,i){switch(i){case 2:Ze(e,t,n,r);return;case 3:Qe(e,t,n,r);return;case 4:$e(e,t,n,r);return;case 5:et(e,t,n,r);return;case 6:tt(e,t,n,r);return;case 7:nt(e,t,n,r);return;case 8:rt(e,t,n,r);return;case 9:it(e,t,n,r);return;case 10:at(e,t,n,r);return;case 11:ot(e,t,n,r);return;case 12:st(e,t,n,r);return;case 16:ct(e,t,n,r);return;case 32:for(let i=0;i<32;i=i+1|0)n[r+i|0]=e[t+i|0]|0;return}let a=Ge[i]>>>0,o=t,s=0,c=e[o]>>>0;for(let t=0;t<32;t++)if(s+i<=32){let l=c>>>s&a;n[r+t]=l|0,s+=i,s===32&&(s=0,o++,t!==31&&(c=e[o]>>>0))}else{let l=32-s,u=c>>>s;o++,c=e[o]>>>0;let d=Ge[i-l]>>>0,f=(u|(c&d)<<l)&a;n[r+t]=f|0,s=i-l}}function It(e,t,n,r){if(t<0||n<0||t+n>e.length)throw RangeError(`decodeBigEndianInt32sInto: out of bounds (offset=${t}, byteLength=${n}, bytes.length=${e.length})`);let i=Math.floor(n/4),a=n%4!=0,o=a?i+1:i;if(r.length<o)throw RangeError(`decodeBigEndianInt32sInto: out.length=${r.length} < ${o}`);if(i>0){let n=e.byteOffset+t;if(n&3)for(let n=0;n<i;n++){let i=t+n*4;r[n]=e[i]<<24|e[i+1]<<16|e[i+2]<<8|e[i+3]}else{let t=new Uint32Array(e.buffer,n,i);for(let e=0;e<i;e++)r[e]=Xe(t[e])|0}}if(a){let a=t+i*4,o=n-i*4,s=0;for(let t=0;t<o;t++)s|=e[a+t]<<24-t*8;r[i]=s|0}return o}function V(e,t,n){let r=new Uint32Array(n),i=0,a=t.get();for(let t=0;t<r.length;t++){let t=e[a++],n=t&127;t<128||(t=e[a++],n|=(t&127)<<7,t<128||(t=e[a++],n|=(t&127)<<14,t<128||(t=e[a++],n|=(t&127)<<21,t<128||(t=e[a++],n|=(t&15)<<28)))),r[i++]=n}return t.set(a),r}function Lt(e,t,n){let r=new BigUint64Array(n);for(let n=0;n<r.length;n++)r[n]=Rt(e,t);return r}function Rt(e,t){let n=0n,r=0,i=t.get();for(;i<e.length;){let t=e[i++];if(n|=BigInt(t&127)<<BigInt(r),!(t&128))break;if(r+=7,r>=64)throw Error(`Varint too long`)}return t.set(i),n}function zt(e,t,n){let r=t.get();if(n>e.length-r)throw Bt(e,n);let i=new Float64Array(n);for(let t=0;t<n;t++){let n=e[r++],a=n&127;if(n<128||(n=e[r++],a|=(n&127)<<7,n<128)||(n=e[r++],a|=(n&127)<<14,n<128)||(n=e[r++],a|=(n&127)<<21,n<128)){i[t]=a;continue}n=e[r++],a|=(n&15)<<28;let o=(n&112)>>4;for(let t=3;n>=128;t+=7){if(t>31)throw Error(`Expected varint not more than 10 bytes`);n=e[r++],o|=(n&127)<<t}i[t]=(o>>>0)*4294967296+(a>>>0)}if(r>e.length)throw Bt(e,n);return t.set(r),i}function Bt(e,t){return/* @__PURE__ */ Error(`Unexpected end of buffer while decoding varints (expected ${t} values, buffer length ${e.length})`)}function Vt(e,t,n,r){return Ht(e,t,n,r,St(n>>>2))}function Ht(e,t,n,r,i){let a=r.get();if(n&3)throw Error(`FastPFOR: invalid encodedByteLength=${n} at offset=${a} (encodedBytes.length=${e.length}; expected a multiple of 4 bytes for an int32 big-endian word stream)`);let o=n>>>2,s=Ct(i,o);It(e,a,n,s);let c=Pt(s.subarray(0,o),t,i.decoderWorkspace);return r.add(n),c}function H(e){return e>>>1^-(e&1)}function U(e){return e>>1n^-(e&1n)}function Ut(e){return e%2==1?(e+1)/-2:e/2}function Wt(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=H(e[n]);return t}function Gt(e){let t=new BigInt64Array(e.length);for(let n=0;n<e.length;n++)t[n]=U(e[n]);return t}function Kt(e){for(let t=0;t<e.length;t++)e[t]=Ut(e[t])}function qt(e,t,n){if(n===void 0){n=0;for(let r=0;r<t;r++)n+=e[r]}let r=new Uint32Array(n),i=0;for(let n=0;n<t;n++){let a=e[n],o=e[n+t];r.fill(o,i,i+a),i+=a}return r}function Jt(e,t,n){if(n===void 0){n=0;for(let r=0;r<t;r++)n+=Number(e[r])}let r=new BigUint64Array(n),i=0;for(let n=0;n<t;n++){let a=Number(e[n]),o=e[n+t];r.fill(o,i,i+a),i+=a}return r}function Yt(e,t,n){let r=new Float64Array(n),i=0;for(let n=0;n<t;n++){let a=e[n],o=e[n+t];r.fill(o,i,i+a),i+=a}return r}function Xt(e){let t=new Int32Array(e.length);t[0]=H(e[0]);let n=e.length/4*4,r=1;if(n>=4)for(;r<n-4;r+=4){let n=e[r],i=e[r+1],a=e[r+2],o=e[r+3];t[r]=H(n)+t[r-1],t[r+1]=H(i)+t[r],t[r+2]=H(a)+t[r+1],t[r+3]=H(o)+t[r+2]}for(;r!==e.length;++r)t[r]=H(e[r])+t[r-1];return t}function Zt(e){let t=new BigInt64Array(e.length);t[0]=U(e[0]);let n=e.length/4*4,r=1;if(n>=4)for(;r<n-4;r+=4){let n=e[r],i=e[r+1],a=e[r+2],o=e[r+3];t[r]=U(n)+t[r-1],t[r+1]=U(i)+t[r],t[r+2]=U(a)+t[r+1],t[r+3]=U(o)+t[r+2]}for(;r!==t.length;++r)t[r]=U(e[r])+t[r-1];return t}function Qt(e){e[0]=Ut(e[0]);let t=e.length/4*4,n=1;if(t>=4)for(;n<t-4;n+=4){let t=e[n],r=e[n+1],i=e[n+2],a=e[n+3];e[n]=Ut(t)+e[n-1],e[n+1]=Ut(r)+e[n],e[n+2]=Ut(i)+e[n+1],e[n+3]=Ut(a)+e[n+2]}for(;n!==e.length;++n)e[n]=Ut(e[n])+e[n-1]}function $t(e,t,n){if(n===void 0){n=0;for(let r=0;r<t;r++)n+=e[r]}let r=new Int32Array(n),i=0;for(let n=0;n<t;n++){let a=e[n],o=e[n+t];o=H(o),r.fill(o,i,i+a),i+=a}return r}function en(e,t,n){if(n===void 0){n=0;for(let r=0;r<t;r++)n+=Number(e[r])}let r=new BigInt64Array(n),i=0;for(let n=0;n<t;n++){let a=Number(e[n]),o=e[n+t];o=U(o),r.fill(o,i,i+a),i+=a}return r}function tn(e,t,n){let r=new Float64Array(n),i=0;for(let n=0;n<t;n++){let a=e[n],o=e[n+t];o=Ut(o),r.fill(o,i,i+a),i+=a}return r}function nn(e){let t=e.length/4*4,n=1;if(t>=4)for(let r=e[0];n<t-4;n+=4)r=e[n]+=r,r=e[n+1]+=r,r=e[n+2]+=r,r=e[n+3]+=r;for(;n!==e.length;)e[n]+=e[n-1],++n}function rn(e){let t=0;for(let n=0;n<e.length;n++)e[n]+=t,t=e[n]}function an(e){if(e.length<2)return new Int32Array(e);let t=new Int32Array(e.length);t[0]=H(e[0]),t[1]=H(e[1]);let n=e.length/4*4,r=2;if(n>=4)for(;r<n-4;r+=4){let n=e[r],i=e[r+1],a=e[r+2],o=e[r+3];t[r]=H(n)+t[r-2],t[r+1]=H(i)+t[r-1],t[r+2]=H(a)+t[r],t[r+3]=H(o)+t[r+1]}for(;r!==e.length;r+=2)t[r]=H(e[r])+t[r-2],t[r+1]=H(e[r+1])+t[r-1];return t}function on(e,t,n,r){if(e.length<2)return new Int32Array(e);let i=new Int32Array(e.length),a=H(e[0]),o=H(e[1]);i[0]=sn(Math.round(a*t),n,r),i[1]=sn(Math.round(o*t),n,r);let s=e.length/16,c=2;if(s>=4)for(;c<s-4;c+=4){let s=e[c],l=e[c+1],u=H(s)+a,d=H(l)+o;i[c]=sn(Math.round(u*t),n,r),i[c+1]=sn(Math.round(d*t),n,r);let f=e[c+2],p=e[c+3];a=H(f)+u,o=H(p)+d,i[c+2]=sn(Math.round(a*t),n,r),i[c+3]=sn(Math.round(o*t),n,r)}for(;c!==e.length;c+=2)a+=H(e[c]),o+=H(e[c+1]),i[c]=sn(Math.round(a*t),n,r),i[c+1]=sn(Math.round(o*t),n,r);return i}function sn(e,t,n){return Math.min(n,Math.max(t,e))}function cn(e){let t=new Int32Array(e.length+1);t[0]=0,t[1]=H(e[0]);let n=t[1];for(let r=2;r!==t.length;++r){let i=H(e[r-1]);n+=i,t[r]=t[r-1]+n}return new Uint32Array(t)}function ln(e,t,n){let r=new Int32Array(n+1);r[0]=0;let i=1,a=r[0];for(let n=0;n<t;n++){let o=e[n],s=e[n+t];s=H(s);for(let e=i;e<i+o;e++)r[e]=s+a,a=r[e];i+=o}return r}function un(e,t,n){let r=new Uint32Array(n+1);r[0]=0;let i=1,a=r[0];for(let n=0;n<t;n++){let o=e[n],s=e[n+t];for(let e=i;e<i+o;e++)r[e]=s+a,a=r[e];i+=o}return r}function dn(e,t,n){let r=new Int32Array(n),i=0,a=0;for(let n=0;n<t;n++){let o=e[n],s=H(e[n+t]);for(let e=0;e<o;e++)a+=s,r[i++]=a}return r}function fn(e,t,n){let r=new BigInt64Array(n),i=0,a=0n;for(let n=0;n<t;n++){let o=Number(e[n]),s=U(e[n+t]);for(let e=0;e<o;e++)a+=s,r[i++]=a}return r}function pn(e){let t=new Uint32Array(e.length);t[0]=H(e[0])>>>0;for(let n=1;n<e.length;n++)t[n]=t[n-1]+H(e[n])>>>0;return t}function mn(e){let t=new BigUint64Array(e.length);t[0]=BigInt.asUintN(64,U(e[0]));for(let n=1;n<e.length;n++)t[n]=BigInt.asUintN(64,t[n-1]+U(e[n]));return t}function hn(e){if(e.length<2)return new Uint32Array(e);let t=new Uint32Array(e.length);t[0]=H(e[0])>>>0,t[1]=H(e[1])>>>0;for(let n=2;n<e.length;n+=2)t[n]=t[n-2]+H(e[n])>>>0,t[n+1]=t[n-1]+H(e[n+1])>>>0;return t}function gn(e,t,n,r){let i=on(e,t,n,r);return new Uint32Array(i)}function _n(e){return e[1]}function vn(e){return H(e[1])}function yn(e){if(e.length===2){let t=H(e[1]);return[t,t]}return[H(e[2]),H(e[3])]}function bn(e){return e[1]}function xn(e){return U(e[1])}function Sn(e){if(e.length===2){let t=U(e[1]);return[t,t]}return[U(e[2]),U(e[3])]}var W;(function(e){e.PRESENT=`PRESENT`,e.DATA=`DATA`,e.OFFSET=`OFFSET`,e.LENGTH=`LENGTH`})(W||={});var G;(function(e){e.NONE=`NONE`,e.SINGLE=`SINGLE`,e.SHARED=`SHARED`,e.VERTEX=`VERTEX`,e.MORTON=`MORTON`,e.FSST=`FSST`})(G||={});var Cn;(function(e){e.VERTEX=`VERTEX`,e.INDEX=`INDEX`,e.STRING=`STRING`,e.KEY=`KEY`})(Cn||={});var K;(function(e){e.VAR_BINARY=`VAR_BINARY`,e.GEOMETRIES=`GEOMETRIES`,e.PARTS=`PARTS`,e.RINGS=`RINGS`,e.TRIANGLES=`TRIANGLES`,e.SYMBOL=`SYMBOL`,e.DICTIONARY=`DICTIONARY`})(K||={});let wn=[W.PRESENT,W.DATA,W.OFFSET,W.LENGTH],Tn=[z.NONE,z.DELTA,z.COMPONENTWISE_DELTA,z.RLE,z.MORTON],En=[B.NONE,B.FAST_PFOR,B.VARINT],Dn=[G.NONE,G.SINGLE,G.SHARED,G.VERTEX,G.MORTON,G.FSST],On=[Cn.VERTEX,Cn.INDEX,Cn.STRING,Cn.KEY],kn=[K.VAR_BINARY,K.GEOMETRIES,K.PARTS,K.RINGS,K.TRIANGLES,K.SYMBOL,K.DICTIONARY];function q(e,t){let n=Mn(e,t);return n.logicalLevelTechnique1===z.MORTON?An(n,e,t):(z.RLE===n.logicalLevelTechnique1||z.RLE===n.logicalLevelTechnique2)&&B.NONE!==n.physicalLevelTechnique?jn(n,e,t):n}function An(e,t,n){let r=V(t,n,2);return{physicalStreamType:e.physicalStreamType,logicalStreamType:e.logicalStreamType,logicalLevelTechnique1:e.logicalLevelTechnique1,logicalLevelTechnique2:e.logicalLevelTechnique2,physicalLevelTechnique:e.physicalLevelTechnique,numValues:e.numValues,byteLength:e.byteLength,decompressedCount:e.decompressedCount,numBits:r[0],coordinateShift:r[1]}}function jn(e,t,n){let r=V(t,n,2);return{physicalStreamType:e.physicalStreamType,logicalStreamType:e.logicalStreamType,logicalLevelTechnique1:e.logicalLevelTechnique1,logicalLevelTechnique2:e.logicalLevelTechnique2,physicalLevelTechnique:e.physicalLevelTechnique,numValues:e.numValues,byteLength:e.byteLength,decompressedCount:r[1],runs:r[0],numRleValues:r[1]}}function Mn(e,t){let n=e[t.get()],r=wn[n>>4],i={};switch(r){case W.DATA:i={dictionaryType:Dn[n&15]};break;case W.OFFSET:i={offsetType:On[n&15]};break;case W.LENGTH:i={lengthType:kn[n&15]}}t.increment();let a=e[t.get()],o=Tn[a>>5],s=Tn[a>>2&7],c=En[a&3];t.increment();let l=V(e,t,2),u=l[0],d=l[1];return{physicalStreamType:r,logicalStreamType:i,logicalLevelTechnique1:o,logicalLevelTechnique2:s,physicalLevelTechnique:c,numValues:u,byteLength:d,decompressedCount:u}}var J;(function(e){e[e.FLAT=0]=`FLAT`,e[e.CONST=1]=`CONST`,e[e.SEQUENCE=2]=`SEQUENCE`,e[e.DICTIONARY=3]=`DICTIONARY`,e[e.FSST_DICTIONARY=4]=`FSST_DICTIONARY`})(J||={});var Y=class{constructor(e,t){this.values=e,this._size=t}get(e){let t=Math.floor(e/8),n=e%8;return(this.values[t]>>n&1)==1}set(e,t){let n=Math.floor(e/8),r=e%8;this.values[n]=this.values[n]|+!!t<<r}getInt(e){let t=Math.floor(e/8),n=e%8;return this.values[t]>>n&1}size(){return this._size}getBuffer(){return this.values}};function Nn(e,t,n){if(!t)return e;let r=t.size(),i=new e.constructor(r);n!==0&&n!==0n&&i.fill(n);let a=t.getBuffer(),o=r+7>>3,s=255>>(o<<3)-r,c=0;for(let t=0;t<o;t++){let n=t<<3,r=a[t]&(t===o-1?s:255);for(;r!==0;){let t=31-Math.clz32(r&-r);i[n+t]=e[c++],r&=r-1}}return i}function Pn(e,t,n){if(!n)return e;let r=n.size(),i=new Y(e,t),a=new Y(new Uint8Array(Math.ceil(r/8)),r),o=0;for(let e=0;e<r;e++){let t=n.get(e)?i.get(o++):!1;a.set(e,t)}return a.getBuffer()}function Fn(e,t,n){for(let r=0;r<e;r++){let e=q(t,n);n.add(e.byteLength)}}function In(e,t,n,r,i){let a=Ln(e,Math.ceil(t/8),n,r);return i?Pn(a,t,i):a}function Ln(e,t,n,r){let i=new Uint8Array(t),a=0,o=r.get()+n;for(;a<t&&!(r.get()>=o);){let n=e[r.increment()];if(n<=127){let o=n+3,s=e[r.increment()],c=Math.min(a+o,t);i.fill(s,a,c),a=c}else{let o=256-n;for(let n=0;n<o&&a<t;n++)i[a++]=e[r.increment()]}}return r.set(o),i}function Rn(e,t,n,r){let i=t.get(),a=i+n*Float32Array.BYTES_PER_ELEMENT,o=new Uint8Array(e.subarray(i,a)).buffer,s=new Float32Array(o);return t.set(a),r?Nn(s,r,0):s}function zn(e,t,n,r){let i=t.get(),a=i+n*Float64Array.BYTES_PER_ELEMENT,o=new Uint8Array(e.subarray(i,a)).buffer,s=new Float64Array(o);return t.set(a),r?Nn(s,r,0):s}function Bn(e,t,n){let r=t.get(),i=n*Uint32Array.BYTES_PER_ELEMENT,a=new DataView(e.buffer,e.byteOffset,e.byteLength),o=new Uint32Array(n);for(let e=0;e<n;e++)o[e]=a.getUint32(r+e*Uint32Array.BYTES_PER_ELEMENT,!0);return t.add(i),o}function Vn(e,t,n){let r=t.get(),i=n*BigUint64Array.BYTES_PER_ELEMENT,a=new DataView(e.buffer,e.byteOffset,e.byteLength),o=new BigUint64Array(n);for(let e=0;e<n;e++)o[e]=a.getBigUint64(r+e*BigUint64Array.BYTES_PER_ELEMENT,!0);return t.add(i),o}let Hn=new TextDecoder(`utf-8`,{ignoreBOM:!0});function Un(e,t,n){return n-t>=12?Hn.decode(e.subarray(t,n)):Wn(e,t,n)}function Wn(e,t,n){let r=``,i=t;for(;i<n;){let t=e[i],a=null,o=t>239?4:t>223?3:t>191?2:1;if(i+o>n)break;let s,c,l;o===1?t<128&&(a=t):o===2?(s=e[i+1],(s&192)==128&&(a=(t&31)<<6|s&63,a<=127&&(a=null))):o===3?(s=e[i+1],c=e[i+2],(s&192)==128&&(c&192)==128&&(a=(t&15)<<12|(s&63)<<6|c&63,(a<=2047||a>=55296&&a<=57343)&&(a=null))):o===4&&(s=e[i+1],c=e[i+2],l=e[i+3],(s&192)==128&&(c&192)==128&&(l&192)==128&&(a=(t&15)<<18|(s&63)<<12|(c&63)<<6|l&63,(a<=65535||a>=1114112)&&(a=null))),a===null?(a=65533,o=1):a>65535&&(a-=65536,r+=String.fromCharCode(a>>>10&1023|55296),a=56320|a&1023),r+=String.fromCharCode(a),i+=o}return r}function Gn(e,t,n,r,i){return ar(qn(e,t,n),n,r,i)}function X(e,t,n,r,i){return or(qn(e,t,n),n,r,i)}function Kn(e,t,n){return ur(qn(e,t,n),n)}function qn(e,t,n){let r=n.physicalLevelTechnique;switch(r){case B.FAST_PFOR:return Vt(e,n.numValues,n.byteLength,t);case B.VARINT:return V(e,t,n.numValues);case B.NONE:return Bn(e,t,n.numValues);default:throw Error(`Specified physicalLevelTechnique ${r} is not supported (yet).`)}}function Jn(e,t,n){let r=n.physicalLevelTechnique;switch(r){case B.VARINT:return Lt(e,t,n.numValues);case B.NONE:return Vn(e,t,n.numValues);default:throw Error(`Specified physicalLevelTechnique ${r} is not supported (yet).`)}}function Yn(e,t,n){let r=qn(e,t,n);return r.length===1?H(r[0]):vn(r)}function Xn(e,t,n){let r=qn(e,t,n);return r.length===1?n.logicalLevelTechnique1===z.DELTA?H(r[0]):r[0]:_n(r)}function Zn(e,t,n){return yn(qn(e,t,n))}function Qn(e,t,n){return Sn(Lt(e,t,n.numValues))}function $n(e,t,n,r){return sr(Jn(e,t,n),n,r)}function er(e,t,n,r){return cr(Jn(e,t,n),n,r)}function tr(e,t,n,r){let i=nr(e,t,n,!1);return r?Nn(i,r,0):i}function nr(e,t,n,r){if(n.physicalLevelTechnique===B.VARINT)return lr(zt(e,t,n.numValues),n,r);let i=Jn(e,t,n),a=r?sr(i,n):cr(i,n);return Float64Array.from(a,Number)}function rr(e,t,n){let r=Jn(e,t,n);return r.length===1?U(r[0]):xn(r)}function ir(e,t,n){let r=Jn(e,t,n);return r.length===1?n.logicalLevelTechnique1===z.DELTA?U(r[0]):r[0]:bn(r)}function ar(e,t,n,r){let i;switch(t.logicalLevelTechnique1){case z.DELTA:if(t.logicalLevelTechnique2===z.RLE){let n=t;if(!r)return dn(e,n.runs,n.numRleValues);e=qt(e,n.runs,n.numRleValues),i=Xt(e)}else i=Xt(e);break;case z.RLE:i=$t(e,t.runs,t.numRleValues);break;case z.MORTON:nn(e),i=new Int32Array(e);break;case z.COMPONENTWISE_DELTA:if(n&&!r)return on(e,n.scale,n.min,n.max);i=an(e);break;case z.NONE:i=Wt(e);break;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}return r?Nn(i,r,0):i}function or(e,t,n,r){let i;switch(t.logicalLevelTechnique1){case z.DELTA:if(t.logicalLevelTechnique2===z.RLE){let n=t;i=pn(qt(e,n.runs,n.numRleValues))}else i=pn(e);break;case z.RLE:i=qt(e,t.runs,t.numRleValues);break;case z.MORTON:nn(e),i=e;break;case z.COMPONENTWISE_DELTA:i=n&&!r?gn(e,n.scale,n.min,n.max):hn(e);break;case z.NONE:i=e;break;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}return r?Nn(i,r,0):i}function sr(e,t,n){let r;switch(t.logicalLevelTechnique1){case z.DELTA:if(t.logicalLevelTechnique2===z.RLE){let i=t;if(!n)return fn(e,i.runs,i.numRleValues);e=Jt(e,i.runs,i.numRleValues),r=Zt(e)}else r=Zt(e);break;case z.RLE:r=en(e,t.runs,t.numRleValues);break;case z.NONE:r=Gt(e);break;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}return n?Nn(r,n,0n):r}function cr(e,t,n){let r;switch(t.logicalLevelTechnique1){case z.DELTA:if(t.logicalLevelTechnique2===z.RLE){let n=t;r=mn(Jt(e,n.runs,n.numRleValues))}else r=mn(e);break;case z.RLE:r=Jt(e,t.runs,t.numRleValues);break;case z.NONE:r=e;break;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}return n?Nn(r,n,0n):r}function lr(e,t,n){switch(t.logicalLevelTechnique1){case z.DELTA:if(t.logicalLevelTechnique2===z.RLE){let n=t;e=Yt(e,n.runs,n.numRleValues)}return Qt(e),e;case z.RLE:return pr(e,t,n);case z.NONE:return n&&Kt(e),e;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}}function ur(e,t){if(t.logicalLevelTechnique1===z.DELTA&&t.logicalLevelTechnique2===z.NONE)return cn(e);if(t.logicalLevelTechnique1===z.RLE&&t.logicalLevelTechnique2===z.NONE){let n=t;return un(e,n.runs,n.numRleValues)}if(t.logicalLevelTechnique1===z.NONE&&t.logicalLevelTechnique2===z.NONE){rn(e);let n=new Uint32Array(t.numValues+1);return n[0]=0,n.set(e,1),n}if(t.logicalLevelTechnique1===z.DELTA&&t.logicalLevelTechnique2===z.RLE){let n=t,r=ln(e,n.runs,n.numRleValues);return nn(r),new Uint32Array(r)}throw Error(`Only delta encoding is supported for transforming length to offset streams yet.`)}function dr(e,t,n,r,i=`int32`){let a=e.logicalLevelTechnique1;if(a===z.RLE)return e.runs===1?J.CONST:J.FLAT;if(a!==z.DELTA||e.logicalLevelTechnique2!==z.RLE)return e.numValues===1?J.CONST:J.FLAT;let o=t instanceof Y?t.size():t,s=e;if(s.numRleValues!==o)return J.FLAT;if(s.runs===1)return J.SEQUENCE;if(s.runs!==2)return e.numValues===1?J.CONST:J.FLAT;let c=r.get();if(e.physicalLevelTechnique===B.VARINT)return fr(n,r,i)?J.SEQUENCE:e.numValues===1?J.CONST:J.FLAT;let l=qn(n,r,e);return r.set(c),l[2]===2&&l[3]===2?J.SEQUENCE:e.numValues===1?J.CONST:J.FLAT}function fr(e,t,n){let r=new Ue(t.get());if(n===`int64`){let t=Lt(e,r,4);return t[2]===2n&&t[3]===2n}let i=V(e,r,4);return i[2]===2&&i[3]===2}function pr(e,t,n){return n?tn(e,t.runs,t.numRleValues):Yt(e,t.runs,t.numRleValues)}var mr=class extends Ne{getValueFromBuffer(e){return this.dataBuffer[e]}},hr=class extends Ie{constructor(e,t,n,r,i){super(e,i?BigInt64Array.of(t):BigUint64Array.of(t),n,r)}getValueFromBuffer(e){return this.dataBuffer[0]+BigInt(e)*this.delta}};function gr(e,t,n){return{x:_r(e,t)-n,y:_r(e>>1,t)-n}}function _r(e,t){let n=0;for(let r=0;r<t;r++)n|=(e&1<<2*r)>>r;return n}var Z;(function(e){e[e.POINT=0]=`POINT`,e[e.LINESTRING=1]=`LINESTRING`,e[e.POLYGON=2]=`POLYGON`,e[e.MULTIPOINT=3]=`MULTIPOINT`,e[e.MULTILINESTRING=4]=`MULTILINESTRING`,e[e.MULTIPOLYGON=5]=`MULTIPOLYGON`})(Z||={});var vr;(function(e){e[e.POINT=0]=`POINT`,e[e.LINESTRING=1]=`LINESTRING`,e[e.POLYGON=2]=`POLYGON`})(vr||={});var yr;(function(e){e[e.MORTON=0]=`MORTON`,e[e.VEC_2=1]=`VEC_2`,e[e.VEC_3=2]=`VEC_3`})(yr||={});function Q(e,t){this.x=e,this.y=t}Q.prototype={clone(){return new Q(this.x,this.y)},add(e){return this.clone()._add(e)},sub(e){return this.clone()._sub(e)},multByPoint(e){return this.clone()._multByPoint(e)},divByPoint(e){return this.clone()._divByPoint(e)},mult(e){return this.clone()._mult(e)},div(e){return this.clone()._div(e)},rotate(e){return this.clone()._rotate(e)},rotateAround(e,t){return this.clone()._rotateAround(e,t)},matMult(e){return this.clone()._matMult(e)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(e){return this.x===e.x&&this.y===e.y},dist(e){return Math.sqrt(this.distSqr(e))},distSqr(e){let t=e.x-this.x,n=e.y-this.y;return t*t+n*n},angle(){return Math.atan2(this.y,this.x)},angleTo(e){return Math.atan2(this.y-e.y,this.x-e.x)},angleWith(e){return this.angleWithSep(e.x,e.y)},angleWithSep(e,t){return Math.atan2(this.x*t-this.y*e,this.x*e+this.y*t)},_matMult(e){let t=e[0]*this.x+e[1]*this.y,n=e[2]*this.x+e[3]*this.y;return this.x=t,this.y=n,this},_add(e){return this.x+=e.x,this.y+=e.y,this},_sub(e){return this.x-=e.x,this.y-=e.y,this},_mult(e){return this.x*=e,this.y*=e,this},_div(e){return this.x/=e,this.y/=e,this},_multByPoint(e){return this.x*=e.x,this.y*=e.y,this},_divByPoint(e){return this.x/=e.x,this.y/=e.y,this},_unit(){return this._div(this.mag()),this},_perp(){let e=this.y;return this.y=this.x,this.x=-e,this},_rotate(e){let t=Math.cos(e),n=Math.sin(e),r=t*this.x-n*this.y,i=n*this.x+t*this.y;return this.x=r,this.y=i,this},_rotateAround(e,t){let n=Math.cos(e),r=Math.sin(e),i=t.x+n*(this.x-t.x)-r*(this.y-t.y),a=t.y+r*(this.x-t.x)+n*(this.y-t.y);return this.x=i,this.y=a,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Q},Q.convert=function(e){if(e instanceof Q)return e;if(Array.isArray(e))return new Q(+e[0],+e[1]);if(e.x!==void 0&&e.y!==void 0)return new Q(+e.x,+e.y);throw Error(`Expected [x, y] or {x, y} point format`)};function br(e){let t=Array(e.numGeometries),n=1,r=1,i=1,a=0,o=0,s=0,c=e.mortonSettings,l=e.topologyVector,u=l.geometryOffsets,d=l.partOffsets,f=l.ringOffsets,p=e.vertexOffsets,m=!p||p.length===0,h=e.containsPolygonGeometry(),g=e.vertexBuffer;for(let l=0;l<e.numGeometries;l++){let _=e.geometryType(l);switch(_){case Z.POINT:{let l,h;if(m)l=g[o++],h=g[o++];else if(e.vertexBufferType===yr.MORTON){let e=gr(g[p[s++]],c.numBits,c.coordinateShift);l=e.x,h=e.y}else{let e=p[s++]*2;l=g[e],h=g[e+1]}t[a++]=[[new Q(l,h)]],u&&i++,d&&n++,f&&r++}break;case Z.MULTIPOINT:{let l=u[i]-u[i-1];i++;let d;if(m){d=Array(l);for(let e=0;e<l;e++){let t=g[o++],n=g[o++];d[e]=new Q(t,n)}}else d=xr(e.vertexBufferType,g,p,s,l,!1,c),s+=l;t[a++]=d.map(e=>[e]),n+=l,r+=l}break;case Z.LINESTRING:{let l;h?(l=f[r]-f[r-1],r++):l=d[n]-d[n-1],n++;let _;m?(_=Sr(g,o,l,!1),o+=l*2):(_=xr(e.vertexBufferType,g,p,s,l,!1,c),s+=l),t[a++]=[_],u&&i++}break;case Z.POLYGON:{let l=d[n]-d[n-1];n++;let h=Array(l-1),_,v=f[r]-f[r-1];if(r++,m){_=Sr(g,o,v,!0),o+=v*2;for(let e=0;e<h.length;e++)v=f[r]-f[r-1],r++,h[e]=Sr(g,o,v,!0),o+=v*2}else{_=xr(e.vertexBufferType,g,p,s,v,!0,c),s+=v;for(let t=0;t<h.length;t++)v=f[r]-f[r-1],r++,h[t]=xr(e.vertexBufferType,g,p,s,v,!0,c),s+=v}t[a++]=[_].concat(h),u&&i++}break;case Z.MULTILINESTRING:{let l=u[i]-u[i-1];i++;let _=Array(l);for(let t=0;t<l;t++){let i;if(h?(i=f[r]-f[r-1],r++):i=d[n]-d[n-1],n++,m)_[t]=Sr(g,o,i,!1),o+=i*2;else{let n=xr(e.vertexBufferType,g,p,s,i,!1,c);_[t]=n,s+=i}}t[a++]=_}break;case Z.MULTIPOLYGON:{let l=u[i]-u[i-1];i++;let h=Array(l);for(let t=0;t<l;t++){let i=d[n]-d[n-1];n++;let a,l=Array(i-1),u=f[r]-f[r-1];r++,m?(a=Sr(g,o,u,!0),o+=u*2):(a=xr(e.vertexBufferType,g,p,s,u,!0,c),s+=u);for(let t=0;t<l.length;t++){let n=f[r]-f[r-1];r++,m?(l[t]=Sr(g,o,n,!0),o+=n*2):(l[t]=xr(e.vertexBufferType,g,p,s,n,!0,c),s+=n)}h[t]=[a].concat(l)}t[a++]=h.flat()}break;default:throw Error(`The specified geometry type (${_}) is currently not supported.`)}}return t}function xr(e,t,n,r,i,a,o){return e===yr.MORTON?wr(t,n,r,i,a,o):Cr(t,n,r,i,a)}function Sr(e,t,n,r){let i=Array(r?n+1:n);for(let r=0;r<n*2;r+=2){let n=e[t+r],a=e[t+r+1];i[r/2]=new Q(n,a)}return r&&(i[i.length-1]=i[0]),i}function Cr(e,t,n,r,i){let a=Array(i?r+1:r);for(let i=0;i<r*2;i+=2){let r=t[n+i/2]*2,o=e[r],s=e[r+1];a[i/2]=new Q(o,s)}return i&&(a[a.length-1]=a[0]),a}function wr(e,t,n,r,i,a){let o=Array(i?r+1:r);for(let i=0;i<r;i++){let r=gr(e[t[n+i]],a.numBits,a.coordinateShift);o[i]=new Q(r.x,r.y)}return i&&(o[o.length-1]=o[0]),o}var Tr=class{constructor(e,t,n,r,i){this._vertexBufferType=e,this._topologyVector=t,this._vertexOffsets=n,this._vertexBuffer=r,this._mortonSettings=i}get vertexBufferType(){return this._vertexBufferType}get topologyVector(){return this._topologyVector}get vertexOffsets(){return this._vertexOffsets}get vertexBuffer(){return this._vertexBuffer}getSimpleEncodedVertex(e){let t=this.vertexOffsets?this.vertexOffsets[e]*2:e*2;return[this.vertexBuffer[t],this.vertexBuffer[t+1]]}getVertex(e){if(this.vertexOffsets&&this.mortonSettings){let t=this.vertexOffsets[e],n=gr(this.vertexBuffer[t],this.mortonSettings.numBits,this.mortonSettings.coordinateShift);return[n.x,n.y]}let t=this.vertexOffsets?this.vertexOffsets[e]*2:e*2;return[this.vertexBuffer[t],this.vertexBuffer[t+1]]}getGeometries(){return br(this)}get mortonSettings(){return this._mortonSettings}};function Er(e,t,n,r,i){return new Or(e,t,yr.VEC_2,n,r,i)}function Dr(e,t,n,r,i,a){return new Or(e,t,yr.MORTON,n,r,i,a)}var Or=class extends Tr{constructor(e,t,n,r,i,a,o){super(n,r,i,a,o),this._numGeometries=e,this._geometryType=t}geometryType(e){return this._geometryType}get numGeometries(){return this._numGeometries}containsPolygonGeometry(){return this._geometryType===Z.POLYGON||this._geometryType===Z.MULTIPOLYGON}containsSingleGeometryType(){return!0}};function kr(e,t,n,r){return new jr(yr.VEC_2,e,t,n,r)}function Ar(e,t,n,r,i){return new jr(yr.MORTON,e,t,n,r,i)}var jr=class extends Tr{constructor(e,t,n,r,i,a){super(e,n,r,i,a),this._geometryTypes=t}geometryType(e){return this._geometryTypes[e]}get numGeometries(){return this._geometryTypes.length}containsPolygonGeometry(){for(let e=0;e<this.numGeometries;e++)if(this.geometryType(e)===Z.POLYGON||this.geometryType(e)===Z.MULTIPOLYGON)return!0;return!1}containsSingleGeometryType(){return!1}},Mr=class{constructor(e,t,n,r){this._triangleOffsets=e,this._indexBuffer=t,this._vertexBuffer=n,this._topologyVector=r}get triangleOffsets(){return this._triangleOffsets}get indexBuffer(){return this._indexBuffer}get vertexBuffer(){return this._vertexBuffer}get topologyVector(){return this._topologyVector}getGeometries(){if(!this._topologyVector)throw Error(`Cannot convert GpuVector to coordinates without topology information`);let e=new Uint32Array(this.numGeometries);for(let t=0;t<this.numGeometries;t++)e[t]=this.geometryType(t);return kr(e,this._topologyVector,void 0,this._vertexBuffer).getGeometries()}[Symbol.iterator](){return null}};function Nr(e,t,n,r,i,a){return new Pr(e,t,n,r,i,a)}var Pr=class extends Mr{constructor(e,t,n,r,i,a){super(n,r,i,a),this._numGeometries=e,this._geometryType=t}geometryType(e){return this._geometryType}get numGeometries(){return this._numGeometries}containsSingleGeometryType(){return!0}};function Fr(e,t,n,r,i){return new Ir(e,t,n,r,i)}var Ir=class extends Mr{constructor(e,t,n,r,i){super(t,n,r,i),this._geometryTypes=e}geometryType(e){return this._geometryTypes[e]}get numGeometries(){return this._geometryTypes.length}containsSingleGeometryType(){return!1}};function Lr(e,t,n,r,i){let a=q(e,n),o=dr(a,r,e,n),s,c,l,u;if(o===J.CONST){let o=Xn(e,n,a),d,f,p,m;for(let r=0;r<t-1;r++){let t=q(e,n);switch(t.physicalStreamType){case W.LENGTH:switch(t.logicalStreamType.lengthType){case K.GEOMETRIES:d=Kn(e,n,t);break;case K.PARTS:f=Kn(e,n,t);break;case K.RINGS:p=Kn(e,n,t);break;case K.TRIANGLES:m=Kn(e,n,t)}break;case W.OFFSET:switch(t.logicalStreamType.offsetType){case Cn.VERTEX:s=X(e,n,t);break;case Cn.INDEX:u=X(e,n,t)}break;case W.DATA:if(G.VERTEX===t.logicalStreamType.dictionaryType)c=Gn(e,n,t,i);else{let r=t;l={numBits:r.numBits,coordinateShift:r.coordinateShift},c=X(e,n,t,i)}}}return u?d!==void 0||f!==void 0?Nr(r,o,m,u,c,{geometryOffsets:d,partOffsets:f,ringOffsets:p}):Nr(r,o,m,u,c):l===void 0?Er(r,o,{geometryOffsets:d,partOffsets:f,ringOffsets:p},s,c):Dr(r,o,{geometryOffsets:d,partOffsets:f,ringOffsets:p},s,c,l)}let d=X(e,n,a),f,p,m,h;for(let r=0;r<t-1;r++){let t=q(e,n);switch(t.physicalStreamType){case W.LENGTH:switch(t.logicalStreamType.lengthType){case K.GEOMETRIES:f=X(e,n,t);break;case K.PARTS:p=X(e,n,t);break;case K.RINGS:m=X(e,n,t);break;case K.TRIANGLES:h=Kn(e,n,t)}break;case W.OFFSET:switch(t.logicalStreamType.offsetType){case Cn.VERTEX:s=X(e,n,t);break;case Cn.INDEX:u=X(e,n,t)}break;case W.DATA:if(G.VERTEX===t.logicalStreamType.dictionaryType)c=Gn(e,n,t,i);else{let r=t;l={numBits:r.numBits,coordinateShift:r.coordinateShift},c=X(e,n,t,i)}}}let g,_,v;return f?(g=Rr(d,f,2),p&&m?(_=zr(d,g,p,!1),v=Vr(d,g,_,m)):p&&(_=Br(d,g,p))):p&&m?(_=Rr(d,p,1),v=zr(d,_,m,!0)):p&&(_=Rr(d,p,0)),u&&!_?Fr(d,h,u,c):u?Fr(d,h,u,c,{geometryOffsets:g,partOffsets:_,ringOffsets:v}):l===void 0?kr(d,{geometryOffsets:g,partOffsets:_,ringOffsets:v},s,c):Ar(d,{geometryOffsets:g,partOffsets:_,ringOffsets:v},s,c,l)}function Rr(e,t,n){let r=new Uint32Array(e.length+1),i=0;r[0]=i;let a=0;for(let o=0;o<e.length;o++)i=r[o+1]=i+(e[o]>n?t[a++]:1);return r}function zr(e,t,n,r){let i=new Uint32Array(t[t.length-1]+1),a=0;i[0]=a;let o=1,s=0;for(let c=0;c<e.length;c++){let l=e[c],u=t[c+1]-t[c];if(l===5||l===2||r&&(l===4||l===1))for(let e=0;e<u;e++)a=i[o++]=a+n[s++];else for(let e=0;e<u;e++)i[o++]=++a}return i}function Br(e,t,n){let r=new Uint32Array(t[t.length-1]+1),i=0;r[0]=i;let a=1,o=0;for(let s=0;s<e.length;s++){let c=e[s],l=t[s+1]-t[s];if(c===4||c===1)for(let e=0;e<l;e++)i=r[a++]=i+n[o++];else for(let e=0;e<l;e++)r[a++]=++i}return r}function Vr(e,t,n,r){let i=new Uint32Array(n[n.length-1]+1),a=0;i[0]=a;let o=1,s=1,c=0;for(let l=0;l<e.length;l++){let u=e[l],d=t[l+1]-t[l];if(u!==0&&u!==3)for(let e=0;e<d;e++){let e=n[o]-n[o-1];o++;for(let t=0;t<e;t++)a=i[s++]=a+r[c++]}else for(let e=0;e<d;e++)i[s++]=++a,o++}return i}var Hr=class extends Me{constructor(e,t,n){super(e,t.getBuffer(),n),this.dataVector=t}getValueFromBuffer(e){return this.dataVector.get(e)}},Ur=class extends Ne{getValueFromBuffer(e){return this.dataBuffer[e]}},Wr=class extends Me{constructor(e,t,n,r){super(e,r?BigInt64Array.of(t):BigUint64Array.of(t),n)}getValueFromBuffer(e){return this.dataBuffer[0]}},Gr=class extends Me{constructor(e,t,n,r){super(e,n,r),this.offsetBuffer=t}},Kr=class extends Gr{constructor(e,t,n,r){super(e,t,n,r??t.length-1)}getValueFromBuffer(e){let t=this.offsetBuffer[e],n=this.offsetBuffer[e+1];return Un(this.dataBuffer,t,n)}},qr=class extends Gr{constructor(e,t,n,r,i){super(e,n,r,i??t.length),this.indexBuffer=t,this.indexBuffer=t}getValueFromBuffer(e){let t=this.indexBuffer[e],n=this.offsetBuffer[t],r=this.offsetBuffer[t+1];return Un(this.dataBuffer,n,r)}};function Jr(e,t){let n=0;for(let r=0;r<t.length;r++){let i=t[r];i===255?(n++,r++):n+=e[i]}return n}function Yr(e,t,n){let r=new Uint32Array(t.length);for(let e=1;e<t.length;e++)r[e]=r[e-1]+t[e-1];let i=new Uint8Array(Jr(t,n)),a=0;for(let o=0;o<n.length;o++){let s=n[o];if(s===255)o++,i[a++]=n[o];else{let n=t[s],o=r[s];for(;n-->0;)i[a++]=e[o++]}}return i}var Xr=class extends Gr{constructor(e,t,n,r,i,a,o,s){super(e,n,r,o??t.length),this.indexBuffer=t,this.symbolOffsetBuffer=i,this.symbolTableBuffer=a,this.sharedDictionaryCache=s}getValueFromBuffer(e){this.decodedDictionary??(this.decodedDictionary=this.sharedDictionaryCache?.decodedDictionary,this.decodedDictionary??(this.decodedDictionary=this.decodeDictionary(),this.sharedDictionaryCache&&(this.sharedDictionaryCache.decodedDictionary=this.decodedDictionary)));let t=this.indexBuffer[e],n=this.offsetBuffer[t],r=this.offsetBuffer[t+1];return Un(this.decodedDictionary,n,r)}decodeDictionary(){return this.symbolLengthBuffer??=this.offsetToLengthBuffer(this.symbolOffsetBuffer),Yr(this.symbolTableBuffer,this.symbolLengthBuffer,this.dataBuffer)}offsetToLengthBuffer(e){let t=new Uint32Array(e.length-1),n=e[0];for(let r=1;r<e.length;r++){let i=e[r];t[r-1]=i-n,n=i}return t}};function Zr(e,t,n,r,i){let a,o,s,c,l,u=i,d,f;for(let e=0;e<r;e++){let e=q(t,n);switch(e.physicalStreamType){case W.PRESENT:{let r=new Y(In(t,e.numValues,e.byteLength,n),e.numValues);u=i??r;break}case W.OFFSET:o=X(t,n,e,void 0,u);break;case W.LENGTH:{let r=Kn(t,n,e);K.DICTIONARY===e.logicalStreamType.lengthType?a=r:K.SYMBOL===e.logicalStreamType.lengthType?c=r:d=r;break}case W.DATA:{let r=t.subarray(n.get(),n.get()+e.byteLength);n.add(e.byteLength);let i=e.logicalStreamType.dictionaryType;G.FSST===i?l=r:G.SINGLE===i||G.SHARED===i?s=r:G.NONE===i&&(f=r);break}}}return Qr(e,l,o,a,s,c,u)??$r(e,s,o,a,u)??ei(e,d,f,o,u)}function Qr(e,t,n,r,i,a,o){if(t){if(!n||!r||!i||!a)throw Error(`Incomplete FSST dictionary string column \"${e}\"`);return new Xr(e,n,r,i,a,t,o)}}function $r(e,t,n,r,i){if(t){if(!n||!r)throw Error(`Incomplete dictionary string column \"${e}\"`);return i?new qr(e,n,r,t,i):new qr(e,n,r,t)}}function ei(e,t,n,r,i){if(t&&n){if(r)return i?new qr(e,r,t,n,i):new qr(e,r,t,n);if(i&&i.size()!==t.length-1){let r=new Uint32Array(i.size()),a=0;for(let e=0;e<i.size();e++)i.get(e)?r[e]=a++:r[e]=0;return new qr(e,r,t,n,i)}return i?new Kr(e,t,n,i):new Kr(e,t,n)}}function ti(e,t,n,r){let i,a,o,s,c=!1;for(;!c;){let n=q(e,t);switch(n.physicalStreamType){case W.LENGTH:K.DICTIONARY===n.logicalStreamType.lengthType?i=Kn(e,t,n):o=Kn(e,t,n);break;case W.DATA:G.SINGLE===n.logicalStreamType.dictionaryType||G.SHARED===n.logicalStreamType.dictionaryType?(a=e.subarray(t.get(),t.get()+n.byteLength),c=!0):s=e.subarray(t.get(),t.get()+n.byteLength),t.add(n.byteLength)}}if(n.type!==`complexType`)throw Error(`Shared dictionary column ${n.name} must be a complex (struct) column.`);if(!i||!a)throw Error(`Incomplete shared dictionary for column \"${n.name}\"`);let l=n.complexType.children,u=[],d=s?{}:void 0,f=0;for(let c of l){let l=V(e,t,1)[0];if(l===0)continue;let p=c.name?`${n.name}${c.name}`:n.name;if(r&&!r.has(p)){Fn(l,e,t);continue}if(c.type!==`scalarField`||c.scalarField.physicalType!==R.STRING)throw Error(`Currently only scalar string fields are implemented for a struct.`);if(l>1&&!c.nullable||l===1&&c.nullable)throw Error(`The number of streams for the child field ${c.name} does not match its nullability. nullibilty: ${c.nullable}, numStreams: ${l}`);let m;if(c.nullable){let n=q(e,t);m=new Y(In(e,n.numValues,n.byteLength,t),n.numValues)}let h=X(e,t,q(e,t),void 0,m);if(s){if(!o)throw Error(`Incomplete shared FSST dictionary for column \"${p}\"`);u[f++]=new Xr(p,h,i,a,o,s,m,d)}else u[f++]=new qr(p,h,i,a,m)}return u}var ni=class extends Me{constructor(e,t,n){super(e,/* @__PURE__ */ new Uint8Array,n??t.length),this.values=t}getValueFromBuffer(e){return this.values[e]}},ri;(function(e){e[e.STRING=1]=`STRING`,e[e.INT32=2]=`INT32`,e[e.UINT32=4]=`UINT32`,e[e.INT64=8]=`INT64`,e[e.UINT64=16]=`UINT64`,e[e.FLOAT=32]=`FLOAT`,e[e.DOUBLE=64]=`DOUBLE`,e[e.PRESENCE=128]=`PRESENCE`})(ri||={});var ii;(function(e){e[e.FALSE=0]=`FALSE`,e[e.TRUE=1]=`TRUE`,e[e.START_MAP=2]=`START_MAP`,e[e.START_LIST=3]=`START_LIST`,e[e.COUNT=4]=`COUNT`})(ii||={});function ai(e,t,n,r){let i=oi(n);if(r===0)return i.map(e=>new ni(e,[]));let a=si(e,t,r),o=(a.presentStream?a.presentCount:a.lengthStream.length)/i.length,s=[],c=0,l=0;for(let e=0;e<i.length;e++){let t=fi(a,e,o,c,l);s.push(new ni(i[e],t.value,t.nullabilityBuffer)),c=t.countsEnd,l=t.valuesEnd}return s}function oi(e){let t=e.type===`complexType`?e.complexType.children:void 0;return!t||t.length===0?[e.name]:t.map(t=>e.name+(t.name??``))}function si(e,t,n){let r=e[t.get()];t.add(1);let i=X(e,t,q(e,t)),a=n-1,o=[];r&ri.STRING&&(a-=ci(e,t,o)),a-=li(e,t,r,o),a-=ui(e,t,r,o);let s,c=0;if(r&ri.PRESENCE){let n=di(e,t);s=n.value,c=n.count,a--}let l=/* @__PURE__ */ new Uint32Array;if(a>0&&(l=X(e,t,q(e,t)),a--),a!==0)throw Error(`Unexpected number of remaining streams while decoding map column: ${a}`);return{lengthStream:i,dictionary:o,presentStream:s,presentCount:c,flattenedValues:l}}function ci(e,t,n){let r=e[t.get()];t.add(1);let i=Zr(``,e,t,r);if(i)for(let e=0;e<i.size;e++)n.push(i.getValue(e));return r}function li(e,t,n,r){let i=0;return n&ri.INT32?(vi(r,Gn(e,t,q(e,t))),i++):n&ri.INT64&&(vi(r,$n(e,t,q(e,t))),i++),n&ri.UINT32?(vi(r,X(e,t,q(e,t))),i++):n&ri.UINT64&&(vi(r,er(e,t,q(e,t))),i++),i}function ui(e,t,n,r){let i=0;return n&ri.FLOAT&&(vi(r,Rn(e,t,q(e,t).numValues)),i++),n&ri.DOUBLE&&(vi(r,zn(e,t,q(e,t).numValues)),i++),i}function di(e,t){let n=q(e,t);if(n.physicalStreamType!==W.PRESENT)throw Error(`Expected PRESENT stream for map column but found: ${n.physicalStreamType}`);let r=n.numValues,i=t.get(),a=new Y(In(e,r,n.byteLength,t),r);return t.set(i+n.byteLength),{value:a,count:r}}function fi(e,t,n,r,i){let{lengthStream:a,flattenedValues:o,presentStream:s,dictionary:c}=e,l=t*n,u=n,d;if(s){d=new Y(new Uint8Array(Math.ceil(n/8)),n),u=0;for(let e=0;e<n;e++)s.get(l+e)&&(d.set(e,!0),u++)}let f=r+u;if(f>a.length)throw Error(`Merged map counts underflow while decoding child streams`);let p=Array(n),m=r,h=i;for(let e=0;e<n;e++){if(s&&!s.get(l+e)){p[e]=null;continue}let t=h+a[m++];if(t>o.length)throw Error(`Map value stream underflow while decoding feature payload`);let n=pi(o,h,t,c);p[e]=n.value,h=n.nextIndex}let g=0;for(let e=r;e<f;e++)g+=a[e];let _=i+g;if(h!==_)throw Error(`Unused flattened map values remain after decode`);return{value:p,nullabilityBuffer:d,countsEnd:f,valuesEnd:_}}function pi(e,t,n,r){return n-t===1||e[t]===ii.START_LIST?hi(e,t,n,r):mi(e,t,n,r)}function mi(e,t,n,r){let i=Object.create(null),a=t;for(;a<n;){let t=_i(e[a++],r);if(typeof t!=`string`)throw Error(`Map key dictionary index does not resolve to a string: ${t}`);let o=hi(e,a,n,r);i[t]=o.value,a=o.nextIndex}return{value:i,nextIndex:a}}function hi(e,t,n,r){if(t>=n)throw Error(`Unexpected end of map value stream`);let i=e[t];if(i===ii.FALSE)return{value:!1,nextIndex:t+1};if(i===ii.TRUE)return{value:!0,nextIndex:t+1};if(i===ii.START_MAP){let i=gi(e,t,n);return{value:mi(e,t+2,i,r).value,nextIndex:i}}if(i===ii.START_LIST){let i=gi(e,t,n),a=[],o=t+2;for(;o<i;){let t=hi(e,o,i,r);a.push(t.value),o=t.nextIndex}return{value:a,nextIndex:i}}return{value:_i(i,r),nextIndex:t+1}}function gi(e,t,n){if(t+1>=n)throw Error(`Missing length for nested map/list payload`);let r=e[t+1];if(r<2)throw Error(`Invalid nested payload length: ${r}`);let i=t+r;if(i>n)throw Error(`Nested payload exceeds containing payload bounds`);return i}function _i(e,t){let n=e-ii.COUNT;if(n<0||n>=t.length)throw Error(`Scalar dictionary index out of range: ${e}`);return t[n]}function vi(e,t){for(let n of t)e.push(n)}function yi(e,t,n,r,i,a){return n.type===`scalarType`?a&&!a.has(n.name)?(Fn(r,e,t),null):bi(r,e,t,i,n.scalarType,n):n.complexType?.physicalType===Ve.MAP?ai(e,t,n,r):r===0?null:ti(e,t,n,a)}function bi(e,t,n,r,i,a){let o;if(e===0)return null;if(a.nullable){let e=q(t,n),r=e.numValues,i=n.get(),a=In(t,r,e.byteLength,n);n.set(i+e.byteLength),o=new Y(a,e.numValues)}let s=o??r;switch(i.physicalType){case R.UINT_32:case R.INT_32:return Ti(t,n,a,i,s);case R.STRING:{let r=a.nullable?e-1:e;return Zr(a.name,t,n,r,o)??null}case R.BOOLEAN:return xi(t,n,a,r,s);case R.UINT_64:case R.INT_64:return wi(t,n,a,s,i);case R.FLOAT:return Si(t,n,a,s);case R.DOUBLE:return Ci(t,n,a,s);default:throw Error(`The specified data type for the field is currently not supported: ${i}`)}}function xi(e,t,n,r,i){let a=q(e,t),o=a.numValues,s=t.get(),c=Ei(i)?i:void 0,l=In(e,o,a.byteLength,t,c);t.set(s+a.byteLength);let u=new Y(l,o);return new Hr(n.name,u,i)}function Si(e,t,n,r){let i=q(e,t),a=Ei(r)?r:void 0,o=Rn(e,t,i.numValues,a);return new Ur(n.name,o,r)}function Ci(e,t,n,r){let i=q(e,t),a=Ei(r)?r:void 0,o=zn(e,t,i.numValues,a);return new Fe(n.name,o,r)}function wi(e,t,n,r,i){let a=q(e,t),o=dr(a,r,e,t,`int64`),s=i.physicalType===R.INT_64;if(o===J.FLAT){let i=Ei(r)?r:void 0,o=s?$n(e,t,a,i):er(e,t,a,i);return new mr(n.name,o,r)}if(o===J.SEQUENCE){let r=Qn(e,t,a);return new hr(n.name,r[0],r[1],a.numRleValues,s)}let c=s?rr(e,t,a):ir(e,t,a);return new Wr(n.name,c,r,s)}function Ti(e,t,n,r,i){let a=q(e,t),o=dr(a,i,e,t),s=r.physicalType===R.INT_32;if(o===J.FLAT){let r=Ei(i)?i:void 0,o=s?Gn(e,t,a,void 0,r):X(e,t,a,void 0,r);return new Pe(n.name,o,i)}if(o===J.SEQUENCE){let r=Zn(e,t,a);return new Le(n.name,r[0],r[1],a.numRleValues,s)}let c=s?Yn(e,t,a):Xn(e,t,a);return new Re(n.name,c,i,s)}function Ei(e){return e instanceof Y}let $={ID:0,ID_NULLABLE:1,ID_LONG:2,GEOMETRY:4,SCALAR_BASE:10,STRUCT:30,MAP:31};function Di(e){switch(e){case $.ID:case $.ID|$.ID_NULLABLE:case $.ID|$.ID_LONG:case $.ID|$.ID_LONG|$.ID_NULLABLE:return{nullable:(e&$.ID_NULLABLE)!==0,columnScope:Be.FEATURE,type:`scalarType`,scalarType:{longID:(e&$.ID_LONG)!==0,type:`logicalType`,logicalType:He.ID}};case $.GEOMETRY:return{nullable:!1,columnScope:Be.FEATURE,type:`complexType`,complexType:{type:`physicalType`,physicalType:Ve.GEOMETRY,children:[]}};case $.STRUCT:return{nullable:!1,columnScope:Be.FEATURE,type:`complexType`,complexType:{type:`physicalType`,physicalType:Ve.STRUCT,children:[]}};case $.MAP:return{nullable:!0,columnScope:Be.FEATURE,type:`complexType`,complexType:{type:`physicalType`,physicalType:Ve.MAP,children:[]}};default:return Ni(e)}}function Oi(e){return e>=$.SCALAR_BASE}function ki(e){return e===$.STRUCT||e===$.MAP}function Ai(e){if(e.type===`scalarType`){let t=e.scalarType;if(t.type===`physicalType`)switch(t.physicalType){case R.BOOLEAN:case R.INT_8:case R.UINT_8:case R.INT_32:case R.UINT_32:case R.INT_64:case R.UINT_64:case R.FLOAT:case R.DOUBLE:return!1;case R.STRING:return!0;default:return!1}if(t.type===`logicalType`)return!1}else if(e.type===`complexType`){let t=e.complexType;if(t.type===`physicalType`)switch(t.physicalType){case Ve.GEOMETRY:case Ve.STRUCT:case Ve.MAP:return!0;default:return!1}}return console.warn(`Unexpected column type in hasStreamCount`,e),!1}function ji(e){return e.type===`scalarType`&&e.scalarType?.type===`logicalType`&&e.scalarType.logicalType===He.ID}function Mi(e){return e.type===`complexType`&&e.complexType?.type===`physicalType`&&e.complexType.physicalType===Ve.GEOMETRY}function Ni(e){let t;switch(e){case 10:case 11:t=R.BOOLEAN;break;case 12:case 13:t=R.INT_8;break;case 14:case 15:t=R.UINT_8;break;case 16:case 17:t=R.INT_32;break;case 18:case 19:t=R.UINT_32;break;case 20:case 21:t=R.INT_64;break;case 22:case 23:t=R.UINT_64;break;case 24:case 25:t=R.FLOAT;break;case 26:case 27:t=R.DOUBLE;break;case 28:case 29:t=R.STRING;break;default:return null}return{nullable:!!(e&1),columnScope:Be.FEATURE,type:`scalarType`,scalarType:{longID:!1,type:`physicalType`,physicalType:t}}}let Pi=new TextDecoder(`utf-8`,{ignoreBOM:!0}),Fi=`0-3(ID), 4(GEOMETRY), 10-29(scalars), 30(STRUCT), 31(MAP)`;function Ii(e,t){let n=V(e,t,1)[0];if(n===0)return``;let r=t.get(),i=r+n,a=e.subarray(r,i);return t.add(n),Pi.decode(a)}function Li(e){let t=e.name,n=e.nullable;return e.type===`scalarType`?{type:`scalarField`,scalarField:e.scalarType,name:t,nullable:n}:{type:`complexField`,complexField:e.complexType,name:t,nullable:n}}function Ri(e,t){let n=V(e,t,1)[0]>>>0,r=n>=$.SCALAR_BASE?Di(n):null;if(!r)throw Error(`Unsupported field type code ${n}. Supported: 10-29(scalars), 30(STRUCT), 31(MAP)`);let i={...r,name:Ii(e,t)};if(i.type===`complexType`&&ki(n)){let n=i.complexType,r=V(e,t,1)[0]>>>0;n.children=Array(r);for(let i=0;i<r;i++)n.children[i]=Ri(e,t)}return Li(i)}function zi(e,t){let n=V(e,t,1)[0]>>>0,r=Di(n);if(!r)throw Error(`Unsupported column type code ${n}. Supported: ${Fi}`);let i;if(Oi(n))i=Ii(e,t);else if(n<$.GEOMETRY)i=`id`;else if(n===$.GEOMETRY)i=`geometry`;else throw Error(`Unsupported column type code ${n}. Supported: ${Fi}`);let a={...r,name:i};if(a.type===`complexType`&&ki(n)){let n=V(e,t,1)[0]>>>0,r=a.complexType;r.children=Array(n);for(let i=0;i<n;i++)r.children[i]=Ri(e,t)}return a}function Bi(e,t){let n={};n.featureTables=[];let r={};if(r.name=Ii(e,t),r.name.length===0)throw Error(`Missing layer name`);let i=V(e,t,1)[0]>>>0,a=V(e,t,1)[0]>>>0;r.columns=Array(a);for(let n=0;n<a;n++)r.columns[n]=zi(e,t);return n.featureTables.push(r),[n,i]}function Vi(e,t,n=!0){let r=new Ue(0),i=[];for(;r.get()<e.length;){let a=V(e,r,1)[0]>>>0,o=r.get()+a;if(o>e.length)throw Error(`Block overruns tile: ${o} > ${e.length}`);let s=V(e,r,1)[0]>>>0;if(s!==1&&s!==2){r.set(o);continue}let[c,l]=Bi(e,r),u=c.featureTables[0],d=null,f=null,p=[],m=0;for(let i of u.columns){let a=i.name;if(ji(i)){let t=null;if(i.nullable){let n=q(e,r),i=r.get(),a=In(e,n.numValues,n.byteLength,r);r.set(i+n.byteLength),t=new Y(a,n.numValues)}let o=q(e,r);m=t?t.size():o.decompressedCount,d=Hi(e,i,r,a,o,t??m,n)}else if(Mi(i)){let n=V(e,r,1)[0];if(m===0){let t=r.get();m=q(e,r).decompressedCount,r.set(t)}t&&(t.scale=t.extent/l),f=Lr(e,n,r,m,t)}else{let t=Ai(i)?V(e,r,1)[0]:1;if(t===0)continue;let n=yi(e,r,i,t,m,void 0);if(n){if(Array.isArray(n))for(let e of n)p.push(e);else p.push(n)}}}let h=new ze(u.name,f,d,p,l);i.push(h),r.set(o)}return i}function Hi(e,t,n,r,i,a,o=!1){let s=t.scalarType?.longID?R.UINT_64:R.UINT_32,c=typeof a==`number`?void 0:a,l=dr(i,a,e,n,s===R.UINT_64?`int64`:`int32`);if(s===R.UINT_32)switch(l){case J.FLAT:return new Pe(r,X(e,n,i,void 0,c),a);case J.SEQUENCE:{let t=Zn(e,n,i);return new Le(r,t[0],t[1],i.numRleValues,!1)}case J.CONST:return new Re(r,Xn(e,n,i),a,!1)}switch(l){case J.FLAT:return o?new Fe(r,tr(e,n,i,c),a):new mr(r,er(e,n,i,c),a);case J.SEQUENCE:{let t=Qn(e,n,i);return new hr(r,t[0],t[1],i.numRleValues,!1)}case J.CONST:return new Wr(r,ir(e,n,i),a,!1)}throw Error(`Vector type not supported for id column.`)}new TextEncoder;let Ui=Ye(Ke);Ui/32*4,3*Ui/256+Ui|0,BigInt(2**53-1);var Wi=class{constructor(e,t,n,r,i){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=e,this._geometry=-1,this._keys=r,this._values=i;e.pos<t;){let t=e.readVarint();if(t===8)this.id=e.readVarint();else if(t===18){let t=e.readVarint()+e.pos;for(;e.pos<t;){let t=r[e.readVarint()],n=i[e.readVarint()];this.properties[t]=n}}else t===24?this.type=e.readVarint():(t===34&&(this._geometry=e.pos),e.skip(t))}}loadGeometry(){if(this._geometry<0)throw Error(`feature has no geometry`);let e=this._pbf;e.pos=this._geometry;let t=e.readVarint()+e.pos,n=[],r,i=1,a=0,o=0,s=0;for(;e.pos<t;){if(a<=0){let t=e.readVarint();if(i=t&7,a=t>>3,a===0)continue}if(a--,i===1)o+=e.readSVarint(),s+=e.readSVarint(),r&&n.push(r),r=[new Q(o,s)];else if(i===2)o+=e.readSVarint(),s+=e.readSVarint(),r&&r.push(new Q(o,s));else if(i===7)r&&r.push(r[0].clone());else throw Error(`unknown command ${i}`)}return r&&n.push(r),n}bbox(){if(this._geometry<0)throw Error(`feature has no geometry`);let e=this._pbf;e.pos=this._geometry;let t=e.readVarint()+e.pos,n=1,r=0,i=0,a=0,o=1/0,s=-1/0,c=1/0,l=-1/0;for(;e.pos<t;){if(r<=0){let t=e.readVarint();if(n=t&7,r=t>>3,r===0)continue}if(r--,n===1||n===2)i+=e.readSVarint(),a+=e.readSVarint(),i<o&&(o=i),i>s&&(s=i),a<c&&(c=a),a>l&&(l=a);else if(n!==7)throw Error(`unknown command ${n}`)}return[o,c,s,l]}toGeoJSON(e,t,n){let r=this.extent*2**n,i=this.extent*e,a=this.extent*t,o=this.loadGeometry();function s(e){return[(e.x+i)*360/r-180,360/Math.PI*Math.atan(Math.exp((1-(e.y+a)*2/r)*Math.PI))-90]}function c(e){return e.map(s)}let l;if(this.type===1){let e=[];for(let t of o)e.push(t[0]);let t=c(e);l=e.length===1?{type:`Point`,coordinates:t[0]}:{type:`MultiPoint`,coordinates:t}}else if(this.type===2){let e=o.map(c);l=e.length===1?{type:`LineString`,coordinates:e[0]}:{type:`MultiLineString`,coordinates:e}}else if(this.type===3){let e=Gi(o),t=[];for(let n of e)t.push(n.map(c));l=t.length===1?{type:`Polygon`,coordinates:t[0]}:{type:`MultiPolygon`,coordinates:t}}else throw Error(`unknown feature type`);let u={type:`Feature`,geometry:l,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};Wi.types=[`Unknown`,`Point`,`LineString`,`Polygon`];function Gi(e){let t=e.length;if(t<=1)return[e];let n=[],r,i;for(let a=0;a<t;a++){let t=Ki(e[a]);t!==0&&(i===void 0&&(i=t<0),i===t<0?(r&&n.push(r),r=[e[a]]):r&&r.push(e[a]))}return r&&n.push(r),n}function Ki(e){let t=0;for(let n=0,r=e.length,i=r-1,a,o;n<r;i=n++)a=e[n],o=e[i],t+=(o.x-a.x)*(a.y+o.y);return t}var qi=class{constructor(e,t){for(this.version=1,this.name=``,this.extent=4096,this.length=0,this._pbf=e,this._keys=[],this._values=[],this._features=[],t===void 0&&(t=e.length);e.pos<t;){let t=e.readVarint();t===10?this.name=e.readString():t===18?(this._features.push(e.pos),e.skip(t)):t===26?this._keys.push(e.readString()):t===34?this._values.push(Ji(e)):t===40?this.extent=e.readVarint():t===120?this.version=e.readVarint():e.skip(t)}this.length=this._features.length}feature(e){if(e<0||e>=this._features.length)throw Error(`feature index out of bounds`);this._pbf.pos=this._features[e];let t=this._pbf.readVarint()+this._pbf.pos;return new Wi(this._pbf,t,this.extent,this._keys,this._values)}};function Ji(e){let t=null,n=e.readVarint()+e.pos;for(;e.pos<n;){let n=e.readVarint();t=n===10?e.readString():n===21?e.readFloat():n===25?e.readDouble():n===32?e.readVarint(!0):n===40?e.readVarint():n===48?e.readSVarint():n===56?e.readBoolean():(e.skip(n),null)}if(t==null)throw Error(`unknown feature value`);return t}var Yi=class{constructor(e,t=e.length){let n=Object.create(null);for(;e.pos<t;){let t=e.readVarint();if(t===26){let t=new qi(e,e.readVarint()+e.pos);t.length&&(n[t.name]=t)}else e.skip(t)}this.layers=n}};let Xi=4294967296,Zi=1/Xi,Qi=new TextDecoder;var $i=class{constructor(e){this.buf=ArrayBuffer.isView(e)?e:new Uint8Array(e),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(e,t,n=this.length){let r;for(;r=this.nextField(n);)e(r,t,this);return t}readMessage(e,t){return this.readFields(e,t,this.readVarint()+this.pos)}readFixed32(){let e=this.dataView.getUint32(this.pos,!0);return this.pos+=4,e}readSFixed32(){let e=this.dataView.getInt32(this.pos,!0);return this.pos+=4,e}readFixed64(){let e=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*Xi;return this.pos+=8,e}readSFixed64(){let e=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*Xi;return this.pos+=8,e}readFloat(){let e=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,e}readDouble(){let e=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,e}readVarint(e){let t=this.buf,n=t[this.pos++];if(n<128)return n;let r=n&127,i;return i=t[this.pos++],r|=(i&127)<<7,i<128||(i=t[this.pos++],r|=(i&127)<<14,i<128)||(i=t[this.pos++],r|=(i&127)<<21,i<128)?r:(i=t[this.pos],r|=(i&15)<<28,ta(r,e,this))}readSVarint(){let e=this.readVarint();return e<4294967296?e>>>1^-(e&1):e%2==1?(e+1)/-2:e/2}readBoolean(){return!!this.readVarint()}readString(){let e=this.readVarint()+this.pos,t=this.pos;return this.pos=e,e-t>=(this.buf[t]<128?12:32)?Qi.decode(this.buf.subarray(t,e)):ga(this.buf,t,e)}readBytes(){let e=this.readVarint()+this.pos,t=this.buf.subarray(this.pos,e);return this.pos=e,t}readPackedVarint(e=[],t){let n=this.readPackedEnd(),r=this.buf,i=this.pos;for(;i<n;){let n=r[i];if(n<128){e.push(n),i++;continue}let a=r[i+1];a<128?(e.push(n&127|a<<7),i+=2):(this.pos=i,e.push(this.readVarint(t)),i=this.pos)}return this.pos=i,e}readPackedSVarint(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readSVarint());return e}readPackedBoolean(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readBoolean());return e}readPackedFloat(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readFloat());return e}readPackedDouble(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readDouble());return e}readPackedFixed32(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readFixed32());return e}readPackedSFixed32(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readSFixed32());return e}readPackedFixed64(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readFixed64());return e}readPackedSFixed64(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readSFixed64());return e}readPackedEnd(){return this.type===2?this.readVarint()+this.pos:this.pos+1}nextField(e=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=e)return 0;let t=this.readVarint();return this.type=t&7,this._valueStart=this.pos,t>>>3}skip(e){let t=e&7;if(t===0)for(;this.buf[this.pos++]>127;);else if(t===2)this.pos=this.readVarint()+this.pos;else if(t===5)this.pos+=4;else if(t===1)this.pos+=8;else throw Error(`Unimplemented type: ${t}`)}},ea=class{constructor(e=/* @__PURE__ */ new Uint8Array(16)){this.buf=ArrayBuffer.isView(e)?e:new Uint8Array(e),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.length=this.buf.length}writeTag(e,t){this.writeVarint(e<<3|t)}realloc(e){let t=this.length||16;for(;t<this.pos+e;)t*=2;if(t!==this.length){let e=new Uint8Array(t);e.set(this.buf),this.buf=e,this.dataView=new DataView(e.buffer),this.length=t}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(e){this.realloc(4),this.dataView.setInt32(this.pos,e,!0),this.pos+=4}writeSFixed32(e){this.realloc(4),this.dataView.setInt32(this.pos,e,!0),this.pos+=4}writeFixed64(e){this.realloc(8),this.dataView.setInt32(this.pos,e&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(e*Zi),!0),this.pos+=8}writeSFixed64(e){this.realloc(8),this.dataView.setInt32(this.pos,e&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(e*Zi),!0),this.pos+=8}writeVarint(e){if(e=+e||0,e>=0&&e<128)this.pos>=this.length&&this.realloc(1),this.buf[this.pos++]=e;else if(e>0xfffffff||e<0)ra(e,this);else{for(this.realloc(4);e>127;)this.buf[this.pos++]=e&127|128,e>>>=7;this.buf[this.pos++]=e}}writeSVarint(e){this.writeVarint(e<0?-e*2-1:e*2)}writeBoolean(e){this.writeVarint(+e)}writeString(e){e=String(e),this.realloc(e.length*4),this.pos++;let t=this.pos;this.pos=_a(this.buf,e,this.pos);let n=this.pos-t;n>=128&&oa(t,n,this),this.pos=t-1,this.writeVarint(n),this.pos+=n}writeFloat(e){this.realloc(4),this.dataView.setFloat32(this.pos,e,!0),this.pos+=4}writeDouble(e){this.realloc(8),this.dataView.setFloat64(this.pos,e,!0),this.pos+=8}writeBytes(e){let t=e.length;this.writeVarint(t),this.realloc(t),this.buf.set(e,this.pos),this.pos+=t}writeRawMessage(e,t){this.pos++;let n=this.pos;e(t,this);let r=this.pos-n;r>=128&&oa(n,r,this),this.pos=n-1,this.writeVarint(r),this.pos+=r}writeMessage(e,t,n){this.writeTag(e,2),this.writeRawMessage(t,n)}writePackedVarint(e,t){t.length&&this.writeMessage(e,sa,t)}writePackedSVarint(e,t){t.length&&this.writeMessage(e,ca,t)}writePackedBoolean(e,t){t.length&&this.writeMessage(e,da,t)}writePackedFloat(e,t){t.length&&this.writeMessage(e,la,t)}writePackedDouble(e,t){t.length&&this.writeMessage(e,ua,t)}writePackedFixed32(e,t){t.length&&this.writeMessage(e,fa,t)}writePackedSFixed32(e,t){t.length&&this.writeMessage(e,pa,t)}writePackedFixed64(e,t){t.length&&this.writeMessage(e,ma,t)}writePackedSFixed64(e,t){t.length&&this.writeMessage(e,ha,t)}writeBytesField(e,t){this.writeTag(e,2),this.writeBytes(t)}writeFixed32Field(e,t){this.writeTag(e,5),this.writeFixed32(t)}writeSFixed32Field(e,t){this.writeTag(e,5),this.writeSFixed32(t)}writeFixed64Field(e,t){this.writeTag(e,1),this.writeFixed64(t)}writeSFixed64Field(e,t){this.writeTag(e,1),this.writeSFixed64(t)}writeVarintField(e,t){this.writeTag(e,0),this.writeVarint(t)}writeSVarintField(e,t){this.writeTag(e,0),this.writeSVarint(t)}writeStringField(e,t){this.writeTag(e,2),this.writeString(t)}writeFloatField(e,t){this.writeTag(e,5),this.writeFloat(t)}writeDoubleField(e,t){this.writeTag(e,1),this.writeDouble(t)}writeBooleanField(e,t){this.writeVarintField(e,+t)}};function ta(e,t,n){let r=n.buf,i,a;if(a=r[n.pos++],i=(a&112)>>4,a<128||(a=r[n.pos++],i|=(a&127)<<3,a<128)||(a=r[n.pos++],i|=(a&127)<<10,a<128)||(a=r[n.pos++],i|=(a&127)<<17,a<128)||(a=r[n.pos++],i|=(a&127)<<24,a<128)||(a=r[n.pos++],i|=(a&1)<<31,a<128))return na(e,i,t);throw Error(`Expected varint not more than 10 bytes`)}function na(e,t,n){return n?t*4294967296+(e>>>0):(t>>>0)*4294967296+(e>>>0)}function ra(e,t){let n,r;if(e>=0?(n=e%4294967296|0,r=e/4294967296|0):(n=~(-e%4294967296),r=~(-e/4294967296),n^0xffffffff?n=n+1|0:(n=0,r=r+1|0)),e>=0x10000000000000000||e<-0x10000000000000000)throw Error(`Given varint doesn't fit into 10 bytes`);t.realloc(10),ia(n,r,t),aa(r,t)}function ia(e,t,n){n.buf[n.pos++]=e&127|128,e>>>=7,n.buf[n.pos++]=e&127|128,e>>>=7,n.buf[n.pos++]=e&127|128,e>>>=7,n.buf[n.pos++]=e&127|128,e>>>=7,n.buf[n.pos]=e&127}function aa(e,t){let n=(e&7)<<4;t.buf[t.pos++]|=n|((e>>>=3)?128:0),e&&(t.buf[t.pos++]=e&127|((e>>>=7)?128:0),e&&(t.buf[t.pos++]=e&127|((e>>>=7)?128:0),e&&(t.buf[t.pos++]=e&127|((e>>>=7)?128:0),e&&(t.buf[t.pos++]=e&127|((e>>>=7)?128:0),e&&(t.buf[t.pos++]=e&127)))))}function oa(e,t,n){let r=t<=16383?1:t<=2097151?2:t<=0xfffffff?3:4;n.realloc(r),n.buf.copyWithin(e+r,e,n.pos)}function sa(e,t){let n=e.length,r=t.buf,i=t.pos,a=t.length;for(let o=0;o<n;o++){let n=e[o];if(n<0||i+10>a)t.pos=i,t.writeVarint(n),r=t.buf,i=t.pos,a=t.length;else{for(;n>127;)r[i++]=n%128|128,n=Math.floor(n/128);r[i++]=n}}t.pos=i}function ca(e,t){for(let n=0;n<e.length;n++)t.writeSVarint(e[n])}function la(e,t){for(let n=0;n<e.length;n++)t.writeFloat(e[n])}function ua(e,t){for(let n=0;n<e.length;n++)t.writeDouble(e[n])}function da(e,t){for(let n=0;n<e.length;n++)t.writeBoolean(e[n])}function fa(e,t){for(let n=0;n<e.length;n++)t.writeFixed32(e[n])}function pa(e,t){for(let n=0;n<e.length;n++)t.writeSFixed32(e[n])}function ma(e,t){for(let n=0;n<e.length;n++)t.writeFixed64(e[n])}function ha(e,t){for(let n=0;n<e.length;n++)t.writeSFixed64(e[n])}function ga(e,t,n){let r=``;for(let i=t;i<n;i++){let a=e[i];if(a>127){let r=e[i+1]^128,o=e[i+2]^128;if(a>=194&&a<224&&r<64&&i+1<n)a=(a&31)<<6|r,i++;else if((a&240)==224&&r<64&&o<64&&i+2<n&&(a=(a&15)<<12|r<<6|o)>=2048&&(a<55296||a>57343))i+=2;else return Qi.decode(e.subarray(t,n))}r+=String.fromCharCode(a)}return r}function _a(e,t,n){for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);if(i>=128)return va(e,t,n,r);e[n++]=i}return n}function va(e,t,n,r){let i;for(let a;r<t.length;r++){if(a=t.charCodeAt(r),a>55295&&a<57344){if(i){if(a<56320){e[n++]=239,e[n++]=191,e[n++]=189,i=a;continue}a=(i-55296<<10|a-56320)+65536,i=null}else{a>56319?(e[n++]=239,e[n++]=191,e[n++]=189):i=a;continue}}else i&&=(e[n++]=239,e[n++]=191,e[n++]=189,null);a<128?e[n++]=a:(a<2048?e[n++]=a>>6|192:(a<65536?e[n++]=a>>12|224:(e[n++]=a>>18|240,e[n++]=a>>12&63|128),e[n++]=a>>6&63|128),e[n++]=a&63|128)}return i&&(e[n++]=239,e[n++]=191,e[n++]=189),n}let ya=Math.PI/180,ba=180/Math.PI,xa=2*Math.PI,Sa=[2,2,2,2,3,3,3,3,4,4,4,4],Ca=[1,3,5,7,0,2,4,6,1,3,5,7],wa=e=>Math.sin(Math.max(-90,Math.min(90,e))*ya),Ta=e=>Math.asin(Math.max(-1,Math.min(1,e)))*ba,Ea=e=>(e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,(e|e<<1)&0x55555555),Da=e=>(e&=0x55555555,e=(e|e>>1)&858993459,e=(e|e>>2)&0xf0f0f0f,e=(e|e>>4)&0xff00ff,(e|e>>8)&8191),Oa=67108864;function ka(e,t){let n=Ea(e&8191)|Ea(t&8191)<<1;return(Ea(e>>>13)|Ea(t>>>13)<<1)*Oa+n}function Aa(e,t=[0,0]){let n=e%Oa,r=Math.floor(e/Oa);return t[0]=Da(n)|Da(r)<<13,t[1]=Da(n>>>1)|Da(r>>>1)<<13,t}function ja(e,t,n={face:0,x:0,y:0}){let r=Math.abs(e),i=t*2/Math.PI%4;if(i<0&&(i+=4),i>=4&&(i=0),r<=2/3){let t=.5+i-.75*e,r=.5+i+.75*e,a=Math.floor(t),o=Math.floor(r);n.face=a===o?a|4:a<o?a:o+8,n.x=r-o,n.y=1-(t-a)}else{let t=Math.min(3,Math.floor(i)),a=i-t,o=Math.sqrt(3*(1-r)),s=a*o,c=(1-a)*o;e>0?(n.face=t,n.x=1-c,n.y=1-s):(n.face=t+8,n.x=s,n.y=c)}return n.x=n.x<0?0:n.x>=1?1-2**-53:n.x,n.y=n.y<0?0:n.y>=1?1-2**-53:n.y,n}function Ma(e,t,n,r=[0,0]){let i=Sa[e]-t-n,a=e>=4&&e<8,o,s;i<1&&!a?(o=i,s=1-o*o/3):i>3&&!a?(o=4-i,s=o*o/3-1):(o=1,s=(2-i)*2/3);let c=Ca[e]*o+t-n;return c<0&&(c+=8*o),c>=8*o&&(c-=8*o),r[0]=s,r[1]=o<1e-15?0:Math.PI/4*c/o,r}function Na(e,t,n){let r=e*ya%xa;return r<0&&(r+=xa),ja(wa(t),r,n)}function Pa(e,t,n,r=[0,0]){Ma(e,t,n,r);let i=r[0],a=r[1]*ba;return r[0]=a>=180?a-360:a,r[1]=Ta(i),r}let Fa=(e,t,n,r)=>t*4**e+ka(n,r);function Ia(e,t,n={face:0,ix:0,iy:0}){let r=4**e,i=Math.floor(t/r),a=Aa(t-i*r);return n.face=i,n.ix=a[0],n.iy=a[1],n}function La(e,t,n){let r=Na(e,t),i=2**n;return Fa(n,r.face,Math.min(i-1,Math.floor(r.x*i)),Math.min(i-1,Math.floor(r.y*i)))}function Ra(e,t,n=1){let r=Ia(e,t),i=2**e,a=r.ix/i,o=r.iy/i,s=1/i,c=[],l=(e,t)=>{let n=Pa(r.face,e,t);c.push([n[0],n[1]])};for(let e=0;e<n;e++)l(a+s*e/n,o);for(let e=0;e<n;e++)l(a+s,o+s*e/n);for(let e=0;e<n;e++)l(a+s-s*e/n,o+s);for(let e=0;e<n;e++)l(a,o+s-s*e/n);return c}let za=[[8,9,10,11,-1,-1,-1,-1,10,11,8,9],[5,6,7,4,8,9,10,11,9,10,11,8],[-1,-1,-1,-1,5,6,7,4,-1,-1,-1,-1],[4,5,6,7,11,8,9,10,11,8,9,10],[0,1,2,3,4,5,6,7,8,9,10,11],[1,2,3,0,0,1,2,3,5,6,7,4],[-1,-1,-1,-1,7,4,5,6,-1,-1,-1,-1],[3,0,1,2,3,0,1,2,4,5,6,7],[2,3,0,1,-1,-1,-1,-1,0,1,2,3]],Ba=[[0,0,3],[0,0,6],[0,0,0],[0,0,5],[0,0,0],[5,0,0],[0,0,0],[6,0,0],[3,0,0]];function Va(e,t,n,r,i={face:0,ix:0,iy:0}){let a=2**e,o=4;n<0?(n+=a,--o):n>=a&&(n-=a,o+=1),r<0?(r+=a,o-=3):r>=a&&(r-=a,o+=3);let s=za[o][t];if(s<0)return null;let c=Ba[o][t>>2];if(c&1&&(n=a-n-1),c&2&&(r=a-r-1),c&4){let e=n;n=r,r=e}return i.face=s,i.ix=n,i.iy=r,i}let Ha=[-1,-1,0,1,1,1,0,-1],Ua=[0,1,1,1,0,-1,-1,-1];function Wa(e,t){return e<=14?Ka(e,t):Ga(e,t)}function Ga(e,t){let n=Ia(e,t),r={face:0,ix:0,iy:0},i=[];for(let t=0;t<8;t++)i.push(Va(e,n.face,n.ix+Ha[t],n.iy+Ua[t],r)?Fa(e,r.face,r.ix,r.iy):-1);return i}function Ka(e,t){let n=2*e,r=2**n,i=Math.floor(t/r),a=t-i*r|0,o=2**n-1,s=0x55555555&o,c=0xaaaaaaaa&o,l=a&s,u=a&c,d=(a|c)+1&s,f=l-1&s,p=(a|s)+1&c,m=u-1&c,h=l===s,g=l===0,_=u===c,v=u===0,y=[];for(let e=0;e<8;e++){let t=Ha[e],n=Ua[e],a=(t>0?d:t<0?f:l)|(n>0?p:n<0?m:u),o=4+(t>0&&h?1:t<0&&g?-1:0)+(n>0&&_?3:n<0&&v?-3:0);if(o===4){y.push(i*r+a);continue}let b=za[o][i];if(b<0){y.push(-1);continue}let x=Ba[o][i>>2];x&1&&(a^=s),x&2&&(a^=c),x&4&&(a=(a&s)<<1|(a&c)>>>1),y.push(b*r+a)}return y}let qa=Math.sqrt(Math.PI/3);function Ja(e,t,n,r,i=0){let a=Math.max(Math.cos(t*Math.PI/180),1e-6),o=Math.round(e+Math.log2(qa/(2*Math.PI*a))+i);return Math.max(n,Math.min(r,o))}function Ya(e,t){let n=[],r=t;for(let[t,i]of e){let e=t+360*Math.round((r-t)/360);n.push([e,i]),r=e}let i=360*Math.round((t-n[0][0])/360);if(i!==0)for(let e of n)e[0]+=i;return n}function Xa(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function Za(e,t,n,r){let i=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]));return i(e,t,n)!==i(e,t,r)&&i(n,r,e)!==i(n,r,t)}function Qa(e,t){if(e.some(([e,n])=>e>=t.west&&e<=t.east&&n>=t.south&&n<=t.north))return!0;let n=[[t.west,t.south],[t.east,t.south],[t.east,t.north],[t.west,t.north]];if(n.some(([t,n])=>Xa(t,n,e)))return!0;for(let t=0;t<e.length;t++){let r=e[t],i=e[(t+1)%e.length];for(let e=0;e<4;e++)if(Za(r,i,n[e],n[(e+1)%4]))return!0}return!1}function $a(e,t){let n=(t.west+t.east)/2,r=La(n,(t.south+t.north)/2,e),i=/* @__PURE__ */ new Set([r]),a=[],o=[r];for(;o.length;){let s=o.shift(),c=Ya(Ra(e,s,8),n);if(s===r||Qa(c,t)){a.push(s);for(let t of Wa(e,s))t>=0&&!i.has(t)&&(i.add(t),o.push(t))}}return a.sort((e,t)=>e-t)}let eo=(e,t)=>e/t*360-180,to=(e,t)=>{let n=Math.PI*(1-2*e/t);return Math.atan(Math.sinh(n))*180/Math.PI};function no(e,t,n){let r=2**e;return{west:eo(t,r),east:eo(t+1,r),north:to(n,r),south:to(n+1,r)}}let ro=e=>e<<1^e>>31;function io(e){let t=[],n=0,r=0,i=(e,i)=>{t.push(ro(e-n),ro(i-r)),n=e,r=i};if(e.type===1){let n=0;for(let t of e.geometry)n+=t instanceof Int32Array?t.length>>1:t.length;t.push(n<<3|1);for(let t of e.geometry)if(t instanceof Int32Array)for(let e=0;e<t.length;e+=2)i(t[e],t[e+1]);else for(let e of t)i(e[0],e[1]);return t}for(let n of e.geometry){if(t.push(9),n instanceof Int32Array){let e=n.length>>1;i(n[0],n[1]),t.push(e-1<<3|2);for(let t=1;t<e;t++)i(n[2*t],n[2*t+1])}else{i(n[0][0],n[0][1]),t.push(n.length-1<<3|2);for(let e=1;e<n.length;e++)i(n[e][0],n[e][1])}e.type===3&&t.push(15)}return t}function ao(e,t){typeof e==`string`?t.writeStringField(1,e):typeof e==`boolean`?t.writeBooleanField(7,e):Number.isInteger(e)&&Math.abs(e)<=2**53-1?e<0?t.writeSVarintField(6,e):t.writeVarintField(5,e):t.writeDoubleField(3,e)}function oo(e,t){t.writeVarintField(15,2),t.writeStringField(1,e.name);let n=[],r=/* @__PURE__ */ new Map,i=[],a=/* @__PURE__ */ new Map,o=/* @__PURE__ */ new Map,s=[void 0,void 0],c=[],l=e=>{c.length=0;for(let t in e){let l=e[t];if(l==null)continue;let u=r.get(t);u===void 0&&(u=n.length,n.push(t),r.set(t,u));let d;if(typeof l==`string`)d=a.get(l),d===void 0&&(d=i.length,i.push(l),a.set(l,d));else if(typeof l==`number`)d=o.get(l),d===void 0&&(d=i.length,i.push(l),o.set(l,d));else{let e=+!!l;d=s[e],d===void 0&&(d=i.length,i.push(l),s[e]=d)}c.push(u,d)}return c};for(let n of e.features){let e=l(n.properties),r=io(n);t.writeMessage(2,(t,i)=>{n.id!==void 0&&n.id>=0&&i.writeVarintField(1,n.id),i.writePackedVarint(2,e),i.writeVarintField(3,n.type),i.writePackedVarint(4,r)},null)}for(let e of n)t.writeStringField(3,e);for(let e of i)t.writeMessage(4,(e,t)=>ao(e,t),e);t.writeVarintField(5,e.extent)}function so(e){let t=new ea;for(let n of e)n.features.length&&t.writeMessage(3,oo,n);return t.finish()}var co=class{a;n=0;constructor(e){this.a=e}clear(){return this.n=0,this}push(e,t){if(2*this.n+2>this.a.length){let e=new this.a.constructor(this.a.length*2);e.set(this.a),this.a=e}this.a[2*this.n]=e,this.a[2*this.n+1]=t,this.n++}x(e){return this.a[2*e]}y(e){return this.a[2*e+1]}copy(e=0,t=this.n){return Int32Array.from(this.a.subarray(2*e,2*t))}};let lo=new co(/* @__PURE__ */ new Float64Array(4096)),uo=new co(/* @__PURE__ */ new Float64Array(4096));function fo(e,t,n){let r=lo.clear();for(let t=0;t<e.n;t++)r.push(e.x(t),e.y(t));let i=uo;for(let e=0;e<4&&r.n!==0;e++){let a=e>>1,o=e&1?n:t,s=!(e&1);i.clear();let c=r.n,l=r.a;for(let e=0;e<c;e++){let t=e+1===c?0:e+1,n=l[2*e],r=l[2*e+1],u=l[2*t],d=l[2*t+1],f=a===0?n:r,p=a===0?u:d,m=s?f>=o:f<=o,h=s?p>=o:p<=o;if(m&&i.push(n,r),m!==h){let e=(o-f)/(p-f);a===0?i.push(o,r+e*(d-r)):i.push(n+e*(u-n),o)}}let u=r;r=i,i=u}return r}function po(e,t,n,r){let i=lo.clear();for(let a=0;a+1<e.n;a++){let o=e.x(a),s=e.y(a),c=e.x(a+1),l=e.y(a+1),u=c-o,d=l-s,f=0,p=1,m=!0;for(let e=0;e<4;e++){let r=e===0?-u:e===1?u:e===2?-d:d,i=e===0?o-t:e===1?n-o:e===2?s-t:n-s;if(r===0){if(i<0){m=!1;break}continue}let a=i/r;if(r<0){if(a>p){m=!1;break}a>f&&(f=a)}else{if(a<f){m=!1;break}a<p&&(p=a)}}m?(i.n===0&&(f===0?i.push(o,s):i.push(o+f*u,s+f*d)),p===1?i.push(c,l):i.push(o+p*u,s+p*d),p<1&&(i.n>1&&r(i),i.clear())):(i.n>1&&r(i),i.clear())}i.n>1&&r(i)}function mo(e,t,n){n.clear();for(let t=0;t<e.n;t++){let r=Math.round(e.x(t)),i=Math.round(e.y(t));(n.n===0||n.x(n.n-1)!==r||n.y(n.n-1)!==i)&&n.push(r,i)}return t&&n.n>1&&n.x(0)===n.x(n.n-1)&&n.y(0)===n.y(n.n-1)&&n.n--,n}let ho=/* @__PURE__ */ new Uint8Array(4096),go=/* @__PURE__ */ new Int32Array(4096);function _o(e,t,n,r){n>ho.length&&(ho=new Uint8Array(Math.max(n,ho.length*2))),ho.fill(0,0,n),ho[0]=ho[n-1]=1;let i=0,a=(e,t)=>{if(i+2>go.length){let e=new Int32Array(go.length*2);e.set(go),go=e}go[i++]=e,go[i++]=t};for(a(0,n-1);i;){let n=go[--i],o=go[--i],s=e[2*(t+o)],c=e[2*(t+o)+1],l=e[2*(t+n)],u=e[2*(t+n)+1],d=0,f=-1;for(let r=o+1;r<n;r++){let n=e[2*(t+r)],i=e[2*(t+r)+1],a=s,o=c,p=l-a,m=u-o;if(p!==0||m!==0){let e=((n-a)*p+(i-o)*m)/(p*p+m*m);e>1?(a=l,o=u):e>0&&(a+=p*e,o+=m*e)}p=n-a,m=i-o;let h=p*p+m*m;h>d&&(d=h,f=r)}f>=0&&d>r&&(ho[f]=1,a(o,f),a(f,n))}return ho}function vo(e,t,n){if(n.clear(),e.n<=2||t<=0){for(let t=0;t<e.n;t++)n.push(e.x(t),e.y(t));return n}let r=_o(e.a,0,e.n,t*t);for(let t=0;t<e.n;t++)r[t]&&n.push(e.x(t),e.y(t));return n}let yo=new co(/* @__PURE__ */ new Int32Array(4096));function bo(e,t,n){n.clear();let r=e.n;if(r<=3||t<=0){for(let t=0;t<r;t++)n.push(e.x(t),e.y(t));return n}let i=0,a=-1;for(let t=1;t<r;t++){let n=(e.x(t)-e.x(0))**2+(e.y(t)-e.y(0))**2;n>a&&(a=n,i=t)}let o=t*t,s=_o(e.a,0,i+1,o);for(let t=0;t<=i;t++)s[t]&&n.push(e.x(t),e.y(t));yo.clear();for(let t=i;t<r;t++)yo.push(e.x(t),e.y(t));if(yo.push(e.x(0),e.y(0)),yo.n<=2)return n;s=_o(yo.a,0,yo.n,o);for(let e=1;e<yo.n-1;e++)s[e]&&n.push(yo.x(e),yo.y(e));return n}function xo(e,t=e instanceof Int32Array?e.length>>1:e.n){let n=e instanceof Int32Array?e:e.a,r=0;for(let e=0,i=t-1;e<t;i=e++)r+=n[2*i]*n[2*e+1]-n[2*e]*n[2*i+1];return r/2}var So=class{coords=/* @__PURE__ */ new Int32Array(4096);parts=/* @__PURE__ */ new Uint32Array(1024);feats=/* @__PURE__ */ new Uint32Array(256);nv=0;np=0;nf=0;features=[];vertex(e,t){if(2*this.nv+2>this.coords.length){let e=new Int32Array(this.coords.length*2);e.set(this.coords),this.coords=e}this.coords[2*this.nv]=e,this.coords[2*this.nv+1]=t,this.nv++}again(e){this.vertex(this.coords[2*e],this.coords[2*e+1])}part(){if(this.np+2>this.parts.length){let e=new Uint32Array(this.parts.length*2);e.set(this.parts),this.parts=e}this.parts[this.np++]=this.nv}feature(e){if(this.nf+2>this.feats.length){let e=new Uint32Array(this.feats.length*2);e.set(this.feats),this.feats=e}this.feats[this.nf++]=this.np,this.features.push(e)}finish(e,t){let n=new Uint32Array(this.nf+1),r=new Uint32Array(this.np+1);return n.set(this.feats.subarray(0,this.nf)),n[this.nf]=this.np,r.set(this.parts.subarray(0,this.np)),r[this.np]=this.nv,{name:e,extent:t,features:this.features,featureStart:n,partStart:r,coords:this.coords.slice(0,2*this.nv)}}};function Co(e){return e.map(e=>{let t=new So;for(let n of e.features){t.feature({id:n.id,type:n.type,properties:n.properties});for(let e of n.parts){t.part();for(let n of e)t.vertex(n.x,n.y)}}return t.finish(e.name,e.extent)})}function wo(e){let t=new $i(e),n=/* @__PURE__ */ new Map;for(;t.pos<t.length;){let e=t.readVarint();if(e!==26){t.skip(e);continue}let r=t.readVarint()+t.pos,i=``,a=4096,o=[],s=[],c=[];for(;t.pos<r;){let e=t.readVarint();e===10?i=t.readString():e===18?(c.push(t.pos),t.skip(e)):e===26?o.push(t.readString()):e===34?s.push(To(t)):e===40?a=t.readVarint():t.skip(e)}if(!c.length)continue;let l=new So;for(let e of c){t.pos=e;let n=t.readVarint()+t.pos,r=Object.create(null),i,a=0,c=-1;for(;t.pos<n;){let e=t.readVarint();if(e===8)i=t.readVarint();else if(e===18){let e=t.readVarint()+t.pos;for(;t.pos<e;){let e=o[t.readVarint()];r[e]=s[t.readVarint()]}}else e===24?a=t.readVarint():(e===34&&(c=t.pos),t.skip(e))}if(l.feature({id:i,type:a===1?3:a===2?4:a===3?5:-1,properties:r}),c<0)continue;t.pos=c;let u=t.readVarint()+t.pos,d=1,f=0,p=0,m=0,h=-1;for(;t.pos<u;){if(f<=0){let e=t.readVarint();if(d=e&7,f=e>>3,f===0)continue}if(f--,d===1||d===2){if(p+=t.readSVarint(),m+=t.readSVarint(),d===1)l.part(),h=l.nv;else if(h<0)continue;l.vertex(p,m)}else if(d===7)h>=0&&l.again(h);else throw Error(`unknown command ${d}`)}}t.pos=r,n.set(i,l.finish(i,a))}return[...n.values()]}function To(e){let t=null,n=e.readVarint()+e.pos;for(;e.pos<n;){let n=e.readVarint();t=n===10?e.readString():n===21?e.readFloat():n===25?e.readDouble():n===32?e.readVarint(!0):n===40?e.readVarint():n===48?e.readSVarint():n===56?e.readBoolean():(e.skip(n),null)}if(t==null)throw Error(`unknown feature value`);return t}function Eo(e){return Vi(e).map(e=>{let t=new So;for(let n of e.getFeatures()){t.feature({id:n.id,type:n.geometry.type,properties:n.properties});for(let e of n.geometry.coordinates){t.part();for(let n of e)t.vertex(n.x,n.y)}}return t.finish(e.name,e.extent)})}function Do(e){let t=[],n=/* @__PURE__ */ new Map;for(let r of e){if(r.type!==3){t.push(r);continue}let e=JSON.stringify(Object.entries(r.properties).sort(([e],[t])=>e<t?-1:1)),i=n.get(e);if(i)i.geometry.push(...r.geometry);else{let i={type:r.type,geometry:[...r.geometry],properties:r.properties};n.set(e,i),t.push(i)}}return t}function Oo(e){let t={};for(let n in e){let r=e[n];typeof r==`string`||typeof r==`boolean`?t[n]=r:typeof r==`number`?Number.isFinite(r)&&(t[n]=r):typeof r==`bigint`?t[n]=Number.isSafeInteger(Number(r))?Number(r):r.toString():r!=null&&(t[n]=JSON.stringify(r))}return t}let ko=Math.sin(Math.PI/180*85.0511287798066),Ao=1/(4*Math.PI),jo=1/(2*Math.PI),Mo=[0,0];function No(e,t,n,r){Ma(e,t,n,Mo);let i=Mo[1]*jo+.5;i>=1&&--i;let a=Mo[0]>ko?ko:Mo[0]<-ko?-ko:Mo[0];return r[0]=i,r[1]=.5-Math.log((1+a)/(1-a))*Ao,r}function Po(e,t,n,r){let i=Fo(e)?e:Co(e),a=2**t,o=[0,0];No(n.face,(n.ix+.5)/a,(n.iy+.5)/a,o);let s=o[0],c=o[1],l=n.face,u=n.ix,d=n.iy,f=1/a,p=0,m=1/0,h=-1/0,g=[];for(let e of i){if(r&&!r(e.name))continue;let t=1/e.extent,n=e.coords,i=e.partStart,_=e.featureStart,v=e=>e===0||e===3?1:e===1||e===4?2:e===2||e===5?3:0,y=(e,t)=>{let r=i[e],a=i[e+1]-r;return t&&a>1&&n[2*r]===n[2*(r+a-1)]&&n[2*r+1]===n[2*(r+a-1)+1]?a-1:a},b=(e,t,r)=>Math.max(1,Math.ceil(Math.max(Math.abs(n[2*(e+r)]-n[2*(e+t)]),Math.abs(n[2*(e+r)+1]-n[2*(e+t)+1]))/256)),x=0,S=0;for(let t=0;t<e.features.length;t++){let n=v(e.features[t].type);if(n)for(let e=_[t];e<_[t+1];e++){if(n===1){let t=i[e+1]-i[e];x+=t,S+=t;continue}let t=n===3,r=y(e,t),a=i[e];x++,S+=r;for(let e=0;e<(t?r:r-1);e++)S+=b(a,e,e+1===r?0:e+1)-1}}let C=[],ee=new Uint32Array(e.features.length+1),w=new Uint32Array(x+1),T=new Float32Array(2*S),E=new Float32Array(4*x),D=new Uint8Array(x),O=0,k=0,A=s,te=(e,n)=>{No(l,(u+e*t)*f,(d+n*t)*f,o);let r=o[0];r+=Math.round(A-r),A=r,T[O]=(r-s)*a,T[O+1]=(o[1]-c)*a,O+=2},ne=e=>{let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=e;a<O;a+=2){let e=T[a],o=T[a+1];e<t&&(t=e),e>r&&(r=e),o<n&&(n=o),o>i&&(i=o)}E[4*k]=t,E[4*k+1]=n,E[4*k+2]=r,E[4*k+3]=i,t<m&&(m=t),r>h&&(h=r),k++,w[k]=O>>1};for(let t=0;t<e.features.length;t++){let r=e.features[t],a=v(r.type);if(!a)continue;ee[C.length]=k;for(let e=_[t];e<_[t+1];e++){let t=i[e];if(a===1){for(let r=t;r<i[e+1];r++){let e=O;A=s,te(n[2*r],n[2*r+1]),ne(e)}continue}let r=a===3,o=y(e,r),c=O;A=s;let l=0;for(let e=0;e<o;e++){let i=n[2*(t+e)],a=n[2*(t+e)+1];if(te(i,a),r){let r=t+(e===0?o-1:e-1);l+=(n[2*r]-i)*(a+n[2*r+1])}if(!r&&e===o-1)continue;let s=e+1===o?0:e+1,c=n[2*(t+s)],u=n[2*(t+s)+1],d=b(t,e,s);for(let e=1;e<d;e++)te(i+(c-i)*e/d,a+(u-a)*e/d)}r&&(D[k]=+(l>0)),ne(c)}let o=typeof r.id==`bigint`?Number.isSafeInteger(Number(r.id))?Number(r.id):void 0:r.id,c=r.id!==void 0&&!Number.isSafeInteger(o);C.push({id:o,...c?{unsafeId:!0}:{},type:a,properties:Oo(r.properties)})}ee[C.length]=k,p+=S,g.push({name:e.name,features:C,featureStart:ee.subarray(0,C.length+1),partStart:w,coords:T,bbox:E,outer:D})}return{order:t,ax:s,ay:c,minX:m,maxX:h,layers:g,vertices:p}}let Fo=e=>e.length>0&&`coords`in e[0],Io=new co(/* @__PURE__ */ new Int32Array(4096)),Lo=new co(/* @__PURE__ */ new Int32Array(4096)),Ro=new co(/* @__PURE__ */ new Int32Array(4096));function zo(e,t,n,r,i,a,o,s){s.clear();let c=NaN,l=NaN;for(let o=t;o<n;o++){let t=Math.round(r+e[2*o]*a),n=Math.round(i+e[2*o+1]*a);(t!==c||n!==l)&&(s.push(t,n),c=t,l=n)}return o&&s.n>1&&s.x(0)===c&&s.y(0)===l&&s.n--,s}function Bo(e){let t=new Int32Array(2*e.n);for(let n=0,r=e.n-1;n<e.n;n++,r--)t[2*n]=e.a[2*r],t[2*n+1]=e.a[2*r+1];return t}function Vo(e,t,n=/* @__PURE__ */ new Map){let r=2**t.z,i=t.extent*r/2**e.order,a=-t.buffer,o=t.extent+t.buffer,s=t.simplify??0;for(let c of[0,-1,1]){let l=((e.ax+c)*r-t.x)*t.extent,u=(e.ay*r-t.y)*t.extent;if(l+e.maxX*i<a||l+e.minX*i>o)continue;let d=(a-l)/i,f=(o-l)/i,p=(a-u)/i,m=(o-u)/i;for(let r of e.layers){let e=r.bbox,c=r.coords,h=r.partStart,g=t=>e[t*4]>=d&&e[t*4+2]<=f&&e[t*4+1]>=p&&e[t*4+3]<=m,_=t=>e[t*4+2]<d||e[t*4]>f||e[t*4+3]<p||e[t*4+1]>m,v=[];for(let e=0;e<r.features.length;e++){let n=r.features[e],d=r.featureStart[e],f=r.featureStart[e+1],p=[];if(n.type===1)for(let e=d;e<f;e++){let n=h[e],r=Math.round(l+c[2*n]*i),a=Math.round(u+c[2*n+1]*i);if(r>=0&&r<t.extent&&a>=0&&a<t.extent){let e=/* @__PURE__ */ new Int32Array(2);e[0]=r,e[1]=a,p.push(e)}}else if(n.type===2)for(let e=d;e<f;e++){if(_(e))continue;let t=zo(c,h[e],h[e+1],l,u,i,!1,Io),n=e=>{let t=s>0?vo(e,s,Ro):e;t.n>1&&p.push(t.copy())};g(e)?n(t):po(t,a,o,e=>n(mo(e,!1,Lo)))}else{let e=!1;for(let t=d;t<f;t++){let n=r.outer[t]===1;if(!n&&!e)continue;if(_(t)){n&&(e=!1);continue}let d=zo(c,h[t],h[t+1],l,u,i,!0,Io);g(t)||(d=mo(fo(d,a,o),!0,Lo)),s>0&&(d=bo(d,s,Ro)),d.n<3||s>0&&Math.abs(xo(d))<s*s?n&&(e=!1):(n&&(e=!0),p.push(Bo(d)))}}p.length&&v.push({id:n.id,...n.unsafeId?{unsafeId:n.unsafeId}:{},type:n.type,geometry:p,properties:n.properties})}if(!v.length)continue;let y=n.get(r.name);y?y.push(...v):n.set(r.name,v)}}return n}let Ho=[[1,0],[2,-1],[3,-2],[4,-3],[0,0],[1,-1],[2,-2],[3,-3],[0,-1],[1,-2],[2,-3],[3,-4]];6371008.8*Math.sqrt(Math.PI/3);let Uo=new Map(Ho.map(([e,t],n)=>[`${e},${t}`,n]));function Wo(e,t,n){let r=e-3;if(r<0)return null;let i=2**r,a=t+0*i,o=+i-n-1,s=Math.floor(a/i),c=Math.floor(o/i),l=Uo.get(`${s},${c}`);return l===void 0?null:{face:l,order:r,ix:a-s*i,iy:o-c*i}}function Go(e){let t={};for(let n in e){let r=e[n];typeof r==`string`||typeof r==`boolean`?t[n]=r:typeof r==`number`?Number.isFinite(r)&&(t[n]=r):typeof r==`bigint`?t[n]=Number.isSafeInteger(Number(r))?Number(r):r.toString():r!=null&&(t[n]=JSON.stringify(r))}return t}function Ko(e){return e.map(e=>{let t=e.extent,n=[];for(let r of e.features){let e=r.type===0||r.type===3?1:r.type===1||r.type===4?2:r.type===2||r.type===5?3:0;if(!e)continue;let i=r.parts.map(n=>{let r=n.map(e=>[e.x,t-e.y]);if(e===3){let e=r[0],t=r[r.length-1];r.length>1&&e[0]===t[0]&&e[1]===t[1]&&r.pop(),r.reverse()}return r}).filter(t=>t.length>(e===3?2:+(e===2)));if(!i.length)continue;let a=typeof r.id==`bigint`?Number.isSafeInteger(Number(r.id))?Number(r.id):void 0:r.id;n.push({id:a,type:e,geometry:e===1?i.flat().map(e=>[e]):i,properties:Go(r.properties)})}return{name:e.name,extent:t,features:n}})}function qo(e,t,n){let r=t[0],i=t[1],a=n[0]-r,o=n[1]-i;if(a!==0||o!==0){let t=((e[0]-r)*a+(e[1]-i)*o)/(a*a+o*o);t>1?(r=n[0],i=n[1]):t>0&&(r+=a*t,i+=o*t)}return a=e[0]-r,o=e[1]-i,a*a+o*o}function Jo(e,t){if(e.length<=2||t<=0)return e;let n=t*t,r=new Uint8Array(e.length);r[0]=r[e.length-1]=1;let i=[[0,e.length-1]];for(;i.length;){let[t,a]=i.pop(),o=0,s=-1;for(let n=t+1;n<a;n++){let r=qo(e[n],e[t],e[a]);r>o&&(o=r,s=n)}s>=0&&o>n&&(r[s]=1,i.push([t,s],[s,a]))}return e.filter((e,t)=>r[t])}function Yo(e,t){if(e.length<=3||t<=0)return e;let n=0,r=-1;for(let t=1;t<e.length;t++){let i=(e[t][0]-e[0][0])**2+(e[t][1]-e[0][1])**2;i>r&&(r=i,n=t)}let i=Jo(e.slice(0,n+1),t),a=Jo([...e.slice(n),e[0]],t);return[...i,...a.slice(1,-1)]}function Xo(e,t,n){let r=e;for(let[e,i,a]of[[0,t,!0],[0,n,!1],[1,t,!0],[1,n,!1]]){if(r.length===0)break;let t=[],n=t=>a?t[e]>=i:t[e]<=i;for(let a=0;a<r.length;a++){let o=r[a],s=r[(a+1)%r.length],c=n(o),l=n(s);if(c&&t.push(o),c!==l){let n=(i-o[e])/(s[e]-o[e]),r=e===0?[i,o[1]+n*(s[1]-o[1])]:[o[0]+n*(s[0]-o[0]),i];t.push(r)}}r=t}return r}function Zo(e,t,n){let r=[],i=[];for(let a=0;a+1<e.length;a++){let o=e[a],s=e[a+1],c=s[0]-o[0],l=s[1]-o[1],u=0,d=1,f=!0;for(let[e,r]of[[-c,o[0]-t],[c,n-o[0]],[-l,o[1]-t],[l,n-o[1]]]){if(e===0){if(r<0){f=!1;break}continue}let t=r/e;if(e<0){if(t>d){f=!1;break}t>u&&(u=t)}else{if(t<u){f=!1;break}t<d&&(d=t)}}if(!f){i.length>1&&r.push(i),i=[];continue}let p=u===0?o:[o[0]+u*c,o[1]+u*l],m=d===1?s:[o[0]+d*c,o[1]+d*l];i.length===0&&i.push(p),i.push(m),d<1&&(i.length>1&&r.push(i),i=[])}return i.length>1&&r.push(i),r}let Qo=([e,t])=>`${e},${t}`;function $o(e,t,n){let r=e.get(t);r?r.push(n):e.set(t,[n])}function es(e,t){if(e.unsafeId||t.unsafeId||e.id!==t.id)return!1;let n=Object.keys(e.properties);return n.length===Object.keys(t.properties).length&&n.every(n=>Object.hasOwn(t.properties,n)&&Object.is(e.properties[n],t.properties[n]))}function ts(e,t){return e.feature-t.feature||e.part-t.part}function ns(e){let t=[],n=/* @__PURE__ */ new Map;e.forEach((e,r)=>{e.type===2&&e.geometry.forEach((e,i)=>{if(e.length<2)return;let a=Qo(e[0]),o=Qo(e[e.length-1]),s={feature:r,part:i,points:e,closed:a===o,links:[]};t.push(s),$o(n,a,{line:s,side:0}),$o(n,o,{line:s,side:1})})});for(let t of n.values()){if(t.length!==2)continue;let[n,r]=t;n.line.closed||r.line.closed||!es(e[n.line.feature],e[r.line.feature])||(n.line.links[n.side]=r,r.line.links[r.side]=n)}let r=/* @__PURE__ */ new Map,i=/* @__PURE__ */ new Map;for(let n of t){let[t,a]=n.links;if(!!t==!!a||r.get(n.feature)?.has(n.part))continue;let o=[],s=n,c={line:n,side:+!!t};for(;c;){let e=c.line,t=c.side;ts(e,s)<0&&(s=e);let n=r.get(e.feature);n||r.set(e.feature,n=/* @__PURE__ */ new Set),n.add(e.part);let i=t===0?e.points:e.points.slice().reverse();for(let e=+!!o.length;e<i.length;e++)o.push(i[e]);c=e.links[+(t===0)]}$o(i,s.feature,{part:s.part,feature:{...e[s.feature],geometry:[o]}})}return r.size===0?e:e.flatMap((e,t)=>{let n=r.get(t);if(!n)return[e];let a=i.get(t)??[],o=e.geometry.filter((e,t)=>!n.has(t));return o.length&&a.push({part:e.geometry.findIndex((e,t)=>!n.has(t)),feature:{...e,geometry:o}}),a.sort((e,t)=>e.part-t.part).map(e=>e.feature)})}function rs(e){let t=0n;for(let n=0,r=e[e.length-1];n<e.length;n++){let i=e[n];t+=BigInt(r[0])*BigInt(i[1])-BigInt(r[1])*BigInt(i[0]),r=i}return t}function is(e){let t=Array.from(e);return[t.sort((e,t)=>e[0]-t[0]),t.slice().sort((e,t)=>e[1]-t[1])]}function as(e,t,n,r){let i=0,a=e.length;for(;i<a;){let o=i+Math.floor((a-i)/2),s=e[o][t];s<n||!r&&s===n?i=o+1:a=o}return i}function*os(e,t,n){let r=Math.min(e[0],t[0]),i=Math.max(e[0],t[0]),a=Math.min(e[1],t[1]),o=Math.max(e[1],t[1]),s=as(n[0],0,r,!0),c=as(n[0],0,i,!1),l=as(n[1],1,a,!0),u=as(n[1],1,o,!1),d=BigInt(t[0])-BigInt(e[0]),f=BigInt(t[1])-BigInt(e[1]),p=c-s<=u-l,m=n[+!p];for(let n=p?s:l,h=p?c:u;n<h;n++){let s=m[n];s===e||s===t||s[0]<r||s[0]>i||s[1]<a||s[1]>o||(BigInt(s[0])-BigInt(e[0]))*f===(BigInt(s[1])-BigInt(e[1]))*d&&(yield s)}}function ss(e,t,n){return(BigInt(t[0])-BigInt(e[0]))*(BigInt(n[1])-BigInt(e[1]))-(BigInt(t[1])-BigInt(e[1]))*(BigInt(n[0])-BigInt(e[0]))}function cs(e,t,n){return(e[0]-t[0])*(e[0]-n[0])<=0&&(e[1]-t[1])*(e[1]-n[1])<=0}function ls(e){let t=e.map((t,n)=>{let r=e[(n+1)%e.length];return{a:t,b:r,minX:Math.min(t[0],r[0]),maxX:Math.max(t[0],r[0]),minY:Math.min(t[1],r[1]),maxY:Math.max(t[1],r[1])}}).sort((e,t)=>e.minX-t.minX);for(let e=0;e<t.length;e++){let{a:n,b:r,maxX:i,minY:a,maxY:o}=t[e];for(let s=e+1;s<t.length&&t[s].minX<=i;s++){let{a:e,b:i,minY:c,maxY:l}=t[s];if(c>o||l<a)continue;let u=ss(n,r,e),d=ss(n,r,i),f=ss(e,i,n),p=ss(e,i,r);if(u===0n&&e!==n&&e!==r&&cs(e,n,r)||d===0n&&i!==n&&i!==r&&cs(i,n,r)||f===0n&&n!==e&&n!==i&&cs(n,e,i)||p===0n&&r!==e&&r!==i&&cs(r,e,i)||u*d<0n&&f*p<0n)return!1}}return!0}function us(e){let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map,r=/* @__PURE__ */ new Map;e.forEach((e,i)=>{if(e.type===3)for(let a of e.geometry){if(!a.every(e=>e.every(Number.isSafeInteger)))continue;let o=a.map(Qo);o.forEach((e,t)=>n.set(e,a[t]));let s=[];for(let e=0;e<o.length;e++){let t=o[e],n=o[(e+1)%o.length];if(t===n)continue;let a={feature:i,from:t,to:n};s.push(a),$o(r,t<n?`${t}:${n}`:`${n}:${t}`,a)}if(e.geometry.length===1&&o.length>=3&&new Set(o).size===o.length){let e=rs(a);e>0n&&t.set(i,{edges:s,area:e})}}});let i=[],a=/* @__PURE__ */ new Map;for(let o of r.values()){if(o.length!==2)continue;let[r,s]=o;r.feature!==s.feature&&r.from===s.to&&t.has(r.feature)&&t.has(s.feature)&&es(e[r.feature],e[s.feature])&&(i.push([r,s]),a.set(r.from,n.get(r.from)),a.set(r.to,n.get(r.to)))}if(i.length===0)return e;let o=is(n.values()),s=is(a.values()),c=/* @__PURE__ */ new Set;for(let[e]of r.values())for(let t of os(n.get(e.from),n.get(e.to),s))c.add(t);let l=/* @__PURE__ */ new Set,u=/* @__PURE__ */ new Map;for(let[e,t]of i){let r=n.get(e.from),i=n.get(e.to);c.has(r)||c.has(i)||!os(r,i,o).next().done||(l.add(e),l.add(t),$o(u,e.feature,t.feature),$o(u,t.feature,e.feature))}let d=/* @__PURE__ */ new Set,f=/* @__PURE__ */ new Map,p=/* @__PURE__ */ new Set;for(let r of u.keys()){if(d.has(r))continue;let i=[r];d.add(r);for(let e of i)for(let t of u.get(e))d.has(t)||(d.add(t),i.push(t));let a=/* @__PURE__ */ new Map,o=0n,s=0,c=r;for(let e of i){c=Math.min(c,e);let n=t.get(e);o+=n.area;for(let e of n.edges)l.has(e)||(s++,a.set(e.from,e.to))}if(s<3||a.size!==s)continue;let m=a.keys().next().value,h=[],g=m;do h.push(n.get(g)),g=a.get(g);while(g!==void 0&&g!==m&&h.length<s);if(g===m&&h.length===s&&rs(h)===o&&ls(h)){f.set(c,{...e[c],geometry:[h]});for(let e of i)e!==c&&p.add(e)}}return p.size===0?e:e.flatMap((e,t)=>p.has(t)?[]:[f.get(t)??e])}function ds(e){let t=/* @__PURE__ */ new Map;return us(ns(e.map(e=>{let n=e.type===2||e.type===3?e.geometry.map(e=>Array.from({length:e.length/2},(t,n)=>[e[n*2],e[n*2+1]])):[],r={...e,geometry:n};return t.set(r,e),r}))).map(e=>t.get(e)??{...e,geometry:e.geometry.map(e=>Int32Array.from(e.flat()))})}function fs(e){return Vi(e).map(e=>({name:e.name,extent:e.extent,features:e.getFeatures().map(e=>({id:e.id,type:e.geometry.type,parts:e.geometry.coordinates,properties:e.properties}))}))}function ps(e){let t=new Yi(new $i(e));return Object.values(t.layers).map(e=>{let t=[];for(let n=0;n<e.length;n++){let r=e.feature(n);t.push({id:r.id,type:r.type===1?3:r.type===2?4:r.type===3?5:-1,parts:r.loadGeometry(),properties:r.properties})}return{name:e.name,extent:e.extent,features:t}})}function ms(e){let t=0;for(;t<e.length&&e[t]&128;)t++;return e[t+1]===1}function hs(e){return e.length===0?[]:ms(e)?fs(e):ps(e)}function gs(e){return e.length===0?[]:ms(e)?Eo(e):wo(e)}function _s(e,t){let n=[];for(let r of e){if(r.type!==3){n.push(r);continue}let e=[],i=!1;for(let n of r.geometry){let r;if(n instanceof Int32Array)r=xo(n);else{r=0;for(let e=0,t=n.length-1;e<n.length;t=e++)r+=n[t][0]*n[e][1]-n[e][0]*n[t][1];r/=2}r>0&&(i=r>=t),i&&e.push(n)}e.length&&n.push({...r,geometry:e})}return n}function vs(e,t){return e===!1||t>6?!1:{minZoom:e?.minZoom??0,layers:e?.layers}}function ys(e,t){let n=.06*(Math.sqrt(Math.PI/3)/2**t*(180/Math.PI)),r=Math.max(Math.abs(e.north),Math.abs(e.south)),i=n/Math.max(Math.cos(r*Math.PI/180),.01);return{west:Math.max(-180,e.west-i),east:Math.min(180,e.east+i),south:Math.max(-90,e.south-n),north:Math.min(90,e.north+n)}}async function bs(e){let t=await fetch(e);if(!t.ok)throw Error(`EqualTiles: ${e} returned ${t.status}`);let n=new Uint8Array(await t.arrayBuffer()),r;if(n[0]===31&&n[1]===139){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`));r=await new Response(e).text()}else r=new TextDecoder().decode(n);return JSON.parse(r)}var xs=class{baseUrl;opts;layerMinOrder;decoded=/* @__PURE__ */ new Map;built=/* @__PURE__ */ new Map;builtBytes=0;building=/* @__PURE__ */ new Map;reading=/* @__PURE__ */ new Map;overview;overviewOption;minZoom;cachedVertices=0;cacheSizes=/* @__PURE__ */ new Map;layerMaxOrder;readTile;indexPromise;loadedIndex;faces=/* @__PURE__ */ new Map;cache=/* @__PURE__ */ new Map;constructor(e,t={}){this.baseUrl=e.replace(/\\/+$/,``);let n={...t,...t.bundles?.[this.baseUrl]??{}};this.opts={orderOffset:n.orderOffset??-.5,maxSourceTiles:n.maxSourceTiles??32,cacheSize:n.cacheSize??256,extent:n.extent??4096,buffer:n.buffer??64,simplify:n.simplify??1,stitchFeatures:n.stitchFeatures??!1,maxRequests:n.maxRequests??16,cacheVertices:n.cacheVertices??8e6,wholeFeatures:n.wholeFeatures??!1,cacheTileBytes:n.cacheTileBytes??67108864,floorMaxTiles:n.floorMaxTiles??64,floorMinArea:n.floorMinArea??36},this.overviewOption=n.overview,this.minZoom=n.minZoom,this.overview=!1,this.layerMaxOrder=n.layerMaxOrder??{},this.layerMinOrder=n.layerMinOrder??{},this.indexPromise=(n.index?Promise.resolve(n.index):bs(`${this.baseUrl}/index.json`)).then(e=>(this.loadedIndex=e,e)),this.indexPromise.catch(()=>{}),this.readTile=n.readTile??((e,t,n,r)=>this.readFromPmtiles(e,t,n,r))}index(){return this.indexPromise}async readFromPmtiles(e,t,n,r){let i=(await this.indexPromise).faces.find(t=>t.face===e);if(!i)return;let a=this.faces.get(e);return a||(a=new je(new Ae(`${this.baseUrl}/${i.file}`),{maxRequests:this.opts.maxRequests}),this.faces.set(e,a)),a.read(t,n,r)}readRaw(e,t,n,r){return this.readTile(e,t,n,r)}requestStats(){let e={requests:0,bytes:0,tiles:0};for(let t of this.faces.values())e.requests+=t.stats.requests,e.bytes+=t.stats.bytes,e.tiles+=t.stats.tiles;return e}projectedTile(e,t,n){let r=`${e}/${t}${n?`/`+n.join(`,`):``}`,i=this.cache.get(r);if(i)return this.cache.delete(r),this.cache.set(r,i),i;let a=Ia(e,t),o=n?e=>n.includes(e):void 0,s=this.readTile(a.face,e,a.ix,a.iy);this.reading.set(r,s);let c=()=>{this.reading.get(r)===s&&this.reading.delete(r)};s.then(c,c);let l=s.then(t=>t?Po(gs(t),e,a,o):null);return this.cache.set(r,l),l.then(e=>{this.cache.get(r)===l&&e&&(this.cacheSizes.set(r,e.vertices),this.cachedVertices+=e.vertices,this.evict())},()=>this.drop(r)),this.evict(),l}readDone(e,t,n){return this.reading.get(`${e}/${t}${n?`/`+n.join(`,`):``}`)?.catch(()=>{})??Promise.resolve()}drop(e){this.cache.delete(e);let t=this.cacheSizes.get(e);t!==void 0&&(this.cachedVertices-=t,this.cacheSizes.delete(e))}evict(){for(;this.cache.size>this.opts.cacheSize||this.cachedVertices>this.opts.cacheVertices&&this.cache.size>1;)this.drop(this.cache.keys().next().value)}async plan(e,t,n){let r=await this.indexPromise,i=no(e,t,n),a=this.orderFor(e,i,r);return{order:a,tiles:$a(a,this.opts.wholeFeatures?ys(i,a):i)}}orderFor(e,t,n,r=this.opts.orderOffset){return Ja(e,(t.north+t.south)/2,n.minOrder,n.maxOrder,r)}waitForIndex(e){return e?new Promise((t,n)=>{let r=()=>n(e.reason);e.addEventListener(`abort`,r,{once:!0}),this.indexPromise.then(t,n).then(()=>e.removeEventListener(`abort`,r))}):this.indexPromise}async mercatorTile(e,t,n,r,i,a){r?.throwIfAborted();let o=this.loadedIndex??await this.waitForIndex(r);r?.throwIfAborted();let s=no(e,t,n),c=this.orderFor(e,s,o,a);return this.shared(`${e}/${t}/${n}/${c}`,(r,i)=>this.buildMercatorTile(e,t,n,s,o,c,r,i),r,i)}shared(e,t,n,r){let i=this.built.get(e);if(i)return this.built.delete(e),this.built.set(e,i),r?.(),Promise.resolve(i);let a=this.building.get(e);if(!a){let n=new AbortController,r,i=new Promise(e=>{r=e}),o=t(n.signal,r).then(t=>(this.keep(e,t),t));o.then(r,r),a={promise:o,fetched:i,ac:n,waiters:0,pinned:!1},this.building.set(e,a);let s=()=>{this.building.get(e)===a&&this.building.delete(e)};o.then(s,s)}let o=a;return r&&o.fetched.then(r),n?n.aborted?Promise.reject(n.reason??new DOMException(`Aborted`,`AbortError`)):(o.waiters++,new Promise((t,r)=>{let i=()=>{o.waiters--,o.waiters===0&&!o.pinned&&(this.building.get(e)===o&&this.building.delete(e),o.ac.abort()),r(n.reason??new DOMException(`Aborted`,`AbortError`))};n.addEventListener(`abort`,i,{once:!0}),o.promise.then(e=>{n.removeEventListener(`abort`,i),o.waiters--,t(e)},e=>{n.removeEventListener(`abort`,i),o.waiters--,r(e)})})):(o.pinned=!0,o.promise)}hasMercatorTile(e,t,n,r){if(!this.loadedIndex)return!1;let i=this.orderFor(e,no(e,t,n),this.loadedIndex,r);return this.built.has(`${e}/${t}/${n}/${i}`)}keep(e,t){for(this.built.set(e,t),this.builtBytes+=t.byteLength+64;this.builtBytes>this.opts.cacheTileBytes&&this.built.size>1;){let[e,t]=this.built.entries().next().value;this.built.delete(e),this.builtBytes-=t.byteLength+64}}async buildMercatorTile(e,t,n,r,i,a,o,s){let c=$a(a,this.opts.wholeFeatures?ys(r,a):r);this.overview=vs(this.overviewOption,i.minOrder);let l=e<i.minOrder+2&&!!this.overview;if(l&&this.overview&&e<this.overview.minZoom)return/* @__PURE__ */ new Uint8Array;let u=!l&&e<i.minOrder+1;if(u&&(this.minZoom===void 0||e<this.minZoom||c.length>this.opts.floorMaxTiles)||!l&&!u&&c.length>this.opts.maxSourceTiles)return/* @__PURE__ */ new Uint8Array;let d=/* @__PURE__ */ new Map;for(let[e,t]of Object.entries(this.layerMaxOrder))t>=a||(d.has(t)||d.set(t,/* @__PURE__ */ new Set),d.get(t).add(e));let f=/* @__PURE__ */ new Map;for(let[e,t]of Object.entries(this.layerMinOrder))t<=a||(f.has(t)||f.set(t,/* @__PURE__ */ new Set),f.get(t).add(e));let p=(await this.index()).layers,m=new Set([...d.values(),...f.values()].flatMap(e=>[...e])),h=m.size&&p?p.filter(e=>!m.has(e)):void 0,g=[{order:a,tiles:c,layers:l&&this.overview?this.overview.layers??h:h}];for(let[e,t]of d)g.push({order:e,tiles:$a(e,r),layers:[...t].sort()});let _=/* @__PURE__ */ new Set;for(let[e,t]of f){let n=$a(e,r);if(!(n.length>this.opts.floorMaxTiles)){g.push({order:e,tiles:n,layers:[...t].sort()});for(let e of t)_.add(e)}}let v=g.map(e=>Promise.all(e.tiles.map(t=>this.projectedTile(e.order,t,e.layers))));Promise.all(g.flatMap(e=>e.tiles.map(t=>this.readDone(e.order,t,e.layers)))).then(s);let y=await Promise.all(v);o.throwIfAborted();let b=/* @__PURE__ */ new Map,x={z:e,x:t,y:n,extent:this.opts.extent,buffer:this.opts.buffer,simplify:this.opts.simplify};for(let e of y)for(let t of e)t&&Vo(t,x,b);let S=this.opts.floorMinArea*(this.opts.extent/512)**2,C=[];for(let[e,t]of b){let n=_.has(e),r=n||u?_s(t,S):t;this.opts.stitchFeatures&&(r=ds(r)),n&&(r=Do(r)),n&&u&&(r=_s(r,S)),l&&(r=Do(r)),r.length&&C.push({name:e,extent:this.opts.extent,features:r})}return so(C)}async gridTileBelow(e,t,n,r,i){if(this.minZoom===void 0||e<this.minZoom)return/* @__PURE__ */ new Uint8Array;let a=2**(r-e);if(a*a>this.opts.floorMaxTiles)return/* @__PURE__ */ new Uint8Array;let o=+!!this.opts.wholeFeatures,s=[],c=[];for(let e=-o;e<a+o;e++)for(let i=-o;i<a+o;i++){let o=Wo(r,t*a+i,n*a+e);o&&(i>=0&&i<a&&e>=0&&e<a&&s.push({face:o.face,a:i,b:e}),c.push(this.decodedTile(o.face,o.order,o.ix,o.iy).then(t=>({a:i,b:e,layers:t}))))}let l=await Promise.all(c);i?.throwIfAborted();let u=Ss(l,a,this.opts.buffer),d=this.opts.floorMinArea*(this.opts.extent/512)**2;return d>0&&(u=u.map(e=>({...e,features:_s(e.features,d)})).filter(e=>e.features.length)),s.length&&u.push(ws(s,a)),so(u)}decodedTile(e,t,n,r){let i=`${e}/${t}/${n}/${r}`,a=this.decoded.get(i);if(a)return this.decoded.delete(i),this.decoded.set(i,a),a;let o=this.readTile(e,t,n,r).then(e=>e?hs(e):null);for(o.catch(()=>this.decoded.delete(i)),this.decoded.set(i,o);this.decoded.size>64;)this.decoded.delete(this.decoded.keys().next().value);return o}healpixTile(e,t,n,r,i){return this.shared(`healpix/${e}/${t}/${n}`,r=>this.buildHealpixTile(e,t,n,r),r,i)}async buildHealpixTile(e,t,n,r){let i=(await this.index()).minOrder+3;if(e>=i){let i=Wo(e,t,n);if(!i)return/* @__PURE__ */ new Uint8Array;let a;if(this.opts.wholeFeatures){let e=2**i.order,t=[];await Promise.all([-1,0,1].flatMap(n=>[-1,0,1].map(async r=>{let a=i.ix+r,o=i.iy+n;a<0||o<0||a>=e||o>=e||t.push({dx:r,dy:n,layers:await this.decodedTile(i.face,i.order,a,o)})}))),r?.throwIfAborted(),a=Cs(t,this.opts.buffer)}else{let e=await this.readTile(i.face,i.order,i.ix,i.iy);r?.throwIfAborted(),a=e?Ko(hs(e)):[]}return a.push(ws([{face:i.face,a:0,b:0}],1)),so(a)}if(this.overview=vs(this.overviewOption,(await this.index()).minOrder),!this.overview)return this.gridTileBelow(e,t,n,i,r);if(e<this.overview.minZoom)return/* @__PURE__ */ new Uint8Array;let a=2**(i-e),o=this.overview.layers,s=[],c=[];for(let e=0;e<a;e++)for(let r=0;r<a;r++){let l=Wo(i,t*a+r,n*a+e);l&&(c.push({face:l.face,a:r,b:e}),s.push(this.readTile(l.face,l.order,l.ix,l.iy).then(t=>t?{a:r,b:e,layers:Ko(hs(t).filter(e=>!o||o.includes(e.name)))}:null)))}let l=await Promise.all(s);r?.throwIfAborted();let u=/* @__PURE__ */ new Map;for(let e of l)if(e)for(let t of e.layers){let n=u.get(t.name);n||(n={name:t.name,extent:t.extent,features:[]},u.set(t.name,n));let r=t.extent;for(let i of t.features)n.features.push({...i,geometry:i.geometry.map(t=>t.map(([t,n])=>[(e.a*r+t)/a,(e.b*r+n)/a]))})}let d=[...u.values()].map(e=>({...e,features:Do(Ts(e.features,this.opts.simplify))}));return c.length&&d.push(ws(c,a)),so(d)}};function Ss(e,t,n){let r=/* @__PURE__ */ new Map;for(let i of e){if(!i.layers)continue;let e=i.a>=0&&i.a<t&&i.b>=0&&i.b<t;for(let a of Ko(i.layers)){let o=a.extent,s=-n,c=o+n,l=r.get(a.name);l||(l={name:a.name,extent:o,features:[]},r.set(a.name,l));for(let n of a.features){if(n.type===1){e&&l.features.push({...n,geometry:n.geometry.map(e=>e.map(([e,n])=>[Math.round((e+i.a*o)/t),Math.round((n+i.b*o)/t)]))});continue}let r=n.geometry.map(e=>e.map(([e,n])=>[(e+i.a*o)/t,(n+i.b*o)/t])),a=1/0,u=-1/0,d=1/0,f=-1/0;for(let e of r)for(let[t,n]of e)t<a&&(a=t),t>u&&(u=t),n<d&&(d=n),n>f&&(f=n);if(u<s||a>c||f<s||d>c)continue;let p=[];if(n.type===2)for(let e of r)for(let t of Zo(e,s,c)){let e=t.map(([e,t])=>[Math.round(e),Math.round(t)]);e.length>1&&p.push(e)}else{let e=!1;for(let t of r){let n=0;for(let e=0,r=t.length-1;e<t.length;r=e++)n+=t[r][0]*t[e][1]-t[e][0]*t[r][1];let r=n>0;if(!r&&!e)continue;let i=Xo(t,s,c).map(([e,t])=>[Math.round(e),Math.round(t)]),a=i.length>=3;r&&(e=a),a&&p.push(i)}}p.length&&l.features.push({...n,geometry:p})}}}return[...r.values()].filter(e=>e.features.length)}function Cs(e,t){let n=/* @__PURE__ */ new Map;for(let r of e)if(r.layers)for(let e of Ko(r.layers)){let i=e.extent,a=r.dx*i,o=-r.dy*i,s=-t,c=i+t,l=n.get(e.name);l||(l={name:e.name,extent:i,features:[]},n.set(e.name,l));for(let t of e.features){if(t.type===1){r.dx===0&&r.dy===0&&l.features.push(t);continue}let e=t.geometry.map(e=>e.map(([e,t])=>[e+a,t+o]));if(e.every(e=>e.every(([e,t])=>e<s||e>c||t<s||t>c))&&(r.dx!==0||r.dy!==0)){let t=e.flat().map(e=>e[0]),n=e.flat().map(e=>e[1]);if(Math.max(...t)<s||Math.min(...t)>c||Math.max(...n)<s||Math.min(...n)>c)continue}let n=[];if(t.type===2)for(let t of e)for(let e of Zo(t,s,c)){let t=e.map(([e,t])=>[Math.round(e),Math.round(t)]);t.length>1&&n.push(t)}else{let t=!1;for(let r of e){let e=0;for(let t=0,n=r.length-1;t<r.length;n=t++)e+=r[n][0]*r[t][1]-r[t][0]*r[n][1];let i=e>0;if(!i&&!t)continue;let a=Xo(r,s,c).map(([e,t])=>[Math.round(e),Math.round(t)]),o=a.length>=3;i&&(t=o),o&&n.push(a)}}n.length&&l.features.push({...t,geometry:n})}}return[...n.values()].filter(e=>e.features.length)}function ws(e,t){let n=4096,r=/* @__PURE__ */ new Map;for(let i of e){let e=Math.round(i.a*n/t),a=Math.round((i.a+1)*n/t),o=Math.round(i.b*n/t),s=Math.round((i.b+1)*n/t),c=[[e,o],[a,o],[a,s],[e,s]];r.has(i.face)||r.set(i.face,[]),r.get(i.face).push(c)}return{name:`healpix`,extent:n,features:[...r].map(([e,t])=>({type:3,geometry:t,properties:{face:e}}))}}function Ts(e,t){let n=[];for(let r of e){let e=[],i=!1;for(let n of r.geometry){let a=[];for(let[e,t]of n){let n=Math.round(e),r=Math.round(t),i=a[a.length-1];i&&i[0]===n&&i[1]===r||a.push([n,r])}if(r.type===3){a.length>1&&a[0][0]===a[a.length-1][0]&&a[0][1]===a[a.length-1][1]&&a.pop();let n=t>0?Yo(a,t):a,r=0;for(let e=0,t=n.length-1;e<n.length;t=e++)r+=n[t][0]*n[e][1]-n[e][0]*n[t][1];let o=r>0;if(!o&&!i)continue;let s=n.length>=3&&Math.abs(r/2)>=Math.max(t*t,.5);o&&(i=s),s&&e.push(n)}else if(r.type===2){let n=t>0?Jo(a,t):a;n.length>1&&e.push(n)}else e.push(a)}e.length&&n.push({...r,geometry:e})}return n}let Es=(()=>{let e=/* @__PURE__ */ new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?0xedb88320^n>>>1:n>>>1;e[t]=n>>>0}return e})();function Ds(e,t,n){let r=0xffffffff;for(let i=t;i<n;i++)r=Es[(r^e[i])&255]^r>>>8;return(r^0xffffffff)>>>0}function Os(e,t,n){let r=3*e+1,i=r*t,a=Math.max(1,Math.ceil(i/65535)),o=2+i+5*a+4,s=new Uint8Array(33+(12+o)+12),c=new DataView(s.buffer);s.set([137,80,78,71,13,10,26,10],0);let l=8,u=(e,t,n)=>{c.setUint32(l,t);for(let t=0;t<4;t++)s[l+4+t]=e.charCodeAt(t);n(l+8),c.setUint32(l+8+t,Ds(s,l+4,l+8+t)),l+=12+t};return u(`IHDR`,13,n=>{c.setUint32(n,e),c.setUint32(n+4,t),s.set([8,2,0,0,0],n+8)}),u(`IDAT`,o,t=>{s[t]=120,s[t+1]=1;let a=t+2,o=0,l=1,u=0,d=0,f=0;for(;o<i||o===0;){let t=Math.min(65535,i-o);s[a]=+(o+t===i),s[a+1]=t&255,s[a+2]=t>>8,s[a+3]=~t&255,s[a+4]=~t>>8&255,a+=5;for(let i=0;i<t;i++){let t=f===0?0:n[d*3*e+f-1];s[a++]=t,l=(l+t)%65521,u=(u+l)%65521,++f===r&&(f=0,d++)}if(o+=t,t===0)break}c.setUint32(a,(u<<16|l)>>>0)}),u(`IEND`,0,()=>{}),s}async function ks(e){let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`deflate-raw`));return new Uint8Array(await new Response(t).arrayBuffer())}function As(e){if(e[0]!==72||e[1]!==68)throw Error(`hpxd: bad magic`);let t=e[2],n=e[3],r=e[4],i=e[5]|e[6]<<8;if(t!==1&&t!==2)throw Error(`hpxd: unknown version ${t}`);let a=7,o=1;t===2&&(o=e[a++]);let s=i*i,c=null,l=s;if(n&1){c=new Uint8Array(s),l=0;for(let t=0;t<s>>3;t++){let n=e[a+t];if(n!==0)for(let e=0;e<8;e++)n>>e&1&&(c[t<<3|e]=1,l++)}a+=s>>3}let u=new Int32Array(l),d=e.length;for(let t=0;t<l;t++){if(a>=d)throw Error(`hpxd: truncated`);let n=e[a++],r;if(n<128)r=n;else{r=n&127;let t=7;do{if(a>=d)throw Error(`hpxd: truncated`);n=e[a++],r+=(n&127)*2**t,t+=7}while(n&128)}u[t]=r<0x80000000?r>>>1^-(r&1):r%2==1?-(r+1)/2:r/2}if(a!==e.length)throw Error(`hpxd: ${e.length-a} bytes left over`);return{version:t,tol:r,width:i,div:o,valid:c,q:u}}function js(e,t,n,r=1,i=null){let a=new Float32Array(t*t),o=(n&1)*(t/2),s=(n>>1)*(t/2),c=new Int32Array(t),l=new Int32Array(t),u=new Float64Array(t);for(let e=0;e<t;e++){let n=o+e/2-.25;n<0?n=0:n>t-1&&(n=t-1),c[e]=Math.floor(n),l[e]=Math.min(t-1,c[e]+1),u[e]=n-c[e]}for(let n=0;n<t;n++){let o=s+n/2-.25;o<0?o=0:o>t-1&&(o=t-1);let d=Math.floor(o),f=Math.min(t-1,d+1),p=o-d;for(let o=0;o<t;o++){let s=c[o],m=l[o],h=u[o],g=d*t+s,_=d*t+m,v=f*t+s,y=f*t+m;if(i&&!(i[g]&&i[_]&&i[v]&&i[y])){a[n*t+o]=0;continue}let b=(e[g]*(1-h)+e[_]*h)*(1-p)+(e[v]*(1-h)+e[y]*h)*p;a[n*t+o]=Number.isNaN(b)?0:r>0?Math.round(b/r)*r:b}}return a}function Ms(e,t){let n=e.width*e.width,r=new Float32Array(n),i=(2*e.tol+1)/e.div,a=0;for(let o=0;o<n;o++)e.valid&&!e.valid[o]?r[o]=NaN:r[o]=(t?t[o]:0)+e.q[a++]*i;return r}function Ns(e,t,n){let r=e+32768;r>0?r>65535.99&&(r=65535.99):r=0;let i=Math.floor(r);t[n]=i>>8,t[n+1]=i&255,t[n+2]=Math.floor((r-i)*256)}function Ps(e,t,n,r,i,a=0){let o=2**e,s=Math.atan(Math.sinh(Math.PI*(1-2*(t+.5)/o))),c=Math.sqrt(Math.PI/3)*n*o/(r*2*Math.PI*Math.cos(s));return Math.max(0,Math.min(i,Math.ceil(Math.log2(c)+a-1e-9)))}var Fs=class{read;index;tileSize;orderOffset;cacheTiles;cacheOutput;grids=/* @__PURE__ */ new Map;built=/* @__PURE__ */ new Map;building=/* @__PURE__ */ new Map;constructor(e,t,n={}){this.read=e,this.index=t,this.tileSize=n.tileSize??512,this.orderOffset=n.orderOffset??-1,this.cacheTiles=n.cacheTiles??64,this.cacheOutput=n.cacheOutput??32}grid(e,t,n,r){let i=`${e}/${t}/${n}/${r}`,a=this.grids.get(i);if(a)return this.grids.delete(i),this.grids.set(i,a),a;let o=(async()=>{let i=(await this.index).rootOrder??2,a=this.read(e,t,n,r),o=t>i?this.grid(e,t-1,n>>1,r>>1):Promise.resolve(null),[s,c]=await Promise.all([a,o]);if(!s||t>i&&!c)return null;let l=As(await ks(s)),u=l.width;if(t<=i){let e=Ms(l,null);for(let t=0;t<e.length;t++)Number.isNaN(e[t])&&(e[t]=0);return{order:t,width:u,fill:e,valid:l.valid}}let d=n&1|(r&1)<<1,f=Ms(l,js(c.fill,u,d,1/l.div,c.valid));if(l.valid){let e=js(c.fill,u,d,0);for(let t=0;t<f.length;t++)l.valid[t]||(f[t]=e[t])}return{order:t,width:u,fill:f,valid:l.valid}})();for(this.grids.set(i,o),o.catch(()=>this.grids.delete(i));this.grids.size>this.cacheTiles;)this.grids.delete(this.grids.keys().next().value);return o}async resolve(e,t,n,r){for(let i=t;i>=0;i--){let a=await this.grid(e,i,n>>t-i,r>>t-i);if(a)return a}return null}hasMercatorTile(e,t,n){return this.built.has(`${e}/${t}/${n}`)}mercatorTile(e,t,n,r){let i=`${e}/${t}/${n}`,a=this.built.get(i);if(a)return this.built.delete(i),this.built.set(i,a),Promise.resolve(a);let o=this.building.get(i);return o||(o=this.buildMercatorTile(e,t,n).then(e=>{for(this.built.set(i,e);this.built.size>this.cacheOutput;)this.built.delete(this.built.keys().next().value);return e}).finally(()=>this.building.delete(i)),this.building.set(i,o)),r?new Promise((e,t)=>{let n=()=>t(Object.assign(/* @__PURE__ */ Error(`aborted`),{name:`AbortError`}));r.aborted?n():(r.addEventListener(`abort`,n,{once:!0}),o.then(e,t))}):o}healpixTile(e,t,n){let r=`healpix/${e}/${t}/${n}`,i=this.built.get(r);if(i)return this.built.delete(r),this.built.set(r,i),Promise.resolve(i);let a=this.building.get(r);return a||(a=this.buildHealpixTile(e,t,n).then(e=>{for(this.built.set(r,e);this.built.size>this.cacheOutput;)this.built.delete(this.built.keys().next().value);return e}).finally(()=>this.building.delete(r)),this.building.set(r,a)),a}async buildHealpixTile(e,t,n){let r=await this.index,i=r.width??512,a=Wo(e,t,n),o=a?await this.resolve(a.face,Math.min(a.order,r.maxOrder),a.ix>>Math.max(0,a.order-r.maxOrder),a.iy>>Math.max(0,a.order-r.maxOrder)):null,s=new Uint8Array(i*i*3);if(!a||!o){for(let e=0;e<i*i;e++)Ns(0,s,e*3);return Os(i,i,s)}let c=a.order-o.order,l=2**c,u=o.width,d=o.fill,f=a.ix-(a.ix>>c<<c),p=a.iy-(a.iy>>c<<c);for(let e=0;e<i;e++){let t=(p+1-(e+.5)/i)/l*u-.5;t=t<0?0:t>u-1?u-1:t;let n=Math.floor(t),r=Math.min(u-1,n+1),a=t-n;for(let t=0;t<i;t++){let o=(f+(t+.5)/i)/l*u-.5;o=o<0?0:o>u-1?u-1:o;let c=Math.floor(o),p=Math.min(u-1,c+1),m=o-c;Ns(m===0&&a===0?d[n*u+c]:(d[n*u+c]*(1-m)+d[n*u+p]*m)*(1-a)+(d[r*u+c]*(1-m)+d[r*u+p]*m)*a,s,(e*i+t)*3)}}return Os(i,i,s)}async buildMercatorTile(e,t,n){let r=await this.index,i=r.width??512,a=this.tileSize,o=2**e,s=Ps(e,n,a,i,r.maxOrder,this.orderOffset),c=2**s,l=c*i,u=l-1,d=(e,t,n)=>(e*c+n)*c+t,f=new Uint8Array(a*a),p=new Float64Array(a*a),m=new Float64Array(a*a),h=/* @__PURE__ */ new Map,g={face:0,x:0,y:0},_=-1,v=(e,t,n)=>{let r=Math.floor(t/i),a=Math.floor(n/i),o=d(e,r,a);o!==_&&(_=o,h.has(o)||h.set(o,[e,r,a]))};for(let e=0;e<a;e++){let r=(n+(e+.5)/a)/o,s=Math.tanh(Math.PI*(1-2*r));for(let n=0;n<a;n++){ja(s,((t+(n+.5)/a)/o-.5)*2*Math.PI,g);let r=e*a+n,c=g.x*l-.5,d=g.y*l-.5;f[r]=g.face,p[r]=c,m[r]=d;let h=Math.max(0,Math.floor(c)),_=Math.max(0,Math.floor(d)),y=Math.min(u,h+1),b=Math.min(u,_+1);v(g.face,Math.min(u,h),Math.min(u,_)),(y%i===0||b%i===0)&&(v(g.face,y,_),v(g.face,h,b),v(g.face,y,b))}}let y=/* @__PURE__ */ new Map;await Promise.all([...h].map(async([e,[t,n,r]])=>{y.set(e,await this.resolve(t,s,n,r))}));let b=(e,t,n)=>{t=t<0?0:t>u?u:t,n=n<0?0:n>u?u:n;let r=Math.floor(t/i),a=Math.floor(n/i),o=y.get(d(e,r,a));if(!o)return 0;let c=s-o.order;if(c===0)return o.fill[(n-a*i)*i+(t-r*i)];let l=2**c,f=o.width,p=(t+.5)/l-.5-(r>>c)*f,m=(n+.5)/l-.5-(a>>c)*f;p=p<0?0:p>f-1?f-1:p,m=m<0?0:m>f-1?f-1:m;let h=Math.floor(p),g=Math.floor(m),_=Math.min(f-1,h+1),v=Math.min(f-1,g+1),b=p-h,x=m-g,S=o.fill;return(S[g*f+h]*(1-b)+S[g*f+_]*b)*(1-x)+(S[v*f+h]*(1-b)+S[v*f+_]*b)*x},x=new Uint8Array(a*a*3),S=-1,C;for(let e=0;e<a*a;e++){let t=f[e],n=p[e],r=m[e],a=Math.floor(n),o=Math.floor(r),c=n-a,l=r-o,u,h=Math.floor(a/i),g=Math.floor(o/i),_=a-h*i,v=o-g*i;if(a>=0&&o>=0&&_<i-1&&v<i-1){let n=d(t,h,g);n!==S&&(S=n,C=y.get(n));let r=C;if(r&&r.order===s){let t=r.fill,n=v*i+_;u=(t[n]*(1-c)+t[n+1]*c)*(1-l)+(t[n+i]*(1-c)+t[n+i+1]*c)*l,Ns(u,x,e*3);continue}}u=(b(t,a,o)*(1-c)+b(t,a+1,o)*c)*(1-l)+(b(t,a,o+1)*(1-c)+b(t,a+1,o+1)*c)*l,Ns(u,x,e*3)}return Os(a,a,x)}},Is=class{options;archives=/* @__PURE__ */ new Map;dems=/* @__PURE__ */ new Map;constructor(e={}){this.options=e}dem(e){let t=this.dems.get(e);if(!t){let n=this.archive(e);t=n.index().then(e=>e.kind===`raster-dem`?new Fs((e,t,r,i)=>n.readRaw(e,t,r,i),Promise.resolve(e),{...this.options.dem,...this.options.bundles?.[n.baseUrl]?.dem}):null),t.catch(()=>this.dems.delete(e)),this.dems.set(e,t)}return t}archive(e){let t=this.archives.get(e);return t||(t=new xs(e,this.options),this.archives.set(e,t)),t}add(e){this.archives.set(e.baseUrl,e)}async tile(e,t,n,r,i,a,o){let s=await this.dem(e),c=s?await s.mercatorTile(t,n,r,i):await this.archive(e).mercatorTile(t,n,r,i,a,o);return s&&a?.(),c.buffer.slice(c.byteOffset,c.byteOffset+c.byteLength)}async healpixTile(e,t,n,r,i,a){let o=await this.dem(e),s=o?await o.healpixTile(t,n,r):await this.archive(e).healpixTile(t,n,r,i,a);return o&&a?.(),s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength)}async prefetch(e,t,n,r,i=!1,a){let o=await this.dem(e);i?o?await o.healpixTile(t,n,r):await this.archive(e).healpixTile(t,n,r):o?await o.mercatorTile(t,n,r):await this.archive(e).mercatorTile(t,n,r,void 0,void 0,a)}index(e){return this.archive(e).index()}};function Ls(e,t=e=>new Is(e)){let n=t({}),r=/* @__PURE__ */ new Map;return async i=>{if(i.type===`init`){n=t(i.options);return}if(i.type===`cancel`){r.get(i.id)?.abort();return}let a=new AbortController;r.set(i.id,a);try{if(i.type===`tile`){let t=await n.tile(i.base,i.z,i.x,i.y,a.signal,()=>e({id:i.id,fetched:!0}),i.orderOffset);e({id:i.id,ok:!0,data:t},[t])}else if(i.type===`healpixTile`){let t=await n.healpixTile(i.base,i.z,i.x,i.y,a.signal,()=>e({id:i.id,fetched:!0}));e({id:i.id,ok:!0,data:t},[t])}else i.type===`prefetch`?(await n.prefetch(i.base,i.z,i.x,i.y,i.healpix,i.orderOffset),e({id:i.id,ok:!0,data:/* @__PURE__ */ new ArrayBuffer(0)})):e({id:i.id,ok:!0,data:await n.index(i.base)})}catch(t){let n=a.signal.aborted;e({id:i.id,ok:!1,error:t instanceof Error?t.message:String(t),aborted:n})}finally{r.delete(i.id)}}}let Rs=self,zs=Ls((e,t)=>Rs.postMessage(e,t??[]));Rs.onmessage=e=>{zs(e.data)}})();\n//# sourceMappingURL=worker-y7eJWQws.js.map", _c = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", gc], { type: "text/javascript;charset=utf-8" });
function vc(e) {
	let t;
	try {
		if (t = _c && (self.URL || self.webkitURL).createObjectURL(_c), !t) throw "";
		let n = new Worker(t, { name: e?.name });
		return n.addEventListener("error", () => {
			(self.URL || self.webkitURL).revokeObjectURL(t);
		}), n;
	} catch {
		return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(gc), { name: e?.name });
	}
}
// src/reproject.ts
function yc(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	for (let [a, o] of es(qo(e, t, n), r)) i.set(a, ts(o));
	return i;
}
// src/index.ts
var bc = class extends fc {
	constructor(e = {}) {
		super({
			createWorker: () => new vc(),
			...e
		});
	}
};
export { ic as DemArchive, Us as EqualTilesArchive, ss as FACE_METRES, ns as FACE_OFFSET, rs as GRID_ZOOM_OFFSET, ac as LocalBackend, bc as Protocol, sc as WorkerBackend, io as chooseOrder, uo as coverBounds, oc as createWorkerHandler, Ps as decodeMlt, Fs as decodeMvt, Ls as decodeVectorTile, rc as demOrderFor, bo as encodeMvt, Zs as encodePng, ms as flipLayers, ds as gridToTile, fs as healpixCrs, tc as heightsOf, Qs as inflateRaw, Is as isMlt, ls as lonLatToPlane, $s as parseHpxd, us as planeToLonLat, ec as predictChild, yc as reprojectLayers, nc as terrariumOf, ho as tileBounds };

//# sourceMappingURL=index.js.map