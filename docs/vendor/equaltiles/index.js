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
}, w = function(t, n, r) {
	return (n == null || n < 0) && (n = 0), (r == null || r > t.length) && (r = t.length), new e(t.subarray(n, r));
}, T = [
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
], E = function(e, t, n) {
	var r = Error(t || T[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, E), !n) throw r;
	return r;
}, D = function(t, n, o, s) {
	var l = t.length, u = s ? s.length : 0, f = l * 8, p = !o, m = n.i, g = p || m != 2, _ = n.f || 0, T = n.p || 0, D = n.b || 0, O = n.l, k = n.d, A = n.m, j = n.n;
	if (!l || _ && !O) return p ? new e(0) : o.subarray(0, n.b || 0);
	p && (o = new e(l * 3));
	var M = function(t) {
		var n = o.length;
		if (t > n) {
			var r = new e(Math.max(n * 2, t));
			r.set(o), o = r;
		}
	};
	do {
		if (!O) {
			_ = x(t, T, 1);
			var ee = x(t, T + 1, 3);
			if (T += 3, !ee) {
				var N = C(T) + 4, te = t[N - 4] | t[N - 3] << 8, ne = N + te;
				if (ne > l) {
					m && E(0);
					break;
				}
				g && M(D + te), o.set(t.subarray(N, Math.min(ne, N + o.length - D)), D), n.b = D += te, n.p = T = ne * 8, n.f = _;
				continue;
			}
			if (ee == 1) O = v, k = y, A = 9, j = 5;
			else if (ee == 2) {
				var re = x(t, T, 31) + 257, ie = x(t, T + 10, 15) + 4, P = re + x(t, T + 5, 31) + 1;
				T += 14;
				for (var F = new e(P), ae = new e(19), I = 0; I < ie; ++I) ae[a[I]] = x(t, T + I * 3, 7);
				T += ie * 3;
				for (var oe = b(ae), se = (1 << oe) - 1, ce = h(ae, oe, 1), I = 0; I < P;) {
					var le = ce[x(t, T, se)];
					T += le & 15;
					var N = le >> 4;
					if (N < 16) F[I++] = N;
					else {
						var ue = 0, de = 0;
						for (N == 16 ? (de = 3 + x(t, T, 3), T += 2, ue = F[I - 1]) : N == 17 ? (de = 3 + x(t, T, 7), T += 3) : N == 18 && (de = 11 + x(t, T, 127), T += 7); de--;) F[I++] = ue;
					}
				}
				var fe = F.subarray(0, re), pe = F.subarray(re);
				A = b(fe), j = b(pe), O = h(fe, A, 1), k = h(pe, j, 1);
			} else E(1);
			if (T > f) {
				m && E(0);
				break;
			}
		}
		g && M(D + 131072);
		for (var me = (1 << A) - 1, he = (1 << j) - 1, ge = T;; ge = T) {
			var ue = O[S(t, T) & me], _e = ue >> 4;
			if (T += ue & 15, T > f) {
				m && E(0);
				break;
			}
			if (ue || E(2), _e < 256) o[D++] = _e;
			else if (_e == 256) {
				ge = T, O = null;
				break;
			} else {
				var ve = _e - 254;
				if (_e > 264) {
					var I = _e - 257, ye = r[I];
					ve = x(t, T, (1 << ye) - 1) + c[I], T += ye;
				}
				var R = k[S(t, T) & he], be = R >> 4;
				R || E(3), T += R & 15;
				var pe = d[be];
				if (be > 3) {
					var ye = i[be];
					pe += S(t, T) & (1 << ye) - 1, T += ye;
				}
				if (T > f) {
					m && E(0);
					break;
				}
				g && M(D + 131072);
				var xe = D + ve;
				if (D < pe) {
					var Se = u - pe, Ce = Math.min(pe, xe);
					for (Se + D < 0 && E(3); D < Ce; ++D) o[D] = s[Se + D];
				}
				for (; D < xe; ++D) o[D] = o[D - pe];
			}
		}
		n.l = O, n.p = ge, n.b = D, n.f = _, O && (_ = 1, n.m = A, n.d = k, n.n = j);
	} while (!_ && (g || D < o.length));
	return D != o.length && p ? w(o, 0, D) : o.subarray(0, D);
}, O = /*#__PURE__*/ new e(0), k = function(e) {
	(e[0] != 31 || e[1] != 139 || e[2] != 8) && E(6, "invalid gzip data");
	var t = e[3], n = 10;
	t & 4 && (n += (e[10] | e[11] << 8) + 2);
	for (var r = (t >> 3 & 1) + (t >> 4 & 1); r > 0; r -= !e[n++]);
	return n + (t & 2);
}, A = function(e) {
	var t = e.length;
	return (e[t - 4] | e[t - 3] << 8 | e[t - 2] << 16 | e[t - 1] << 24) >>> 0;
}, j = function(e, t) {
	return ((e[0] & 15) != 8 || e[0] >> 4 > 7 || (e[0] << 8 | e[1]) % 31) && E(6, "invalid zlib data"), (e[1] >> 5 & 1) == +!t && E(6, "invalid zlib data: " + (e[1] & 32 ? "need" : "unexpected") + " dictionary"), (e[1] >> 3 & 4) + 2;
};
function M(e, t) {
	return D(e, { i: 2 }, t && t.out, t && t.dictionary);
}
function ee(t, n) {
	var r = k(t), i = t.length - r - 8, a = A(t);
	return (i < 0 || a > i * 1032) && E(6, "invalid gzip data"), D(t.subarray(r, -8), { i: 2 }, n && n.out || new e(a), n && n.dictionary);
}
function N(e, t) {
	return D(e.subarray(j(e, t && t.dictionary), -4), { i: 2 }, t && t.out, t && t.dictionary);
}
function te(e, t) {
	return e[0] == 31 && e[1] == 139 && e[2] == 8 ? ee(e, t) : (e[0] & 15) != 8 || e[0] >> 4 > 7 || (e[0] << 8 | e[1]) % 31 ? M(e, t) : N(e, t);
}
var ne = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	ne.decode(O, { stream: !0 });
} catch {}
// node_modules/pmtiles/dist/esm/index.js
var re = Object.defineProperty, ie = Math.pow, P = (e, t) => re(e, "name", {
	value: t,
	configurable: !0
}), F = (e, t, n) => new Promise((r, i) => {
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
P((e, t) => {
	let n = !1, r = "";
	return new (L.GridLayer.extend({
		createTile: P((t, i) => {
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
		_removeTile: P(function(e) {
			let t = this._tiles[e];
			t && (t.el.cancel && t.el.cancel(), t.el.src && window.URL.revokeObjectURL(t.el.src), t.el.width = 0, t.el.height = 0, t.el.deleted = !0, L.DomUtil.remove(t.el), delete this._tiles[e], this.fire("tileunload", {
				tile: t.el,
				coords: this._keyToTileCoords(e)
			}));
		}, "_removeTile")
	}))(t);
}, "leafletRasterLayer");
var ae = P((e) => (t, n) => {
	if (n instanceof AbortController) return e(t, n);
	let r = new AbortController();
	return e(t, r).then((e) => n(void 0, e.data, e.cacheControl || "", e.expires || ""), (e) => n(e)).catch((e) => n(e)), { cancel: P(() => r.abort(), "cancel") };
}, "v3compat");
P(class {
	constructor(e) {
		this.tilev4 = P((e, t) => F(this, null, function* () {
			if (e.type === "json") {
				let n = e.url.substr(10), r = this.tiles.get(n);
				if (r || (r = new ke(n), this.tiles.set(n, r)), this.metadata) {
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
			a || (a = new ke(i), this.tiles.set(i, a));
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
		}), "tilev4"), this.tile = ae(this.tilev4), this.tiles = /* @__PURE__ */ new Map(), this.metadata = e?.metadata || !1, this.errorOnMissingTile = e?.errorOnMissingTile || !1;
	}
	add(e) {
		this.tiles.set(e.source.getKey(), e);
	}
	get(e) {
		return this.tiles.get(e);
	}
}, "Protocol");
function I(e, t) {
	return (t >>> 0) * 4294967296 + (e >>> 0);
}
P(I, "toNum");
function oe(e, t) {
	let n = t.buf, r = n[t.pos++], i = (r & 112) >> 4;
	if (r < 128 || (r = n[t.pos++], i |= (r & 127) << 3, r < 128) || (r = n[t.pos++], i |= (r & 127) << 10, r < 128) || (r = n[t.pos++], i |= (r & 127) << 17, r < 128) || (r = n[t.pos++], i |= (r & 127) << 24, r < 128) || (r = n[t.pos++], i |= (r & 1) << 31, r < 128)) return I(e, i);
	throw Error("Expected varint not more than 10 bytes");
}
P(oe, "readVarintRemainder");
function se(e) {
	let t = e.buf, n = t[e.pos++], r = n & 127;
	return n < 128 || (n = t[e.pos++], r |= (n & 127) << 7, n < 128) || (n = t[e.pos++], r |= (n & 127) << 14, n < 128) || (n = t[e.pos++], r |= (n & 127) << 21, n < 128) ? r : (n = t[e.pos], r |= (n & 15) << 28, oe(r, e));
}
P(se, "readVarint");
function ce(e, t, n, r, i) {
	return i === 0 ? r === 0 ? [n, t] : [e - 1 - n, e - 1 - t] : [t, n];
}
P(ce, "rotate");
function le(e, t, n) {
	if (e > 26) throw Error("Tile zoom level exceeds max safe number limit (26)");
	if (t >= 1 << e || n >= 1 << e) throw Error("tile x/y outside zoom level bounds");
	let r = ((1 << e) * (1 << e) - 1) / 3, i = e - 1, [a, o] = [t, n];
	for (let e = 1 << i; e > 0; e >>= 1) {
		let t = a & e, n = o & e;
		r += (3 * t ^ n) * (1 << i), [a, o] = ce(e, a, o, t, n), i--;
	}
	return r;
}
P(le, "zxyToTileId");
function ue(e) {
	let t = 3 * e + 1;
	return t < 4294967296 ? 31 - Math.clz32(t) : 63 - Math.clz32(t / 4294967296);
}
P(ue, "tileIdToZ");
function de(e) {
	let t = ue(e) >> 1;
	if (t > 26) throw Error("Tile zoom level exceeds max safe number limit (26)");
	let n = e - ((1 << t) * (1 << t) - 1) / 3, r = 0, i = 0, a = 1 << t;
	for (let e = 1; e < a; e <<= 1) {
		let t = e & n / 2, a = e & (n ^ t);
		[r, i] = ce(e, r, i, t, a), n /= 2, r += t, i += a;
	}
	return [
		t,
		r,
		i
	];
}
P(de, "tileIdToZxy");
var fe = ((e) => (e[e.Unknown = 0] = "Unknown", e[e.None = 1] = "None", e[e.Gzip = 2] = "Gzip", e[e.Brotli = 3] = "Brotli", e[e.Zstd = 4] = "Zstd", e))(fe || {});
function pe(e, t) {
	return F(this, null, function* () {
		if (t === 1 || t === 0) return e;
		if (t === 2) {
			if (globalThis.DecompressionStream === void 0) return te(new Uint8Array(e));
			let t = new Response(e).body;
			if (!t) throw Error("Failed to read response stream");
			let n = t.pipeThrough(new globalThis.DecompressionStream("gzip"));
			return new Response(n).arrayBuffer();
		}
		throw Error("Compression method not supported");
	});
}
P(pe, "defaultDecompress");
var me = ((e) => (e[e.Unknown = 0] = "Unknown", e[e.Mvt = 1] = "Mvt", e[e.Png = 2] = "Png", e[e.Jpeg = 3] = "Jpeg", e[e.Webp = 4] = "Webp", e[e.Avif = 5] = "Avif", e[e.Mlt = 6] = "Mlt", e))(me || {});
function he(e) {
	return e === 1 ? ".mvt" : e === 2 ? ".png" : e === 3 ? ".jpg" : e === 4 ? ".webp" : e === 5 ? ".avif" : e === 6 ? ".mlt" : "";
}
P(he, "tileTypeExt");
var ge = 127;
function _e(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = r + n >> 1, a = t - e[i].tileId;
		if (a > 0) n = i + 1;
		else if (a < 0) r = i - 1;
		else return e[i];
	}
	return r >= 0 && (e[r].runLength === 0 || t - e[r].tileId < e[r].runLength) ? e[r] : null;
}
P(_e, "findTile"), P(class {
	constructor(e) {
		this.file = e;
	}
	getKey() {
		return this.file.name;
	}
	getBytes(e, t) {
		return F(this, null, function* () {
			return { data: yield this.file.slice(e, e + t).arrayBuffer() };
		});
	}
}, "FileSource");
var ve = class {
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
		return F(this, null, function* () {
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
			if (l != null && l.startsWith("W/") && (l = null), c.status === 416 || r && l && l !== r) throw this.mustReload = !0, new Ce(`Server returned non-matching ETag ${r} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);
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
P(ve, "FetchSource");
var ye = ve;
function R(e, t) {
	let n = e.getUint32(t + 4, !0), r = e.getUint32(t + 0, !0);
	return n * ie(2, 32) + r;
}
P(R, "getUint64");
function be(e, t) {
	let n = new DataView(e), r = n.getUint8(7);
	if (r > 3) throw Error(`Archive is spec version ${r} but this library supports up to spec version 3`);
	return {
		specVersion: r,
		rootDirectoryOffset: R(n, 8),
		rootDirectoryLength: R(n, 16),
		jsonMetadataOffset: R(n, 24),
		jsonMetadataLength: R(n, 32),
		leafDirectoryOffset: R(n, 40),
		leafDirectoryLength: R(n, 48),
		tileDataOffset: R(n, 56),
		tileDataLength: R(n, 64),
		numAddressedTiles: R(n, 72),
		numTileEntries: R(n, 80),
		numTileContents: R(n, 88),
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
P(be, "bytesToHeader");
function xe(e) {
	let t = {
		buf: new Uint8Array(e),
		pos: 0
	}, n = se(t), r = [], i = 0;
	for (let e = 0; e < n; e++) {
		let e = se(t);
		r.push({
			tileId: i + e,
			offset: 0,
			length: 0,
			runLength: 1
		}), i += e;
	}
	for (let e = 0; e < n; e++) r[e].runLength = se(t);
	for (let e = 0; e < n; e++) r[e].length = se(t);
	for (let e = 0; e < n; e++) {
		let n = se(t);
		n === 0 && e > 0 ? r[e].offset = r[e - 1].offset + r[e - 1].length : r[e].offset = n - 1;
	}
	return r;
}
P(xe, "deserializeIndex");
var Se = class extends Error {};
P(Se, "EtagMismatch");
var Ce = Se;
function we(e, t) {
	return F(this, null, function* () {
		let n = yield e.getBytes(0, 16384);
		if (new DataView(n.data).getUint16(0, !0) !== 19792) throw Error("Wrong magic number for PMTiles archive");
		let r = be(n.data.slice(0, ge), n.etag), i = n.data.slice(r.rootDirectoryOffset, r.rootDirectoryOffset + r.rootDirectoryLength), a = `${e.getKey()}|${r.etag || ""}|${r.rootDirectoryOffset}|${r.rootDirectoryLength}`, o = xe(yield t(i, r.internalCompression));
		return [r, [
			a,
			o.length,
			o
		]];
	});
}
P(we, "getHeaderAndRoot");
function Te(e, t, n, r, i, a) {
	return F(this, null, function* () {
		let o = xe(yield t((yield e.getBytes(n, r, a, i.etag)).data, i.internalCompression));
		if (o.length === 0) throw Error("Empty directory is invalid");
		return o;
	});
}
P(Te, "getDirectory"), P(class {
	constructor(e = 100, t = !0, n = pe) {
		this.cache = /* @__PURE__ */ new Map(), this.maxCacheEntries = e, this.counter = 1, this.decompress = n;
	}
	getHeader(e) {
		return F(this, null, function* () {
			let t = e.getKey(), n = this.cache.get(t);
			if (n) return n.lastUsed = this.counter++, n.data;
			let r = yield we(e, this.decompress);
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
		return F(this, null, function* () {
			let a = `${e.getKey()}|${r.etag || ""}|${t}|${n}`, o = this.cache.get(a);
			if (o) return o.lastUsed = this.counter++, o.data;
			let s = yield Te(e, this.decompress, t, n, r, i);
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
		return F(this, null, function* () {
			this.cache.delete(e.getKey());
		});
	}
}, "ResolvedValueCache");
var Ee = class {
	constructor(e = 100, t = !0, n = pe) {
		this.cache = /* @__PURE__ */ new Map(), this.invalidations = /* @__PURE__ */ new Map(), this.pendingFetches = /* @__PURE__ */ new Map(), this.maxCacheEntries = e, this.counter = 1, this.decompress = n;
	}
	getHeader(e) {
		return F(this, null, function* () {
			let t = e.getKey(), n = this.cache.get(t);
			if (n) return n.lastUsed = this.counter++, yield n.data;
			let r = new Promise((t, n) => {
				we(e, this.decompress).then((e) => {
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
		return F(this, null, function* () {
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
				Te(e, this.decompress, t, n, r, s.signal).then((e) => {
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
		return F(this, null, function* () {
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
P(Ee, "SharedPromiseCache");
var De = Ee, Oe = class {
	constructor(e, t, n) {
		this.source = typeof e == "string" ? new ye(e) : e, this.decompress = n || pe, this.cache = t || new De();
	}
	getHeader() {
		return F(this, null, function* () {
			return yield this.cache.getHeader(this.source);
		});
	}
	getZxyAttempt(e, t, n, r) {
		return F(this, null, function* () {
			let i = le(e, t, n), a = yield this.cache.getHeader(this.source);
			if (r?.throwIfAborted(), e < a.minZoom || e > a.maxZoom) return;
			let o = a.rootDirectoryOffset, s = a.rootDirectoryLength;
			for (let e = 0; e <= 3; e++) {
				let e = yield this.cache.getDirectory(this.source, o, s, a, r);
				r?.throwIfAborted();
				let t = _e(e, i);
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
		return F(this, null, function* () {
			try {
				return yield this.getZxyAttempt(e, t, n, r);
			} catch (i) {
				if (i instanceof Ce) return this.cache.invalidate(this.source), yield this.getZxyAttempt(e, t, n, r);
				throw i;
			}
		});
	}
	getMetadataAttempt() {
		return F(this, null, function* () {
			let e = yield this.cache.getHeader(this.source), t = yield this.source.getBytes(e.jsonMetadataOffset, e.jsonMetadataLength, void 0, e.etag), n = yield this.decompress(t.data, e.internalCompression), r = new TextDecoder("utf-8");
			return JSON.parse(r.decode(n));
		});
	}
	getMetadata() {
		return F(this, null, function* () {
			try {
				return yield this.getMetadataAttempt();
			} catch (e) {
				if (e instanceof Ce) return this.cache.invalidate(this.source), yield this.getMetadataAttempt();
				throw e;
			}
		});
	}
	getTileJson(e) {
		return F(this, null, function* () {
			let t = yield this.getHeader(), n = yield this.getMetadata();
			return {
				tilejson: "3.0.0",
				scheme: "xyz",
				tiles: [`${e}/{z}/{x}/{y}${he(t.tileType)}`],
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
P(Oe, "PMTiles");
var ke = Oe, Ae = class {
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
		let i = le(t, n, r), a = e.rootDirectoryOffset, o = e.rootDirectoryLength;
		for (let t = 0; t <= 3; t++) {
			let t = _e(await this.pm.cache.getDirectory(this.pm.source, a, o, e), i);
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
}, je = class {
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
}, Me = class extends je {}, Ne = class extends Me {
	getValueFromBuffer(e) {
		return this.dataBuffer[e];
	}
}, Pe = class extends Me {
	getValueFromBuffer(e) {
		return this.dataBuffer[e];
	}
}, Fe = class extends je {
	constructor(e, t, n, r) {
		super(e, t, r), this.delta = n;
	}
}, Ie = class extends Fe {
	constructor(e, t, n, r, i) {
		super(e, i ? Int32Array.of(t) : Uint32Array.of(t), n, r);
	}
	getValueFromBuffer(e) {
		return this.dataBuffer[0] + e * this.delta;
	}
}, Le = class extends je {
	constructor(e, t, n, r) {
		super(e, r ? Int32Array.of(t) : Uint32Array.of(t), n);
	}
	getValueFromBuffer(e) {
		return this.dataBuffer[0];
	}
}, Re = class {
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
		return e instanceof Ne || e instanceof Le || e instanceof Ie || e instanceof Pe;
	}
}, ze = {
	FEATURE: 0,
	VERTEX: 1
}, z = {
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
}, Be = {
	GEOMETRY: 0,
	STRUCT: 1,
	MAP: 2
}, Ve = { ID: 0 }, He = class {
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
}, B;
(function(e) {
	e.NONE = "NONE", e.DELTA = "DELTA", e.COMPONENTWISE_DELTA = "COMPONENTWISE_DELTA", e.RLE = "RLE", e.MORTON = "MORTON";
})(B ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/physicalLevelTechnique.js
var V;
(function(e) {
	e.NONE = "NONE", e.FAST_PFOR = "FAST_PFOR", e.VARINT = "VARINT";
})(V ||= {});
// node_modules/@maplibre/mlt/dist/decoding/fastPforShared.js
var Ue = /* @__PURE__ */ new Uint32Array(33);
Ue[0] = 0;
for (let e = 1; e <= 32; e++) Ue[e] = e === 32 ? 0xffffffff : 0xffffffff >>> 32 - e;
var We = Ue, Ge = 65536;
function Ke(e, t) {
	return e - e % t;
}
function qe(e) {
	return Ke(e + 31, 32);
}
function Je(e) {
	if (!Number.isFinite(e) || e <= 0) return Ge;
	let t = Ke(Math.floor(e), 256);
	return t === 0 ? 256 : t;
}
function Ye(e) {
	let t = e >>> 0;
	return ((t & 255) << 24 | (t & 65280) << 8 | t >>> 8 & 65280 | t >>> 24 & 255) >>> 0;
}
// node_modules/@maplibre/mlt/dist/decoding/fastPforUnpack.js
function Xe(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0;
	n[i++] = a >>> 0 & 3, n[i++] = a >>> 2 & 3, n[i++] = a >>> 4 & 3, n[i++] = a >>> 6 & 3, n[i++] = a >>> 8 & 3, n[i++] = a >>> 10 & 3, n[i++] = a >>> 12 & 3, n[i++] = a >>> 14 & 3, n[i++] = a >>> 16 & 3, n[i++] = a >>> 18 & 3, n[i++] = a >>> 20 & 3, n[i++] = a >>> 22 & 3, n[i++] = a >>> 24 & 3, n[i++] = a >>> 26 & 3, n[i++] = a >>> 28 & 3, n[i++] = a >>> 30 & 3, n[i++] = o >>> 0 & 3, n[i++] = o >>> 2 & 3, n[i++] = o >>> 4 & 3, n[i++] = o >>> 6 & 3, n[i++] = o >>> 8 & 3, n[i++] = o >>> 10 & 3, n[i++] = o >>> 12 & 3, n[i++] = o >>> 14 & 3, n[i++] = o >>> 16 & 3, n[i++] = o >>> 18 & 3, n[i++] = o >>> 20 & 3, n[i++] = o >>> 22 & 3, n[i++] = o >>> 24 & 3, n[i++] = o >>> 26 & 3, n[i++] = o >>> 28 & 3, n[i] = o >>> 30 & 3;
}
function Ze(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0;
	n[i++] = a >>> 0 & 7, n[i++] = a >>> 3 & 7, n[i++] = a >>> 6 & 7, n[i++] = a >>> 9 & 7, n[i++] = a >>> 12 & 7, n[i++] = a >>> 15 & 7, n[i++] = a >>> 18 & 7, n[i++] = a >>> 21 & 7, n[i++] = a >>> 24 & 7, n[i++] = a >>> 27 & 7, n[i++] = (a >>> 30 | (o & 1) << 2) & 7, n[i++] = o >>> 1 & 7, n[i++] = o >>> 4 & 7, n[i++] = o >>> 7 & 7, n[i++] = o >>> 10 & 7, n[i++] = o >>> 13 & 7, n[i++] = o >>> 16 & 7, n[i++] = o >>> 19 & 7, n[i++] = o >>> 22 & 7, n[i++] = o >>> 25 & 7, n[i++] = o >>> 28 & 7, n[i++] = (o >>> 31 | (s & 3) << 1) & 7, n[i++] = s >>> 2 & 7, n[i++] = s >>> 5 & 7, n[i++] = s >>> 8 & 7, n[i++] = s >>> 11 & 7, n[i++] = s >>> 14 & 7, n[i++] = s >>> 17 & 7, n[i++] = s >>> 20 & 7, n[i++] = s >>> 23 & 7, n[i++] = s >>> 26 & 7, n[i] = s >>> 29 & 7;
}
function Qe(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0;
	n[i++] = a >>> 0 & 15, n[i++] = a >>> 4 & 15, n[i++] = a >>> 8 & 15, n[i++] = a >>> 12 & 15, n[i++] = a >>> 16 & 15, n[i++] = a >>> 20 & 15, n[i++] = a >>> 24 & 15, n[i++] = a >>> 28 & 15, n[i++] = o >>> 0 & 15, n[i++] = o >>> 4 & 15, n[i++] = o >>> 8 & 15, n[i++] = o >>> 12 & 15, n[i++] = o >>> 16 & 15, n[i++] = o >>> 20 & 15, n[i++] = o >>> 24 & 15, n[i++] = o >>> 28 & 15, n[i++] = s >>> 0 & 15, n[i++] = s >>> 4 & 15, n[i++] = s >>> 8 & 15, n[i++] = s >>> 12 & 15, n[i++] = s >>> 16 & 15, n[i++] = s >>> 20 & 15, n[i++] = s >>> 24 & 15, n[i++] = s >>> 28 & 15, n[i++] = c >>> 0 & 15, n[i++] = c >>> 4 & 15, n[i++] = c >>> 8 & 15, n[i++] = c >>> 12 & 15, n[i++] = c >>> 16 & 15, n[i++] = c >>> 20 & 15, n[i++] = c >>> 24 & 15, n[i] = c >>> 28 & 15;
}
function $e(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0;
	n[i++] = a >>> 0 & 31, n[i++] = a >>> 5 & 31, n[i++] = a >>> 10 & 31, n[i++] = a >>> 15 & 31, n[i++] = a >>> 20 & 31, n[i++] = a >>> 25 & 31, n[i++] = (a >>> 30 | (o & 7) << 2) & 31, n[i++] = o >>> 3 & 31, n[i++] = o >>> 8 & 31, n[i++] = o >>> 13 & 31, n[i++] = o >>> 18 & 31, n[i++] = o >>> 23 & 31, n[i++] = (o >>> 28 | (s & 1) << 4) & 31, n[i++] = s >>> 1 & 31, n[i++] = s >>> 6 & 31, n[i++] = s >>> 11 & 31, n[i++] = s >>> 16 & 31, n[i++] = s >>> 21 & 31, n[i++] = s >>> 26 & 31, n[i++] = (s >>> 31 | (c & 15) << 1) & 31, n[i++] = c >>> 4 & 31, n[i++] = c >>> 9 & 31, n[i++] = c >>> 14 & 31, n[i++] = c >>> 19 & 31, n[i++] = c >>> 24 & 31, n[i++] = (c >>> 29 | (l & 3) << 3) & 31, n[i++] = l >>> 2 & 31, n[i++] = l >>> 7 & 31, n[i++] = l >>> 12 & 31, n[i++] = l >>> 17 & 31, n[i++] = l >>> 22 & 31, n[i] = l >>> 27 & 31;
}
function et(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0;
	n[i++] = a >>> 0 & 63, n[i++] = a >>> 6 & 63, n[i++] = a >>> 12 & 63, n[i++] = a >>> 18 & 63, n[i++] = a >>> 24 & 63, n[i++] = (a >>> 30 | (o & 15) << 2) & 63, n[i++] = o >>> 4 & 63, n[i++] = o >>> 10 & 63, n[i++] = o >>> 16 & 63, n[i++] = o >>> 22 & 63, n[i++] = (o >>> 28 | (s & 3) << 4) & 63, n[i++] = s >>> 2 & 63, n[i++] = s >>> 8 & 63, n[i++] = s >>> 14 & 63, n[i++] = s >>> 20 & 63, n[i++] = s >>> 26 & 63, n[i++] = c >>> 0 & 63, n[i++] = c >>> 6 & 63, n[i++] = c >>> 12 & 63, n[i++] = c >>> 18 & 63, n[i++] = c >>> 24 & 63, n[i++] = (c >>> 30 | (l & 15) << 2) & 63, n[i++] = l >>> 4 & 63, n[i++] = l >>> 10 & 63, n[i++] = l >>> 16 & 63, n[i++] = l >>> 22 & 63, n[i++] = (l >>> 28 | (u & 3) << 4) & 63, n[i++] = u >>> 2 & 63, n[i++] = u >>> 8 & 63, n[i++] = u >>> 14 & 63, n[i++] = u >>> 20 & 63, n[i] = u >>> 26 & 63;
}
function tt(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0;
	n[i++] = a >>> 0 & 127, n[i++] = a >>> 7 & 127, n[i++] = a >>> 14 & 127, n[i++] = a >>> 21 & 127, n[i++] = (a >>> 28 | (o & 7) << 4) & 127, n[i++] = o >>> 3 & 127, n[i++] = o >>> 10 & 127, n[i++] = o >>> 17 & 127, n[i++] = o >>> 24 & 127, n[i++] = (o >>> 31 | (s & 63) << 1) & 127, n[i++] = s >>> 6 & 127, n[i++] = s >>> 13 & 127, n[i++] = s >>> 20 & 127, n[i++] = (s >>> 27 | (c & 3) << 5) & 127, n[i++] = c >>> 2 & 127, n[i++] = c >>> 9 & 127, n[i++] = c >>> 16 & 127, n[i++] = c >>> 23 & 127, n[i++] = (c >>> 30 | (l & 31) << 2) & 127, n[i++] = l >>> 5 & 127, n[i++] = l >>> 12 & 127, n[i++] = l >>> 19 & 127, n[i++] = (l >>> 26 | (u & 1) << 6) & 127, n[i++] = u >>> 1 & 127, n[i++] = u >>> 8 & 127, n[i++] = u >>> 15 & 127, n[i++] = u >>> 22 & 127, n[i++] = (u >>> 29 | (d & 15) << 3) & 127, n[i++] = d >>> 4 & 127, n[i++] = d >>> 11 & 127, n[i++] = d >>> 18 & 127, n[i] = d >>> 25 & 127;
}
function nt(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0;
	n[i++] = a >>> 0 & 255, n[i++] = a >>> 8 & 255, n[i++] = a >>> 16 & 255, n[i++] = a >>> 24 & 255, n[i++] = o >>> 0 & 255, n[i++] = o >>> 8 & 255, n[i++] = o >>> 16 & 255, n[i++] = o >>> 24 & 255, n[i++] = s >>> 0 & 255, n[i++] = s >>> 8 & 255, n[i++] = s >>> 16 & 255, n[i++] = s >>> 24 & 255, n[i++] = c >>> 0 & 255, n[i++] = c >>> 8 & 255, n[i++] = c >>> 16 & 255, n[i++] = c >>> 24 & 255, n[i++] = l >>> 0 & 255, n[i++] = l >>> 8 & 255, n[i++] = l >>> 16 & 255, n[i++] = l >>> 24 & 255, n[i++] = u >>> 0 & 255, n[i++] = u >>> 8 & 255, n[i++] = u >>> 16 & 255, n[i++] = u >>> 24 & 255, n[i++] = d >>> 0 & 255, n[i++] = d >>> 8 & 255, n[i++] = d >>> 16 & 255, n[i++] = d >>> 24 & 255, n[i++] = f >>> 0 & 255, n[i++] = f >>> 8 & 255, n[i++] = f >>> 16 & 255, n[i] = f >>> 24 & 255;
}
function rt(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0;
	n[i++] = a >>> 0 & 511, n[i++] = a >>> 9 & 511, n[i++] = a >>> 18 & 511, n[i++] = (a >>> 27 | (o & 15) << 5) & 511, n[i++] = o >>> 4 & 511, n[i++] = o >>> 13 & 511, n[i++] = o >>> 22 & 511, n[i++] = (o >>> 31 | (s & 255) << 1) & 511, n[i++] = s >>> 8 & 511, n[i++] = s >>> 17 & 511, n[i++] = (s >>> 26 | (c & 7) << 6) & 511, n[i++] = c >>> 3 & 511, n[i++] = c >>> 12 & 511, n[i++] = c >>> 21 & 511, n[i++] = (c >>> 30 | (l & 127) << 2) & 511, n[i++] = l >>> 7 & 511, n[i++] = l >>> 16 & 511, n[i++] = (l >>> 25 | (u & 3) << 7) & 511, n[i++] = u >>> 2 & 511, n[i++] = u >>> 11 & 511, n[i++] = u >>> 20 & 511, n[i++] = (u >>> 29 | (d & 63) << 3) & 511, n[i++] = d >>> 6 & 511, n[i++] = d >>> 15 & 511, n[i++] = (d >>> 24 | (f & 1) << 8) & 511, n[i++] = f >>> 1 & 511, n[i++] = f >>> 10 & 511, n[i++] = f >>> 19 & 511, n[i++] = (f >>> 28 | (p & 31) << 4) & 511, n[i++] = p >>> 5 & 511, n[i++] = p >>> 14 & 511, n[i] = p >>> 23 & 511;
}
function it(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0, m = e[t + 9] >>> 0;
	n[i++] = a >>> 0 & 1023, n[i++] = a >>> 10 & 1023, n[i++] = a >>> 20 & 1023, n[i++] = (a >>> 30 | (o & 255) << 2) & 1023, n[i++] = o >>> 8 & 1023, n[i++] = o >>> 18 & 1023, n[i++] = (o >>> 28 | (s & 63) << 4) & 1023, n[i++] = s >>> 6 & 1023, n[i++] = s >>> 16 & 1023, n[i++] = (s >>> 26 | (c & 15) << 6) & 1023, n[i++] = c >>> 4 & 1023, n[i++] = c >>> 14 & 1023, n[i++] = (c >>> 24 | (l & 3) << 8) & 1023, n[i++] = l >>> 2 & 1023, n[i++] = l >>> 12 & 1023, n[i++] = l >>> 22 & 1023, n[i++] = u >>> 0 & 1023, n[i++] = u >>> 10 & 1023, n[i++] = u >>> 20 & 1023, n[i++] = (u >>> 30 | (d & 255) << 2) & 1023, n[i++] = d >>> 8 & 1023, n[i++] = d >>> 18 & 1023, n[i++] = (d >>> 28 | (f & 63) << 4) & 1023, n[i++] = f >>> 6 & 1023, n[i++] = f >>> 16 & 1023, n[i++] = (f >>> 26 | (p & 15) << 6) & 1023, n[i++] = p >>> 4 & 1023, n[i++] = p >>> 14 & 1023, n[i++] = (p >>> 24 | (m & 3) << 8) & 1023, n[i++] = m >>> 2 & 1023, n[i++] = m >>> 12 & 1023, n[i] = m >>> 22 & 1023;
}
function at(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0, m = e[t + 9] >>> 0, h = e[t + 10] >>> 0;
	n[i++] = a >>> 0 & 2047, n[i++] = a >>> 11 & 2047, n[i++] = (a >>> 22 | (o & 1) << 10) & 2047, n[i++] = o >>> 1 & 2047, n[i++] = o >>> 12 & 2047, n[i++] = (o >>> 23 | (s & 3) << 9) & 2047, n[i++] = s >>> 2 & 2047, n[i++] = s >>> 13 & 2047, n[i++] = (s >>> 24 | (c & 7) << 8) & 2047, n[i++] = c >>> 3 & 2047, n[i++] = c >>> 14 & 2047, n[i++] = (c >>> 25 | (l & 15) << 7) & 2047, n[i++] = l >>> 4 & 2047, n[i++] = l >>> 15 & 2047, n[i++] = (l >>> 26 | (u & 31) << 6) & 2047, n[i++] = u >>> 5 & 2047, n[i++] = u >>> 16 & 2047, n[i++] = (u >>> 27 | (d & 63) << 5) & 2047, n[i++] = d >>> 6 & 2047, n[i++] = d >>> 17 & 2047, n[i++] = (d >>> 28 | (f & 127) << 4) & 2047, n[i++] = f >>> 7 & 2047, n[i++] = f >>> 18 & 2047, n[i++] = (f >>> 29 | (p & 255) << 3) & 2047, n[i++] = p >>> 8 & 2047, n[i++] = p >>> 19 & 2047, n[i++] = (p >>> 30 | (m & 511) << 2) & 2047, n[i++] = m >>> 9 & 2047, n[i++] = m >>> 20 & 2047, n[i++] = (m >>> 31 | (h & 1023) << 1) & 2047, n[i++] = h >>> 10 & 2047, n[i] = h >>> 21 & 2047;
}
function ot(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0, m = e[t + 9] >>> 0, h = e[t + 10] >>> 0, g = e[t + 11] >>> 0;
	n[i++] = a >>> 0 & 4095, n[i++] = a >>> 12 & 4095, n[i++] = (a >>> 24 | (o & 15) << 8) & 4095, n[i++] = o >>> 4 & 4095, n[i++] = o >>> 16 & 4095, n[i++] = (o >>> 28 | (s & 255) << 4) & 4095, n[i++] = s >>> 8 & 4095, n[i++] = s >>> 20 & 4095, n[i++] = c >>> 0 & 4095, n[i++] = c >>> 12 & 4095, n[i++] = (c >>> 24 | (l & 15) << 8) & 4095, n[i++] = l >>> 4 & 4095, n[i++] = l >>> 16 & 4095, n[i++] = (l >>> 28 | (u & 255) << 4) & 4095, n[i++] = u >>> 8 & 4095, n[i++] = u >>> 20 & 4095, n[i++] = d >>> 0 & 4095, n[i++] = d >>> 12 & 4095, n[i++] = (d >>> 24 | (f & 15) << 8) & 4095, n[i++] = f >>> 4 & 4095, n[i++] = f >>> 16 & 4095, n[i++] = (f >>> 28 | (p & 255) << 4) & 4095, n[i++] = p >>> 8 & 4095, n[i++] = p >>> 20 & 4095, n[i++] = m >>> 0 & 4095, n[i++] = m >>> 12 & 4095, n[i++] = (m >>> 24 | (h & 15) << 8) & 4095, n[i++] = h >>> 4 & 4095, n[i++] = h >>> 16 & 4095, n[i++] = (h >>> 28 | (g & 255) << 4) & 4095, n[i++] = g >>> 8 & 4095, n[i] = g >>> 20 & 4095;
}
function st(e, t, n, r) {
	let i = r, a = e[t] >>> 0, o = e[t + 1] >>> 0, s = e[t + 2] >>> 0, c = e[t + 3] >>> 0, l = e[t + 4] >>> 0, u = e[t + 5] >>> 0, d = e[t + 6] >>> 0, f = e[t + 7] >>> 0, p = e[t + 8] >>> 0, m = e[t + 9] >>> 0, h = e[t + 10] >>> 0, g = e[t + 11] >>> 0, _ = e[t + 12] >>> 0, v = e[t + 13] >>> 0, y = e[t + 14] >>> 0, b = e[t + 15] >>> 0;
	n[i++] = a >>> 0 & 65535, n[i++] = a >>> 16 & 65535, n[i++] = o >>> 0 & 65535, n[i++] = o >>> 16 & 65535, n[i++] = s >>> 0 & 65535, n[i++] = s >>> 16 & 65535, n[i++] = c >>> 0 & 65535, n[i++] = c >>> 16 & 65535, n[i++] = l >>> 0 & 65535, n[i++] = l >>> 16 & 65535, n[i++] = u >>> 0 & 65535, n[i++] = u >>> 16 & 65535, n[i++] = d >>> 0 & 65535, n[i++] = d >>> 16 & 65535, n[i++] = f >>> 0 & 65535, n[i++] = f >>> 16 & 65535, n[i++] = p >>> 0 & 65535, n[i++] = p >>> 16 & 65535, n[i++] = m >>> 0 & 65535, n[i++] = m >>> 16 & 65535, n[i++] = h >>> 0 & 65535, n[i++] = h >>> 16 & 65535, n[i++] = g >>> 0 & 65535, n[i++] = g >>> 16 & 65535, n[i++] = _ >>> 0 & 65535, n[i++] = _ >>> 16 & 65535, n[i++] = v >>> 0 & 65535, n[i++] = v >>> 16 & 65535, n[i++] = y >>> 0 & 65535, n[i++] = y >>> 16 & 65535, n[i++] = b >>> 0 & 65535, n[i] = b >>> 16 & 65535;
}
function ct(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0;
		n[i++] = t >>> 0 & 1, n[i++] = t >>> 1 & 1, n[i++] = t >>> 2 & 1, n[i++] = t >>> 3 & 1, n[i++] = t >>> 4 & 1, n[i++] = t >>> 5 & 1, n[i++] = t >>> 6 & 1, n[i++] = t >>> 7 & 1, n[i++] = t >>> 8 & 1, n[i++] = t >>> 9 & 1, n[i++] = t >>> 10 & 1, n[i++] = t >>> 11 & 1, n[i++] = t >>> 12 & 1, n[i++] = t >>> 13 & 1, n[i++] = t >>> 14 & 1, n[i++] = t >>> 15 & 1, n[i++] = t >>> 16 & 1, n[i++] = t >>> 17 & 1, n[i++] = t >>> 18 & 1, n[i++] = t >>> 19 & 1, n[i++] = t >>> 20 & 1, n[i++] = t >>> 21 & 1, n[i++] = t >>> 22 & 1, n[i++] = t >>> 23 & 1, n[i++] = t >>> 24 & 1, n[i++] = t >>> 25 & 1, n[i++] = t >>> 26 & 1, n[i++] = t >>> 27 & 1, n[i++] = t >>> 28 & 1, n[i++] = t >>> 29 & 1, n[i++] = t >>> 30 & 1, n[i++] = t >>> 31 & 1;
	}
}
function lt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0;
		n[i++] = t >>> 0 & 3, n[i++] = t >>> 2 & 3, n[i++] = t >>> 4 & 3, n[i++] = t >>> 6 & 3, n[i++] = t >>> 8 & 3, n[i++] = t >>> 10 & 3, n[i++] = t >>> 12 & 3, n[i++] = t >>> 14 & 3, n[i++] = t >>> 16 & 3, n[i++] = t >>> 18 & 3, n[i++] = t >>> 20 & 3, n[i++] = t >>> 22 & 3, n[i++] = t >>> 24 & 3, n[i++] = t >>> 26 & 3, n[i++] = t >>> 28 & 3, n[i++] = t >>> 30 & 3, n[i++] = r >>> 0 & 3, n[i++] = r >>> 2 & 3, n[i++] = r >>> 4 & 3, n[i++] = r >>> 6 & 3, n[i++] = r >>> 8 & 3, n[i++] = r >>> 10 & 3, n[i++] = r >>> 12 & 3, n[i++] = r >>> 14 & 3, n[i++] = r >>> 16 & 3, n[i++] = r >>> 18 & 3, n[i++] = r >>> 20 & 3, n[i++] = r >>> 22 & 3, n[i++] = r >>> 24 & 3, n[i++] = r >>> 26 & 3, n[i++] = r >>> 28 & 3, n[i++] = r >>> 30 & 3;
	}
}
function ut(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0;
		n[i++] = t >>> 0 & 7, n[i++] = t >>> 3 & 7, n[i++] = t >>> 6 & 7, n[i++] = t >>> 9 & 7, n[i++] = t >>> 12 & 7, n[i++] = t >>> 15 & 7, n[i++] = t >>> 18 & 7, n[i++] = t >>> 21 & 7, n[i++] = t >>> 24 & 7, n[i++] = t >>> 27 & 7, n[i++] = (t >>> 30 | (r & 1) << 2) & 7, n[i++] = r >>> 1 & 7, n[i++] = r >>> 4 & 7, n[i++] = r >>> 7 & 7, n[i++] = r >>> 10 & 7, n[i++] = r >>> 13 & 7, n[i++] = r >>> 16 & 7, n[i++] = r >>> 19 & 7, n[i++] = r >>> 22 & 7, n[i++] = r >>> 25 & 7, n[i++] = r >>> 28 & 7, n[i++] = (r >>> 31 | (o & 3) << 1) & 7, n[i++] = o >>> 2 & 7, n[i++] = o >>> 5 & 7, n[i++] = o >>> 8 & 7, n[i++] = o >>> 11 & 7, n[i++] = o >>> 14 & 7, n[i++] = o >>> 17 & 7, n[i++] = o >>> 20 & 7, n[i++] = o >>> 23 & 7, n[i++] = o >>> 26 & 7, n[i++] = o >>> 29 & 7;
	}
}
function dt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0;
		n[i++] = t >>> 0 & 15, n[i++] = t >>> 4 & 15, n[i++] = t >>> 8 & 15, n[i++] = t >>> 12 & 15, n[i++] = t >>> 16 & 15, n[i++] = t >>> 20 & 15, n[i++] = t >>> 24 & 15, n[i++] = t >>> 28 & 15, n[i++] = r >>> 0 & 15, n[i++] = r >>> 4 & 15, n[i++] = r >>> 8 & 15, n[i++] = r >>> 12 & 15, n[i++] = r >>> 16 & 15, n[i++] = r >>> 20 & 15, n[i++] = r >>> 24 & 15, n[i++] = r >>> 28 & 15, n[i++] = o >>> 0 & 15, n[i++] = o >>> 4 & 15, n[i++] = o >>> 8 & 15, n[i++] = o >>> 12 & 15, n[i++] = o >>> 16 & 15, n[i++] = o >>> 20 & 15, n[i++] = o >>> 24 & 15, n[i++] = o >>> 28 & 15, n[i++] = s >>> 0 & 15, n[i++] = s >>> 4 & 15, n[i++] = s >>> 8 & 15, n[i++] = s >>> 12 & 15, n[i++] = s >>> 16 & 15, n[i++] = s >>> 20 & 15, n[i++] = s >>> 24 & 15, n[i++] = s >>> 28 & 15;
	}
}
function ft(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0, c = e[a++] >>> 0;
		n[i++] = t >>> 0 & 31, n[i++] = t >>> 5 & 31, n[i++] = t >>> 10 & 31, n[i++] = t >>> 15 & 31, n[i++] = t >>> 20 & 31, n[i++] = t >>> 25 & 31, n[i++] = (t >>> 30 | (r & 7) << 2) & 31, n[i++] = r >>> 3 & 31, n[i++] = r >>> 8 & 31, n[i++] = r >>> 13 & 31, n[i++] = r >>> 18 & 31, n[i++] = r >>> 23 & 31, n[i++] = (r >>> 28 | (o & 1) << 4) & 31, n[i++] = o >>> 1 & 31, n[i++] = o >>> 6 & 31, n[i++] = o >>> 11 & 31, n[i++] = o >>> 16 & 31, n[i++] = o >>> 21 & 31, n[i++] = o >>> 26 & 31, n[i++] = (o >>> 31 | (s & 15) << 1) & 31, n[i++] = s >>> 4 & 31, n[i++] = s >>> 9 & 31, n[i++] = s >>> 14 & 31, n[i++] = s >>> 19 & 31, n[i++] = s >>> 24 & 31, n[i++] = (s >>> 29 | (c & 3) << 3) & 31, n[i++] = c >>> 2 & 31, n[i++] = c >>> 7 & 31, n[i++] = c >>> 12 & 31, n[i++] = c >>> 17 & 31, n[i++] = c >>> 22 & 31, n[i++] = c >>> 27 & 31;
	}
}
function pt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0, c = e[a++] >>> 0, l = e[a++] >>> 0;
		n[i++] = t >>> 0 & 63, n[i++] = t >>> 6 & 63, n[i++] = t >>> 12 & 63, n[i++] = t >>> 18 & 63, n[i++] = t >>> 24 & 63, n[i++] = (t >>> 30 | (r & 15) << 2) & 63, n[i++] = r >>> 4 & 63, n[i++] = r >>> 10 & 63, n[i++] = r >>> 16 & 63, n[i++] = r >>> 22 & 63, n[i++] = (r >>> 28 | (o & 3) << 4) & 63, n[i++] = o >>> 2 & 63, n[i++] = o >>> 8 & 63, n[i++] = o >>> 14 & 63, n[i++] = o >>> 20 & 63, n[i++] = o >>> 26 & 63, n[i++] = s >>> 0 & 63, n[i++] = s >>> 6 & 63, n[i++] = s >>> 12 & 63, n[i++] = s >>> 18 & 63, n[i++] = s >>> 24 & 63, n[i++] = (s >>> 30 | (c & 15) << 2) & 63, n[i++] = c >>> 4 & 63, n[i++] = c >>> 10 & 63, n[i++] = c >>> 16 & 63, n[i++] = c >>> 22 & 63, n[i++] = (c >>> 28 | (l & 3) << 4) & 63, n[i++] = l >>> 2 & 63, n[i++] = l >>> 8 & 63, n[i++] = l >>> 14 & 63, n[i++] = l >>> 20 & 63, n[i++] = l >>> 26 & 63;
	}
}
function mt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0, c = e[a++] >>> 0, l = e[a++] >>> 0, u = e[a++] >>> 0;
		n[i++] = t >>> 0 & 127, n[i++] = t >>> 7 & 127, n[i++] = t >>> 14 & 127, n[i++] = t >>> 21 & 127, n[i++] = (t >>> 28 | (r & 7) << 4) & 127, n[i++] = r >>> 3 & 127, n[i++] = r >>> 10 & 127, n[i++] = r >>> 17 & 127, n[i++] = r >>> 24 & 127, n[i++] = (r >>> 31 | (o & 63) << 1) & 127, n[i++] = o >>> 6 & 127, n[i++] = o >>> 13 & 127, n[i++] = o >>> 20 & 127, n[i++] = (o >>> 27 | (s & 3) << 5) & 127, n[i++] = s >>> 2 & 127, n[i++] = s >>> 9 & 127, n[i++] = s >>> 16 & 127, n[i++] = s >>> 23 & 127, n[i++] = (s >>> 30 | (c & 31) << 2) & 127, n[i++] = c >>> 5 & 127, n[i++] = c >>> 12 & 127, n[i++] = c >>> 19 & 127, n[i++] = (c >>> 26 | (l & 1) << 6) & 127, n[i++] = l >>> 1 & 127, n[i++] = l >>> 8 & 127, n[i++] = l >>> 15 & 127, n[i++] = l >>> 22 & 127, n[i++] = (l >>> 29 | (u & 15) << 3) & 127, n[i++] = u >>> 4 & 127, n[i++] = u >>> 11 & 127, n[i++] = u >>> 18 & 127, n[i++] = u >>> 25 & 127;
	}
}
function ht(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 8; t++) {
		let t = e[a++] >>> 0, r = e[a++] >>> 0, o = e[a++] >>> 0, s = e[a++] >>> 0, c = e[a++] >>> 0, l = e[a++] >>> 0, u = e[a++] >>> 0, d = e[a++] >>> 0;
		n[i++] = t >>> 0 & 255, n[i++] = t >>> 8 & 255, n[i++] = t >>> 16 & 255, n[i++] = t >>> 24 & 255, n[i++] = r >>> 0 & 255, n[i++] = r >>> 8 & 255, n[i++] = r >>> 16 & 255, n[i++] = r >>> 24 & 255, n[i++] = o >>> 0 & 255, n[i++] = o >>> 8 & 255, n[i++] = o >>> 16 & 255, n[i++] = o >>> 24 & 255, n[i++] = s >>> 0 & 255, n[i++] = s >>> 8 & 255, n[i++] = s >>> 16 & 255, n[i++] = s >>> 24 & 255, n[i++] = c >>> 0 & 255, n[i++] = c >>> 8 & 255, n[i++] = c >>> 16 & 255, n[i++] = c >>> 24 & 255, n[i++] = l >>> 0 & 255, n[i++] = l >>> 8 & 255, n[i++] = l >>> 16 & 255, n[i++] = l >>> 24 & 255, n[i++] = u >>> 0 & 255, n[i++] = u >>> 8 & 255, n[i++] = u >>> 16 & 255, n[i++] = u >>> 24 & 255, n[i++] = d >>> 0 & 255, n[i++] = d >>> 8 & 255, n[i++] = d >>> 16 & 255, n[i++] = d >>> 24 & 255;
	}
}
function gt(e, t, n, r) {
	let i = r, a = t;
	for (let t = 0; t < 128; t++) {
		let t = e[a++] >>> 0;
		n[i++] = t & 65535, n[i++] = t >>> 16 & 65535;
	}
}
function _t(e, t, n, r, i) {
	let a = We[i] >>> 0, o = t, s = 0, c = e[o] >>> 0, l = r;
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
var vt = 32, yt = 33, bt = Je(Ge), xt = 3 * bt / 256 + bt | 0;
function St() {
	let e = new Uint8Array(xt);
	return {
		dataToBePacked: Array(yt),
		dataPointers: new Int32Array(yt),
		byteContainer: e,
		byteContainerI32: new Int32Array(e.buffer, e.byteOffset, e.byteLength >>> 2),
		exceptionSizes: new Int32Array(yt)
	};
}
function Ct(e = 16) {
	if (e < 0) throw RangeError(`initialEncodedWordCapacity must be >= 0, got ${e}`);
	let t = Math.max(16, e | 0);
	return {
		encodedWords: new Uint32Array(t),
		decoderWorkspace: St()
	};
}
function wt(e, t) {
	if (t <= e.encodedWords.length) return e.encodedWords;
	let n = new Uint32Array(Math.max(16, t * 2));
	return e.encodedWords = n, n;
}
function Tt(e, t, n, r) {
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
function Et(e, t, n) {
	let r = e[t++] | 0, i = n.dataToBePacked;
	for (let a = 2; a <= vt; a = a + 1 | 0) {
		if (!(r >>> a - 1 & 1)) continue;
		if (t >= e.length) throw Error(`FastPFOR decode: truncated exception stream header (bitWidth=${a}, streamWordIndex=${t}, needWords=1, availableWords=${e.length - t}, encodedWords=${e.length})`);
		let o = e[t++] >>> 0, s = qe(o), c = o * a + 31 >>> 5;
		if (t + c > e.length) throw Error(`FastPFOR decode: truncated exception stream (bitWidth=${a}, size=${o}, streamWordIndex=${t}, needWords=${c}, availableWords=${e.length - t}, encodedWords=${e.length})`);
		let l = i[a];
		(!l || l.length < s) && (l = i[a] = new Uint32Array(s));
		let u = 0;
		for (; u < o; u = u + 32 | 0) It(e, t, l, u, a), t = t + a | 0;
		let d = u - o | 0;
		t = t - (d * a >>> 5) | 0, n.exceptionSizes[a] = o;
	}
	return t;
}
function Dt(e, t, n, r, i) {
	switch (i) {
		case 1:
			ct(e, t, n, r);
			break;
		case 2:
			lt(e, t, n, r);
			break;
		case 3:
			ut(e, t, n, r);
			break;
		case 4:
			dt(e, t, n, r);
			break;
		case 5:
			ft(e, t, n, r);
			break;
		case 6:
			pt(e, t, n, r);
			break;
		case 7:
			mt(e, t, n, r);
			break;
		case 8:
			ht(e, t, n, r);
			break;
		case 16:
			gt(e, t, n, r);
			break;
		default: _t(e, t, n, r, i);
	}
	return t + (i << 3) | 0;
}
function Ot(e, t, n, r) {
	if (n + 2 > t) throw Error(`FastPFOR decode: byteContainer underflow at block=${r} (need 2 bytes for [bitWidth, exceptionCount], bytePos=${n}, byteSize=${t})`);
	let i = e[n++], a = e[n++];
	if (i > vt) throw Error(`FastPFOR decode: invalid bitWidth=${i} at block=${r} (expected 0..${vt}). This likely indicates corrupted or truncated input.`);
	return {
		bitWidth: i,
		exceptionCount: a,
		bytePosIn: n
	};
}
function kt(e, t, n, r, i, a) {
	if (n + 1 > t) throw Error(`FastPFOR decode: exception header underflow at block=${a} (need 1 byte for maxBits, bytePos=${n}, byteSize=${t})`);
	let o = e[n++];
	if (o < r || o > vt) throw Error(`FastPFOR decode: invalid maxBits=${o} at block=${a} (bitWidth=${r}, expected ${r}..${vt})`);
	let s = o - r | 0;
	if (s < 1 || s > vt) throw Error(`FastPFOR decode: invalid exceptionBitWidth=${s} at block=${a} (bitWidth=${r}, maxBits=${o})`);
	if (n + i > t) throw Error(`FastPFOR decode: exception positions underflow at block=${a} (need=${i}, have=${t - n})`);
	return {
		maxBits: o,
		exceptionBitWidth: s,
		bytePosIn: n
	};
}
function At(e, t, n, r, i, a, o, s, c) {
	let { maxBits: l, exceptionBitWidth: u, bytePosIn: d } = kt(i, a, o, n, r, c);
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
function jt(e, t, n, r, i, a, o, s, c, l) {
	let u = n | 0, d = 0;
	for (let t = 0; t < o; t = t + 1 | 0) {
		let n = Ot(s, c, d, t);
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
			default: u = Dt(e, u, i, f, r);
		}
		o > 0 && (d = At(i, f, r, o, s, c, d, l, t));
	}
	if (u !== r) throw Error(`FastPFOR decode: packed region mismatch (pageStart=${t}, packedStart=${n}, consumedPackedEnd=${u}, expectedPackedEnd=${r}, packedWords=${r - n}, encoded.length=${e.length})`);
}
function Mt(e, t, n, r, i, a) {
	let o = n | 0, s = e[o] | 0;
	if (s <= 0 || o + s > e.length - 1) throw Error(`FastPFOR decode: invalid whereMeta=${s} at pageStart=${o} (expected > 0 and pageStart+whereMeta < encoded.length=${e.length})`);
	let c = o + 1 | 0, l = o + s | 0, u = e[l] >>> 0, d = u + 3 >>> 2, f = l + 1, p = f + d;
	if (p >= e.length) throw Error(`FastPFOR decode: invalid byteSize=${u} (metaInts=${d}, pageStart=${o}, packedEnd=${l}, byteContainerStart=${f}) causes bitmapPos=${p} out of bounds (encoded.length=${e.length})`);
	let m = Tt(e, f, u, a), h = u, g = Et(e, p, a);
	return a.dataPointers.fill(0), jt(e, o, c, l, t, r | 0, i / 256 | 0, m, h, a), g;
}
function Nt(e, t, n, r, i, a) {
	let o = r + Ke(i, 256), s = r, c = n;
	for (; s !== o;) {
		let n = Math.min(bt, o - s);
		c = Mt(e, t, c, s, n, a), s = s + n | 0;
	}
	return c;
}
function Pt(e, t, n, r, i, a) {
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
function Ft(e, t, n) {
	let r = 0, i = 0, a = new Uint32Array(t), o = n ?? St();
	if (e.length > 0) {
		let t = e[r] | 0;
		if (r = r + 1 | 0, t & 255) throw Error(`FastPFOR decode: invalid alignedLength=${t} (expected multiple of 256)`);
		if (i + t > a.length) throw Error(`FastPFOR decode: output buffer too small (outPos=${i}, alignedLength=${t}, out.length=${a.length})`);
		r = Nt(e, a, r, i, t, o), i = i + t | 0;
	}
	let s = e.length - r | 0, c = t - i | 0;
	return Pt(e, r, s, a, i, c), a;
}
function It(e, t, n, r, i) {
	switch (i) {
		case 2:
			Xe(e, t, n, r);
			return;
		case 3:
			Ze(e, t, n, r);
			return;
		case 4:
			Qe(e, t, n, r);
			return;
		case 5:
			$e(e, t, n, r);
			return;
		case 6:
			et(e, t, n, r);
			return;
		case 7:
			tt(e, t, n, r);
			return;
		case 8:
			nt(e, t, n, r);
			return;
		case 9:
			rt(e, t, n, r);
			return;
		case 10:
			it(e, t, n, r);
			return;
		case 11:
			at(e, t, n, r);
			return;
		case 12:
			ot(e, t, n, r);
			return;
		case 16:
			st(e, t, n, r);
			return;
		case 32:
			for (let i = 0; i < 32; i = i + 1 | 0) n[r + i | 0] = e[t + i | 0] | 0;
			return;
	}
	let a = We[i] >>> 0, o = t, s = 0, c = e[o] >>> 0;
	for (let t = 0; t < 32; t++) if (s + i <= 32) {
		let l = c >>> s & a;
		n[r + t] = l | 0, s += i, s === 32 && (s = 0, o++, t !== 31 && (c = e[o] >>> 0));
	} else {
		let l = 32 - s, u = c >>> s;
		o++, c = e[o] >>> 0;
		let d = We[i - l] >>> 0, f = (u | (c & d) << l) & a;
		n[r + t] = f | 0, s = i - l;
	}
}
// node_modules/@maplibre/mlt/dist/decoding/bigEndianDecode.js
function Lt(e, t, n, r) {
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
			for (let e = 0; e < i; e++) r[e] = Ye(t[e]) | 0;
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
function H(e, t, n) {
	let r = new Uint32Array(n), i = 0, a = t.get();
	for (let t = 0; t < r.length; t++) {
		let t = e[a++], n = t & 127;
		t < 128 || (t = e[a++], n |= (t & 127) << 7, t < 128 || (t = e[a++], n |= (t & 127) << 14, t < 128 || (t = e[a++], n |= (t & 127) << 21, t < 128 || (t = e[a++], n |= (t & 15) << 28)))), r[i++] = n;
	}
	return t.set(a), r;
}
function Rt(e, t, n) {
	let r = new BigUint64Array(n);
	for (let n = 0; n < r.length; n++) r[n] = zt(e, t);
	return r;
}
function zt(e, t) {
	let n = 0n, r = 0, i = t.get();
	for (; i < e.length;) {
		let t = e[i++];
		if (n |= BigInt(t & 127) << BigInt(r), !(t & 128)) break;
		if (r += 7, r >= 64) throw Error("Varint too long");
	}
	return t.set(i), n;
}
function Bt(e, t, n) {
	let r = t.get();
	if (n > e.length - r) throw Vt(e, n);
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
	if (r > e.length) throw Vt(e, n);
	return t.set(r), i;
}
function Vt(e, t) {
	return /* @__PURE__ */ Error(`Unexpected end of buffer while decoding varints (expected ${t} values, buffer length ${e.length})`);
}
function Ht(e, t, n, r) {
	return Ut(e, t, n, r, Ct(n >>> 2));
}
function Ut(e, t, n, r, i) {
	let a = r.get();
	if (n & 3) throw Error(`FastPFOR: invalid encodedByteLength=${n} at offset=${a} (encodedBytes.length=${e.length}; expected a multiple of 4 bytes for an int32 big-endian word stream)`);
	let o = n >>> 2, s = wt(i, o);
	Lt(e, a, n, s);
	let c = Ft(s.subarray(0, o), t, i.decoderWorkspace);
	return r.add(n), c;
}
function U(e) {
	return e >>> 1 ^ -(e & 1);
}
function W(e) {
	return e >> 1n ^ -(e & 1n);
}
function Wt(e) {
	return e % 2 == 1 ? (e + 1) / -2 : e / 2;
}
function Gt(e) {
	let t = new Int32Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = U(e[n]);
	return t;
}
function Kt(e) {
	let t = new BigInt64Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = W(e[n]);
	return t;
}
function qt(e) {
	for (let t = 0; t < e.length; t++) e[t] = Wt(e[t]);
}
function Jt(e, t, n) {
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
function Yt(e, t, n) {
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
function Xt(e, t, n) {
	let r = new Float64Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = e[n], o = e[n + t];
		r.fill(o, i, i + a), i += a;
	}
	return r;
}
function Zt(e) {
	let t = new Int32Array(e.length);
	t[0] = U(e[0]);
	let n = e.length / 4 * 4, r = 1;
	if (n >= 4) for (; r < n - 4; r += 4) {
		let n = e[r], i = e[r + 1], a = e[r + 2], o = e[r + 3];
		t[r] = U(n) + t[r - 1], t[r + 1] = U(i) + t[r], t[r + 2] = U(a) + t[r + 1], t[r + 3] = U(o) + t[r + 2];
	}
	for (; r !== e.length; ++r) t[r] = U(e[r]) + t[r - 1];
	return t;
}
function Qt(e) {
	let t = new BigInt64Array(e.length);
	t[0] = W(e[0]);
	let n = e.length / 4 * 4, r = 1;
	if (n >= 4) for (; r < n - 4; r += 4) {
		let n = e[r], i = e[r + 1], a = e[r + 2], o = e[r + 3];
		t[r] = W(n) + t[r - 1], t[r + 1] = W(i) + t[r], t[r + 2] = W(a) + t[r + 1], t[r + 3] = W(o) + t[r + 2];
	}
	for (; r !== t.length; ++r) t[r] = W(e[r]) + t[r - 1];
	return t;
}
function $t(e) {
	e[0] = Wt(e[0]);
	let t = e.length / 4 * 4, n = 1;
	if (t >= 4) for (; n < t - 4; n += 4) {
		let t = e[n], r = e[n + 1], i = e[n + 2], a = e[n + 3];
		e[n] = Wt(t) + e[n - 1], e[n + 1] = Wt(r) + e[n], e[n + 2] = Wt(i) + e[n + 1], e[n + 3] = Wt(a) + e[n + 2];
	}
	for (; n !== e.length; ++n) e[n] = Wt(e[n]) + e[n - 1];
}
function en(e, t, n) {
	if (n === void 0) {
		n = 0;
		for (let r = 0; r < t; r++) n += e[r];
	}
	let r = new Int32Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = e[n], o = e[n + t];
		o = U(o), r.fill(o, i, i + a), i += a;
	}
	return r;
}
function tn(e, t, n) {
	if (n === void 0) {
		n = 0;
		for (let r = 0; r < t; r++) n += Number(e[r]);
	}
	let r = new BigInt64Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = Number(e[n]), o = e[n + t];
		o = W(o), r.fill(o, i, i + a), i += a;
	}
	return r;
}
function nn(e, t, n) {
	let r = new Float64Array(n), i = 0;
	for (let n = 0; n < t; n++) {
		let a = e[n], o = e[n + t];
		o = Wt(o), r.fill(o, i, i + a), i += a;
	}
	return r;
}
function rn(e) {
	let t = e.length / 4 * 4, n = 1;
	if (t >= 4) for (let r = e[0]; n < t - 4; n += 4) r = e[n] += r, r = e[n + 1] += r, r = e[n + 2] += r, r = e[n + 3] += r;
	for (; n !== e.length;) e[n] += e[n - 1], ++n;
}
function an(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) e[n] += t, t = e[n];
}
function on(e) {
	if (e.length < 2) return new Int32Array(e);
	let t = new Int32Array(e.length);
	t[0] = U(e[0]), t[1] = U(e[1]);
	let n = e.length / 4 * 4, r = 2;
	if (n >= 4) for (; r < n - 4; r += 4) {
		let n = e[r], i = e[r + 1], a = e[r + 2], o = e[r + 3];
		t[r] = U(n) + t[r - 2], t[r + 1] = U(i) + t[r - 1], t[r + 2] = U(a) + t[r], t[r + 3] = U(o) + t[r + 1];
	}
	for (; r !== e.length; r += 2) t[r] = U(e[r]) + t[r - 2], t[r + 1] = U(e[r + 1]) + t[r - 1];
	return t;
}
function sn(e, t, n, r) {
	if (e.length < 2) return new Int32Array(e);
	let i = new Int32Array(e.length), a = U(e[0]), o = U(e[1]);
	i[0] = cn(Math.round(a * t), n, r), i[1] = cn(Math.round(o * t), n, r);
	let s = e.length / 16, c = 2;
	if (s >= 4) for (; c < s - 4; c += 4) {
		let s = e[c], l = e[c + 1], u = U(s) + a, d = U(l) + o;
		i[c] = cn(Math.round(u * t), n, r), i[c + 1] = cn(Math.round(d * t), n, r);
		let f = e[c + 2], p = e[c + 3];
		a = U(f) + u, o = U(p) + d, i[c + 2] = cn(Math.round(a * t), n, r), i[c + 3] = cn(Math.round(o * t), n, r);
	}
	for (; c !== e.length; c += 2) a += U(e[c]), o += U(e[c + 1]), i[c] = cn(Math.round(a * t), n, r), i[c + 1] = cn(Math.round(o * t), n, r);
	return i;
}
function cn(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function ln(e) {
	let t = new Int32Array(e.length + 1);
	t[0] = 0, t[1] = U(e[0]);
	let n = t[1];
	for (let r = 2; r !== t.length; ++r) {
		let i = U(e[r - 1]);
		n += i, t[r] = t[r - 1] + n;
	}
	return new Uint32Array(t);
}
function un(e, t, n) {
	let r = new Int32Array(n + 1);
	r[0] = 0;
	let i = 1, a = r[0];
	for (let n = 0; n < t; n++) {
		let o = e[n], s = e[n + t];
		s = U(s);
		for (let e = i; e < i + o; e++) r[e] = s + a, a = r[e];
		i += o;
	}
	return r;
}
function dn(e, t, n) {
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
function fn(e, t, n) {
	let r = new Int32Array(n), i = 0, a = 0;
	for (let n = 0; n < t; n++) {
		let o = e[n], s = U(e[n + t]);
		for (let e = 0; e < o; e++) a += s, r[i++] = a;
	}
	return r;
}
function pn(e, t, n) {
	let r = new BigInt64Array(n), i = 0, a = 0n;
	for (let n = 0; n < t; n++) {
		let o = Number(e[n]), s = W(e[n + t]);
		for (let e = 0; e < o; e++) a += s, r[i++] = a;
	}
	return r;
}
function mn(e) {
	let t = new Uint32Array(e.length);
	t[0] = U(e[0]) >>> 0;
	for (let n = 1; n < e.length; n++) t[n] = t[n - 1] + U(e[n]) >>> 0;
	return t;
}
function hn(e) {
	let t = new BigUint64Array(e.length);
	t[0] = BigInt.asUintN(64, W(e[0]));
	for (let n = 1; n < e.length; n++) t[n] = BigInt.asUintN(64, t[n - 1] + W(e[n]));
	return t;
}
function gn(e) {
	if (e.length < 2) return new Uint32Array(e);
	let t = new Uint32Array(e.length);
	t[0] = U(e[0]) >>> 0, t[1] = U(e[1]) >>> 0;
	for (let n = 2; n < e.length; n += 2) t[n] = t[n - 2] + U(e[n]) >>> 0, t[n + 1] = t[n - 1] + U(e[n + 1]) >>> 0;
	return t;
}
function _n(e, t, n, r) {
	let i = sn(e, t, n, r);
	return new Uint32Array(i);
}
function vn(e) {
	return e[1];
}
function yn(e) {
	return U(e[1]);
}
function bn(e) {
	if (e.length === 2) {
		let t = U(e[1]);
		return [t, t];
	}
	return [U(e[2]), U(e[3])];
}
function xn(e) {
	return e[1];
}
function Sn(e) {
	return W(e[1]);
}
function Cn(e) {
	if (e.length === 2) {
		let t = W(e[1]);
		return [t, t];
	}
	return [W(e[2]), W(e[3])];
}
// node_modules/@maplibre/mlt/dist/metadata/tile/physicalStreamType.js
var G;
(function(e) {
	e.PRESENT = "PRESENT", e.DATA = "DATA", e.OFFSET = "OFFSET", e.LENGTH = "LENGTH";
})(G ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/dictionaryType.js
var K;
(function(e) {
	e.NONE = "NONE", e.SINGLE = "SINGLE", e.SHARED = "SHARED", e.VERTEX = "VERTEX", e.MORTON = "MORTON", e.FSST = "FSST";
})(K ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/offsetType.js
var wn;
(function(e) {
	e.VERTEX = "VERTEX", e.INDEX = "INDEX", e.STRING = "STRING", e.KEY = "KEY";
})(wn ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/lengthType.js
var q;
(function(e) {
	e.VAR_BINARY = "VAR_BINARY", e.GEOMETRIES = "GEOMETRIES", e.PARTS = "PARTS", e.RINGS = "RINGS", e.TRIANGLES = "TRIANGLES", e.SYMBOL = "SYMBOL", e.DICTIONARY = "DICTIONARY";
})(q ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/streamMetadataDecoder.js
var Tn = [
	G.PRESENT,
	G.DATA,
	G.OFFSET,
	G.LENGTH
], En = [
	B.NONE,
	B.DELTA,
	B.COMPONENTWISE_DELTA,
	B.RLE,
	B.MORTON
], Dn = [
	V.NONE,
	V.FAST_PFOR,
	V.VARINT
], On = [
	K.NONE,
	K.SINGLE,
	K.SHARED,
	K.VERTEX,
	K.MORTON,
	K.FSST
], kn = [
	wn.VERTEX,
	wn.INDEX,
	wn.STRING,
	wn.KEY
], An = [
	q.VAR_BINARY,
	q.GEOMETRIES,
	q.PARTS,
	q.RINGS,
	q.TRIANGLES,
	q.SYMBOL,
	q.DICTIONARY
];
function J(e, t) {
	let n = Nn(e, t);
	return n.logicalLevelTechnique1 === B.MORTON ? jn(n, e, t) : (B.RLE === n.logicalLevelTechnique1 || B.RLE === n.logicalLevelTechnique2) && V.NONE !== n.physicalLevelTechnique ? Mn(n, e, t) : n;
}
function jn(e, t, n) {
	let r = H(t, n, 2);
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
function Mn(e, t, n) {
	let r = H(t, n, 2);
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
function Nn(e, t) {
	let n = e[t.get()], r = Tn[n >> 4], i = {};
	switch (r) {
		case G.DATA:
			i = { dictionaryType: On[n & 15] };
			break;
		case G.OFFSET:
			i = { offsetType: kn[n & 15] };
			break;
		case G.LENGTH: i = { lengthType: An[n & 15] };
	}
	t.increment();
	let a = e[t.get()], o = En[a >> 5], s = En[a >> 2 & 7], c = Dn[a & 3];
	t.increment();
	let l = H(e, t, 2), u = l[0], d = l[1];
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
var Y;
(function(e) {
	e[e.FLAT = 0] = "FLAT", e[e.CONST = 1] = "CONST", e[e.SEQUENCE = 2] = "SEQUENCE", e[e.DICTIONARY = 3] = "DICTIONARY", e[e.FSST_DICTIONARY = 4] = "FSST_DICTIONARY";
})(Y ||= {});
// node_modules/@maplibre/mlt/dist/vector/flat/bitVector.js
var Pn = class {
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
	let r = n.size(), i = new Pn(e, t), a = new Pn(new Uint8Array(Math.ceil(r / 8)), r), o = 0;
	for (let e = 0; e < r; e++) {
		let t = n.get(e) ? i.get(o++) : !1;
		a.set(e, t);
	}
	return a.getBuffer();
}
// node_modules/@maplibre/mlt/dist/decoding/decodingUtils.js
function Ln(e, t, n) {
	for (let r = 0; r < e; r++) {
		let e = J(t, n);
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
		case V.FAST_PFOR: return Ht(e, n.numValues, n.byteLength, t);
		case V.VARINT: return H(e, t, n.numValues);
		case V.NONE: return Hn(e, t, n.numValues);
		default: throw Error(`Specified physicalLevelTechnique ${r} is not supported (yet).`);
	}
}
function Zn(e, t, n) {
	let r = n.physicalLevelTechnique;
	switch (r) {
		case V.VARINT: return Rt(e, t, n.numValues);
		case V.NONE: return Un(e, t, n.numValues);
		default: throw Error(`Specified physicalLevelTechnique ${r} is not supported (yet).`);
	}
}
function Qn(e, t, n) {
	let r = Xn(e, t, n);
	return r.length === 1 ? U(r[0]) : yn(r);
}
function $n(e, t, n) {
	let r = Xn(e, t, n);
	return r.length === 1 ? n.logicalLevelTechnique1 === B.DELTA ? U(r[0]) : r[0] : vn(r);
}
function er(e, t, n) {
	return bn(Xn(e, t, n));
}
function tr(e, t, n) {
	return Cn(Rt(e, t, n.numValues));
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
	if (n.physicalLevelTechnique === V.VARINT) return fr(Bt(e, t, n.numValues), n, r);
	let i = Zn(e, t, n), a = r ? ur(i, n) : dr(i, n);
	return Float64Array.from(a, Number);
}
function or(e, t, n) {
	let r = Zn(e, t, n);
	return r.length === 1 ? W(r[0]) : Sn(r);
}
function sr(e, t, n) {
	let r = Zn(e, t, n);
	return r.length === 1 ? n.logicalLevelTechnique1 === B.DELTA ? W(r[0]) : r[0] : xn(r);
}
function cr(e, t, n, r) {
	let i;
	switch (t.logicalLevelTechnique1) {
		case B.DELTA:
			if (t.logicalLevelTechnique2 === B.RLE) {
				let n = t;
				if (!r) return fn(e, n.runs, n.numRleValues);
				e = Jt(e, n.runs, n.numRleValues), i = Zt(e);
			} else i = Zt(e);
			break;
		case B.RLE:
			i = en(e, t.runs, t.numRleValues);
			break;
		case B.MORTON:
			rn(e), i = new Int32Array(e);
			break;
		case B.COMPONENTWISE_DELTA:
			if (n && !r) return sn(e, n.scale, n.min, n.max);
			i = on(e);
			break;
		case B.NONE:
			i = Gt(e);
			break;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
	return r ? Fn(i, r, 0) : i;
}
function lr(e, t, n, r) {
	let i;
	switch (t.logicalLevelTechnique1) {
		case B.DELTA:
			if (t.logicalLevelTechnique2 === B.RLE) {
				let n = t;
				i = mn(Jt(e, n.runs, n.numRleValues));
			} else i = mn(e);
			break;
		case B.RLE:
			i = Jt(e, t.runs, t.numRleValues);
			break;
		case B.MORTON:
			rn(e), i = e;
			break;
		case B.COMPONENTWISE_DELTA:
			i = n && !r ? _n(e, n.scale, n.min, n.max) : gn(e);
			break;
		case B.NONE:
			i = e;
			break;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
	return r ? Fn(i, r, 0) : i;
}
function ur(e, t, n) {
	let r;
	switch (t.logicalLevelTechnique1) {
		case B.DELTA:
			if (t.logicalLevelTechnique2 === B.RLE) {
				let i = t;
				if (!n) return pn(e, i.runs, i.numRleValues);
				e = Yt(e, i.runs, i.numRleValues), r = Qt(e);
			} else r = Qt(e);
			break;
		case B.RLE:
			r = tn(e, t.runs, t.numRleValues);
			break;
		case B.NONE:
			r = Kt(e);
			break;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
	return n ? Fn(r, n, 0n) : r;
}
function dr(e, t, n) {
	let r;
	switch (t.logicalLevelTechnique1) {
		case B.DELTA:
			if (t.logicalLevelTechnique2 === B.RLE) {
				let n = t;
				r = hn(Yt(e, n.runs, n.numRleValues));
			} else r = hn(e);
			break;
		case B.RLE:
			r = Yt(e, t.runs, t.numRleValues);
			break;
		case B.NONE:
			r = e;
			break;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
	return n ? Fn(r, n, 0n) : r;
}
function fr(e, t, n) {
	switch (t.logicalLevelTechnique1) {
		case B.DELTA:
			if (t.logicalLevelTechnique2 === B.RLE) {
				let n = t;
				e = Xt(e, n.runs, n.numRleValues);
			}
			return $t(e), e;
		case B.RLE: return gr(e, t, n);
		case B.NONE: return n && qt(e), e;
		default: throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`);
	}
}
function pr(e, t) {
	if (t.logicalLevelTechnique1 === B.DELTA && t.logicalLevelTechnique2 === B.NONE) return ln(e);
	if (t.logicalLevelTechnique1 === B.RLE && t.logicalLevelTechnique2 === B.NONE) {
		let n = t;
		return dn(e, n.runs, n.numRleValues);
	}
	if (t.logicalLevelTechnique1 === B.NONE && t.logicalLevelTechnique2 === B.NONE) {
		an(e);
		let n = new Uint32Array(t.numValues + 1);
		return n[0] = 0, n.set(e, 1), n;
	}
	if (t.logicalLevelTechnique1 === B.DELTA && t.logicalLevelTechnique2 === B.RLE) {
		let n = t, r = un(e, n.runs, n.numRleValues);
		return rn(r), new Uint32Array(r);
	}
	throw Error("Only delta encoding is supported for transforming length to offset streams yet.");
}
function mr(e, t, n, r, i = "int32") {
	let a = e.logicalLevelTechnique1;
	if (a === B.RLE) return e.runs === 1 ? Y.CONST : Y.FLAT;
	if (a !== B.DELTA || e.logicalLevelTechnique2 !== B.RLE) return e.numValues === 1 ? Y.CONST : Y.FLAT;
	let o = t instanceof Pn ? t.size() : t, s = e;
	if (s.numRleValues !== o) return Y.FLAT;
	if (s.runs === 1) return Y.SEQUENCE;
	if (s.runs !== 2) return e.numValues === 1 ? Y.CONST : Y.FLAT;
	let c = r.get();
	if (e.physicalLevelTechnique === V.VARINT) return hr(n, r, i) ? Y.SEQUENCE : e.numValues === 1 ? Y.CONST : Y.FLAT;
	let l = Xn(n, r, e);
	return r.set(c), l[2] === 2 && l[3] === 2 ? Y.SEQUENCE : e.numValues === 1 ? Y.CONST : Y.FLAT;
}
function hr(e, t, n) {
	let r = new He(t.get());
	if (n === "int64") {
		let t = Rt(e, r, 4);
		return t[2] === 2n && t[3] === 2n;
	}
	let i = H(e, r, 4);
	return i[2] === 2 && i[3] === 2;
}
function gr(e, t, n) {
	return n ? nn(e, t.runs, t.numRleValues) : Xt(e, t.runs, t.numRleValues);
}
// node_modules/@maplibre/mlt/dist/vector/flat/int64FlatVector.js
var _r = class extends Me {
	getValueFromBuffer(e) {
		return this.dataBuffer[e];
	}
}, vr = class extends Fe {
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
var xr;
(function(e) {
	e[e.POINT = 0] = "POINT", e[e.LINESTRING = 1] = "LINESTRING", e[e.POLYGON = 2] = "POLYGON", e[e.MULTIPOINT = 3] = "MULTIPOINT", e[e.MULTILINESTRING = 4] = "MULTILINESTRING", e[e.MULTIPOLYGON = 5] = "MULTIPOLYGON";
})(xr ||= {});
var Sr;
(function(e) {
	e[e.POINT = 0] = "POINT", e[e.LINESTRING = 1] = "LINESTRING", e[e.POLYGON = 2] = "POLYGON";
})(Sr ||= {});
// node_modules/@maplibre/mlt/dist/vector/geometry/vertexBufferType.js
var Cr;
(function(e) {
	e[e.MORTON = 0] = "MORTON", e[e.VEC_2 = 1] = "VEC_2", e[e.VEC_3 = 2] = "VEC_3";
})(Cr ||= {});
// node_modules/@mapbox/point-geometry/index.js
function Z(e, t) {
	this.x = e, this.y = t;
}
Z.prototype = {
	clone() {
		return new Z(this.x, this.y);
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
	constructor: Z
}, Z.convert = function(e) {
	if (e instanceof Z) return e;
	if (Array.isArray(e)) return new Z(+e[0], +e[1]);
	if (e.x !== void 0 && e.y !== void 0) return new Z(+e.x, +e.y);
	throw Error("Expected [x, y] or {x, y} point format");
};
// node_modules/@maplibre/mlt/dist/vector/geometry/geometryVectorConverter.js
function wr(e) {
	let t = Array(e.numGeometries), n = 1, r = 1, i = 1, a = 0, o = 0, s = 0, c = e.mortonSettings, l = e.topologyVector, u = l.geometryOffsets, d = l.partOffsets, f = l.ringOffsets, p = e.vertexOffsets, m = !p || p.length === 0, h = e.containsPolygonGeometry(), g = e.vertexBuffer;
	for (let l = 0; l < e.numGeometries; l++) {
		let _ = e.geometryType(l);
		switch (_) {
			case xr.POINT:
				{
					let l, h;
					if (m) l = g[o++], h = g[o++];
					else if (e.vertexBufferType === Cr.MORTON) {
						let e = yr(g[p[s++]], c.numBits, c.coordinateShift);
						l = e.x, h = e.y;
					} else {
						let e = p[s++] * 2;
						l = g[e], h = g[e + 1];
					}
					t[a++] = [[new Z(l, h)]], u && i++, d && n++, f && r++;
				}
				break;
			case xr.MULTIPOINT:
				{
					let l = u[i] - u[i - 1];
					i++;
					let d;
					if (m) {
						d = Array(l);
						for (let e = 0; e < l; e++) {
							let t = g[o++], n = g[o++];
							d[e] = new Z(t, n);
						}
					} else d = Tr(e.vertexBufferType, g, p, s, l, !1, c), s += l;
					t[a++] = d.map((e) => [e]), n += l, r += l;
				}
				break;
			case xr.LINESTRING:
				{
					let l;
					h ? (l = f[r] - f[r - 1], r++) : l = d[n] - d[n - 1], n++;
					let _;
					m ? (_ = Er(g, o, l, !1), o += l * 2) : (_ = Tr(e.vertexBufferType, g, p, s, l, !1, c), s += l), t[a++] = [_], u && i++;
				}
				break;
			case xr.POLYGON:
				{
					let l = d[n] - d[n - 1];
					n++;
					let h = Array(l - 1), _, v = f[r] - f[r - 1];
					if (r++, m) {
						_ = Er(g, o, v, !0), o += v * 2;
						for (let e = 0; e < h.length; e++) v = f[r] - f[r - 1], r++, h[e] = Er(g, o, v, !0), o += v * 2;
					} else {
						_ = Tr(e.vertexBufferType, g, p, s, v, !0, c), s += v;
						for (let t = 0; t < h.length; t++) v = f[r] - f[r - 1], r++, h[t] = Tr(e.vertexBufferType, g, p, s, v, !0, c), s += v;
					}
					t[a++] = [_].concat(h), u && i++;
				}
				break;
			case xr.MULTILINESTRING:
				{
					let l = u[i] - u[i - 1];
					i++;
					let _ = Array(l);
					for (let t = 0; t < l; t++) {
						let i;
						if (h ? (i = f[r] - f[r - 1], r++) : i = d[n] - d[n - 1], n++, m) _[t] = Er(g, o, i, !1), o += i * 2;
						else {
							let n = Tr(e.vertexBufferType, g, p, s, i, !1, c);
							_[t] = n, s += i;
						}
					}
					t[a++] = _;
				}
				break;
			case xr.MULTIPOLYGON:
				{
					let l = u[i] - u[i - 1];
					i++;
					let h = Array(l);
					for (let t = 0; t < l; t++) {
						let i = d[n] - d[n - 1];
						n++;
						let a, l = Array(i - 1), u = f[r] - f[r - 1];
						r++, m ? (a = Er(g, o, u, !0), o += u * 2) : (a = Tr(e.vertexBufferType, g, p, s, u, !0, c), s += u);
						for (let t = 0; t < l.length; t++) {
							let n = f[r] - f[r - 1];
							r++, m ? (l[t] = Er(g, o, n, !0), o += n * 2) : (l[t] = Tr(e.vertexBufferType, g, p, s, n, !0, c), s += n);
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
function Tr(e, t, n, r, i, a, o) {
	return e === Cr.MORTON ? Or(t, n, r, i, a, o) : Dr(t, n, r, i, a);
}
function Er(e, t, n, r) {
	let i = Array(r ? n + 1 : n);
	for (let r = 0; r < n * 2; r += 2) {
		let n = e[t + r], a = e[t + r + 1];
		i[r / 2] = new Z(n, a);
	}
	return r && (i[i.length - 1] = i[0]), i;
}
function Dr(e, t, n, r, i) {
	let a = Array(i ? r + 1 : r);
	for (let i = 0; i < r * 2; i += 2) {
		let r = t[n + i / 2] * 2, o = e[r], s = e[r + 1];
		a[i / 2] = new Z(o, s);
	}
	return i && (a[a.length - 1] = a[0]), a;
}
function Or(e, t, n, r, i, a) {
	let o = Array(i ? r + 1 : r);
	for (let i = 0; i < r; i++) {
		let r = yr(e[t[n + i]], a.numBits, a.coordinateShift);
		o[i] = new Z(r.x, r.y);
	}
	return i && (o[o.length - 1] = o[0]), o;
}
// node_modules/@maplibre/mlt/dist/vector/geometry/geometryVector.js
var kr = class {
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
		return wr(this);
	}
	get mortonSettings() {
		return this._mortonSettings;
	}
};
// node_modules/@maplibre/mlt/dist/vector/geometry/constGeometryVector.js
function Ar(e, t, n, r, i) {
	return new Mr(e, t, Cr.VEC_2, n, r, i);
}
function jr(e, t, n, r, i, a) {
	return new Mr(e, t, Cr.MORTON, n, r, i, a);
}
var Mr = class extends kr {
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
		return this._geometryType === xr.POLYGON || this._geometryType === xr.MULTIPOLYGON;
	}
	containsSingleGeometryType() {
		return !0;
	}
};
// node_modules/@maplibre/mlt/dist/vector/geometry/flatGeometryVector.js
function Nr(e, t, n, r) {
	return new Fr(Cr.VEC_2, e, t, n, r);
}
function Pr(e, t, n, r, i) {
	return new Fr(Cr.MORTON, e, t, n, r, i);
}
var Fr = class extends kr {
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
		for (let e = 0; e < this.numGeometries; e++) if (this.geometryType(e) === xr.POLYGON || this.geometryType(e) === xr.MULTIPOLYGON) return !0;
		return !1;
	}
	containsSingleGeometryType() {
		return !1;
	}
}, Ir = class {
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
		return Nr(e, this._topologyVector, void 0, this._vertexBuffer).getGeometries();
	}
	[Symbol.iterator]() {
		return null;
	}
};
// node_modules/@maplibre/mlt/dist/vector/geometry/constGpuVector.js
function Lr(e, t, n, r, i, a) {
	return new Rr(e, t, n, r, i, a);
}
var Rr = class extends Ir {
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
function zr(e, t, n, r, i) {
	return new Br(e, t, n, r, i);
}
var Br = class extends Ir {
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
function Vr(e, t, n, r, i) {
	let a = J(e, n), o = mr(a, r, e, n), s, c, l, u;
	if (o === Y.CONST) {
		let o = $n(e, n, a), d, f, p, m;
		for (let r = 0; r < t - 1; r++) {
			let t = J(e, n);
			switch (t.physicalStreamType) {
				case G.LENGTH:
					switch (t.logicalStreamType.lengthType) {
						case q.GEOMETRIES:
							d = Yn(e, n, t);
							break;
						case q.PARTS:
							f = Yn(e, n, t);
							break;
						case q.RINGS:
							p = Yn(e, n, t);
							break;
						case q.TRIANGLES: m = Yn(e, n, t);
					}
					break;
				case G.OFFSET:
					switch (t.logicalStreamType.offsetType) {
						case wn.VERTEX:
							s = X(e, n, t);
							break;
						case wn.INDEX: u = X(e, n, t);
					}
					break;
				case G.DATA: if (K.VERTEX === t.logicalStreamType.dictionaryType) c = Jn(e, n, t, i);
				else {
					let r = t;
					l = {
						numBits: r.numBits,
						coordinateShift: r.coordinateShift
					}, c = X(e, n, t, i);
				}
			}
		}
		return u ? d !== void 0 || f !== void 0 ? Lr(r, o, m, u, c, {
			geometryOffsets: d,
			partOffsets: f,
			ringOffsets: p
		}) : Lr(r, o, m, u, c) : l === void 0 ? Ar(r, o, {
			geometryOffsets: d,
			partOffsets: f,
			ringOffsets: p
		}, s, c) : jr(r, o, {
			geometryOffsets: d,
			partOffsets: f,
			ringOffsets: p
		}, s, c, l);
	}
	let d = X(e, n, a), f, p, m, h;
	for (let r = 0; r < t - 1; r++) {
		let t = J(e, n);
		switch (t.physicalStreamType) {
			case G.LENGTH:
				switch (t.logicalStreamType.lengthType) {
					case q.GEOMETRIES:
						f = X(e, n, t);
						break;
					case q.PARTS:
						p = X(e, n, t);
						break;
					case q.RINGS:
						m = X(e, n, t);
						break;
					case q.TRIANGLES: h = Yn(e, n, t);
				}
				break;
			case G.OFFSET:
				switch (t.logicalStreamType.offsetType) {
					case wn.VERTEX:
						s = X(e, n, t);
						break;
					case wn.INDEX: u = X(e, n, t);
				}
				break;
			case G.DATA: if (K.VERTEX === t.logicalStreamType.dictionaryType) c = Jn(e, n, t, i);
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
	return f ? (g = Hr(d, f, 2), p && m ? (_ = Ur(d, g, p, !1), v = Gr(d, g, _, m)) : p && (_ = Wr(d, g, p))) : p && m ? (_ = Hr(d, p, 1), v = Ur(d, _, m, !0)) : p && (_ = Hr(d, p, 0)), u && !_ ? zr(d, h, u, c) : u ? zr(d, h, u, c, {
		geometryOffsets: g,
		partOffsets: _,
		ringOffsets: v
	}) : l === void 0 ? Nr(d, {
		geometryOffsets: g,
		partOffsets: _,
		ringOffsets: v
	}, s, c) : Pr(d, {
		geometryOffsets: g,
		partOffsets: _,
		ringOffsets: v
	}, s, c, l);
}
function Hr(e, t, n) {
	let r = new Uint32Array(e.length + 1), i = 0;
	r[0] = i;
	let a = 0;
	for (let o = 0; o < e.length; o++) i = r[o + 1] = i + (e[o] > n ? t[a++] : 1);
	return r;
}
function Ur(e, t, n, r) {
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
function Wr(e, t, n) {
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
function Gr(e, t, n, r) {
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
var Kr = class extends je {
	constructor(e, t, n) {
		super(e, t.getBuffer(), n), this.dataVector = t;
	}
	getValueFromBuffer(e) {
		return this.dataVector.get(e);
	}
}, qr = class extends Me {
	getValueFromBuffer(e) {
		return this.dataBuffer[e];
	}
}, Jr = class extends je {
	constructor(e, t, n, r) {
		super(e, r ? BigInt64Array.of(t) : BigUint64Array.of(t), n);
	}
	getValueFromBuffer(e) {
		return this.dataBuffer[0];
	}
}, Yr = class extends je {
	constructor(e, t, n, r) {
		super(e, n, r), this.offsetBuffer = t;
	}
}, Xr = class extends Yr {
	constructor(e, t, n, r) {
		super(e, t, n, r ?? t.length - 1);
	}
	getValueFromBuffer(e) {
		let t = this.offsetBuffer[e], n = this.offsetBuffer[e + 1];
		return Kn(this.dataBuffer, t, n);
	}
}, Zr = class extends Yr {
	constructor(e, t, n, r, i) {
		super(e, n, r, i ?? t.length), this.indexBuffer = t, this.indexBuffer = t;
	}
	getValueFromBuffer(e) {
		let t = this.indexBuffer[e], n = this.offsetBuffer[t], r = this.offsetBuffer[t + 1];
		return Kn(this.dataBuffer, n, r);
	}
};
// node_modules/@maplibre/mlt/dist/decoding/fsstDecoder.js
function Qr(e, t) {
	let n = 0;
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		i === 255 ? (n++, r++) : n += e[i];
	}
	return n;
}
function $r(e, t, n) {
	let r = new Uint32Array(t.length);
	for (let e = 1; e < t.length; e++) r[e] = r[e - 1] + t[e - 1];
	let i = new Uint8Array(Qr(t, n)), a = 0;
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
var ei = class extends Yr {
	constructor(e, t, n, r, i, a, o, s) {
		super(e, n, r, o ?? t.length), this.indexBuffer = t, this.symbolOffsetBuffer = i, this.symbolTableBuffer = a, this.sharedDictionaryCache = s;
	}
	getValueFromBuffer(e) {
		this.decodedDictionary ?? (this.decodedDictionary = this.sharedDictionaryCache?.decodedDictionary, this.decodedDictionary ?? (this.decodedDictionary = this.decodeDictionary(), this.sharedDictionaryCache && (this.sharedDictionaryCache.decodedDictionary = this.decodedDictionary)));
		let t = this.indexBuffer[e], n = this.offsetBuffer[t], r = this.offsetBuffer[t + 1];
		return Kn(this.decodedDictionary, n, r);
	}
	decodeDictionary() {
		return this.symbolLengthBuffer ??= this.offsetToLengthBuffer(this.symbolOffsetBuffer), $r(this.symbolTableBuffer, this.symbolLengthBuffer, this.dataBuffer);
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
function ti(e, t, n, r, i) {
	let a, o, s, c, l, u = i, d, f;
	for (let e = 0; e < r; e++) {
		let e = J(t, n);
		switch (e.physicalStreamType) {
			case G.PRESENT: {
				let r = new Pn(Rn(t, e.numValues, e.byteLength, n), e.numValues);
				u = i ?? r;
				break;
			}
			case G.OFFSET:
				o = X(t, n, e, void 0, u);
				break;
			case G.LENGTH: {
				let r = Yn(t, n, e);
				q.DICTIONARY === e.logicalStreamType.lengthType ? a = r : q.SYMBOL === e.logicalStreamType.lengthType ? c = r : d = r;
				break;
			}
			case G.DATA: {
				let r = t.subarray(n.get(), n.get() + e.byteLength);
				n.add(e.byteLength);
				let i = e.logicalStreamType.dictionaryType;
				K.FSST === i ? l = r : K.SINGLE === i || K.SHARED === i ? s = r : K.NONE === i && (f = r);
				break;
			}
		}
	}
	return ni(e, l, o, a, s, c, u) ?? ri(e, s, o, a, u) ?? ii(e, d, f, o, u);
}
function ni(e, t, n, r, i, a, o) {
	if (t) {
		if (!n || !r || !i || !a) throw Error(`Incomplete FSST dictionary string column "${e}"`);
		return new ei(e, n, r, i, a, t, o);
	}
}
function ri(e, t, n, r, i) {
	if (t) {
		if (!n || !r) throw Error(`Incomplete dictionary string column "${e}"`);
		return i ? new Zr(e, n, r, t, i) : new Zr(e, n, r, t);
	}
}
function ii(e, t, n, r, i) {
	if (t && n) {
		if (r) return i ? new Zr(e, r, t, n, i) : new Zr(e, r, t, n);
		if (i && i.size() !== t.length - 1) {
			let r = new Uint32Array(i.size()), a = 0;
			for (let e = 0; e < i.size(); e++) i.get(e) ? r[e] = a++ : r[e] = 0;
			return new Zr(e, r, t, n, i);
		}
		return i ? new Xr(e, t, n, i) : new Xr(e, t, n);
	}
}
function ai(e, t, n, r) {
	let i, a, o, s, c = !1;
	for (; !c;) {
		let n = J(e, t);
		switch (n.physicalStreamType) {
			case G.LENGTH:
				q.DICTIONARY === n.logicalStreamType.lengthType ? i = Yn(e, t, n) : o = Yn(e, t, n);
				break;
			case G.DATA: K.SINGLE === n.logicalStreamType.dictionaryType || K.SHARED === n.logicalStreamType.dictionaryType ? (a = e.subarray(t.get(), t.get() + n.byteLength), c = !0) : s = e.subarray(t.get(), t.get() + n.byteLength), t.add(n.byteLength);
		}
	}
	if (n.type !== "complexType") throw Error(`Shared dictionary column ${n.name} must be a complex (struct) column.`);
	if (!i || !a) throw Error(`Incomplete shared dictionary for column "${n.name}"`);
	let l = n.complexType.children, u = [], d = s ? {} : void 0, f = 0;
	for (let c of l) {
		let l = H(e, t, 1)[0];
		if (l === 0) continue;
		let p = c.name ? `${n.name}${c.name}` : n.name;
		if (r && !r.has(p)) {
			Ln(l, e, t);
			continue;
		}
		if (c.type !== "scalarField" || c.scalarField.physicalType !== z.STRING) throw Error("Currently only scalar string fields are implemented for a struct.");
		if (l > 1 && !c.nullable || l === 1 && c.nullable) throw Error(`The number of streams for the child field ${c.name} does not match its nullability. nullibilty: ${c.nullable}, numStreams: ${l}`);
		let m;
		if (c.nullable) {
			let n = J(e, t);
			m = new Pn(Rn(e, n.numValues, n.byteLength, t), n.numValues);
		}
		let h = X(e, t, J(e, t), void 0, m);
		if (s) {
			if (!o) throw Error(`Incomplete shared FSST dictionary for column "${p}"`);
			u[f++] = new ei(p, h, i, a, o, s, m, d);
		} else u[f++] = new Zr(p, h, i, a, m);
	}
	return u;
}
// node_modules/@maplibre/mlt/dist/vector/flat/objectFlatVector.js
var oi = class extends je {
	constructor(e, t, n) {
		super(e, /* @__PURE__ */ new Uint8Array(), n ?? t.length), this.values = t;
	}
	getValueFromBuffer(e) {
		return this.values[e];
	}
}, si;
(function(e) {
	e[e.STRING = 1] = "STRING", e[e.INT32 = 2] = "INT32", e[e.UINT32 = 4] = "UINT32", e[e.INT64 = 8] = "INT64", e[e.UINT64 = 16] = "UINT64", e[e.FLOAT = 32] = "FLOAT", e[e.DOUBLE = 64] = "DOUBLE", e[e.PRESENCE = 128] = "PRESENCE";
})(si ||= {});
// node_modules/@maplibre/mlt/dist/metadata/tile/mapControlValue.js
var ci;
(function(e) {
	e[e.FALSE = 0] = "FALSE", e[e.TRUE = 1] = "TRUE", e[e.START_MAP = 2] = "START_MAP", e[e.START_LIST = 3] = "START_LIST", e[e.COUNT = 4] = "COUNT";
})(ci ||= {});
// node_modules/@maplibre/mlt/dist/decoding/mapPropertyDecoder.js
function li(e, t, n, r) {
	let i = ui(n);
	if (r === 0) return i.map((e) => new oi(e, []));
	let a = di(e, t, r), o = (a.presentStream ? a.presentCount : a.lengthStream.length) / i.length, s = [], c = 0, l = 0;
	for (let e = 0; e < i.length; e++) {
		let t = gi(a, e, o, c, l);
		s.push(new oi(i[e], t.value, t.nullabilityBuffer)), c = t.countsEnd, l = t.valuesEnd;
	}
	return s;
}
function ui(e) {
	let t = e.type === "complexType" ? e.complexType.children : void 0;
	return !t || t.length === 0 ? [e.name] : t.map((t) => e.name + (t.name ?? ""));
}
function di(e, t, n) {
	let r = e[t.get()];
	t.add(1);
	let i = X(e, t, J(e, t)), a = n - 1, o = [];
	r & si.STRING && (a -= fi(e, t, o)), a -= pi(e, t, r, o), a -= mi(e, t, r, o);
	let s, c = 0;
	if (r & si.PRESENCE) {
		let n = hi(e, t);
		s = n.value, c = n.count, a--;
	}
	let l = /* @__PURE__ */ new Uint32Array();
	if (a > 0 && (l = X(e, t, J(e, t)), a--), a !== 0) throw Error(`Unexpected number of remaining streams while decoding map column: ${a}`);
	return {
		lengthStream: i,
		dictionary: o,
		presentStream: s,
		presentCount: c,
		flattenedValues: l
	};
}
function fi(e, t, n) {
	let r = e[t.get()];
	t.add(1);
	let i = ti("", e, t, r);
	if (i) for (let e = 0; e < i.size; e++) n.push(i.getValue(e));
	return r;
}
function pi(e, t, n, r) {
	let i = 0;
	return n & si.INT32 ? (Si(r, Jn(e, t, J(e, t))), i++) : n & si.INT64 && (Si(r, nr(e, t, J(e, t))), i++), n & si.UINT32 ? (Si(r, X(e, t, J(e, t))), i++) : n & si.UINT64 && (Si(r, rr(e, t, J(e, t))), i++), i;
}
function mi(e, t, n, r) {
	let i = 0;
	return n & si.FLOAT && (Si(r, Bn(e, t, J(e, t).numValues)), i++), n & si.DOUBLE && (Si(r, Vn(e, t, J(e, t).numValues)), i++), i;
}
function hi(e, t) {
	let n = J(e, t);
	if (n.physicalStreamType !== G.PRESENT) throw Error(`Expected PRESENT stream for map column but found: ${n.physicalStreamType}`);
	let r = n.numValues, i = t.get(), a = new Pn(Rn(e, r, n.byteLength, t), r);
	return t.set(i + n.byteLength), {
		value: a,
		count: r
	};
}
function gi(e, t, n, r, i) {
	let { lengthStream: a, flattenedValues: o, presentStream: s, dictionary: c } = e, l = t * n, u = n, d;
	if (s) {
		d = new Pn(new Uint8Array(Math.ceil(n / 8)), n), u = 0;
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
		let n = _i(o, h, t, c);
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
function _i(e, t, n, r) {
	return n - t === 1 || e[t] === ci.START_LIST ? yi(e, t, n, r) : vi(e, t, n, r);
}
function vi(e, t, n, r) {
	let i = Object.create(null), a = t;
	for (; a < n;) {
		let t = xi(e[a++], r);
		if (typeof t != "string") throw Error(`Map key dictionary index does not resolve to a string: ${t}`);
		let o = yi(e, a, n, r);
		i[t] = o.value, a = o.nextIndex;
	}
	return {
		value: i,
		nextIndex: a
	};
}
function yi(e, t, n, r) {
	if (t >= n) throw Error("Unexpected end of map value stream");
	let i = e[t];
	if (i === ci.FALSE) return {
		value: !1,
		nextIndex: t + 1
	};
	if (i === ci.TRUE) return {
		value: !0,
		nextIndex: t + 1
	};
	if (i === ci.START_MAP) {
		let i = bi(e, t, n);
		return {
			value: vi(e, t + 2, i, r).value,
			nextIndex: i
		};
	}
	if (i === ci.START_LIST) {
		let i = bi(e, t, n), a = [], o = t + 2;
		for (; o < i;) {
			let t = yi(e, o, i, r);
			a.push(t.value), o = t.nextIndex;
		}
		return {
			value: a,
			nextIndex: i
		};
	}
	return {
		value: xi(i, r),
		nextIndex: t + 1
	};
}
function bi(e, t, n) {
	if (t + 1 >= n) throw Error("Missing length for nested map/list payload");
	let r = e[t + 1];
	if (r < 2) throw Error(`Invalid nested payload length: ${r}`);
	let i = t + r;
	if (i > n) throw Error("Nested payload exceeds containing payload bounds");
	return i;
}
function xi(e, t) {
	let n = e - ci.COUNT;
	if (n < 0 || n >= t.length) throw Error(`Scalar dictionary index out of range: ${e}`);
	return t[n];
}
function Si(e, t) {
	for (let n of t) e.push(n);
}
// node_modules/@maplibre/mlt/dist/decoding/propertyDecoder.js
function Ci(e, t, n, r, i, a) {
	return n.type === "scalarType" ? a && !a.has(n.name) ? (Ln(r, e, t), null) : wi(r, e, t, i, n.scalarType, n) : n.complexType?.physicalType === Be.MAP ? li(e, t, n, r) : r === 0 ? null : ai(e, t, n, a);
}
function wi(e, t, n, r, i, a) {
	let o;
	if (e === 0) return null;
	if (a.nullable) {
		let e = J(t, n), r = e.numValues, i = n.get(), a = Rn(t, r, e.byteLength, n);
		n.set(i + e.byteLength), o = new Pn(a, e.numValues);
	}
	let s = o ?? r;
	switch (i.physicalType) {
		case z.UINT_32:
		case z.INT_32: return ki(t, n, a, i, s);
		case z.STRING: {
			let r = a.nullable ? e - 1 : e;
			return ti(a.name, t, n, r, o) ?? null;
		}
		case z.BOOLEAN: return Ti(t, n, a, r, s);
		case z.UINT_64:
		case z.INT_64: return Oi(t, n, a, s, i);
		case z.FLOAT: return Ei(t, n, a, s);
		case z.DOUBLE: return Di(t, n, a, s);
		default: throw Error(`The specified data type for the field is currently not supported: ${i}`);
	}
}
function Ti(e, t, n, r, i) {
	let a = J(e, t), o = a.numValues, s = t.get(), c = Ai(i) ? i : void 0, l = Rn(e, o, a.byteLength, t, c);
	t.set(s + a.byteLength);
	let u = new Pn(l, o);
	return new Kr(n.name, u, i);
}
function Ei(e, t, n, r) {
	let i = J(e, t), a = Ai(r) ? r : void 0, o = Bn(e, t, i.numValues, a);
	return new qr(n.name, o, r);
}
function Di(e, t, n, r) {
	let i = J(e, t), a = Ai(r) ? r : void 0, o = Vn(e, t, i.numValues, a);
	return new Pe(n.name, o, r);
}
function Oi(e, t, n, r, i) {
	let a = J(e, t), o = mr(a, r, e, t, "int64"), s = i.physicalType === z.INT_64;
	if (o === Y.FLAT) {
		let i = Ai(r) ? r : void 0, o = s ? nr(e, t, a, i) : rr(e, t, a, i);
		return new _r(n.name, o, r);
	}
	if (o === Y.SEQUENCE) {
		let r = tr(e, t, a);
		return new vr(n.name, r[0], r[1], a.numRleValues, s);
	}
	let c = s ? or(e, t, a) : sr(e, t, a);
	return new Jr(n.name, c, r, s);
}
function ki(e, t, n, r, i) {
	let a = J(e, t), o = mr(a, i, e, t), s = r.physicalType === z.INT_32;
	if (o === Y.FLAT) {
		let r = Ai(i) ? i : void 0, o = s ? Jn(e, t, a, void 0, r) : X(e, t, a, void 0, r);
		return new Ne(n.name, o, i);
	}
	if (o === Y.SEQUENCE) {
		let r = er(e, t, a);
		return new Ie(n.name, r[0], r[1], a.numRleValues, s);
	}
	let c = s ? Qn(e, t, a) : $n(e, t, a);
	return new Le(n.name, c, i, s);
}
function Ai(e) {
	return e instanceof Pn;
}
// node_modules/@maplibre/mlt/dist/metadata/tileset/typeMap.js
var Q = {
	ID: 0,
	ID_NULLABLE: 1,
	ID_LONG: 2,
	GEOMETRY: 4,
	SCALAR_BASE: 10,
	STRUCT: 30,
	MAP: 31
};
function ji(e) {
	switch (e) {
		case Q.ID:
		case Q.ID | Q.ID_NULLABLE:
		case Q.ID | Q.ID_LONG:
		case Q.ID | Q.ID_LONG | Q.ID_NULLABLE: return {
			nullable: (e & Q.ID_NULLABLE) !== 0,
			columnScope: ze.FEATURE,
			type: "scalarType",
			scalarType: {
				longID: (e & Q.ID_LONG) !== 0,
				type: "logicalType",
				logicalType: Ve.ID
			}
		};
		case Q.GEOMETRY: return {
			nullable: !1,
			columnScope: ze.FEATURE,
			type: "complexType",
			complexType: {
				type: "physicalType",
				physicalType: Be.GEOMETRY,
				children: []
			}
		};
		case Q.STRUCT: return {
			nullable: !1,
			columnScope: ze.FEATURE,
			type: "complexType",
			complexType: {
				type: "physicalType",
				physicalType: Be.STRUCT,
				children: []
			}
		};
		case Q.MAP: return {
			nullable: !0,
			columnScope: ze.FEATURE,
			type: "complexType",
			complexType: {
				type: "physicalType",
				physicalType: Be.MAP,
				children: []
			}
		};
		default: return Li(e);
	}
}
function Mi(e) {
	return e >= Q.SCALAR_BASE;
}
function Ni(e) {
	return e === Q.STRUCT || e === Q.MAP;
}
function Pi(e) {
	if (e.type === "scalarType") {
		let t = e.scalarType;
		if (t.type === "physicalType") switch (t.physicalType) {
			case z.BOOLEAN:
			case z.INT_8:
			case z.UINT_8:
			case z.INT_32:
			case z.UINT_32:
			case z.INT_64:
			case z.UINT_64:
			case z.FLOAT:
			case z.DOUBLE: return !1;
			case z.STRING: return !0;
			default: return !1;
		}
		if (t.type === "logicalType") return !1;
	} else if (e.type === "complexType") {
		let t = e.complexType;
		if (t.type === "physicalType") switch (t.physicalType) {
			case Be.GEOMETRY:
			case Be.STRUCT:
			case Be.MAP: return !0;
			default: return !1;
		}
	}
	return console.warn("Unexpected column type in hasStreamCount", e), !1;
}
function Fi(e) {
	return e.type === "scalarType" && e.scalarType?.type === "logicalType" && e.scalarType.logicalType === Ve.ID;
}
function Ii(e) {
	return e.type === "complexType" && e.complexType?.type === "physicalType" && e.complexType.physicalType === Be.GEOMETRY;
}
function Li(e) {
	let t;
	switch (e) {
		case 10:
		case 11:
			t = z.BOOLEAN;
			break;
		case 12:
		case 13:
			t = z.INT_8;
			break;
		case 14:
		case 15:
			t = z.UINT_8;
			break;
		case 16:
		case 17:
			t = z.INT_32;
			break;
		case 18:
		case 19:
			t = z.UINT_32;
			break;
		case 20:
		case 21:
			t = z.INT_64;
			break;
		case 22:
		case 23:
			t = z.UINT_64;
			break;
		case 24:
		case 25:
			t = z.FLOAT;
			break;
		case 26:
		case 27:
			t = z.DOUBLE;
			break;
		case 28:
		case 29:
			t = z.STRING;
			break;
		default: return null;
	}
	return {
		nullable: !!(e & 1),
		columnScope: ze.FEATURE,
		type: "scalarType",
		scalarType: {
			longID: !1,
			type: "physicalType",
			physicalType: t
		}
	};
}
// node_modules/@maplibre/mlt/dist/metadata/tileset/embeddedTilesetMetadataDecoder.js
var Ri = new TextDecoder("utf-8", { ignoreBOM: !0 }), zi = "0-3(ID), 4(GEOMETRY), 10-29(scalars), 30(STRUCT), 31(MAP)", Bi = "10-29(scalars), 30(STRUCT), 31(MAP)";
function Vi(e, t) {
	let n = H(e, t, 1)[0];
	if (n === 0) return "";
	let r = t.get(), i = r + n, a = e.subarray(r, i);
	return t.add(n), Ri.decode(a);
}
function Hi(e) {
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
function Ui(e, t) {
	let n = H(e, t, 1)[0] >>> 0, r = n >= Q.SCALAR_BASE ? ji(n) : null;
	if (!r) throw Error(`Unsupported field type code ${n}. Supported: ${Bi}`);
	let i = {
		...r,
		name: Vi(e, t)
	};
	if (i.type === "complexType" && Ni(n)) {
		let n = i.complexType, r = H(e, t, 1)[0] >>> 0;
		n.children = Array(r);
		for (let i = 0; i < r; i++) n.children[i] = Ui(e, t);
	}
	return Hi(i);
}
function Wi(e, t) {
	let n = H(e, t, 1)[0] >>> 0, r = ji(n);
	if (!r) throw Error(`Unsupported column type code ${n}. Supported: ${zi}`);
	let i;
	if (Mi(n)) i = Vi(e, t);
	else if (n < Q.GEOMETRY) i = "id";
	else if (n === Q.GEOMETRY) i = "geometry";
	else throw Error(`Unsupported column type code ${n}. Supported: ${zi}`);
	let a = {
		...r,
		name: i
	};
	if (a.type === "complexType" && Ni(n)) {
		let n = H(e, t, 1)[0] >>> 0, r = a.complexType;
		r.children = Array(n);
		for (let i = 0; i < n; i++) r.children[i] = Ui(e, t);
	}
	return a;
}
function Gi(e, t) {
	let n = {};
	n.featureTables = [];
	let r = {};
	if (r.name = Vi(e, t), r.name.length === 0) throw Error("Missing layer name");
	let i = H(e, t, 1)[0] >>> 0, a = H(e, t, 1)[0] >>> 0;
	r.columns = Array(a);
	for (let n = 0; n < a; n++) r.columns[n] = Wi(e, t);
	return n.featureTables.push(r), [n, i];
}
// node_modules/@maplibre/mlt/dist/mltDecoder.js
function Ki(e, t, n = !0) {
	let r = new He(0), i = [];
	for (; r.get() < e.length;) {
		let a = H(e, r, 1)[0] >>> 0, o = r.get() + a;
		if (o > e.length) throw Error(`Block overruns tile: ${o} > ${e.length}`);
		let s = H(e, r, 1)[0] >>> 0;
		if (s !== 1 && s !== 2) {
			r.set(o);
			continue;
		}
		let [c, l] = Gi(e, r), u = c.featureTables[0], d = null, f = null, p = [], m = 0;
		for (let i of u.columns) {
			let a = i.name;
			if (Fi(i)) {
				let t = null;
				if (i.nullable) {
					let n = J(e, r), i = r.get(), a = Rn(e, n.numValues, n.byteLength, r);
					r.set(i + n.byteLength), t = new Pn(a, n.numValues);
				}
				let o = J(e, r);
				m = t ? t.size() : o.decompressedCount, d = qi(e, i, r, a, o, t ?? m, n);
			} else if (Ii(i)) {
				let n = H(e, r, 1)[0];
				if (m === 0) {
					let t = r.get();
					m = J(e, r).decompressedCount, r.set(t);
				}
				t && (t.scale = t.extent / l), f = Vr(e, n, r, m, t);
			} else {
				let t = Pi(i) ? H(e, r, 1)[0] : 1;
				if (t === 0) continue;
				let n = Ci(e, r, i, t, m, void 0);
				if (n) {
					if (Array.isArray(n)) for (let e of n) p.push(e);
					else p.push(n);
				}
			}
		}
		let h = new Re(u.name, f, d, p, l);
		i.push(h), r.set(o);
	}
	return i;
}
function qi(e, t, n, r, i, a, o = !1) {
	let s = t.scalarType?.longID ? z.UINT_64 : z.UINT_32, c = typeof a == "number" ? void 0 : a, l = mr(i, a, e, n, s === z.UINT_64 ? "int64" : "int32");
	if (s === z.UINT_32) switch (l) {
		case Y.FLAT: return new Ne(r, X(e, n, i, void 0, c), a);
		case Y.SEQUENCE: {
			let t = er(e, n, i);
			return new Ie(r, t[0], t[1], i.numRleValues, !1);
		}
		case Y.CONST: return new Le(r, $n(e, n, i), a, !1);
	}
	switch (l) {
		case Y.FLAT: return o ? new Pe(r, ir(e, n, i, c), a) : new _r(r, rr(e, n, i, c), a);
		case Y.SEQUENCE: {
			let t = tr(e, n, i);
			return new vr(r, t[0], t[1], i.numRleValues, !1);
		}
		case Y.CONST: return new Jr(r, sr(e, n, i), a, !1);
	}
	throw Error("Vector type not supported for id column.");
}
new TextEncoder();
// node_modules/@maplibre/mlt/dist/encoding/fastPforEncoder.js
var Ji = Je(Ge);
Ji / 32 * 4, 3 * Ji / 256 + Ji | 0, BigInt(2 ** 53 - 1);
// node_modules/@mapbox/vector-tile/index.js
var Yi = class {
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
			if (a--, i === 1) o += e.readSVarint(), s += e.readSVarint(), r && n.push(r), r = [new Z(o, s)];
			else if (i === 2) o += e.readSVarint(), s += e.readSVarint(), r && r.push(new Z(o, s));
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
			let e = Xi(o), t = [];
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
Yi.types = [
	"Unknown",
	"Point",
	"LineString",
	"Polygon"
];
function Xi(e) {
	let t = e.length;
	if (t <= 1) return [e];
	let n = [], r, i;
	for (let a = 0; a < t; a++) {
		let t = Zi(e[a]);
		t !== 0 && (i === void 0 && (i = t < 0), i === t < 0 ? (r && n.push(r), r = [e[a]]) : r && r.push(e[a]));
	}
	return r && n.push(r), n;
}
function Zi(e) {
	let t = 0;
	for (let n = 0, r = e.length, i = r - 1, a, o; n < r; i = n++) a = e[n], o = e[i], t += (o.x - a.x) * (a.y + o.y);
	return t;
}
var Qi = class {
	constructor(e, t) {
		for (this.version = 1, this.name = "", this.extent = 4096, this.length = 0, this._pbf = e, this._keys = [], this._values = [], this._features = [], t === void 0 && (t = e.length); e.pos < t;) {
			let t = e.readVarint();
			t === 10 ? this.name = e.readString() : t === 18 ? (this._features.push(e.pos), e.skip(t)) : t === 26 ? this._keys.push(e.readString()) : t === 34 ? this._values.push($i(e)) : t === 40 ? this.extent = e.readVarint() : t === 120 ? this.version = e.readVarint() : e.skip(t);
		}
		this.length = this._features.length;
	}
	feature(e) {
		if (e < 0 || e >= this._features.length) throw Error("feature index out of bounds");
		this._pbf.pos = this._features[e];
		let t = this._pbf.readVarint() + this._pbf.pos;
		return new Yi(this._pbf, t, this.extent, this._keys, this._values);
	}
};
function $i(e) {
	let t = null, n = e.readVarint() + e.pos;
	for (; e.pos < n;) {
		let n = e.readVarint();
		t = n === 10 ? e.readString() : n === 21 ? e.readFloat() : n === 25 ? e.readDouble() : n === 32 ? e.readVarint(!0) : n === 40 ? e.readVarint() : n === 48 ? e.readSVarint() : n === 56 ? e.readBoolean() : (e.skip(n), null);
	}
	if (t == null) throw Error("unknown feature value");
	return t;
}
var ea = class {
	constructor(e, t = e.length) {
		let n = Object.create(null);
		for (; e.pos < t;) {
			let t = e.readVarint();
			if (t === 26) {
				let t = new Qi(e, e.readVarint() + e.pos);
				t.length && (n[t.name] = t);
			} else e.skip(t);
		}
		this.layers = n;
	}
}, ta = 4294967296, na = 1 / ta, ra = 12, ia = 32, aa = new TextDecoder(), oa = 0, sa = 1, ca = 2, la = 5, ua = class {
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
		let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * ta;
		return this.pos += 8, e;
	}
	readSFixed64() {
		let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * ta;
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
		return i = t[this.pos++], r |= (i & 127) << 7, i < 128 || (i = t[this.pos++], r |= (i & 127) << 14, i < 128) || (i = t[this.pos++], r |= (i & 127) << 21, i < 128) ? r : (i = t[this.pos], r |= (i & 15) << 28, fa(r, e, this));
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
		return this.pos = e, e - t >= (this.buf[t] < 128 ? ra : ia) ? aa.decode(this.buf.subarray(t, e)) : Da(this.buf, t, e);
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
		return this.type === ca ? this.readVarint() + this.pos : this.pos + 1;
	}
	nextField(e = this.length) {
		if (this.pos === this._valueStart && this.skip(this.type), this.pos >= e) return 0;
		let t = this.readVarint();
		return this.type = t & 7, this._valueStart = this.pos, t >>> 3;
	}
	skip(e) {
		let t = e & 7;
		if (t === oa) for (; this.buf[this.pos++] > 127;);
		else if (t === ca) this.pos = this.readVarint() + this.pos;
		else if (t === la) this.pos += 4;
		else if (t === sa) this.pos += 8;
		else throw Error(`Unimplemented type: ${t}`);
	}
}, da = class {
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
		this.realloc(8), this.dataView.setInt32(this.pos, e & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(e * na), !0), this.pos += 8;
	}
	writeSFixed64(e) {
		this.realloc(8), this.dataView.setInt32(this.pos, e & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(e * na), !0), this.pos += 8;
	}
	writeVarint(e) {
		if (e = +e || 0, e >= 0 && e < 128) this.pos >= this.length && this.realloc(1), this.buf[this.pos++] = e;
		else if (e > 0xfffffff || e < 0) ma(e, this);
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
		this.pos = Oa(this.buf, e, this.pos);
		let n = this.pos - t;
		n >= 128 && _a(t, n, this), this.pos = t - 1, this.writeVarint(n), this.pos += n;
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
		r >= 128 && _a(n, r, this), this.pos = n - 1, this.writeVarint(r), this.pos += r;
	}
	writeMessage(e, t, n) {
		this.writeTag(e, ca), this.writeRawMessage(t, n);
	}
	writePackedVarint(e, t) {
		t.length && this.writeMessage(e, va, t);
	}
	writePackedSVarint(e, t) {
		t.length && this.writeMessage(e, ya, t);
	}
	writePackedBoolean(e, t) {
		t.length && this.writeMessage(e, Sa, t);
	}
	writePackedFloat(e, t) {
		t.length && this.writeMessage(e, ba, t);
	}
	writePackedDouble(e, t) {
		t.length && this.writeMessage(e, xa, t);
	}
	writePackedFixed32(e, t) {
		t.length && this.writeMessage(e, Ca, t);
	}
	writePackedSFixed32(e, t) {
		t.length && this.writeMessage(e, wa, t);
	}
	writePackedFixed64(e, t) {
		t.length && this.writeMessage(e, Ta, t);
	}
	writePackedSFixed64(e, t) {
		t.length && this.writeMessage(e, Ea, t);
	}
	writeBytesField(e, t) {
		this.writeTag(e, ca), this.writeBytes(t);
	}
	writeFixed32Field(e, t) {
		this.writeTag(e, la), this.writeFixed32(t);
	}
	writeSFixed32Field(e, t) {
		this.writeTag(e, la), this.writeSFixed32(t);
	}
	writeFixed64Field(e, t) {
		this.writeTag(e, sa), this.writeFixed64(t);
	}
	writeSFixed64Field(e, t) {
		this.writeTag(e, sa), this.writeSFixed64(t);
	}
	writeVarintField(e, t) {
		this.writeTag(e, oa), this.writeVarint(t);
	}
	writeSVarintField(e, t) {
		this.writeTag(e, oa), this.writeSVarint(t);
	}
	writeStringField(e, t) {
		this.writeTag(e, ca), this.writeString(t);
	}
	writeFloatField(e, t) {
		this.writeTag(e, la), this.writeFloat(t);
	}
	writeDoubleField(e, t) {
		this.writeTag(e, sa), this.writeDouble(t);
	}
	writeBooleanField(e, t) {
		this.writeVarintField(e, +t);
	}
};
function fa(e, t, n) {
	let r = n.buf, i, a;
	if (a = r[n.pos++], i = (a & 112) >> 4, a < 128 || (a = r[n.pos++], i |= (a & 127) << 3, a < 128) || (a = r[n.pos++], i |= (a & 127) << 10, a < 128) || (a = r[n.pos++], i |= (a & 127) << 17, a < 128) || (a = r[n.pos++], i |= (a & 127) << 24, a < 128) || (a = r[n.pos++], i |= (a & 1) << 31, a < 128)) return pa(e, i, t);
	throw Error("Expected varint not more than 10 bytes");
}
function pa(e, t, n) {
	return n ? t * 4294967296 + (e >>> 0) : (t >>> 0) * 4294967296 + (e >>> 0);
}
function ma(e, t) {
	let n, r;
	if (e >= 0 ? (n = e % 4294967296 | 0, r = e / 4294967296 | 0) : (n = ~(-e % 4294967296), r = ~(-e / 4294967296), n ^ 0xffffffff ? n = n + 1 | 0 : (n = 0, r = r + 1 | 0)), e >= 0x10000000000000000 || e < -0x10000000000000000) throw Error("Given varint doesn't fit into 10 bytes");
	t.realloc(10), ha(n, r, t), ga(r, t);
}
function ha(e, t, n) {
	n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos] = e & 127;
}
function ga(e, t) {
	let n = (e & 7) << 4;
	t.buf[t.pos++] |= n | ((e >>>= 3) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127)))));
}
function _a(e, t, n) {
	let r = t <= 16383 ? 1 : t <= 2097151 ? 2 : t <= 0xfffffff ? 3 : 4;
	n.realloc(r), n.buf.copyWithin(e + r, e, n.pos);
}
function va(e, t) {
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
function ya(e, t) {
	for (let n = 0; n < e.length; n++) t.writeSVarint(e[n]);
}
function ba(e, t) {
	for (let n = 0; n < e.length; n++) t.writeFloat(e[n]);
}
function xa(e, t) {
	for (let n = 0; n < e.length; n++) t.writeDouble(e[n]);
}
function Sa(e, t) {
	for (let n = 0; n < e.length; n++) t.writeBoolean(e[n]);
}
function Ca(e, t) {
	for (let n = 0; n < e.length; n++) t.writeFixed32(e[n]);
}
function wa(e, t) {
	for (let n = 0; n < e.length; n++) t.writeSFixed32(e[n]);
}
function Ta(e, t) {
	for (let n = 0; n < e.length; n++) t.writeFixed64(e[n]);
}
function Ea(e, t) {
	for (let n = 0; n < e.length; n++) t.writeSFixed64(e[n]);
}
function Da(e, t, n) {
	let r = "";
	for (let i = t; i < n; i++) {
		let a = e[i];
		if (a > 127) {
			let r = e[i + 1] ^ 128, o = e[i + 2] ^ 128;
			if (a >= 194 && a < 224 && r < 64 && i + 1 < n) a = (a & 31) << 6 | r, i++;
			else if ((a & 240) == 224 && r < 64 && o < 64 && i + 2 < n && (a = (a & 15) << 12 | r << 6 | o) >= 2048 && (a < 55296 || a > 57343)) i += 2;
			else return aa.decode(e.subarray(t, n));
		}
		r += String.fromCharCode(a);
	}
	return r;
}
function Oa(e, t, n) {
	for (let r = 0; r < t.length; r++) {
		let i = t.charCodeAt(r);
		if (i >= 128) return ka(e, t, n, r);
		e[n++] = i;
	}
	return n;
}
function ka(e, t, n, r) {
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
var Aa = Math.PI / 180, ja = 180 / Math.PI, Ma = 2 * Math.PI, Na = [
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
], Pa = [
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
], Fa = (e) => Math.sin(Math.max(-90, Math.min(90, e)) * Aa), Ia = (e) => Math.asin(Math.max(-1, Math.min(1, e))) * ja, La = (e) => (e = (e | e << 8) & 0xff00ff, e = (e | e << 4) & 0xf0f0f0f, e = (e | e << 2) & 858993459, (e | e << 1) & 0x55555555), Ra = (e) => (e &= 0x55555555, e = (e | e >> 1) & 858993459, e = (e | e >> 2) & 0xf0f0f0f, e = (e | e >> 4) & 0xff00ff, (e | e >> 8) & 8191), za = 67108864;
function Ba(e, t) {
	let n = La(e & 8191) | La(t & 8191) << 1;
	return (La(e >>> 13) | La(t >>> 13) << 1) * za + n;
}
function Va(e, t = [0, 0]) {
	let n = e % za, r = Math.floor(e / za);
	return t[0] = Ra(n) | Ra(r) << 13, t[1] = Ra(n >>> 1) | Ra(r >>> 1) << 13, t;
}
function Ha(e, t, n = {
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
function Ua(e, t, n, r = [0, 0]) {
	let i = Na[e] - t - n, a = e >= 4 && e < 8, o, s;
	i < 1 && !a ? (o = i, s = 1 - o * o / 3) : i > 3 && !a ? (o = 4 - i, s = o * o / 3 - 1) : (o = 1, s = (2 - i) * 2 / 3);
	let c = Pa[e] * o + t - n;
	return c < 0 && (c += 8 * o), c >= 8 * o && (c -= 8 * o), r[0] = s, r[1] = o < 1e-15 ? 0 : Math.PI / 4 * c / o, r;
}
function Wa(e, t, n) {
	let r = e * Aa % Ma;
	return r < 0 && (r += Ma), Ha(Fa(t), r, n);
}
function Ga(e, t, n, r = [0, 0]) {
	Ua(e, t, n, r);
	let i = r[0], a = r[1] * ja;
	return r[0] = a >= 180 ? a - 360 : a, r[1] = Ia(i), r;
}
var Ka = (e, t, n, r) => t * 4 ** e + Ba(n, r);
function qa(e, t, n = {
	face: 0,
	ix: 0,
	iy: 0
}) {
	let r = 4 ** e, i = Math.floor(t / r), a = Va(t - i * r);
	return n.face = i, n.ix = a[0], n.iy = a[1], n;
}
function Ja(e, t, n) {
	let r = Wa(e, t), i = 2 ** n;
	return Ka(n, r.face, Math.min(i - 1, Math.floor(r.x * i)), Math.min(i - 1, Math.floor(r.y * i)));
}
function Ya(e, t, n = 1) {
	let r = qa(e, t), i = 2 ** e, a = r.ix / i, o = r.iy / i, s = 1 / i, c = [], l = (e, t) => {
		let n = Ga(r.face, e, t);
		c.push([n[0], n[1]]);
	};
	for (let e = 0; e < n; e++) l(a + s * e / n, o);
	for (let e = 0; e < n; e++) l(a + s, o + s * e / n);
	for (let e = 0; e < n; e++) l(a + s - s * e / n, o + s);
	for (let e = 0; e < n; e++) l(a, o + s - s * e / n);
	return c;
}
var Xa = [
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
], Za = [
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
function Qa(e, t, n, r, i = {
	face: 0,
	ix: 0,
	iy: 0
}) {
	let a = 2 ** e, o = 4;
	n < 0 ? (n += a, --o) : n >= a && (n -= a, o += 1), r < 0 ? (r += a, o -= 3) : r >= a && (r -= a, o += 3);
	let s = Xa[o][t];
	if (s < 0) return null;
	let c = Za[o][t >> 2];
	if (c & 1 && (n = a - n - 1), c & 2 && (r = a - r - 1), c & 4) {
		let e = n;
		n = r, r = e;
	}
	return i.face = s, i.ix = n, i.iy = r, i;
}
var $a = [
	-1,
	-1,
	0,
	1,
	1,
	1,
	0,
	-1
], eo = [
	0,
	1,
	1,
	1,
	0,
	-1,
	-1,
	-1
];
function to(e, t) {
	return e <= 14 ? ro(e, t) : no(e, t);
}
function no(e, t) {
	let n = qa(e, t), r = {
		face: 0,
		ix: 0,
		iy: 0
	}, i = [];
	for (let t = 0; t < 8; t++) i.push(Qa(e, n.face, n.ix + $a[t], n.iy + eo[t], r) ? Ka(e, r.face, r.ix, r.iy) : -1);
	return i;
}
function ro(e, t) {
	let n = 2 * e, r = 2 ** n, i = Math.floor(t / r), a = t - i * r | 0, o = 2 ** n - 1, s = 0x55555555 & o, c = 0xaaaaaaaa & o, l = a & s, u = a & c, d = (a | c) + 1 & s, f = l - 1 & s, p = (a | s) + 1 & c, m = u - 1 & c, h = l === s, g = l === 0, _ = u === c, v = u === 0, y = [];
	for (let e = 0; e < 8; e++) {
		let t = $a[e], n = eo[e], a = (t > 0 ? d : t < 0 ? f : l) | (n > 0 ? p : n < 0 ? m : u), o = 4 + (t > 0 && h ? 1 : t < 0 && g ? -1 : 0) + (n > 0 && _ ? 3 : n < 0 && v ? -3 : 0);
		if (o === 4) {
			y.push(i * r + a);
			continue;
		}
		let b = Xa[o][i];
		if (b < 0) {
			y.push(-1);
			continue;
		}
		let x = Za[o][i >> 2];
		x & 1 && (a ^= s), x & 2 && (a ^= c), x & 4 && (a = (a & s) << 1 | (a & c) >>> 1), y.push(b * r + a);
	}
	return y;
}
// src/latitude.ts
var io = Math.PI / 180, ao = 180 / Math.PI, oo = {
	authalic: !1,
	e2: 0,
	e: 0,
	qp: 2
};
function so(e, t) {
	let n = t * (2 - t), r = Math.sqrt(n);
	return {
		authalic: !0,
		ellipsoid: e,
		e2: n,
		e: r,
		qp: (1 - n) * (1 / (1 - n) + Math.atanh(r) / r)
	};
}
var co = {
	WGS84: so("WGS84", 1 / 298.257223563),
	GRS80: so("GRS80", 1 / 298.257222101)
};
function lo(e) {
	let { lat: t, ellipsoid: n } = e;
	if (t === void 0 || t === "geodetic") {
		if (n !== void 0 && n !== "WGS84" && n !== "GRS80") throw Error(`EqualTiles: unknown ellipsoid ${JSON.stringify(n)} in index.json`);
		return oo;
	}
	if (t !== "authalic") throw Error(`EqualTiles: unknown lat ${JSON.stringify(t)} in index.json (expected "authalic" or "geodetic")`);
	if (n === void 0 || n === "WGS84") return co.WGS84;
	if (n === "GRS80") return co.GRS80;
	throw Error(`EqualTiles: unknown ellipsoid ${JSON.stringify(n)} in index.json (expected "WGS84" or "GRS80")`);
}
function uo(e, t) {
	let n = t.e * e;
	return (1 - t.e2) * (e / (1 - n * n) + Math.atanh(n) / t.e);
}
function fo(e, t) {
	return t.authalic ? e >= 1 ? 1 : e <= -1 ? -1 : uo(e, t) / t.qp : e;
}
function po(e, t) {
	if (!t.authalic) return e;
	if (e >= 1) return 1;
	if (e <= -1) return -1;
	let n = e * t.qp, r = 2 * (1 - t.e2), i = e;
	for (let e = 0; e < 2; e++) {
		let e = 1 - t.e2 * i * i;
		i -= (uo(i, t) - n) * e * e / r;
	}
	return i > 1 ? 1 : i < -1 ? -1 : i;
}
function mo(e, t) {
	return t.authalic ? Math.asin(fo(Math.sin(e * io), t)) * ao : e;
}
function ho(e, t) {
	return t.authalic ? Math.asin(po(Math.sin(e * io), t)) * ao : e;
}
// src/cover.ts
var go = Math.sqrt(Math.PI / 3);
function _o(e, t, n, r, i = 0) {
	let a = Math.max(Math.cos(t * Math.PI / 180), 1e-6), o = Math.round(e + Math.log2(go / (2 * Math.PI * a)) + i);
	return Math.max(n, Math.min(r, o));
}
var vo = 8;
function yo(e, t) {
	let n = [], r = t;
	for (let [t, i] of e) {
		let e = t + 360 * Math.round((r - t) / 360);
		n.push([e, i]), r = e;
	}
	let i = 360 * Math.round((t - n[0][0]) / 360);
	if (i !== 0) for (let e of n) e[0] += i;
	return n;
}
function bo(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function xo(e, t, n, r) {
	let i = (e, t, n) => Math.sign((t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]));
	return i(e, t, n) !== i(e, t, r) && i(n, r, e) !== i(n, r, t);
}
function So(e, t) {
	if (e.some(([e, n]) => e >= t.west && e <= t.east && n >= t.south && n <= t.north)) return !0;
	let n = [
		[t.west, t.south],
		[t.east, t.south],
		[t.east, t.north],
		[t.west, t.north]
	];
	if (n.some(([t, n]) => bo(t, n, e))) return !0;
	for (let t = 0; t < e.length; t++) {
		let r = e[t], i = e[(t + 1) % e.length];
		for (let e = 0; e < 4; e++) if (xo(r, i, n[e], n[(e + 1) % 4])) return !0;
	}
	return !1;
}
function Co(e, t, n = oo) {
	let r = n.authalic ? {
		...t,
		south: mo(t.south, n),
		north: mo(t.north, n)
	} : t, i = (r.west + r.east) / 2, a = Ja(i, (r.south + r.north) / 2, e), o = /* @__PURE__ */ new Set([a]), s = [], c = [a];
	for (; c.length;) {
		let t = c.shift(), n = yo(Ya(e, t, vo), i);
		if (t === a || So(n, r)) {
			s.push(t);
			for (let n of to(e, t)) n >= 0 && !o.has(n) && (o.add(n), c.push(n));
		}
	}
	return s.sort((e, t) => e - t);
}
// src/mercator.ts
var wo = 85.0511287798066, To = (e, t) => e / t * 360 - 180, Eo = (e, t) => {
	let n = Math.PI * (1 - 2 * e / t);
	return Math.atan(Math.sinh(n)) * 180 / Math.PI;
};
function Do(e, t, n) {
	let r = 2 ** e;
	return {
		west: To(t, r),
		east: To(t + 1, r),
		north: Eo(n, r),
		south: Eo(n + 1, r)
	};
}
var Oo = (e) => e << 1 ^ e >> 31;
function ko(e, t) {
	t.length = 0;
	let n = 0, r = 0;
	if (e.type === 1) {
		let i = 0;
		for (let t = 0; t < e.geometry.length; t++) {
			let n = e.geometry[t];
			i += n instanceof Int32Array ? n.length >> 1 : n.length;
		}
		t.push(i << 3 | 1);
		for (let i = 0; i < e.geometry.length; i++) {
			let a = e.geometry[i];
			if (a instanceof Int32Array) for (let e = 0; e < a.length; e += 2) {
				let i = a[e], o = a[e + 1];
				t.push(Oo(i - n), Oo(o - r)), n = i, r = o;
			}
			else for (let e = 0; e < a.length; e++) {
				let i = a[e][0], o = a[e][1];
				t.push(Oo(i - n), Oo(o - r)), n = i, r = o;
			}
		}
		return t;
	}
	let i = e.type === 3;
	for (let a = 0; a < e.geometry.length; a++) {
		let o = e.geometry[a];
		if (t.push(9), o instanceof Int32Array) {
			let e = o.length >> 1, i = o[0], a = o[1];
			t.push(Oo(i - n), Oo(a - r)), n = i, r = a, t.push(e - 1 << 3 | 2);
			for (let i = 1; i < e; i++) {
				let e = o[2 * i], a = o[2 * i + 1];
				t.push(Oo(e - n), Oo(a - r)), n = e, r = a;
			}
		} else {
			let e = o[0][0], i = o[0][1];
			t.push(Oo(e - n), Oo(i - r)), n = e, r = i, t.push(o.length - 1 << 3 | 2);
			for (let e = 1; e < o.length; e++) {
				let i = o[e][0], a = o[e][1];
				t.push(Oo(i - n), Oo(a - r)), n = i, r = a;
			}
		}
		i && t.push(15);
	}
	return t;
}
function Ao(e, t) {
	typeof e == "string" ? t.writeStringField(1, e) : typeof e == "boolean" ? t.writeBooleanField(7, e) : Number.isInteger(e) && Math.abs(e) <= 2 ** 53 - 1 ? e < 0 ? t.writeSVarintField(6, e) : t.writeVarintField(5, e) : t.writeDoubleField(3, e);
}
function jo(e, t) {
	e.id !== void 0 && e.id >= 0 && t.writeVarintField(1, e.id), t.writePackedVarint(2, e.tags), t.writeVarintField(3, e.type), t.writePackedVarint(4, e.geom);
}
function Mo(e, t) {
	t.writeVarintField(15, 2), t.writeStringField(1, e.name);
	let n = [], r = /* @__PURE__ */ new Map(), i = [], a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = [void 0, void 0], c = {
		id: void 0,
		type: 1,
		tags: [],
		geom: []
	}, l = c.tags, u = c.geom;
	for (let d = 0; d < e.features.length; d++) {
		let f = e.features[d];
		l.length = 0;
		let p = f.properties;
		for (let e in p) {
			let t = p[e];
			if (t == null) continue;
			let c = r.get(e);
			c === void 0 && (c = n.length, n.push(e), r.set(e, c));
			let u;
			if (typeof t == "string") u = a.get(t), u === void 0 && (u = i.length, i.push(t), a.set(t, u));
			else if (typeof t == "number") u = o.get(t), u === void 0 && (u = i.length, i.push(t), o.set(t, u));
			else {
				let e = +!!t;
				u = s[e], u === void 0 && (u = i.length, i.push(t), s[e] = u);
			}
			l.push(c, u);
		}
		ko(f, u), c.id = f.id, c.type = f.type, t.writeMessage(2, jo, c);
	}
	for (let e = 0; e < n.length; e++) t.writeStringField(3, n[e]);
	for (let e = 0; e < i.length; e++) t.writeMessage(4, Ao, i[e]);
	t.writeVarintField(5, e.extent);
}
function No(e) {
	let t = new da();
	for (let n = 0; n < e.length; n++) e[n].features.length && t.writeMessage(3, Mo, e[n]);
	return t.finish();
}
// src/flatgeom.ts
var Po = class {
	a;
	n = 0;
	constructor(e) {
		this.a = e;
	}
	clear() {
		return this.n = 0, this;
	}
	ensure(e) {
		let t = e << 1;
		if (t > this.a.length) {
			let e = this.a.length;
			for (; e < t;) e <<= 1;
			let n = new this.a.constructor(e);
			n.set(this.a), this.a = n;
		}
	}
	push(e, t) {
		let n = this.n << 1;
		if (n + 2 > this.a.length) {
			let e = new this.a.constructor(this.a.length << 1);
			e.set(this.a), this.a = e;
		}
		this.a[n] = e, this.a[n + 1] = t, this.n++;
	}
	x(e) {
		return this.a[e << 1];
	}
	y(e) {
		return this.a[(e << 1) + 1];
	}
	copy(e = 0, t = this.n) {
		return this.a instanceof Int32Array ? this.a.slice(e << 1, t << 1) : Int32Array.from(this.a.subarray(e << 1, t << 1));
	}
}, Fo = new Po(/* @__PURE__ */ new Float64Array(4096)), Io = new Po(/* @__PURE__ */ new Float64Array(4096));
function Lo(e, t, n, r = 15) {
	let i = e.n;
	Fo.ensure(i);
	let a = e.a, o = Fo.a;
	for (let e = 0, t = i << 1; e < t; e++) o[e] = a[e];
	Fo.n = i;
	let s = Fo, c = Io;
	if (r & 1 && s.n > 0) {
		let e = s.n, n = s.a;
		c.ensure(e << 1);
		let r = c.a, i = 0;
		for (let a = 0; a < e; a++) {
			let o = a << 1, s = (a + 1 === e ? 0 : a + 1) << 1, c = n[o], l = n[o + 1], u = n[s], d = n[s + 1], f = c >= t, p = u >= t;
			if (f && (r[i++] = c, r[i++] = l), f !== p) {
				let e = (t - c) / (u - c);
				r[i++] = t, r[i++] = l + e * (d - l);
			}
		}
		c.n = i >> 1;
		let a = s;
		s = c, c = a;
	}
	if (r & 2 && s.n > 0) {
		let e = s.n, t = s.a;
		c.ensure(e << 1);
		let r = c.a, i = 0;
		for (let a = 0; a < e; a++) {
			let o = a << 1, s = (a + 1 === e ? 0 : a + 1) << 1, c = t[o], l = t[o + 1], u = t[s], d = t[s + 1], f = c <= n, p = u <= n;
			if (f && (r[i++] = c, r[i++] = l), f !== p) {
				let e = (n - c) / (u - c);
				r[i++] = n, r[i++] = l + e * (d - l);
			}
		}
		c.n = i >> 1;
		let a = s;
		s = c, c = a;
	}
	if (r & 4 && s.n > 0) {
		let e = s.n, n = s.a;
		c.ensure(e << 1);
		let r = c.a, i = 0;
		for (let a = 0; a < e; a++) {
			let o = a << 1, s = (a + 1 === e ? 0 : a + 1) << 1, c = n[o], l = n[o + 1], u = n[s], d = n[s + 1], f = l >= t, p = d >= t;
			if (f && (r[i++] = c, r[i++] = l), f !== p) {
				let e = (t - l) / (d - l);
				r[i++] = c + e * (u - c), r[i++] = t;
			}
		}
		c.n = i >> 1;
		let a = s;
		s = c, c = a;
	}
	if (r & 8 && s.n > 0) {
		let e = s.n, t = s.a;
		c.ensure(e << 1);
		let r = c.a, i = 0;
		for (let a = 0; a < e; a++) {
			let o = a << 1, s = (a + 1 === e ? 0 : a + 1) << 1, c = t[o], l = t[o + 1], u = t[s], d = t[s + 1], f = l <= n, p = d <= n;
			if (f && (r[i++] = c, r[i++] = l), f !== p) {
				let e = (n - l) / (d - l);
				r[i++] = c + e * (u - c), r[i++] = n;
			}
		}
		c.n = i >> 1;
		let a = s;
		s = c, c = a;
	}
	return s;
}
function Ro(e, t, n, r) {
	let i = Fo.clear(), a = e.a, o = e.n;
	for (let e = 0; e + 1 < o; e++) {
		let o = e << 1, s = a[o], c = a[o + 1], l = a[o + 2], u = a[o + 3], d = l - s, f = u - c, p = 0, m = 1;
		if (d === 0) {
			if (s < t || s > n) {
				i.n > 1 && r(i), i.clear();
				continue;
			}
		} else {
			let e = (s - t) / -d, a = (n - s) / d;
			if (d > 0) {
				if (e > m || a < p) {
					i.n > 1 && r(i), i.clear();
					continue;
				}
				e > p && (p = e), a < m && (m = a);
			} else {
				if (a > m || e < p) {
					i.n > 1 && r(i), i.clear();
					continue;
				}
				a > p && (p = a), e < m && (m = e);
			}
		}
		if (f === 0) {
			if (c < t || c > n) {
				i.n > 1 && r(i), i.clear();
				continue;
			}
		} else {
			let e = (c - t) / -f, a = (n - c) / f;
			if (f > 0) {
				if (e > m || a < p) {
					i.n > 1 && r(i), i.clear();
					continue;
				}
				e > p && (p = e), a < m && (m = a);
			} else {
				if (a > m || e < p) {
					i.n > 1 && r(i), i.clear();
					continue;
				}
				a > p && (p = a), e < m && (m = e);
			}
		}
		i.n === 0 && (p === 0 ? i.push(s, c) : i.push(s + p * d, c + p * f)), m === 1 ? i.push(l, u) : i.push(s + m * d, c + m * f), m < 1 && (i.n > 1 && r(i), i.clear());
	}
	i.n > 1 && r(i);
}
function zo(e, t, n) {
	let r = e.n;
	n.ensure(r);
	let i = e.a, a = n.a, o = 0, s = NaN, c = NaN;
	for (let e = 0, t = r << 1; e < t; e += 2) {
		let t = Math.round(i[e]), n = Math.round(i[e + 1]);
		(t !== s || n !== c) && (a[o++] = t, a[o++] = n, s = t, c = n);
	}
	let l = o >> 1;
	return t && l > 1 && a[0] === s && a[1] === c && l--, n.n = l, n;
}
var Bo = /* @__PURE__ */ new Uint8Array(4096), Vo = /* @__PURE__ */ new Int32Array(4096);
function Ho(e, t, n, r) {
	n > Bo.length && (Bo = new Uint8Array(Math.max(n, Bo.length * 2))), Bo.fill(0, 0, n), Bo[0] = Bo[n - 1] = 1;
	let i = 0;
	for (Vo[i++] = 0, Vo[i++] = n - 1; i;) {
		let n = Vo[--i], a = Vo[--i], o = t + a << 1, s = t + n << 1, c = e[o], l = e[o + 1], u = e[s], d = e[s + 1], f = u - c, p = d - l, m = f * f + p * p, h = 0, g = -1;
		if (m !== 0) for (let r = a + 1; r < n; r++) {
			let n = t + r << 1, i = e[n], a = e[n + 1], o = ((i - c) * f + (a - l) * p) / m, s, _;
			o > 1 ? (s = u, _ = d) : o > 0 ? (s = c + f * o, _ = l + p * o) : (s = c, _ = l);
			let v = i - s, y = a - _, b = v * v + y * y;
			b > h && (h = b, g = r);
		}
		else for (let r = a + 1; r < n; r++) {
			let n = t + r << 1, i = e[n] - c, a = e[n + 1] - l, o = i * i + a * a;
			o > h && (h = o, g = r);
		}
		if (g >= 0 && h > r) {
			if (Bo[g] = 1, i + 4 > Vo.length) {
				let e = new Int32Array(Vo.length << 1);
				e.set(Vo), Vo = e;
			}
			Vo[i++] = a, Vo[i++] = g, Vo[i++] = g, Vo[i++] = n;
		}
	}
	return Bo;
}
function Uo(e, t, n) {
	let r = e.n;
	n.ensure(r);
	let i = e.a, a = n.a;
	if (r <= 2 || t <= 0) {
		for (let e = 0, t = r << 1; e < t; e++) a[e] = i[e];
		return n.n = r, n;
	}
	let o = Ho(i, 0, r, t * t), s = 0;
	for (let e = 0; e < r; e++) if (o[e]) {
		let t = e << 1;
		a[s++] = i[t], a[s++] = i[t + 1];
	}
	return n.n = s >> 1, n;
}
var Wo = new Po(/* @__PURE__ */ new Int32Array(4096));
function Go(e, t, n) {
	let r = e.n;
	n.ensure(r);
	let i = e.a, a = n.a;
	if (r <= 3 || t <= 0) {
		for (let e = 0, t = r << 1; e < t; e++) a[e] = i[e];
		return n.n = r, n;
	}
	let o = i[0], s = i[1], c = 0, l = -1;
	for (let e = 1; e < r; e++) {
		let t = e << 1, n = i[t] - o, r = i[t + 1] - s, a = n * n + r * r;
		a > l && (l = a, c = e);
	}
	let u = t * t, d = Ho(i, 0, c + 1, u), f = 0;
	for (let e = 0; e <= c; e++) if (d[e]) {
		let t = e << 1;
		a[f++] = i[t], a[f++] = i[t + 1];
	}
	let p = r - c + 1;
	if (p <= 2) return n.n = f >> 1, n;
	Wo.ensure(p);
	let m = Wo.a, h = 0;
	for (let e = c << 1, t = r << 1; e < t; e++) m[h++] = i[e];
	m[h++] = o, m[h++] = s, d = Ho(m, 0, p, u);
	for (let e = 1; e < p - 1; e++) if (d[e]) {
		let t = e << 1;
		a[f++] = m[t], a[f++] = m[t + 1];
	}
	return n.n = f >> 1, n;
}
function Ko(e, t = e instanceof Int32Array || e instanceof Float64Array ? e.length >> 1 : e.n) {
	let n = e instanceof Int32Array || e instanceof Float64Array ? e : e.a, r = 0;
	for (let e = 0, i = t - 1; e < t; i = e++) {
		let t = e << 1, a = i << 1;
		r += n[a] * n[t + 1] - n[t] * n[a + 1];
	}
	return r / 2;
}
// src/flat.ts
var qo = class {
	coords = /* @__PURE__ */ new Int32Array(4096);
	parts = /* @__PURE__ */ new Uint32Array(1024);
	feats = /* @__PURE__ */ new Uint32Array(256);
	nv = 0;
	np = 0;
	nf = 0;
	features = [];
	ensureCoords(e) {
		let t = this.nv + e << 1;
		if (t > this.coords.length) {
			let e = this.coords.length;
			for (; e < t;) e <<= 1;
			let n = new Int32Array(e);
			n.set(this.coords), this.coords = n;
		}
	}
	vertex(e, t) {
		let n = this.nv << 1;
		if (n + 2 > this.coords.length) {
			let e = new Int32Array(this.coords.length << 1);
			e.set(this.coords), this.coords = e;
		}
		this.coords[n] = e, this.coords[n + 1] = t, this.nv++;
	}
	copyRange(e, t, n, r) {
		let i = r ? n + 1 : n;
		this.ensureCoords(i);
		let a = this.nv << 1, o = n << 1;
		if (e instanceof Int32Array) this.coords.set(e.subarray(t, t + o), a);
		else for (let n = 0; n < o; n++) this.coords[a + n] = e[t + n];
		r && n > 0 && (this.coords[a + o] = this.coords[a], this.coords[a + o + 1] = this.coords[a + 1]), this.nv += i;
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
function Jo(e) {
	return e.map((e) => {
		let t = new qo();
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
function Yo(e) {
	let t = new ua(e), n = /* @__PURE__ */ new Map();
	for (; t.pos < t.length;) {
		let e = t.readVarint();
		if (e !== 26) {
			t.skip(e);
			continue;
		}
		let r = t.readVarint() + t.pos, i = "", a = 4096, o = [], s = [], c = [];
		for (; t.pos < r;) {
			let e = t.readVarint();
			e === 10 ? i = t.readString() : e === 18 ? (c.push(t.pos), t.skip(e)) : e === 26 ? o.push(t.readString()) : e === 34 ? s.push(Xo(t)) : e === 40 ? a = t.readVarint() : t.skip(e);
		}
		if (!c.length) continue;
		let l = new qo();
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
			let u = t.readVarint() + t.pos, d = 0, f = 0, p = -1;
			for (; t.pos < u;) {
				let e = t.readVarint(), n = e & 7, r = e >> 3;
				if (r !== 0) {
					if (n === 2) {
						if (p < 0) for (let e = 0; e < r; e++) d += t.readSVarint(), f += t.readSVarint();
						else {
							l.ensureCoords(r);
							let e = l.coords, n = l.nv << 1;
							for (let i = 0; i < r; i++) d += t.readSVarint(), f += t.readSVarint(), e[n++] = d, e[n++] = f;
							l.nv += r;
						}
					} else if (n === 1) {
						l.ensureCoords(r);
						for (let e = 0; e < r; e++) {
							d += t.readSVarint(), f += t.readSVarint(), l.part(), p = l.nv;
							let e = l.nv << 1;
							l.coords[e] = d, l.coords[e + 1] = f, l.nv++;
						}
					} else if (n === 7) {
						if (p >= 0) for (let e = 0; e < r; e++) l.again(p);
					} else throw Error(`unknown command ${n}`);
				}
			}
		}
		t.pos = r, n.set(i, l.finish(i, a));
	}
	return [...n.values()];
}
function Xo(e) {
	let t = null, n = e.readVarint() + e.pos;
	for (; e.pos < n;) {
		let n = e.readVarint();
		t = n === 10 ? e.readString() : n === 21 ? e.readFloat() : n === 25 ? e.readDouble() : n === 32 ? e.readVarint(!0) : n === 40 ? e.readVarint() : n === 48 ? e.readSVarint() : n === 56 ? e.readBoolean() : (e.skip(n), null);
	}
	if (t == null) throw Error("unknown feature value");
	return t;
}
function Zo(e) {
	let t = Ki(e), n = Array(t.length);
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r.geometryVector, a = i.vertexBuffer, o = i.topologyVector;
		if (a && o && !i.mortonSettings) {
			let t = new qo(), s = r.numFeatures, c = r.idVector, l = r.propertyVectors, u = l.length, d = Array(u);
			for (let e = 0; e < u; e++) d[e] = l[e]?.name ?? "";
			let f = o.geometryOffsets, p = o.partOffsets, m = o.ringOffsets, h = i.vertexOffsets, g = !h || h.length === 0, _ = i.containsPolygonGeometry(), v = 1, y = 1, b = 1, x = 0, S = 0, C = (e, n) => {
				let r = n ? e + 1 : e;
				t.ensureCoords(r);
				let i = t.coords, o = t.nv << 1, s = o;
				for (let t = 0; t < e; t++) {
					let e = h[S++] << 1;
					i[o++] = a[e], i[o++] = a[e + 1];
				}
				n && e > 0 && (i[o++] = i[s], i[o++] = i[s + 1]), t.nv += r;
			};
			for (let e = 0; e < s; e++) {
				let n;
				if (c) {
					let t = c.getValue(e);
					t !== null && (n = t);
				}
				let r = {};
				for (let t = 0; t < u; t++) {
					let n = l[t];
					if (!n) continue;
					let i = n.getValue(e);
					i !== null && (r[d[t]] = i);
				}
				let o = i.geometryType(e);
				if (t.feature({
					id: n,
					type: o,
					properties: r
				}), o === 0) {
					if (t.part(), g) t.vertex(a[x++], a[x++]);
					else {
						let e = h[S++] << 1;
						t.vertex(a[e], a[e + 1]);
					}
					f && b++, p && v++, m && y++;
				} else if (o === 3) {
					let e = f[b] - f[b - 1];
					if (b++, g) for (let n = 0; n < e; n++) t.part(), t.vertex(a[x++], a[x++]);
					else for (let n = 0; n < e; n++) {
						t.part();
						let e = h[S++] << 1;
						t.vertex(a[e], a[e + 1]);
					}
					v += e, y += e;
				} else if (o === 1) {
					let e;
					_ ? (e = m[y] - m[y - 1], y++) : e = p[v] - p[v - 1], v++, t.part(), g ? (t.copyRange(a, x, e, !1), x += e << 1) : C(e, !1), f && b++;
				} else if (o === 2) {
					let e = p[v] - p[v - 1];
					v++;
					for (let n = 0; n < e; n++) {
						let e = m[y] - m[y - 1];
						y++, t.part(), g ? (t.copyRange(a, x, e, !0), x += e << 1) : C(e, !0);
					}
					f && b++;
				} else if (o === 4) {
					let e = f[b] - f[b - 1];
					b++;
					for (let n = 0; n < e; n++) {
						let e;
						_ ? (e = m[y] - m[y - 1], y++) : e = p[v] - p[v - 1], v++, t.part(), g ? (t.copyRange(a, x, e, !1), x += e << 1) : C(e, !1);
					}
				} else if (o === 5) {
					let e = f[b] - f[b - 1];
					b++;
					for (let n = 0; n < e; n++) {
						let e = p[v] - p[v - 1];
						v++;
						for (let n = 0; n < e; n++) {
							let e = m[y] - m[y - 1];
							y++, t.part(), g ? (t.copyRange(a, x, e, !0), x += e << 1) : C(e, !0);
						}
					}
				} else throw Error(`The specified geometry type (${o}) is currently not supported.`);
			}
			n[e] = t.finish(r.name, r.extent);
		} else {
			let t = new qo();
			for (let e of r.getFeatures()) {
				t.feature({
					id: e.id,
					type: e.geometry.type,
					properties: e.properties
				});
				for (let n of e.geometry.coordinates) {
					t.part();
					for (let e of n) t.vertex(e.x, e.y);
				}
			}
			n[e] = t.finish(r.name, r.extent);
		}
	}
	return n;
}
// src/projected.ts
function Qo(e) {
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
function $o(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		typeof r == "string" || typeof r == "boolean" ? t[n] = r : typeof r == "number" ? Number.isFinite(r) && (t[n] = r) : typeof r == "bigint" ? t[n] = Number.isSafeInteger(Number(r)) ? Number(r) : r.toString() : r != null && (t[n] = JSON.stringify(r));
	}
	return t;
}
var es = Math.sin(Math.PI / 180 * wo), ts = 1 / (4 * Math.PI), ns = 1 / (2 * Math.PI), rs = Math.PI / 4, is = [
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
], as = [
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
], os = [0, 0];
function ss(e, t, n, r, i = oo) {
	Ua(e, t, n, os);
	let a = os[1] * ns + .5;
	a >= 1 && --a;
	let o = i.authalic ? po(os[0], i) : os[0], s = o > es ? es : o < -es ? -es : o;
	return r[0] = a, r[1] = .5 - Math.log((1 + s) / (1 - s)) * ts, r;
}
var cs = 256;
function ls(e, t, n, r, i = oo) {
	let a = us(e) ? e : Jo(e), o = 2 ** t, s = [0, 0];
	ss(n.face, (n.ix + .5) / o, (n.iy + .5) / o, s, i);
	let c = i.authalic, l = s[0], u = s[1], d = n.face, f = n.ix, p = n.iy, m = 1 / o, h = is[d], g = as[d], _ = d >= 4 && d < 8, v = 0, y = 1e400, b = -1e400, x = [];
	for (let e of a) {
		if (r && !r(e.name)) continue;
		let t = 1 / e.extent, n = e.coords, a = e.partStart, s = e.featureStart, d = e.features.length, S = 0, C = 0;
		for (let t = 0; t < d; t++) {
			let r = e.features[t].type, i = r === 0 || r === 3 ? 1 : r === 1 || r === 4 ? 2 : r === 2 || r === 5 ? 3 : 0;
			if (i) for (let e = s[t], r = s[t + 1]; e < r; e++) {
				let t = a[e], r = a[e + 1] - t;
				if (i === 1) {
					S += r, C += r;
					continue;
				}
				let o = i === 3, s = o && r > 1 && n[t << 1] === n[t + r - 1 << 1] && n[(t << 1) + 1] === n[(t + r - 1 << 1) + 1] ? r - 1 : r;
				S++, C += s;
				let c = o ? s : s - 1;
				for (let e = 0; e < c; e++) {
					let r = t + e << 1, i = t + (e + 1 === s ? 0 : e + 1) << 1, a = Math.abs(n[i] - n[r]), o = Math.abs(n[i + 1] - n[r + 1]);
					(a > cs || o > cs) && (C += Math.ceil((a > o ? a : o) / cs) - 1);
				}
			}
		}
		let w = [], T = new Uint32Array(d + 1), E = new Uint32Array(S + 1), D = new Float32Array(2 * C), O = new Float32Array(4 * S), k = new Uint8Array(S), A = 0, j = 0, M = l, ee = (e, n) => {
			let r = (f + e * t) * m, a = (p + n * t) * m, s = h - r - a, d, v;
			s < 1 && !_ ? (d = s, v = 1 - d * d / 3) : s > 3 && !_ ? (d = 4 - s, v = d * d / 3 - 1) : (d = 1, v = (2 - s) * 2 / 3);
			let y = g * d + r - a;
			y < 0 && (y += 8 * d), y >= 8 * d && (y -= 8 * d);
			let b = (d < 1e-15 ? 0 : rs * y / d) * ns + .5;
			b >= 1 && --b, c && (v = po(v, i));
			let x = v > es ? es : v < -es ? -es : v, S = .5 - Math.log((1 + x) / (1 - x)) * ts;
			b += Math.round(M - b), M = b, D[A] = (b - l) * o, D[A + 1] = (S - u) * o, A += 2;
		}, N = (e) => {
			let t = 1e400, n = 1e400, r = -1e400, i = -1e400;
			for (let a = e; a < A; a += 2) {
				let e = D[a], o = D[a + 1];
				e < t && (t = e), e > r && (r = e), o < n && (n = o), o > i && (i = o);
			}
			let a = j << 2;
			O[a] = t, O[a + 1] = n, O[a + 2] = r, O[a + 3] = i, t < y && (y = t), r > b && (b = r), j++, E[j] = A >> 1;
		};
		for (let t = 0; t < d; t++) {
			let r = e.features[t], i = r.type, o = i === 0 || i === 3 ? 1 : i === 1 || i === 4 ? 2 : i === 2 || i === 5 ? 3 : 0;
			if (!o) continue;
			T[w.length] = j;
			for (let e = s[t], r = s[t + 1]; e < r; e++) {
				let t = a[e], r = a[e + 1] - t;
				if (o === 1) {
					for (let r = t, i = a[e + 1]; r < i; r++) {
						let e = A;
						M = l, ee(n[r << 1], n[(r << 1) + 1]), N(e);
					}
					continue;
				}
				let i = o === 3, s = i && r > 1 && n[t << 1] === n[t + r - 1 << 1] && n[(t << 1) + 1] === n[(t + r - 1 << 1) + 1] ? r - 1 : r, c = A;
				M = l;
				let u = 0;
				for (let e = 0; e < s; e++) {
					let r = t + e << 1, a = n[r], o = n[r + 1];
					if (ee(a, o), i) {
						let r = t + (e === 0 ? s - 1 : e - 1) << 1;
						u += (n[r] - a) * (o + n[r + 1]);
					}
					if (!i && e === s - 1) continue;
					let c = t + (e + 1 === s ? 0 : e + 1) << 1, l = n[c], d = n[c + 1], f = Math.abs(l - a), p = Math.abs(d - o);
					if (f > cs || p > cs) {
						let e = Math.ceil((f > p ? f : p) / cs);
						for (let t = 1; t < e; t++) ee(a + (l - a) * t / e, o + (d - o) * t / e);
					}
				}
				i && (k[j] = +(u > 0)), N(c);
			}
			let c = typeof r.id == "bigint" ? Number.isSafeInteger(Number(r.id)) ? Number(r.id) : void 0 : r.id, u = r.id !== void 0 && !Number.isSafeInteger(c);
			w.push({
				id: c,
				...u ? { unsafeId: !0 } : {},
				type: o,
				properties: $o(r.properties)
			});
		}
		T[w.length] = j, v += C, x.push({
			name: e.name,
			features: w,
			featureStart: T.subarray(0, w.length + 1),
			partStart: E,
			coords: D,
			bbox: O,
			outer: k
		});
	}
	return {
		order: t,
		ax: l,
		ay: u,
		minX: y,
		maxX: b,
		layers: x,
		vertices: v
	};
}
var us = (e) => e.length > 0 && "coords" in e[0], ds = new Po(/* @__PURE__ */ new Int32Array(4096)), fs = new Po(/* @__PURE__ */ new Int32Array(4096)), ps = new Po(/* @__PURE__ */ new Int32Array(4096));
function ms(e, t, n, r, i, a, o, s) {
	let c = n - t;
	s.ensure(c);
	let l = s.a, u = 0, d = NaN, f = NaN;
	for (let o = t << 1, s = n << 1; o < s; o += 2) {
		let t = Math.round(r + e[o] * a), n = Math.round(i + e[o + 1] * a);
		(t !== d || n !== f) && (l[u++] = t, l[u++] = n, d = t, f = n);
	}
	let p = u >> 1;
	return o && p > 1 && l[0] === d && l[1] === f && p--, s.n = p, s;
}
function hs(e) {
	let t = e.n, n = e.a, r = new Int32Array(t << 1);
	for (let e = 0, i = t - 1 << 1, a = t << 1; e < a; e += 2, i -= 2) r[e] = n[i], r[e + 1] = n[i + 1];
	return r;
}
function gs(e, t, n = /* @__PURE__ */ new Map()) {
	let r = 2 ** t.z, i = t.extent * r / 2 ** e.order, a = 1 / i, o = -t.buffer, s = t.extent + t.buffer, c = t.simplify ?? 0, l = c * c;
	for (let u of [
		0,
		-1,
		1
	]) {
		let d = ((e.ax + u) * r - t.x) * t.extent, f = (e.ay * r - t.y) * t.extent;
		if (d + e.maxX * i < o || d + e.minX * i > s) continue;
		let p = (o - d) * a, m = (s - d) * a, h = (o - f) * a, g = (s - f) * a, _ = p + a, v = m - a, y = h + a, b = g - a;
		for (let r of e.layers) {
			let e = r.bbox, a = r.coords, u = r.partStart, x = r.featureStart, S = r.outer, C = [];
			for (let n = 0, w = r.features.length; n < w; n++) {
				let w = r.features[n], T = x[n], E = x[n + 1], D = [];
				if (w.type === 1) for (let e = T; e < E; e++) {
					let n = u[e] << 1, r = Math.round(d + a[n] * i), o = Math.round(f + a[n + 1] * i);
					if (r >= 0 && r < t.extent && o >= 0 && o < t.extent) {
						let e = /* @__PURE__ */ new Int32Array(2);
						e[0] = r, e[1] = o, D.push(e);
					}
				}
				else if (w.type === 2) for (let t = T; t < E; t++) {
					let n = t << 2, r = e[n], l = e[n + 1], _ = e[n + 2], v = e[n + 3];
					if (_ < p || r > m || v < h || l > g) continue;
					let y = ms(a, u[t], u[t + 1], d, f, i, !1, ds);
					if (r >= p && _ <= m && l >= h && v <= g) {
						let e = c > 0 ? Uo(y, c, ps) : y;
						e.n > 1 && D.push(e.copy());
					} else Ro(y, o, s, (e) => {
						let t = zo(e, !1, fs), n = c > 0 ? Uo(t, c, ps) : t;
						n.n > 1 && D.push(n.copy());
					});
				}
				else {
					let t = !1;
					for (let n = T; n < E; n++) {
						let r = S[n] === 1;
						if (!r && !t) continue;
						let x = n << 2, C = e[x], w = e[x + 1], T = e[x + 2], E = e[x + 3];
						if (T < p || C > m || E < h || w > g) {
							r && (t = !1);
							continue;
						}
						let O = ms(a, u[n], u[n + 1], d, f, i, !0, ds);
						C >= p && T <= m && w >= h && E <= g || (O = zo(Lo(O, o, s, C < _ | (T > v ? 2 : 0) | (w < y ? 4 : 0) | (E > b ? 8 : 0)), !0, fs)), c > 0 && (O = Go(O, c, ps)), O.n < 3 || c > 0 && Math.abs(Ko(O)) < l ? r && (t = !1) : (r && (t = !0), D.push(hs(O)));
					}
				}
				D.length && C.push({
					id: w.id,
					...w.unsafeId ? { unsafeId: w.unsafeId } : {},
					type: w.type,
					geometry: D,
					properties: w.properties
				});
			}
			if (!C.length) continue;
			let w = n.get(r.name);
			w ? w.push(...C) : n.set(r.name, C);
		}
	}
	return n;
}
function _s(e) {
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
var vs = [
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
], ys = 3, bs = 8, xs = 0, Ss = 1, Cs = 6371008.8 * Math.sqrt(Math.PI / 3), ws = new Map(vs.map(([e, t], n) => [`${e},${t}`, n]));
function Ts(e, t, n = oo) {
	let r = Wa(e, mo(t, n)), [i, a] = vs[r.face];
	return [i + r.x, a + r.y];
}
function Es(e, t, n = oo) {
	let r = Math.floor(e), i = Math.floor(t), a = ws.get(`${r},${i}`);
	if (a === void 0) return null;
	let o = Ga(a, e - r, t - i);
	return [o[0], ho(o[1], n)];
}
function Ds(e, t, n) {
	let r = e - 3;
	if (r < 0) return null;
	let i = 2 ** r, a = t + xs * i, o = Ss * i - n - 1, s = Math.floor(a / i), c = Math.floor(o / i), l = ws.get(`${s},${c}`);
	return l === void 0 ? null : {
		face: l,
		order: r,
		ix: a - s * i,
		iy: o - c * i
	};
}
function Os(e = "custom:healpix", t = oo) {
	return {
		name: e,
		projection: {
			forward([e, n]) {
				let [r, i] = Ts(e, n, t);
				return [r * Cs, i * Cs];
			},
			inverse([e, n]) {
				return Es(e / Cs, n / Cs, t);
			}
		},
		tileMatrixSet: {
			origin: [xs * Cs, Ss * Cs],
			extentAtZoom0: bs * Cs
		}
	};
}
// src/native.ts
function ks(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		typeof r == "string" || typeof r == "boolean" ? t[n] = r : typeof r == "number" ? Number.isFinite(r) && (t[n] = r) : typeof r == "bigint" ? t[n] = Number.isSafeInteger(Number(r)) ? Number(r) : r.toString() : r != null && (t[n] = JSON.stringify(r));
	}
	return t;
}
function As(e) {
	let t = Array(e.length);
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.extent, a = r.coords, o = r.partStart, s = r.featureStart, c = [];
		for (let e = 0, t = r.features.length; e < t; e++) {
			let t = r.features[e], n = t.type, l = n === 0 || n === 3 ? 1 : n === 1 || n === 4 ? 2 : n === 2 || n === 5 ? 3 : 0;
			if (!l) continue;
			let u = [], d = s[e], f = s[e + 1];
			if (l === 1) for (let e = d; e < f; e++) for (let t = o[e], n = o[e + 1]; t < n; t++) {
				let e = t << 1, n = /* @__PURE__ */ new Int32Array(2);
				n[0] = a[e], n[1] = i - a[e + 1], u.push(n);
			}
			else if (l === 2) for (let e = d; e < f; e++) {
				let t = o[e], n = o[e + 1] - t;
				if (n <= 1) continue;
				let r = new Int32Array(n << 1);
				for (let e = 0, o = t << 1, s = n << 1; e < s; e += 2, o += 2) r[e] = a[o], r[e + 1] = i - a[o + 1];
				u.push(r);
			}
			else for (let e = d; e < f; e++) {
				let t = o[e], n = o[e + 1] - t;
				if (n > 1 && a[t << 1] === a[t + n - 1 << 1] && a[(t << 1) + 1] === a[(t + n - 1 << 1) + 1] && n--, n <= 2) continue;
				let r = new Int32Array(n << 1);
				for (let e = 0, o = t + n - 1 << 1, s = n << 1; e < s; e += 2, o -= 2) r[e] = a[o], r[e + 1] = i - a[o + 1];
				u.push(r);
			}
			if (!u.length) continue;
			let p = typeof t.id == "bigint" ? Number.isSafeInteger(Number(t.id)) ? Number(t.id) : void 0 : t.id;
			c.push({
				id: p,
				type: l,
				geometry: u,
				properties: ks(t.properties)
			});
		}
		t[n] = {
			name: r.name,
			extent: i,
			features: c
		};
	}
	return t;
}
function js(e) {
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
				properties: ks(r.properties)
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
function Ms(e, t, n) {
	let r = t[0], i = t[1], a = n[0] - r, o = n[1] - i;
	if (a !== 0 || o !== 0) {
		let t = ((e[0] - r) * a + (e[1] - i) * o) / (a * a + o * o);
		t > 1 ? (r = n[0], i = n[1]) : t > 0 && (r += a * t, i += o * t);
	}
	return a = e[0] - r, o = e[1] - i, a * a + o * o;
}
function Ns(e, t) {
	if (e.length <= 2 || t <= 0) return e;
	let n = t * t, r = new Uint8Array(e.length);
	r[0] = r[e.length - 1] = 1;
	let i = [[0, e.length - 1]];
	for (; i.length;) {
		let [t, a] = i.pop(), o = 0, s = -1;
		for (let n = t + 1; n < a; n++) {
			let r = Ms(e[n], e[t], e[a]);
			r > o && (o = r, s = n);
		}
		s >= 0 && o > n && (r[s] = 1, i.push([t, s], [s, a]));
	}
	return e.filter((e, t) => r[t]);
}
function Ps(e, t) {
	if (e.length <= 3 || t <= 0) return e;
	let n = 0, r = -1;
	for (let t = 1; t < e.length; t++) {
		let i = (e[t][0] - e[0][0]) ** 2 + (e[t][1] - e[0][1]) ** 2;
		i > r && (r = i, n = t);
	}
	let i = Ns(e.slice(0, n + 1), t), a = Ns([...e.slice(n), e[0]], t);
	return [...i, ...a.slice(1, -1)];
}
// src/stitch.ts
var Fs = ([e, t]) => `${e},${t}`;
function Is(e, t, n) {
	let r = e.get(t);
	r ? r.push(n) : e.set(t, [n]);
}
function Ls(e, t) {
	if (e.unsafeId || t.unsafeId || e.id !== t.id) return !1;
	let n = Object.keys(e.properties);
	return n.length === Object.keys(t.properties).length && n.every((n) => Object.hasOwn(t.properties, n) && Object.is(e.properties[n], t.properties[n]));
}
function Rs(e, t) {
	return e.feature - t.feature || e.part - t.part;
}
function zs(e) {
	let t = [], n = /* @__PURE__ */ new Map();
	e.forEach((e, r) => {
		e.type === 2 && e.geometry.forEach((e, i) => {
			if (e.length < 2) return;
			let a = Fs(e[0]), o = Fs(e[e.length - 1]), s = {
				feature: r,
				part: i,
				points: e,
				closed: a === o,
				links: []
			};
			t.push(s), Is(n, a, {
				line: s,
				side: 0
			}), Is(n, o, {
				line: s,
				side: 1
			});
		});
	});
	for (let t of n.values()) {
		if (t.length !== 2) continue;
		let [n, r] = t;
		n.line.closed || r.line.closed || !Ls(e[n.line.feature], e[r.line.feature]) || (n.line.links[n.side] = r, r.line.links[r.side] = n);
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
			Rs(e, s) < 0 && (s = e);
			let n = r.get(e.feature);
			n || r.set(e.feature, n = /* @__PURE__ */ new Set()), n.add(e.part);
			let i = t === 0 ? e.points : e.points.slice().reverse();
			for (let e = +!!o.length; e < i.length; e++) o.push(i[e]);
			c = e.links[+(t === 0)];
		}
		Is(i, s.feature, {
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
function Bs(e) {
	let t = 0n;
	for (let n = 0, r = e[e.length - 1]; n < e.length; n++) {
		let i = e[n];
		t += BigInt(r[0]) * BigInt(i[1]) - BigInt(r[1]) * BigInt(i[0]), r = i;
	}
	return t;
}
function Vs(e) {
	let t = Array.from(e);
	return [t.sort((e, t) => e[0] - t[0]), t.slice().sort((e, t) => e[1] - t[1])];
}
function Hs(e, t, n, r) {
	let i = 0, a = e.length;
	for (; i < a;) {
		let o = i + Math.floor((a - i) / 2), s = e[o][t];
		s < n || !r && s === n ? i = o + 1 : a = o;
	}
	return i;
}
function* Us(e, t, n) {
	let r = Math.min(e[0], t[0]), i = Math.max(e[0], t[0]), a = Math.min(e[1], t[1]), o = Math.max(e[1], t[1]), s = Hs(n[0], 0, r, !0), c = Hs(n[0], 0, i, !1), l = Hs(n[1], 1, a, !0), u = Hs(n[1], 1, o, !1), d = BigInt(t[0]) - BigInt(e[0]), f = BigInt(t[1]) - BigInt(e[1]), p = c - s <= u - l, m = n[+!p];
	for (let n = p ? s : l, h = p ? c : u; n < h; n++) {
		let s = m[n];
		s === e || s === t || s[0] < r || s[0] > i || s[1] < a || s[1] > o || (BigInt(s[0]) - BigInt(e[0])) * f === (BigInt(s[1]) - BigInt(e[1])) * d && (yield s);
	}
}
function Ws(e, t, n) {
	return (BigInt(t[0]) - BigInt(e[0])) * (BigInt(n[1]) - BigInt(e[1])) - (BigInt(t[1]) - BigInt(e[1])) * (BigInt(n[0]) - BigInt(e[0]));
}
function Gs(e, t, n) {
	return (e[0] - t[0]) * (e[0] - n[0]) <= 0 && (e[1] - t[1]) * (e[1] - n[1]) <= 0;
}
function Ks(e) {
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
			let u = Ws(n, r, e), d = Ws(n, r, i), f = Ws(e, i, n), p = Ws(e, i, r);
			if (u === 0n && e !== n && e !== r && Gs(e, n, r) || d === 0n && i !== n && i !== r && Gs(i, n, r) || f === 0n && n !== e && n !== i && Gs(n, e, i) || p === 0n && r !== e && r !== i && Gs(r, e, i) || u * d < 0n && f * p < 0n) return !1;
		}
	}
	return !0;
}
function qs(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	e.forEach((e, i) => {
		if (e.type === 3) for (let a of e.geometry) {
			if (!a.every((e) => e.every(Number.isSafeInteger))) continue;
			let o = a.map(Fs);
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
				s.push(a), Is(r, t < n ? `${t}:${n}` : `${n}:${t}`, a);
			}
			if (e.geometry.length === 1 && o.length >= 3 && new Set(o).size === o.length) {
				let e = Bs(a);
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
		r.feature !== s.feature && r.from === s.to && t.has(r.feature) && t.has(s.feature) && Ls(e[r.feature], e[s.feature]) && (i.push([r, s]), a.set(r.from, n.get(r.from)), a.set(r.to, n.get(r.to)));
	}
	if (i.length === 0) return e;
	let o = Vs(n.values()), s = Vs(a.values()), c = /* @__PURE__ */ new Set();
	for (let [e] of r.values()) for (let t of Us(n.get(e.from), n.get(e.to), s)) c.add(t);
	let l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
	for (let [e, t] of i) {
		let r = n.get(e.from), i = n.get(e.to);
		c.has(r) || c.has(i) || !Us(r, i, o).next().done || (l.add(e), l.add(t), Is(u, e.feature, t.feature), Is(u, t.feature, e.feature));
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
		if (g === m && h.length === s && Bs(h) === o && Ks(h)) {
			f.set(c, {
				...e[c],
				geometry: [h]
			});
			for (let e of i) e !== c && p.add(e);
		}
	}
	return p.size === 0 ? e : e.flatMap((e, t) => p.has(t) ? [] : [f.get(t) ?? e]);
}
function Js(e) {
	let t = /* @__PURE__ */ new Map();
	return qs(zs(e.map((e) => {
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
function Ys(e, t, n, r = -.5) {
	let { minOrder: i, maxOrder: a } = n, o = _o(e, t, i, a, r), s = n.levels?.step ?? 1;
	return Number.isInteger(s) && s > 1 ? i + Math.floor((o - i) / s) * s : o;
}
function Xs(e) {
	return Ki(e).map((e) => ({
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
function Zs(e) {
	let t = new ea(new ua(e));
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
function Qs(e) {
	let t = 0;
	for (; t < e.length && e[t] & 128;) t++;
	return e[t + 1] === 1;
}
function $s(e) {
	return e.length === 0 ? [] : Qs(e) ? Xs(e) : Zs(e);
}
function ec(e) {
	return e.length === 0 ? [] : Qs(e) ? Zo(e) : Yo(e);
}
function tc(e, t) {
	let n = [];
	for (let r of e) {
		if (r.type !== 3) {
			n.push(r);
			continue;
		}
		let e = [], i = !1;
		for (let n of r.geometry) {
			let r;
			if (n instanceof Int32Array) r = Ko(n);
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
function nc(e, t) {
	return e === !1 || t > 6 ? !1 : {
		minZoom: e?.minZoom ?? 0,
		layers: e?.layers
	};
}
function rc(e, t) {
	let n = .06 * (Math.sqrt(Math.PI / 3) / 2 ** t * (180 / Math.PI)), r = Math.max(Math.abs(e.north), Math.abs(e.south)), i = n / Math.max(Math.cos(r * Math.PI / 180), .01);
	return {
		west: Math.max(-180, e.west - i),
		east: Math.min(180, e.east + i),
		south: Math.max(-90, e.south - n),
		north: Math.min(90, e.north + n)
	};
}
async function ic(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`EqualTiles: ${e} returned ${t.status}`);
	let n = new Uint8Array(await t.arrayBuffer()), r;
	if (n[0] === 31 && n[1] === 139) {
		let e = new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));
		r = await new Response(e).text();
	} else r = new TextDecoder().decode(n);
	return JSON.parse(r);
}
async function ac(e) {
	return lo(await ic(`${e.replace(/\/+$/, "")}/index.json`));
}
var oc = class {
	baseUrl;
	opts;
	layerMinOrder;
	flipped = /* @__PURE__ */ new Map();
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
	lat = oo;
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
		}, this.overviewOption = n.overview, this.minZoom = n.minZoom, this.overview = !1, this.layerMaxOrder = n.layerMaxOrder ?? {}, this.layerMinOrder = n.layerMinOrder ?? {}, this.indexPromise = (n.index ? Promise.resolve(n.index) : ic(`${this.baseUrl}/index.json`)).then((e) => (this.lat = lo(e), this.loadedIndex = e, e)), this.indexPromise.catch(() => {}), this.readTile = n.readTile ?? ((e, t, n, r) => this.readFromPmtiles(e, t, n, r));
	}
	index() {
		return this.indexPromise;
	}
	async readFromPmtiles(e, t, n, r) {
		let i = (await this.indexPromise).faces.find((t) => t.face === e);
		if (!i) return;
		let a = this.faces.get(e);
		return a || (a = new Ae(new ke(`${this.baseUrl}/${i.file}`), { maxRequests: this.opts.maxRequests }), this.faces.set(e, a)), a.read(t, n, r);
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
		let a = qa(e, t), o = n ? (e) => n.includes(e) : void 0, s = this.readTile(a.face, e, a.ix, a.iy);
		this.reading.set(r, s);
		let c = () => {
			this.reading.get(r) === s && this.reading.delete(r);
		};
		s.then(c, c);
		let l = s.then((t) => t ? ls(ec(t), e, a, o, this.lat) : null);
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
		let r = await this.indexPromise, i = Do(e, t, n), a = this.orderFor(e, i, r);
		return {
			order: a,
			tiles: Co(a, this.opts.wholeFeatures ? rc(i, a) : i, this.lat)
		};
	}
	orderFor(e, t, n, r = this.opts.orderOffset) {
		return Ys(e, (t.north + t.south) / 2, n, r);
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
		let s = Do(e, t, n), c = this.orderFor(e, s, o, a);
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
		let i = this.orderFor(e, Do(e, t, n), this.loadedIndex, r);
		return this.built.has(`${e}/${t}/${n}/${i}`);
	}
	keep(e, t) {
		for (this.built.set(e, t), this.builtBytes += t.byteLength + 64; this.builtBytes > this.opts.cacheTileBytes && this.built.size > 1;) {
			let [e, t] = this.built.entries().next().value;
			this.built.delete(e), this.builtBytes -= t.byteLength + 64;
		}
	}
	async buildMercatorTile(e, t, n, r, i, a, o, s) {
		let c = Co(a, this.opts.wholeFeatures ? rc(r, a) : r, this.lat);
		this.overview = nc(this.overviewOption, i.minOrder);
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
			tiles: Co(e, r, this.lat),
			layers: [...t].sort()
		});
		let _ = /* @__PURE__ */ new Set();
		for (let [e, t] of f) {
			let n = Co(e, r, this.lat);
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
		for (let e of y) for (let t of e) t && gs(t, x, b);
		let S = this.opts.floorMinArea * (this.opts.extent / 512) ** 2, C = [];
		for (let [e, t] of b) {
			let n = _.has(e), r = n || u ? tc(t, S) : t;
			this.opts.stitchFeatures && (r = Js(r)), n && (r = Qo(r)), n && u && (r = tc(r, S)), l && (r = Qo(r)), r.length && C.push({
				name: e,
				extent: this.opts.extent,
				features: r
			});
		}
		return No(C);
	}
	async gridTileBelow(e, t, n, r, i) {
		if (this.minZoom === void 0 || e < this.minZoom) return /* @__PURE__ */ new Uint8Array();
		let a = 2 ** (r - e);
		if (a * a > this.opts.floorMaxTiles) return /* @__PURE__ */ new Uint8Array();
		let o = +!!this.opts.wholeFeatures, s = [], c = [];
		for (let e = -o; e < a + o; e++) for (let i = -o; i < a + o; i++) {
			let o = Ds(r, t * a + i, n * a + e);
			o && (i >= 0 && i < a && e >= 0 && e < a && s.push({
				face: o.face,
				a: i,
				b: e
			}), c.push(this.flippedTile(o.face, o.order, o.ix, o.iy).then((t) => ({
				a: i,
				b: e,
				tile: t
			}))));
		}
		let l = await Promise.all(c);
		i?.throwIfAborted();
		let u = lc(l, a, this.opts.buffer), d = this.opts.floorMinArea * (this.opts.extent / 512) ** 2;
		return d > 0 && (u = u.map((e) => ({
			...e,
			features: tc(e.features, d)
		})).filter((e) => e.features.length)), s.length && u.push(fc(s, a)), No(u);
	}
	flippedTile(e, t, n, r) {
		let i = `${e}/${t}/${n}/${r}`, a = this.flipped.get(i);
		if (a) return this.flipped.delete(i), this.flipped.set(i, a), a;
		let o = this.readTile(e, t, n, r).then((e) => e ? sc(As(ec(e))) : null);
		for (o.catch(() => this.flipped.delete(i)), this.flipped.set(i, o); this.flipped.size > 64;) this.flipped.delete(this.flipped.keys().next().value);
		return o;
	}
	healpixTile(e, t, n, r, i) {
		return this.shared(`healpix/${e}/${t}/${n}`, (r) => this.buildHealpixTile(e, t, n, r), r, i);
	}
	async buildHealpixTile(e, t, n, r) {
		let i = (await this.index()).minOrder + 3;
		if (e >= i) {
			let i = Ds(e, t, n);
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
						tile: await this.flippedTile(i.face, i.order, a, o)
					});
				}))), r?.throwIfAborted(), a = uc(t, this.opts.buffer);
			} else {
				let e = await this.readTile(i.face, i.order, i.ix, i.iy);
				r?.throwIfAborted(), a = e ? As(ec(e)) : [];
			}
			return a.push(fc([{
				face: i.face,
				a: 0,
				b: 0
			}], 1)), No(a);
		}
		if (this.overview = nc(this.overviewOption, (await this.index()).minOrder), !this.overview) return this.gridTileBelow(e, t, n, i, r);
		if (e < this.overview.minZoom) return /* @__PURE__ */ new Uint8Array();
		let a = 2 ** (i - e), o = this.overview.layers, s = [], c = [];
		for (let e = 0; e < a; e++) for (let r = 0; r < a; r++) {
			let l = Ds(i, t * a + r, n * a + e);
			l && (c.push({
				face: l.face,
				a: r,
				b: e
			}), s.push(this.readTile(l.face, l.order, l.ix, l.iy).then((t) => t ? {
				a: r,
				b: e,
				layers: js($s(t).filter((e) => !o || o.includes(e.name)))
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
			features: Qo(pc(e.features, this.opts.simplify))
		}));
		return c.length && d.push(fc(c, a)), No(d);
	}
};
function sc(e) {
	return {
		layers: e,
		bboxes: e.map((e) => {
			let t = e.features.length, n = new Float32Array(t << 2);
			for (let r = 0; r < t; r++) {
				let t = 1e400, i = 1e400, a = -1e400, o = -1e400, s = e.features[r].geometry;
				for (let e = 0; e < s.length; e++) {
					let n = s[e];
					for (let e = 0; e < n.length; e += 2) {
						let r = n[e], s = n[e + 1];
						r < t && (t = r), r > a && (a = r), s < i && (i = s), s > o && (o = s);
					}
				}
				let c = r << 2;
				n[c] = t, n[c + 1] = i, n[c + 2] = a, n[c + 3] = o;
			}
			return n;
		})
	};
}
var $ = new Po(/* @__PURE__ */ new Float64Array(1024));
function cc(e) {
	let t = e.n << 1, n = e.a, r = new Int32Array(t);
	for (let e = 0; e < t; e++) r[e] = Math.round(n[e]);
	return r;
}
function lc(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of e) {
		if (!i.tile) continue;
		let e = i.a >= 0 && i.a < t && i.b >= 0 && i.b < t;
		for (let a = 0; a < i.tile.layers.length; a++) {
			let o = i.tile.layers[a], s = i.tile.bboxes[a], c = o.extent, l = -n, u = c + n, d = i.a * c, f = i.b * c, p = 1 / t, m = l * t - d, h = u * t - d, g = l * t - f, _ = u * t - f, v = r.get(o.name);
			v || (v = {
				name: o.name,
				extent: c,
				features: []
			}, r.set(o.name, v));
			for (let t = 0, n = o.features.length; t < n; t++) {
				let n = o.features[t];
				if (n.type === 1) {
					if (e) {
						let e = Array(n.geometry.length);
						for (let t = 0; t < n.geometry.length; t++) {
							let r = n.geometry[t], i = new Int32Array(r.length);
							for (let e = 0; e < r.length; e += 2) i[e] = Math.round((r[e] + d) * p), i[e + 1] = Math.round((r[e + 1] + f) * p);
							e[t] = i;
						}
						v.features.push({
							...n,
							geometry: e
						});
					}
					continue;
				}
				let r = t << 2;
				if (s[r + 2] < m || s[r] > h || s[r + 3] < g || s[r + 1] > _) continue;
				let i = [];
				if (n.type === 2) for (let e = 0; e < n.geometry.length; e++) {
					let t = n.geometry[e], r = t.length >> 1;
					$.ensure(r);
					let a = $.a;
					for (let e = 0; e < t.length; e += 2) a[e] = (t[e] + d) * p, a[e + 1] = (t[e + 1] + f) * p;
					$.n = r, Ro($, l, u, (e) => {
						e.n > 1 && i.push(cc(e));
					});
				}
				else {
					let e = !1;
					for (let t = 0; t < n.geometry.length; t++) {
						let r = n.geometry[t], a = r.length >> 1;
						$.ensure(a);
						let o = $.a;
						for (let e = 0; e < r.length; e += 2) o[e] = (r[e] + d) * p, o[e + 1] = (r[e + 1] + f) * p;
						$.n = a;
						let s = Ko($) > 0;
						if (!s && !e) continue;
						let c = Lo($, l, u), m = c.n >= 3;
						s && (e = m), m && i.push(cc(c));
					}
				}
				i.length && v.features.push({
					...n,
					geometry: i
				});
			}
		}
	}
	return [...r.values()].filter((e) => e.features.length);
}
function uc(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (!r.tile) continue;
		let e = r.dx === 0 && r.dy === 0;
		for (let i = 0; i < r.tile.layers.length; i++) {
			let a = r.tile.layers[i], o = r.tile.bboxes[i], s = a.extent, c = r.dx * s, l = -r.dy * s, u = -t, d = s + t, f = u - c, p = d - c, m = u - l, h = d - l, g = n.get(a.name);
			g || (g = {
				name: a.name,
				extent: s,
				features: []
			}, n.set(a.name, g));
			for (let t = 0, n = a.features.length; t < n; t++) {
				let n = a.features[t];
				if (n.type === 1) {
					e && g.features.push(n);
					continue;
				}
				let r = t << 2, i = o[r], s = o[r + 1], _ = o[r + 2], v = o[r + 3];
				if (_ < f || i > p || v < m || s > h) continue;
				if (e && i >= u && _ <= d && s >= u && v <= d) {
					g.features.push(n);
					continue;
				}
				let y = [];
				if (n.type === 2) for (let e = 0; e < n.geometry.length; e++) {
					let t = n.geometry[e], r = t.length >> 1;
					$.ensure(r);
					let i = $.a;
					for (let e = 0; e < t.length; e += 2) i[e] = t[e] + c, i[e + 1] = t[e + 1] + l;
					$.n = r, Ro($, u, d, (e) => {
						e.n > 1 && y.push(cc(e));
					});
				}
				else {
					let e = !1;
					for (let t = 0; t < n.geometry.length; t++) {
						let r = n.geometry[t], i = r.length >> 1;
						$.ensure(i);
						let a = $.a;
						for (let e = 0; e < r.length; e += 2) a[e] = r[e] + c, a[e + 1] = r[e + 1] + l;
						$.n = i;
						let o = Ko($) > 0;
						if (!o && !e) continue;
						let s = Lo($, u, d), f = s.n >= 3;
						o && (e = f), f && y.push(cc(s));
					}
				}
				y.length && g.features.push({
					...n,
					geometry: y
				});
			}
		}
	}
	return [...n.values()].filter((e) => e.features.length);
}
var dc = "healpix";
function fc(e, t) {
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
		name: dc,
		extent: n,
		features: [...r].map(([e, t]) => ({
			type: 3,
			geometry: t,
			properties: { face: e }
		}))
	};
}
function pc(e, t) {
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
				let n = t > 0 ? Ps(a, t) : a, r = 0;
				for (let e = 0, t = n.length - 1; e < n.length; t = e++) r += n[t][0] * n[e][1] - n[e][0] * n[t][1];
				let o = r > 0;
				if (!o && !i) continue;
				let s = n.length >= 3 && Math.abs(r / 2) >= Math.max(t * t, .5);
				o && (i = s), s && e.push(n);
			} else if (r.type === 2) {
				let n = t > 0 ? Ns(a, t) : a;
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
var mc = /* @__PURE__ */ new Uint32Array(256), hc = /* @__PURE__ */ new Uint32Array(256), gc = /* @__PURE__ */ new Uint32Array(256), _c = /* @__PURE__ */ new Uint32Array(256);
(() => {
	for (let e = 0; e < 256; e++) {
		let t = e;
		for (let e = 0; e < 8; e++) t = t & 1 ? 0xedb88320 ^ t >>> 1 : t >>> 1;
		mc[e] = t >>> 0;
	}
	for (let e = 0; e < 256; e++) {
		let t = mc[e];
		t = mc[t & 255] ^ t >>> 8, hc[e] = t >>> 0, t = mc[t & 255] ^ t >>> 8, gc[e] = t >>> 0, t = mc[t & 255] ^ t >>> 8, _c[e] = t >>> 0;
	}
})();
function vc(e, t, n) {
	let r = 0xffffffff, i = t, a = n - 3;
	for (; i < a;) r ^= e[i] | e[i + 1] << 8 | e[i + 2] << 16 | e[i + 3] << 24, r = _c[r & 255] ^ gc[r >>> 8 & 255] ^ hc[r >>> 16 & 255] ^ mc[r >>> 24], i += 4;
	for (; i < n;) r = mc[(r ^ e[i++]) & 255] ^ r >>> 8;
	return (r ^ 0xffffffff) >>> 0;
}
function yc(e, t, n) {
	let r = 3 * e, i = r + 1, a = i * t, o = Math.max(1, Math.ceil(a / 65535)), s = 2 + a + 5 * o + 4, c = new Uint8Array(33 + (12 + s) + 12), l = new DataView(c.buffer);
	c.set([
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	], 0);
	let u = 8, d = (e, t, n) => {
		l.setUint32(u, t);
		for (let t = 0; t < 4; t++) c[u + 4 + t] = e.charCodeAt(t);
		n(u + 8), l.setUint32(u + 8 + t, vc(c, u + 4, u + 8 + t)), u += 12 + t;
	};
	return d("IHDR", 13, (n) => {
		l.setUint32(n, e), l.setUint32(n + 4, t), c.set([
			8,
			2,
			0,
			0,
			0
		], n + 8);
	}), d("IDAT", s, (e) => {
		c[e] = 120, c[e + 1] = 1;
		let t = e + 2, o = 0, s = 1, u = 0, d = 0, f = 0;
		for (; o < a || o === 0;) {
			let e = Math.min(65535, a - o);
			c[t] = +(o + e === a), c[t + 1] = e & 255, c[t + 2] = e >> 8, c[t + 3] = ~e & 255, c[t + 4] = ~e >> 8 & 255, t += 5;
			let l = t, p = e;
			for (; p > 0 && !(f === 0 && (c[t++] = 0, f = 1, p--, p === 0));) {
				let e = i - f, a = p < e ? p : e, o = d * r + (f - 1);
				c.set(n.subarray(o, o + a), t), t += a, p -= a, f += a, f === i && (f = 0, d++);
			}
			let m = l, h = l + e;
			for (; m < h;) {
				let e = m + 5552 < h ? m + 5552 : h, t = e - 3;
				for (; m < t;) s += c[m], u += s, s += c[m + 1], u += s, s += c[m + 2], u += s, s += c[m + 3], u += s, m += 4;
				for (; m < e;) s += c[m++], u += s;
				s %= 65521, u %= 65521;
			}
			if (o += e, e === 0) break;
		}
		l.setUint32(t, (u << 16 | s) >>> 0);
	}), d("IEND", 0, () => {}), c;
}
// src/dem.ts
async function bc(e) {
	let t = new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
	return new Uint8Array(await new Response(t).arrayBuffer());
}
function xc(e) {
	if (e[0] !== 72 || e[1] !== 68) throw Error("hpxd: bad magic");
	let t = e[2], n = e[3], r = e[4], i = e[5] | e[6] << 8;
	if (t !== 1 && t !== 2) throw Error(`hpxd: unknown version ${t}`);
	let a = 7, o = 1;
	t === 2 && (o = e[a++]);
	let s = i * i, c = null, l = s;
	if (n & 1) {
		c = new Uint8Array(s), l = 0;
		let t = s >> 3;
		for (let n = 0; n < t; n++) {
			let t = e[a + n];
			if (t === 0) continue;
			let r = n << 3;
			t === 255 ? (c[r] = 1, c[r + 1] = 1, c[r + 2] = 1, c[r + 3] = 1, c[r + 4] = 1, c[r + 5] = 1, c[r + 6] = 1, c[r + 7] = 1, l += 8) : (t & 1 && (c[r] = 1, l++), t & 2 && (c[r + 1] = 1, l++), t & 4 && (c[r + 2] = 1, l++), t & 8 && (c[r + 3] = 1, l++), t & 16 && (c[r + 4] = 1, l++), t & 32 && (c[r + 5] = 1, l++), t & 64 && (c[r + 6] = 1, l++), t & 128 && (c[r + 7] = 1, l++));
		}
		a += t;
	}
	let u = new Int32Array(l), d = e.length;
	for (let t = 0; t < l; t++) {
		if (a >= d) throw Error("hpxd: truncated");
		let n = e[a++];
		if (n < 128) {
			u[t] = n >>> 1 ^ -(n & 1);
			continue;
		}
		if (a >= d) throw Error("hpxd: truncated");
		let r = e[a++];
		if (r < 128) {
			let e = n & 127 | r << 7;
			u[t] = e >>> 1 ^ -(e & 1);
			continue;
		}
		let i = n & 127 | (r & 127) << 7, o = 14;
		do {
			if (a >= d) throw Error("hpxd: truncated");
			n = e[a++], i += (n & 127) * 2 ** o, o += 7;
		} while (n & 128);
		u[t] = i < 0x80000000 ? i >>> 1 ^ -(i & 1) : i % 2 == 1 ? -(i + 1) / 2 : i / 2;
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
function Sc(e, t, n, r = 1, i = null) {
	let a = new Float32Array(t * t), o = (n & 1) * (t >> 1), s = (n >> 1) * (t >> 1), c = t - 1, l = new Int32Array(t), u = new Int32Array(t), d = new Float64Array(t);
	for (let e = 0; e < t; e++) {
		let t = o + e * .5 - .25;
		t < 0 ? t = 0 : t > c && (t = c);
		let n = Math.floor(t);
		l[e] = n, u[e] = n < c ? n + 1 : c, d[e] = t - n;
	}
	let f = r > 0 ? 1 / r : 0;
	for (let n = 0; n < t; n++) {
		let o = s + n * .5 - .25;
		o < 0 ? o = 0 : o > c && (o = c);
		let p = Math.floor(o), m = p < c ? p + 1 : c, h = o - p, g = 1 - h, _ = p * t, v = m * t, y = n * t;
		if (i) for (let n = 0; n < t; n++) {
			let t = l[n], o = u[n], s = _ + t, c = _ + o, p = v + t, m = v + o;
			if (!(i[s] && i[c] && i[p] && i[m])) {
				a[y + n] = 0;
				continue;
			}
			let b = d[n], x = 1 - b, S = (e[s] * x + e[c] * b) * g + (e[p] * x + e[m] * b) * h;
			a[y + n] = S === S ? r > 0 ? Math.round(S * f) * r : S : 0;
		}
		else if (r === 0) for (let n = 0; n < t; n++) {
			let t = l[n], r = u[n], i = d[n], o = 1 - i, s = (e[_ + t] * o + e[_ + r] * i) * g + (e[v + t] * o + e[v + r] * i) * h;
			a[y + n] = s === s ? s : 0;
		}
		else if (r === 1) for (let n = 0; n < t; n++) {
			let t = l[n], r = u[n], i = d[n], o = 1 - i, s = (e[_ + t] * o + e[_ + r] * i) * g + (e[v + t] * o + e[v + r] * i) * h;
			a[y + n] = s === s ? Math.round(s) : 0;
		}
		else for (let n = 0; n < t; n++) {
			let t = l[n], i = u[n], o = d[n], s = 1 - o, c = (e[_ + t] * s + e[_ + i] * o) * g + (e[v + t] * s + e[v + i] * o) * h;
			a[y + n] = c === c ? Math.round(c * f) * r : 0;
		}
	}
	return a;
}
var Cc = /* @__PURE__ */ new Map();
function wc(e, t) {
	let n = e << 1 | t > 0, r = Cc.get(n);
	if (!r) {
		let i = e - 1, a = new Int32Array(e), o = new Int32Array(e), s = new Float64Array(e);
		for (let n = 0; n < e; n++) {
			let e = t + n * .5 - .25;
			e < 0 ? e = 0 : e > i && (e = i);
			let r = e | 0;
			a[n] = r, o[n] = r < i ? r + 1 : i, s[n] = e - r;
		}
		r = {
			C0: a,
			C1: o,
			FX: s
		}, Cc.set(n, r);
	}
	return r;
}
function Tc(e, t, n, r) {
	let i = e.width, a = i - 1, o = i >> 1, s = new Float32Array(i * i), c = (r & 1) * o, l = (r >> 1) * o, u = e.div, d = 1 / u, f = (2 * e.tol + 1) / u, p = e.q, m = e.valid, h = 0;
	if (!m && !n && !(i & 1) && i >= 4) {
		let e = (r & 1) == 1;
		for (let n = 0; n < i; n++) {
			let r = l + n * .5 - .25;
			r < 0 ? r = 0 : r > a && (r = a);
			let m = r | 0, g = m < a ? m + 1 : a, _ = r - m, v = 1 - _, y = m * i, b = g * i, x = n * i, S = 1, C = c;
			if (e) {
				let e = o - 1, n = (t[y + e] * .25 + t[y + o] * .75) * v + (t[b + e] * .25 + t[b + o] * .75) * _;
				s[x] = (u === 1 ? Math.round(n) : Math.round(n * u) * d) + p[h++] * f;
			} else {
				let e = t[y] * v + t[b] * _;
				s[x] = (u === 1 ? Math.round(e) : Math.round(e * u) * d) + p[h++] * f;
			}
			let w = i - 1;
			if (u === 1) for (; S < w; S += 2, C++) {
				let e = t[y + C], n = t[y + C + 1], r = t[b + C], i = t[b + C + 1], a = (e * .75 + n * .25) * v + (r * .75 + i * .25) * _, o = (e * .25 + n * .75) * v + (r * .25 + i * .75) * _;
				s[x + S] = Math.round(a) + p[h++] * f, s[x + S + 1] = Math.round(o) + p[h++] * f;
			}
			else for (; S < w; S += 2, C++) {
				let e = t[y + C], n = t[y + C + 1], r = t[b + C], i = t[b + C + 1], a = (e * .75 + n * .25) * v + (r * .75 + i * .25) * _, o = (e * .25 + n * .75) * v + (r * .25 + i * .75) * _;
				s[x + S] = Math.round(a * u) * d + p[h++] * f, s[x + S + 1] = Math.round(o * u) * d + p[h++] * f;
			}
			if (e) {
				let e = t[y + a] * v + t[b + a] * _;
				s[x + a] = (u === 1 ? Math.round(e) : Math.round(e * u) * d) + p[h++] * f;
			} else {
				let e = t[y + C], n = t[y + C + 1], r = t[b + C], i = t[b + C + 1], o = (e * .75 + n * .25) * v + (r * .75 + i * .25) * _;
				s[x + a] = (u === 1 ? Math.round(o) : Math.round(o * u) * d) + p[h++] * f;
			}
		}
		return s;
	}
	let { C0: g, C1: _, FX: v } = wc(i, c);
	for (let e = 0; e < i; e++) {
		let r = l + e * .5 - .25;
		r < 0 ? r = 0 : r > a && (r = a);
		let o = r | 0, c = o < a ? o + 1 : a, y = r - o, b = 1 - y, x = o * i, S = c * i, C = e * i;
		if (m && !n) {
			if (u === 1) for (let e = 0; e < i; e++) {
				let n = C + e, r = g[e], i = _[e], a = v[e], o = 1 - a, c = (t[x + r] * o + t[x + i] * a) * b + (t[S + r] * o + t[S + i] * a) * y;
				s[n] = m[n] ? Math.round(c) + p[h++] * f : c;
			}
			else for (let e = 0; e < i; e++) {
				let n = C + e, r = g[e], i = _[e], a = v[e], o = 1 - a, c = (t[x + r] * o + t[x + i] * a) * b + (t[S + r] * o + t[S + i] * a) * y;
				s[n] = m[n] ? Math.round(c * u) * d + p[h++] * f : c;
			}
		} else if (!m && n) {
			if (u === 1) for (let e = 0; e < i; e++) {
				let r = g[e], i = _[e], a = x + r, o = x + i, c = S + r, l = S + i;
				if (!(n[a] && n[o] && n[c] && n[l])) s[C + e] = p[h++] * f;
				else {
					let n = v[e], r = 1 - n, i = (t[a] * r + t[o] * n) * b + (t[c] * r + t[l] * n) * y;
					s[C + e] = Math.round(i) + p[h++] * f;
				}
			}
			else for (let e = 0; e < i; e++) {
				let r = g[e], i = _[e], a = x + r, o = x + i, c = S + r, l = S + i;
				if (!(n[a] && n[o] && n[c] && n[l])) s[C + e] = p[h++] * f;
				else {
					let n = v[e], r = 1 - n, i = (t[a] * r + t[o] * n) * b + (t[c] * r + t[l] * n) * y;
					s[C + e] = Math.round(i * u) * d + p[h++] * f;
				}
			}
		} else for (let e = 0; e < i; e++) {
			let r = C + e, i = g[e], a = _[e], o = x + i, c = x + a, l = S + i, w = S + a;
			if (!m[r]) {
				let n = v[e], i = 1 - n;
				s[r] = (t[o] * i + t[c] * n) * b + (t[l] * i + t[w] * n) * y;
			} else if (!(n[o] && n[c] && n[l] && n[w])) s[r] = p[h++] * f;
			else {
				let n = v[e], i = 1 - n, a = (t[o] * i + t[c] * n) * b + (t[l] * i + t[w] * n) * y;
				s[r] = (u === 1 ? Math.round(a) : Math.round(a * u) * d) + p[h++] * f;
			}
		}
	}
	return s;
}
function Ec(e, t) {
	let n = e.width * e.width, r = new Float32Array(n), i = (2 * e.tol + 1) / e.div, a = 0;
	for (let o = 0; o < n; o++) e.valid && !e.valid[o] ? r[o] = NaN : r[o] = (t ? t[o] : 0) + e.q[a++] * i;
	return r;
}
function Dc(e, t, n) {
	let r = e + 32768;
	r > 0 ? r > 65535.99 && (r = 65535.99) : r = 0;
	let i = Math.floor(r);
	t[n] = i >> 8, t[n + 1] = i & 255, t[n + 2] = Math.floor((r - i) * 256);
}
function Oc(e, t, n, r, i, a = 0) {
	let o = 2 ** e, s = Math.atan(Math.sinh(Math.PI * (1 - 2 * (t + .5) / o))), c = Math.sqrt(Math.PI / 3) * n * o / (r * 2 * Math.PI * Math.cos(s));
	return Math.max(0, Math.min(i, Math.ceil(Math.log2(c) + a - 1e-9)));
}
var kc = class {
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
			let l = xc(await bc(s)), u = l.width;
			if (t <= i) {
				let e = Ec(l, null);
				for (let t = 0; t < e.length; t++) Number.isNaN(e[t]) && (e[t] = 0);
				return {
					order: t,
					width: u,
					fill: e,
					valid: l.valid
				};
			}
			let d = n & 1 | (r & 1) << 1;
			return {
				order: t,
				width: u,
				fill: Tc(l, c.fill, c.valid, d),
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
		let r = await this.index;
		lo(r);
		let i = r.width ?? 512, a = Ds(e, t, n), o = a ? await this.resolve(a.face, Math.min(a.order, r.maxOrder), a.ix >> Math.max(0, a.order - r.maxOrder), a.iy >> Math.max(0, a.order - r.maxOrder)) : null, s = new Uint8Array(i * i * 3);
		if (!a || !o) {
			for (let e = 0; e < i * i; e++) Dc(0, s, e * 3);
			return yc(i, i, s);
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
				Dc(m === 0 && a === 0 ? d[n * u + c] : (d[n * u + c] * (1 - m) + d[n * u + p] * m) * (1 - a) + (d[r * u + c] * (1 - m) + d[r * u + p] * m) * a, s, (e * i + t) * 3);
			}
		}
		return yc(i, i, s);
	}
	async buildMercatorTile(e, t, n) {
		let r = await this.index, i = lo(r), a = r.width ?? 512, o = this.tileSize, s = 2 ** e, c = Oc(e, n, o, a, r.maxOrder, this.orderOffset), l = 2 ** c, u = l * a, d = u - 1, f = !(a & a - 1), p = f ? Math.log2(a) : 0, m = a - 1, h = (e, t, n) => (e * l + n) * l + t, g = new Uint8Array(o * o), _ = new Float64Array(o * o), v = new Float64Array(o * o), y = /* @__PURE__ */ new Map(), b = -1, x = (e, t, n) => {
			let r = f ? t >> p : Math.floor(t / a), i = f ? n >> p : Math.floor(n / a), o = (e * l + i) * l + r;
			o !== b && (b = o, y.has(o) || y.set(o, [
				e,
				r,
				i
			]));
		}, S = new Float64Array(o), C = new Uint8Array(o), w = new Float64Array(o);
		for (let e = 0; e < o; e++) {
			let n = ((t + (e + .5) / o) / s - .5) * 4 % 4;
			n < 0 && (n += 4), n >= 4 && (n = 0), S[e] = n;
			let r = n < 3 ? Math.floor(n) : 3;
			C[e] = r, w[e] = n - r;
		}
		let T = 1 - 2 ** -53;
		for (let e = 0; e < o; e++) {
			let t = (n + (e + .5) / o) / s, r = fo(Math.tanh(Math.PI * (1 - 2 * t)), i), c = r < 0 ? -r : r, l = e * o;
			if (c <= 2 / 3) {
				let e = .75 * r;
				for (let t = 0; t < o; t++) {
					let n = S[t], r = .5 + n - e, i = .5 + n + e, o = r | 0, s = i | 0, c = o === s ? o | 4 : o < s ? o : s + 8, p = i - s, h = 1 - (r - o);
					p < 0 ? p = 0 : p >= 1 && (p = T), h < 0 ? h = 0 : h >= 1 && (h = T);
					let y = l + t, b = p * u - .5, C = h * u - .5;
					g[y] = c, _[y] = b, v[y] = C;
					let w = b < 0 ? 0 : b | 0, E = C < 0 ? 0 : C | 0, D = w + 1 < d ? w + 1 : d, O = E + 1 < d ? E + 1 : d;
					x(c, w < d ? w : d, E < d ? E : d), (f ? (D & m) === 0 || (O & m) === 0 : D % a === 0 || O % a === 0) && (x(c, D, E), x(c, w, O), x(c, D, O));
				}
			} else {
				let e = Math.sqrt(3 * (1 - c)), t = r > 0;
				for (let n = 0; n < o; n++) {
					let r = C[n], i = w[n], o = i * e, s = (1 - i) * e, c = t ? r : r + 8, p = t ? 1 - s : o, h = t ? 1 - o : s;
					p < 0 ? p = 0 : p >= 1 && (p = T), h < 0 ? h = 0 : h >= 1 && (h = T);
					let y = l + n, b = p * u - .5, S = h * u - .5;
					g[y] = c, _[y] = b, v[y] = S;
					let E = b < 0 ? 0 : b | 0, D = S < 0 ? 0 : S | 0, O = E + 1 < d ? E + 1 : d, k = D + 1 < d ? D + 1 : d;
					x(c, E < d ? E : d, D < d ? D : d), (f ? (O & m) === 0 || (k & m) === 0 : O % a === 0 || k % a === 0) && (x(c, O, D), x(c, E, k), x(c, O, k));
				}
			}
		}
		let E = /* @__PURE__ */ new Map();
		await Promise.all([...y].map(async ([e, [t, n, r]]) => {
			E.set(e, await this.resolve(t, c, n, r));
		}));
		let D = (e, t, n) => {
			t = t < 0 ? 0 : t > d ? d : t, n = n < 0 ? 0 : n > d ? d : n;
			let r = f ? t >> p : Math.floor(t / a), i = f ? n >> p : Math.floor(n / a), o = E.get(h(e, r, i));
			if (!o) return 0;
			let s = c - o.order;
			if (s === 0) return o.fill[(n - i * a) * a + (t - r * a)];
			let l = 2 ** s, u = o.width, m = (t + .5) / l - .5 - (r >> s) * u, g = (n + .5) / l - .5 - (i >> s) * u;
			m = m < 0 ? 0 : m > u - 1 ? u - 1 : m, g = g < 0 ? 0 : g > u - 1 ? u - 1 : g;
			let _ = m | 0, v = g | 0, y = _ < u - 1 ? _ + 1 : u - 1, b = v < u - 1 ? v + 1 : u - 1, x = m - _, S = g - v, C = o.fill;
			return (C[v * u + _] * (1 - x) + C[v * u + y] * x) * (1 - S) + (C[b * u + _] * (1 - x) + C[b * u + y] * x) * S;
		}, O = new Uint8Array(o * o * 3), k = -1, A, j = o * o, M = a - 1;
		if (f) for (let e = 0, t = 0; e < j; e++, t += 3) {
			let n = g[e], r = _[e], i = v[e], o = r >= 0 ? r | 0 : Math.floor(r), s = i >= 0 ? i | 0 : Math.floor(i), u = r - o, d = i - s, f;
			if (o >= 0 && s >= 0) {
				let e = o & m, r = s & m;
				if (e < M && r < M) {
					let i = (n * l + (s >> p)) * l + (o >> p);
					i !== k && (k = i, A = E.get(i));
					let m = A;
					if (!m) {
						O[t] = 128;
						continue;
					}
					if (m.order === c) {
						let n = m.fill, i = (r << p) + e, o = 1 - u;
						f = (n[i] * o + n[i + 1] * u) * (1 - d) + (n[i + a] * o + n[i + a + 1] * u) * d;
						let s = f + 32768;
						s > 0 ? s > 65535.99 && (s = 65535.99) : s = 0;
						let c = s | 0;
						O[t] = c >> 8, O[t + 1] = c & 255, O[t + 2] = (s - c) * 256 | 0;
						continue;
					}
				}
			}
			let h = 1 - u;
			f = (D(n, o, s) * h + D(n, o + 1, s) * u) * (1 - d) + (D(n, o, s + 1) * h + D(n, o + 1, s + 1) * u) * d;
			let y = f + 32768;
			y > 0 ? y > 65535.99 && (y = 65535.99) : y = 0;
			let b = y | 0;
			O[t] = b >> 8, O[t + 1] = b & 255, O[t + 2] = (y - b) * 256 | 0;
		}
		else for (let e = 0, t = 0; e < j; e++, t += 3) {
			let n = g[e], r = _[e], i = v[e], o = Math.floor(r), s = Math.floor(i), u = r - o, d = i - s, f;
			if (o >= 0 && s >= 0) {
				let e = Math.floor(o / a), r = Math.floor(s / a), i = o - e * a, p = s - r * a;
				if (i < M && p < M) {
					let o = (n * l + r) * l + e;
					o !== k && (k = o, A = E.get(o));
					let s = A;
					if (!s) {
						O[t] = 128;
						continue;
					}
					if (s.order === c) {
						let e = s.fill, n = p * a + i, r = 1 - u;
						f = (e[n] * r + e[n + 1] * u) * (1 - d) + (e[n + a] * r + e[n + a + 1] * u) * d;
						let o = f + 32768;
						o > 0 ? o > 65535.99 && (o = 65535.99) : o = 0;
						let c = o | 0;
						O[t] = c >> 8, O[t + 1] = c & 255, O[t + 2] = (o - c) * 256 | 0;
						continue;
					}
				}
			}
			let p = 1 - u;
			f = (D(n, o, s) * p + D(n, o + 1, s) * u) * (1 - d) + (D(n, o, s + 1) * p + D(n, o + 1, s + 1) * u) * d;
			let m = f + 32768;
			m > 0 ? m > 65535.99 && (m = 65535.99) : m = 0;
			let h = m | 0;
			O[t] = h >> 8, O[t + 1] = h & 255, O[t + 2] = (m - h) * 256 | 0;
		}
		return yc(o, o, O);
	}
}, Ac = class {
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
			t = n.index().then((e) => e.kind === "raster-dem" ? new kc((e, t, r, i) => n.readRaw(e, t, r, i), Promise.resolve(e), {
				...this.options.dem,
				...this.options.bundles?.[n.baseUrl]?.dem
			}) : null), t.catch(() => this.dems.delete(e)), this.dems.set(e, t);
		}
		return t;
	}
	archive(e) {
		let t = this.archives.get(e);
		return t || (t = new oc(e, this.options), this.archives.set(e, t)), t;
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
function jc(e, t = (e) => new Ac(e)) {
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
var Mc = class {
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
function Nc(e, t, n, r) {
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
var Pc = /^(.*)\/(\d+)\/(\d+)\/(\d+)(?:\.[a-z]+)?$/, Fc = (e) => e.replace(/\/+$/, ""), Ic = (e, t, n) => JSON.stringify([
	e,
	t,
	n
]) + "/", Lc = class {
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
			this.backend = new Mc(r, l, c, a ?? 1);
		} else this.local = new Ac(c), this.backend = this.local;
	}
	optionsFor(e) {
		e = Fc(e);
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
		let n = Fc(e);
		if (this.orderOffsets.get(n) !== t) {
			t === void 0 ? this.orderOffsets.delete(n) : this.orderOffsets.set(n, t);
			for (let e = this.prefetchQueue.length - 1; e >= 0; e--) {
				let t = this.prefetchQueue[e];
				t.base !== n || t.healpix || (this.prefetchQueue.splice(e, 1), this.prefetchSeen.delete(`${Ic(n, !1, t.orderOffset)}${t.z}/${t.x}/${t.y}`));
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
		let i = t.url.slice(r.length), a = Pc.exec(i);
		if (!a) return { data: e ? await this.healpixTileJson(i) : await this.tileJson(i) };
		let [, o, s, c, l] = a, u = Fc(o);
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
		for (let i of this.queued) r.set(i, e ? (i.healpix ? Bc : zc)(i.z, i.x, i.y, t, n) : i.seq);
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
		let o = Ic(e, i, a);
		this.prefetchSeen.add(`${o}${t}/${n}/${r}`);
		let s = Nc(t, n, r, this.prefetchMinZoom).filter(([e, t, n]) => !this.prefetchSeen.has(`${o}${e}/${t}/${n}`)).map(([t, n, r]) => (this.prefetchSeen.add(`${o}${t}/${n}/${r}`), {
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
					!e.healpix && this.orderOffsets.get(e.base) !== e.orderOffset ? this.prefetchSeen.delete(`${Ic(e.base, !1, e.orderOffset)}${e.z}/${e.x}/${e.y}`) : (t.kind === "raster-dem" || e.z >= n) && await this.backend.prefetch(e.base, e.z, e.x, e.y, e.healpix, e.orderOffset);
				} catch {}
				this.prefetching--, this.pumpPrefetch();
			})();
		}
	}
	minZoomFor(e, t) {
		let n = this.optionsFor(e), r = Rc(nc(n.overview, t.minOrder), t.minOrder + 1);
		return n.minZoom === void 0 ? r : Math.min(r, n.minZoom);
	}
	healpixMinZoomFor(e, t) {
		let n = this.optionsFor(e), r = Rc(nc(n.overview, t.minOrder), t.minOrder + 3);
		return n.minZoom === void 0 ? r : Math.min(r, n.minZoom);
	}
	async healpixTileJson(e) {
		let t = `${this.scheme}-healpix://`, n = Fc(e), r = await this.backend.index(n);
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
		let t = Fc(e), n = await this.backend.index(t);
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
function Rc(e, t) {
	return e ? Math.min(t, e.minZoom) : t;
}
function zc(e, t, n, r, i) {
	let a = 2 ** e, o = (t + .5) / a * 360 - 180, s = Math.atan(Math.sinh(Math.PI * (1 - 2 * (n + .5) / a))) * 180 / Math.PI, c = Math.abs(o - r) % 360;
	return c > 180 && (c = 360 - c), Math.hypot(c * Math.cos((s + i) / 2 * Math.PI / 180), s - i);
}
function Bc(e, t, n, r, i) {
	let a = 8 / 2 ** e, o = Es((t + .5) * a, 1 - (n + .5) * a);
	if (!o) return 1e400;
	let s = Math.abs(o[0] - r) % 360;
	return s > 180 && (s = 360 - s), Math.hypot(s * Math.cos((o[1] + i) / 2 * Math.PI / 180), o[1] - i);
}
// src/worker.ts?worker&inline
var Vc = "(function(){var e=Uint8Array,t=Uint16Array,n=Int32Array,r=new e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),o=function(e,r){for(var i=new t(31),a=0;a<31;++a)i[a]=r+=1<<e[a-1];for(var o=new n(i[30]),a=1;a<30;++a)for(var s=i[a];s<i[a+1];++s)o[s]=s-i[a]<<5|a;return{b:i,r:o}},s=o(r,2),c=s.b,l=s.r;c[28]=258,l[258]=28;var u=o(i,0),d=u.b;u.r;for(var f=new t(32768),p=0;p<32768;++p){var m=(p&43690)>>1|(p&21845)<<1;m=(m&52428)>>2|(m&13107)<<2,m=(m&61680)>>4|(m&3855)<<4,f[p]=((m&65280)>>8|(m&255)<<8)>>1}for(var h=(function(e,n,r){for(var i=e.length,a=0,o=new t(n);a<i;++a)e[a]&&++o[e[a]-1];var s=new t(n);for(a=1;a<n;++a)s[a]=s[a-1]+o[a-1]<<1;var c;if(r){c=new t(1<<n);var l=15-n;for(a=0;a<i;++a)if(e[a])for(var u=a<<4|e[a],d=n-e[a],p=s[e[a]-1]++<<d,m=p|(1<<d)-1;p<=m;++p)c[f[p]>>l]=u}else for(c=new t(i),a=0;a<i;++a)e[a]&&(c[a]=f[s[e[a]-1]++]>>15-e[a]);return c}),g=new e(288),p=0;p<144;++p)g[p]=8;for(var p=144;p<256;++p)g[p]=9;for(var p=256;p<280;++p)g[p]=7;for(var p=280;p<288;++p)g[p]=8;for(var _=new e(32),p=0;p<32;++p)_[p]=5;var v=/*#__PURE__*/ h(g,9,1),y=/*#__PURE__*/ h(_,5,1),b=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},x=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},S=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},C=function(e){return(e+7)/8|0},w=function(t,n,r){return(n==null||n<0)&&(n=0),(r==null||r>t.length)&&(r=t.length),new e(t.subarray(n,r))},T=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],E=function(e,t,n){var r=Error(t||T[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,E),!n)throw r;return r},D=function(t,n,o,s){var l=t.length,u=s?s.length:0,f=l*8,p=!o,m=n.i,g=p||m!=2,_=n.f||0,T=n.p||0,D=n.b||0,O=n.l,k=n.d,A=n.m,j=n.n;if(!l||_&&!O)return p?new e(0):o.subarray(0,n.b||0);p&&(o=new e(l*3));var M=function(t){var n=o.length;if(t>n){var r=new e(Math.max(n*2,t));r.set(o),o=r}};do{if(!O){_=x(t,T,1);var ee=x(t,T+1,3);if(T+=3,!ee){var N=C(T)+4,te=t[N-4]|t[N-3]<<8,ne=N+te;if(ne>l){m&&E(0);break}g&&M(D+te),o.set(t.subarray(N,Math.min(ne,N+o.length-D)),D),n.b=D+=te,n.p=T=ne*8,n.f=_;continue}if(ee==1)O=v,k=y,A=9,j=5;else if(ee==2){var re=x(t,T,31)+257,ie=x(t,T+10,15)+4,P=re+x(t,T+5,31)+1;T+=14;for(var F=new e(P),ae=new e(19),I=0;I<ie;++I)ae[a[I]]=x(t,T+I*3,7);T+=ie*3;for(var oe=b(ae),se=(1<<oe)-1,ce=h(ae,oe,1),I=0;I<P;){var le=ce[x(t,T,se)];T+=le&15;var N=le>>4;if(N<16)F[I++]=N;else{var ue=0,de=0;for(N==16?(de=3+x(t,T,3),T+=2,ue=F[I-1]):N==17?(de=3+x(t,T,7),T+=3):N==18&&(de=11+x(t,T,127),T+=7);de--;)F[I++]=ue}}var fe=F.subarray(0,re),pe=F.subarray(re);A=b(fe),j=b(pe),O=h(fe,A,1),k=h(pe,j,1)}else E(1);if(T>f){m&&E(0);break}}g&&M(D+131072);for(var me=(1<<A)-1,he=(1<<j)-1,ge=T;;ge=T){var ue=O[S(t,T)&me],_e=ue>>4;if(T+=ue&15,T>f){m&&E(0);break}if(ue||E(2),_e<256)o[D++]=_e;else if(_e==256){ge=T,O=null;break}else{var ve=_e-254;if(_e>264){var I=_e-257,ye=r[I];ve=x(t,T,(1<<ye)-1)+c[I],T+=ye}var R=k[S(t,T)&he],be=R>>4;R||E(3),T+=R&15;var pe=d[be];if(be>3){var ye=i[be];pe+=S(t,T)&(1<<ye)-1,T+=ye}if(T>f){m&&E(0);break}g&&M(D+131072);var xe=D+ve;if(D<pe){var Se=u-pe,Ce=Math.min(pe,xe);for(Se+D<0&&E(3);D<Ce;++D)o[D]=s[Se+D]}for(;D<xe;++D)o[D]=o[D-pe]}}n.l=O,n.p=ge,n.b=D,n.f=_,O&&(_=1,n.m=A,n.d=k,n.n=j)}while(!_&&(g||D<o.length));return D!=o.length&&p?w(o,0,D):o.subarray(0,D)},O=/*#__PURE__*/ new e(0),k=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&E(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},A=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},j=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&E(6,`invalid zlib data`),(e[1]>>5&1)==+!t&&E(6,`invalid zlib data: `+(e[1]&32?`need`:`unexpected`)+` dictionary`),(e[1]>>3&4)+2};function M(e,t){return D(e,{i:2},t&&t.out,t&&t.dictionary)}function ee(t,n){var r=k(t),i=t.length-r-8,a=A(t);return(i<0||a>i*1032)&&E(6,`invalid gzip data`),D(t.subarray(r,-8),{i:2},n&&n.out||new e(a),n&&n.dictionary)}function N(e,t){return D(e.subarray(j(e,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}function te(e,t){return e[0]==31&&e[1]==139&&e[2]==8?ee(e,t):(e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31?M(e,t):N(e,t)}var ne=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{ne.decode(O,{stream:!0})}catch{}var re=Object.defineProperty,ie=Math.pow,P=(e,t)=>re(e,`name`,{value:t,configurable:!0}),F=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())});P((e,t)=>{let n=!1,r=``;return new(L.GridLayer.extend({createTile:P((t,i)=>{let a=document.createElement(`img`),o=new AbortController,s=o.signal;return a.cancel=()=>{o.abort()},n||=(e.getHeader().then(e=>{e.tileType===1||e.tileType===6?console.error(`Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details.`):e.tileType===2?r=`image/png`:e.tileType===3?r=`image/jpeg`:e.tileType===4?r=`image/webp`:e.tileType===5&&(r=`image/avif`)}),!0),e.getZxy(t.z,t.x,t.y,s).then(e=>{if(e){let t=new Blob([e.data],{type:r}),n=window.URL.createObjectURL(t);a.src=n}else a.style.display=`none`;a.cancel=void 0,i(void 0,a)}).catch(e=>{if(e.name!==`AbortError`)throw e}),a},`createTile`),_removeTile:P(function(e){let t=this._tiles[e];t&&(t.el.cancel&&t.el.cancel(),t.el.src&&window.URL.revokeObjectURL(t.el.src),t.el.width=0,t.el.height=0,t.el.deleted=!0,L.DomUtil.remove(t.el),delete this._tiles[e],this.fire(`tileunload`,{tile:t.el,coords:this._keyToTileCoords(e)}))},`_removeTile`)}))(t)},`leafletRasterLayer`);var ae=P(e=>(t,n)=>{if(n instanceof AbortController)return e(t,n);let r=new AbortController;return e(t,r).then(e=>n(void 0,e.data,e.cacheControl||``,e.expires||``),e=>n(e)).catch(e=>n(e)),{cancel:P(()=>r.abort(),`cancel`)}},`v3compat`);P(class{constructor(e){this.tilev4=P((e,t)=>F(this,null,function*(){if(e.type===`json`){let n=e.url.substr(10),r=this.tiles.get(n);if(r||(r=new ke(n),this.tiles.set(n,r)),this.metadata){let n=yield r.getTileJson(e.url);return t.signal.throwIfAborted(),{data:n}}let i=yield r.getHeader();return t.signal.throwIfAborted(),(i.minLon>=i.maxLon||i.minLat>=i.maxLat)&&console.error(`Bounds of PMTiles archive ${i.minLon},${i.minLat},${i.maxLon},${i.maxLat} are not valid.`),{data:{tiles:[`${e.url}/{z}/{x}/{y}`],minzoom:i.minZoom,maxzoom:i.maxZoom,bounds:[i.minLon,i.minLat,i.maxLon,i.maxLat]}}}let n=/* @__PURE__ */ new RegExp(/pmtiles:\\/\\/(.+)\\/(\\d+)\\/(\\d+)\\/(\\d+)/),r=e.url.match(n);if(!r)throw Error(`Invalid PMTiles protocol URL`);let i=r[1],a=this.tiles.get(i);a||(a=new ke(i),this.tiles.set(i,a));let o=r[2],s=r[3],c=r[4],l=yield a?.getZxy(+o,+s,+c,t.signal);if(t.signal.throwIfAborted(),l)return{data:new Uint8Array(l.data),cacheControl:l.cacheControl,expires:l.expires};let u=yield a.getHeader();if(u.tileType===1||u.tileType===6){if(this.errorOnMissingTile)throw Error(`Tile not found.`);return{data:/* @__PURE__ */ new Uint8Array}}return{data:null}}),`tilev4`),this.tile=ae(this.tilev4),this.tiles=/* @__PURE__ */ new Map,this.metadata=e?.metadata||!1,this.errorOnMissingTile=e?.errorOnMissingTile||!1}add(e){this.tiles.set(e.source.getKey(),e)}get(e){return this.tiles.get(e)}},`Protocol`);function I(e,t){return(t>>>0)*4294967296+(e>>>0)}P(I,`toNum`);function oe(e,t){let n=t.buf,r=n[t.pos++],i=(r&112)>>4;if(r<128||(r=n[t.pos++],i|=(r&127)<<3,r<128)||(r=n[t.pos++],i|=(r&127)<<10,r<128)||(r=n[t.pos++],i|=(r&127)<<17,r<128)||(r=n[t.pos++],i|=(r&127)<<24,r<128)||(r=n[t.pos++],i|=(r&1)<<31,r<128))return I(e,i);throw Error(`Expected varint not more than 10 bytes`)}P(oe,`readVarintRemainder`);function se(e){let t=e.buf,n=t[e.pos++],r=n&127;return n<128||(n=t[e.pos++],r|=(n&127)<<7,n<128)||(n=t[e.pos++],r|=(n&127)<<14,n<128)||(n=t[e.pos++],r|=(n&127)<<21,n<128)?r:(n=t[e.pos],r|=(n&15)<<28,oe(r,e))}P(se,`readVarint`);function ce(e,t,n,r,i){return i===0?r===0?[n,t]:[e-1-n,e-1-t]:[t,n]}P(ce,`rotate`);function le(e,t,n){if(e>26)throw Error(`Tile zoom level exceeds max safe number limit (26)`);if(t>=1<<e||n>=1<<e)throw Error(`tile x/y outside zoom level bounds`);let r=((1<<e)*(1<<e)-1)/3,i=e-1,[a,o]=[t,n];for(let e=1<<i;e>0;e>>=1){let t=a&e,n=o&e;r+=(3*t^n)*(1<<i),[a,o]=ce(e,a,o,t,n),i--}return r}P(le,`zxyToTileId`);function ue(e){let t=3*e+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}P(ue,`tileIdToZ`);function de(e){let t=ue(e)>>1;if(t>26)throw Error(`Tile zoom level exceeds max safe number limit (26)`);let n=e-((1<<t)*(1<<t)-1)/3,r=0,i=0,a=1<<t;for(let e=1;e<a;e<<=1){let t=e&n/2,a=e&(n^t);[r,i]=ce(e,r,i,t,a),n/=2,r+=t,i+=a}return[t,r,i]}P(de,`tileIdToZxy`);var fe=(e=>(e[e.Unknown=0]=`Unknown`,e[e.None=1]=`None`,e[e.Gzip=2]=`Gzip`,e[e.Brotli=3]=`Brotli`,e[e.Zstd=4]=`Zstd`,e))(fe||{});function pe(e,t){return F(this,null,function*(){if(t===1||t===0)return e;if(t===2){if(globalThis.DecompressionStream===void 0)return te(new Uint8Array(e));let t=new Response(e).body;if(!t)throw Error(`Failed to read response stream`);let n=t.pipeThrough(new globalThis.DecompressionStream(`gzip`));return new Response(n).arrayBuffer()}throw Error(`Compression method not supported`)})}P(pe,`defaultDecompress`);var me=(e=>(e[e.Unknown=0]=`Unknown`,e[e.Mvt=1]=`Mvt`,e[e.Png=2]=`Png`,e[e.Jpeg=3]=`Jpeg`,e[e.Webp=4]=`Webp`,e[e.Avif=5]=`Avif`,e[e.Mlt=6]=`Mlt`,e))(me||{});function he(e){return e===1?`.mvt`:e===2?`.png`:e===3?`.jpg`:e===4?`.webp`:e===5?`.avif`:e===6?`.mlt`:``}P(he,`tileTypeExt`);var ge=127;function _e(e,t){let n=0,r=e.length-1;for(;n<=r;){let i=r+n>>1,a=t-e[i].tileId;if(a>0)n=i+1;else if(a<0)r=i-1;else return e[i]}return r>=0&&(e[r].runLength===0||t-e[r].tileId<e[r].runLength)?e[r]:null}P(_e,`findTile`),P(class{constructor(e){this.file=e}getKey(){return this.file.name}getBytes(e,t){return F(this,null,function*(){return{data:yield this.file.slice(e,e+t).arrayBuffer()}})}},`FileSource`);var ve=class{constructor(e,t=new Headers,n=void 0){this.url=e,this.customHeaders=t,this.credentials=n,this.mustReload=!1;let r=``;`navigator`in globalThis&&(r=globalThis.navigator?.userAgent??``);let i=r.indexOf(`Windows`)>-1,a=/Chrome|Chromium|Edg|OPR|Brave/.test(r);this.chromeWindowsNoCache=!1,i&&a&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(e){this.customHeaders=e}getBytes(e,t,n,r){return F(this,null,function*(){let i,a;n?a=n:(i=new AbortController,a=i.signal);let o=new Headers(this.customHeaders);o.set(`range`,`bytes=${e}-${e+t-1}`);let s;this.mustReload?s=`reload`:this.chromeWindowsNoCache&&(s=`no-store`);let c=yield fetch(this.url,{signal:a,cache:s,headers:o,credentials:this.credentials});if(e===0&&c.status===416){let e=c.headers.get(`Content-Range`);if(!e||!e.startsWith(`bytes */`))throw Error(`Missing content-length on 416 response`);let t=+e.substr(8);o.set(`range`,`bytes=0-${t-1}`),c=yield fetch(this.url,{signal:a,cache:`reload`,headers:o,credentials:this.credentials})}let l=c.headers.get(`Etag`);if(l!=null&&l.startsWith(`W/`)&&(l=null),c.status===416||r&&l&&l!==r)throw this.mustReload=!0,new Ce(`Server returned non-matching ETag ${r} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(c.status>=300)throw Error(`Bad response code: ${c.status}`);let u=c.headers.get(`Content-Length`);if(c.status===200&&(!u||+u>t))throw i&&i.abort(),/* @__PURE__ */ Error(`Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.`);return{data:yield c.arrayBuffer(),etag:l||void 0,cacheControl:c.headers.get(`Cache-Control`)||void 0,expires:c.headers.get(`Expires`)||void 0}})}};P(ve,`FetchSource`);var ye=ve;function R(e,t){let n=e.getUint32(t+4,!0),r=e.getUint32(t+0,!0);return n*ie(2,32)+r}P(R,`getUint64`);function be(e,t){let n=new DataView(e),r=n.getUint8(7);if(r>3)throw Error(`Archive is spec version ${r} but this library supports up to spec version 3`);return{specVersion:r,rootDirectoryOffset:R(n,8),rootDirectoryLength:R(n,16),jsonMetadataOffset:R(n,24),jsonMetadataLength:R(n,32),leafDirectoryOffset:R(n,40),leafDirectoryLength:R(n,48),tileDataOffset:R(n,56),tileDataLength:R(n,64),numAddressedTiles:R(n,72),numTileEntries:R(n,80),numTileContents:R(n,88),clustered:n.getUint8(96)===1,internalCompression:n.getUint8(97),tileCompression:n.getUint8(98),tileType:n.getUint8(99),minZoom:n.getUint8(100),maxZoom:n.getUint8(101),minLon:n.getInt32(102,!0)/1e7,minLat:n.getInt32(106,!0)/1e7,maxLon:n.getInt32(110,!0)/1e7,maxLat:n.getInt32(114,!0)/1e7,centerZoom:n.getUint8(118),centerLon:n.getInt32(119,!0)/1e7,centerLat:n.getInt32(123,!0)/1e7,etag:t}}P(be,`bytesToHeader`);function xe(e){let t={buf:new Uint8Array(e),pos:0},n=se(t),r=[],i=0;for(let e=0;e<n;e++){let e=se(t);r.push({tileId:i+e,offset:0,length:0,runLength:1}),i+=e}for(let e=0;e<n;e++)r[e].runLength=se(t);for(let e=0;e<n;e++)r[e].length=se(t);for(let e=0;e<n;e++){let n=se(t);n===0&&e>0?r[e].offset=r[e-1].offset+r[e-1].length:r[e].offset=n-1}return r}P(xe,`deserializeIndex`);var Se=class extends Error{};P(Se,`EtagMismatch`);var Ce=Se;function we(e,t){return F(this,null,function*(){let n=yield e.getBytes(0,16384);if(new DataView(n.data).getUint16(0,!0)!==19792)throw Error(`Wrong magic number for PMTiles archive`);let r=be(n.data.slice(0,ge),n.etag),i=n.data.slice(r.rootDirectoryOffset,r.rootDirectoryOffset+r.rootDirectoryLength),a=`${e.getKey()}|${r.etag||``}|${r.rootDirectoryOffset}|${r.rootDirectoryLength}`,o=xe(yield t(i,r.internalCompression));return[r,[a,o.length,o]]})}P(we,`getHeaderAndRoot`);function Te(e,t,n,r,i,a){return F(this,null,function*(){let o=xe(yield t((yield e.getBytes(n,r,a,i.etag)).data,i.internalCompression));if(o.length===0)throw Error(`Empty directory is invalid`);return o})}P(Te,`getDirectory`),P(class{constructor(e=100,t=!0,n=pe){this.cache=/* @__PURE__ */ new Map,this.maxCacheEntries=e,this.counter=1,this.decompress=n}getHeader(e){return F(this,null,function*(){let t=e.getKey(),n=this.cache.get(t);if(n)return n.lastUsed=this.counter++,n.data;let r=yield we(e,this.decompress);return r[1]&&this.cache.set(r[1][0],{lastUsed:this.counter++,data:r[1][2]}),this.cache.set(t,{lastUsed:this.counter++,data:r[0]}),this.prune(),r[0]})}getDirectory(e,t,n,r,i){return F(this,null,function*(){let a=`${e.getKey()}|${r.etag||``}|${t}|${n}`,o=this.cache.get(a);if(o)return o.lastUsed=this.counter++,o.data;let s=yield Te(e,this.decompress,t,n,r,i);return this.cache.set(a,{lastUsed:this.counter++,data:s}),this.prune(),s})}prune(){if(this.cache.size>this.maxCacheEntries){let e=1/0,t;this.cache.forEach((n,r)=>{n.lastUsed<e&&(e=n.lastUsed,t=r)}),t&&this.cache.delete(t)}}invalidate(e){return F(this,null,function*(){this.cache.delete(e.getKey())})}},`ResolvedValueCache`);var Ee=class{constructor(e=100,t=!0,n=pe){this.cache=/* @__PURE__ */ new Map,this.invalidations=/* @__PURE__ */ new Map,this.pendingFetches=/* @__PURE__ */ new Map,this.maxCacheEntries=e,this.counter=1,this.decompress=n}getHeader(e){return F(this,null,function*(){let t=e.getKey(),n=this.cache.get(t);if(n)return n.lastUsed=this.counter++,yield n.data;let r=new Promise((t,n)=>{we(e,this.decompress).then(e=>{e[1]&&this.cache.set(e[1][0],{lastUsed:this.counter++,data:Promise.resolve(e[1][2])}),t(e[0]),this.prune()}).catch(e=>{n(e)})});return this.cache.set(t,{lastUsed:this.counter++,data:r}),r})}trackSignal(e,t,n){t.refs++,n.addEventListener(`abort`,()=>{--t.refs<=0&&this.pendingFetches.get(e)===t&&(t.controller.abort(),this.cache.delete(e),this.pendingFetches.delete(e))},{once:!0})}getDirectory(e,t,n,r,i){return F(this,null,function*(){let a=`${e.getKey()}|${r.etag||``}|${t}|${n}`,o=this.cache.get(a);if(o){o.lastUsed=this.counter++;let e=this.pendingFetches.get(a);return e&&this.trackSignal(a,e,i??new AbortController().signal),yield o.data}let s=new AbortController,c={controller:s,refs:0};this.trackSignal(a,c,i??new AbortController().signal),this.pendingFetches.set(a,c);let l=new Promise((i,o)=>{Te(e,this.decompress,t,n,r,s.signal).then(e=>{this.pendingFetches.delete(a),i(e),this.prune()}).catch(e=>{o(e)})});return this.cache.set(a,{lastUsed:this.counter++,data:l}),l})}prune(){if(this.cache.size>=this.maxCacheEntries){let e=1/0,t;this.cache.forEach((n,r)=>{n.lastUsed<e&&(e=n.lastUsed,t=r)}),t&&this.cache.delete(t)}}invalidate(e){return F(this,null,function*(){let t=e.getKey();if(this.invalidations.get(t))return yield this.invalidations.get(t);this.cache.delete(e.getKey());let n=new Promise((n,r)=>{this.getHeader(e).then(e=>{n(),this.invalidations.delete(t)}).catch(e=>{r(e)})});this.invalidations.set(t,n)})}};P(Ee,`SharedPromiseCache`);var De=Ee,Oe=class{constructor(e,t,n){this.source=typeof e==`string`?new ye(e):e,this.decompress=n||pe,this.cache=t||new De}getHeader(){return F(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(e,t,n,r){return F(this,null,function*(){let i=le(e,t,n),a=yield this.cache.getHeader(this.source);if(r?.throwIfAborted(),e<a.minZoom||e>a.maxZoom)return;let o=a.rootDirectoryOffset,s=a.rootDirectoryLength;for(let e=0;e<=3;e++){let e=yield this.cache.getDirectory(this.source,o,s,a,r);r?.throwIfAborted();let t=_e(e,i);if(t){if(t.runLength>0){let e=yield this.source.getBytes(a.tileDataOffset+t.offset,t.length,r,a.etag);return{data:yield this.decompress(e.data,a.tileCompression),cacheControl:e.cacheControl,expires:e.expires}}o=a.leafDirectoryOffset+t.offset,s=t.length}else return}throw Error(`Maximum directory depth exceeded`)})}getZxy(e,t,n,r){return F(this,null,function*(){try{return yield this.getZxyAttempt(e,t,n,r)}catch(i){if(i instanceof Ce)return this.cache.invalidate(this.source),yield this.getZxyAttempt(e,t,n,r);throw i}})}getMetadataAttempt(){return F(this,null,function*(){let e=yield this.cache.getHeader(this.source),t=yield this.source.getBytes(e.jsonMetadataOffset,e.jsonMetadataLength,void 0,e.etag),n=yield this.decompress(t.data,e.internalCompression),r=new TextDecoder(`utf-8`);return JSON.parse(r.decode(n))})}getMetadata(){return F(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(e){if(e instanceof Ce)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw e}})}getTileJson(e){return F(this,null,function*(){let t=yield this.getHeader(),n=yield this.getMetadata();return{tilejson:`3.0.0`,scheme:`xyz`,tiles:[`${e}/{z}/{x}/{y}${he(t.tileType)}`],vector_layers:n.vector_layers,attribution:n.attribution,description:n.description,name:n.name,version:n.version,bounds:[t.minLon,t.minLat,t.maxLon,t.maxLat],center:[t.centerLon,t.centerLat,t.centerZoom],minzoom:t.minZoom,maxzoom:t.maxZoom}})}};P(Oe,`PMTiles`);var ke=Oe,Ae=class{pm;queue=[];scheduled=!1;inFlight=0;waiting=[];maxGap;maxSpan;maxRequests;stats={requests:0,bytes:0,tiles:0};constructor(e,t={}){this.pm=e,this.maxGap=t.maxGap??131072,this.maxSpan=t.maxSpan??8388608,this.maxRequests=t.maxRequests??16}read(e,t,n){return new Promise((r,i)=>{this.queue.push({z:e,x:t,y:n,resolve:r,reject:i}),this.scheduled||(this.scheduled=!0,setTimeout(()=>void this.flush(),0))})}async locate(e,t,n,r){if(t<e.minZoom||t>e.maxZoom)return;let i=le(t,n,r),a=e.rootDirectoryOffset,o=e.rootDirectoryLength;for(let t=0;t<=3;t++){let t=_e(await this.pm.cache.getDirectory(this.pm.source,a,o,e),i);if(!t)return;if(t.runLength>0)return{offset:t.offset,length:t.length};a=e.leafDirectoryOffset+t.offset,o=t.length}throw Error(`PMTiles: maximum directory depth exceeded`)}async flush(){let e=this.queue;this.queue=[],this.scheduled=!1;let t;try{t=await this.pm.getHeader()}catch(t){for(let n of e)n.reject(t);return}let n=await Promise.all(e.map(e=>this.locate(t,e.z,e.x,e.y).then(t=>({w:e,r:t}),t=>(e.reject(t),null)))),r=[];for(let e of n)e&&(e.r?r.push({w:e.w,offset:e.r.offset,length:e.r.length}):e.w.resolve(void 0));r.sort((e,t)=>e.offset-t.offset);let i=[];for(let e of r){let t=i[i.length-1];if(t){let n=t[0].offset,r=Math.max(...t.map(e=>e.offset+e.length));if(e.offset-r<=this.maxGap&&e.offset+e.length-n<=this.maxSpan){t.push(e);continue}}i.push([e])}await Promise.all(i.map(e=>this.fetchGroup(t,e)))}async fetchGroup(e,t){let n=t[0].offset,r=Math.max(...t.map(e=>e.offset+e.length));for(;this.inFlight>=this.maxRequests;)await new Promise(e=>this.waiting.push(e));this.inFlight++;let i;try{i=(await this.pm.source.getBytes(e.tileDataOffset+n,r-n,void 0,e.etag)).data,this.stats.requests++,this.stats.bytes+=r-n,this.stats.tiles+=t.length}catch(e){for(let n of t)n.w.reject(e);return}finally{this.inFlight--,this.waiting.shift()?.()}await Promise.all(t.map(async t=>{try{let r=i.slice(t.offset-n,t.offset-n+t.length);t.w.resolve(new Uint8Array(await this.pm.decompress(r,e.tileCompression)))}catch(e){t.w.reject(e)}}))}},je=class{constructor(e,t,n){this._name=e,this.dataBuffer=t,typeof n==`number`?this._size=n:(this.nullabilityBuffer=n,this._size=n.size())}getValue(e){return this.nullabilityBuffer&&!this.nullabilityBuffer.get(e)?null:this.getValueFromBuffer(e)}has(e){return this.nullabilityBuffer?.get(e)||!this.nullabilityBuffer}get name(){return this._name}get size(){return this._size}},Me=class extends je{},Ne=class extends Me{getValueFromBuffer(e){return this.dataBuffer[e]}},Pe=class extends Me{getValueFromBuffer(e){return this.dataBuffer[e]}},Fe=class extends je{constructor(e,t,n,r){super(e,t,r),this.delta=n}},Ie=class extends Fe{constructor(e,t,n,r,i){super(e,i?Int32Array.of(t):Uint32Array.of(t),n,r)}getValueFromBuffer(e){return this.dataBuffer[0]+e*this.delta}},Le=class extends je{constructor(e,t,n,r){super(e,r?Int32Array.of(t):Uint32Array.of(t),n)}getValueFromBuffer(e){return this.dataBuffer[0]}},Re=class{constructor(e,t,n,r,i=4096){if(this._name=e,this._geometryVector=t,this._idVector=n,this._propertyVectors=r,this._extent=i,e.length===0)throw Error(`Missing layer name`)}get name(){return this._name}get idVector(){return this._idVector}get geometryVector(){return this._geometryVector}get propertyVectors(){return this._propertyVectors??[]}getPropertyVector(e){return this.propertyVectorsMap||=new Map(this.propertyVectors.map(e=>[e.name,e])),this.propertyVectorsMap.get(e)}get numFeatures(){return this.geometryVector.numGeometries}get extent(){return this._extent}getFeatures(){let e=[],t=this.geometryVector.getGeometries();for(let n=0;n<this.numFeatures;n++){let r;if(this.idVector){let e=this.idVector.getValue(n);e!==null&&(r=this.containsMaxSafeIntegerValues(this.idVector)?Number(e):e)}let i={coordinates:t[n],type:this.geometryVector.geometryType(n)},a={};for(let e of this.propertyVectors){if(!e)continue;let t=e.name,r=e.getValue(n);r!==null&&(a[t]=r)}e.push({id:r,geometry:i,properties:a})}return e}containsMaxSafeIntegerValues(e){return e instanceof Ne||e instanceof Le||e instanceof Ie||e instanceof Pe}};let ze={FEATURE:0,VERTEX:1},z={BOOLEAN:0,INT_8:1,UINT_8:2,INT_32:3,UINT_32:4,INT_64:5,UINT_64:6,FLOAT:7,DOUBLE:8,STRING:9},Be={GEOMETRY:0,STRUCT:1,MAP:2},Ve={ID:0};var He=class{constructor(e){this.value=e}get(){return this.value}set(e){this.value=e}increment(){return this.value++}add(e){this.value+=e}},B;(function(e){e.NONE=`NONE`,e.DELTA=`DELTA`,e.COMPONENTWISE_DELTA=`COMPONENTWISE_DELTA`,e.RLE=`RLE`,e.MORTON=`MORTON`})(B||={});var V;(function(e){e.NONE=`NONE`,e.FAST_PFOR=`FAST_PFOR`,e.VARINT=`VARINT`})(V||={});let Ue=/* @__PURE__ */ new Uint32Array(33);Ue[0]=0;for(let e=1;e<=32;e++)Ue[e]=e===32?0xffffffff:0xffffffff>>>32-e;let We=Ue,Ge=65536;function Ke(e,t){return e-e%t}function qe(e){return Ke(e+31,32)}function Je(e){if(!Number.isFinite(e)||e<=0)return Ge;let t=Ke(Math.floor(e),256);return t===0?256:t}function Ye(e){let t=e>>>0;return((t&255)<<24|(t&65280)<<8|t>>>8&65280|t>>>24&255)>>>0}function Xe(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0;n[i++]=a>>>0&3,n[i++]=a>>>2&3,n[i++]=a>>>4&3,n[i++]=a>>>6&3,n[i++]=a>>>8&3,n[i++]=a>>>10&3,n[i++]=a>>>12&3,n[i++]=a>>>14&3,n[i++]=a>>>16&3,n[i++]=a>>>18&3,n[i++]=a>>>20&3,n[i++]=a>>>22&3,n[i++]=a>>>24&3,n[i++]=a>>>26&3,n[i++]=a>>>28&3,n[i++]=a>>>30&3,n[i++]=o>>>0&3,n[i++]=o>>>2&3,n[i++]=o>>>4&3,n[i++]=o>>>6&3,n[i++]=o>>>8&3,n[i++]=o>>>10&3,n[i++]=o>>>12&3,n[i++]=o>>>14&3,n[i++]=o>>>16&3,n[i++]=o>>>18&3,n[i++]=o>>>20&3,n[i++]=o>>>22&3,n[i++]=o>>>24&3,n[i++]=o>>>26&3,n[i++]=o>>>28&3,n[i]=o>>>30&3}function Ze(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0;n[i++]=a>>>0&7,n[i++]=a>>>3&7,n[i++]=a>>>6&7,n[i++]=a>>>9&7,n[i++]=a>>>12&7,n[i++]=a>>>15&7,n[i++]=a>>>18&7,n[i++]=a>>>21&7,n[i++]=a>>>24&7,n[i++]=a>>>27&7,n[i++]=(a>>>30|(o&1)<<2)&7,n[i++]=o>>>1&7,n[i++]=o>>>4&7,n[i++]=o>>>7&7,n[i++]=o>>>10&7,n[i++]=o>>>13&7,n[i++]=o>>>16&7,n[i++]=o>>>19&7,n[i++]=o>>>22&7,n[i++]=o>>>25&7,n[i++]=o>>>28&7,n[i++]=(o>>>31|(s&3)<<1)&7,n[i++]=s>>>2&7,n[i++]=s>>>5&7,n[i++]=s>>>8&7,n[i++]=s>>>11&7,n[i++]=s>>>14&7,n[i++]=s>>>17&7,n[i++]=s>>>20&7,n[i++]=s>>>23&7,n[i++]=s>>>26&7,n[i]=s>>>29&7}function Qe(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0;n[i++]=a>>>0&15,n[i++]=a>>>4&15,n[i++]=a>>>8&15,n[i++]=a>>>12&15,n[i++]=a>>>16&15,n[i++]=a>>>20&15,n[i++]=a>>>24&15,n[i++]=a>>>28&15,n[i++]=o>>>0&15,n[i++]=o>>>4&15,n[i++]=o>>>8&15,n[i++]=o>>>12&15,n[i++]=o>>>16&15,n[i++]=o>>>20&15,n[i++]=o>>>24&15,n[i++]=o>>>28&15,n[i++]=s>>>0&15,n[i++]=s>>>4&15,n[i++]=s>>>8&15,n[i++]=s>>>12&15,n[i++]=s>>>16&15,n[i++]=s>>>20&15,n[i++]=s>>>24&15,n[i++]=s>>>28&15,n[i++]=c>>>0&15,n[i++]=c>>>4&15,n[i++]=c>>>8&15,n[i++]=c>>>12&15,n[i++]=c>>>16&15,n[i++]=c>>>20&15,n[i++]=c>>>24&15,n[i]=c>>>28&15}function $e(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0;n[i++]=a>>>0&31,n[i++]=a>>>5&31,n[i++]=a>>>10&31,n[i++]=a>>>15&31,n[i++]=a>>>20&31,n[i++]=a>>>25&31,n[i++]=(a>>>30|(o&7)<<2)&31,n[i++]=o>>>3&31,n[i++]=o>>>8&31,n[i++]=o>>>13&31,n[i++]=o>>>18&31,n[i++]=o>>>23&31,n[i++]=(o>>>28|(s&1)<<4)&31,n[i++]=s>>>1&31,n[i++]=s>>>6&31,n[i++]=s>>>11&31,n[i++]=s>>>16&31,n[i++]=s>>>21&31,n[i++]=s>>>26&31,n[i++]=(s>>>31|(c&15)<<1)&31,n[i++]=c>>>4&31,n[i++]=c>>>9&31,n[i++]=c>>>14&31,n[i++]=c>>>19&31,n[i++]=c>>>24&31,n[i++]=(c>>>29|(l&3)<<3)&31,n[i++]=l>>>2&31,n[i++]=l>>>7&31,n[i++]=l>>>12&31,n[i++]=l>>>17&31,n[i++]=l>>>22&31,n[i]=l>>>27&31}function et(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0;n[i++]=a>>>0&63,n[i++]=a>>>6&63,n[i++]=a>>>12&63,n[i++]=a>>>18&63,n[i++]=a>>>24&63,n[i++]=(a>>>30|(o&15)<<2)&63,n[i++]=o>>>4&63,n[i++]=o>>>10&63,n[i++]=o>>>16&63,n[i++]=o>>>22&63,n[i++]=(o>>>28|(s&3)<<4)&63,n[i++]=s>>>2&63,n[i++]=s>>>8&63,n[i++]=s>>>14&63,n[i++]=s>>>20&63,n[i++]=s>>>26&63,n[i++]=c>>>0&63,n[i++]=c>>>6&63,n[i++]=c>>>12&63,n[i++]=c>>>18&63,n[i++]=c>>>24&63,n[i++]=(c>>>30|(l&15)<<2)&63,n[i++]=l>>>4&63,n[i++]=l>>>10&63,n[i++]=l>>>16&63,n[i++]=l>>>22&63,n[i++]=(l>>>28|(u&3)<<4)&63,n[i++]=u>>>2&63,n[i++]=u>>>8&63,n[i++]=u>>>14&63,n[i++]=u>>>20&63,n[i]=u>>>26&63}function tt(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0;n[i++]=a>>>0&127,n[i++]=a>>>7&127,n[i++]=a>>>14&127,n[i++]=a>>>21&127,n[i++]=(a>>>28|(o&7)<<4)&127,n[i++]=o>>>3&127,n[i++]=o>>>10&127,n[i++]=o>>>17&127,n[i++]=o>>>24&127,n[i++]=(o>>>31|(s&63)<<1)&127,n[i++]=s>>>6&127,n[i++]=s>>>13&127,n[i++]=s>>>20&127,n[i++]=(s>>>27|(c&3)<<5)&127,n[i++]=c>>>2&127,n[i++]=c>>>9&127,n[i++]=c>>>16&127,n[i++]=c>>>23&127,n[i++]=(c>>>30|(l&31)<<2)&127,n[i++]=l>>>5&127,n[i++]=l>>>12&127,n[i++]=l>>>19&127,n[i++]=(l>>>26|(u&1)<<6)&127,n[i++]=u>>>1&127,n[i++]=u>>>8&127,n[i++]=u>>>15&127,n[i++]=u>>>22&127,n[i++]=(u>>>29|(d&15)<<3)&127,n[i++]=d>>>4&127,n[i++]=d>>>11&127,n[i++]=d>>>18&127,n[i]=d>>>25&127}function nt(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0;n[i++]=a>>>0&255,n[i++]=a>>>8&255,n[i++]=a>>>16&255,n[i++]=a>>>24&255,n[i++]=o>>>0&255,n[i++]=o>>>8&255,n[i++]=o>>>16&255,n[i++]=o>>>24&255,n[i++]=s>>>0&255,n[i++]=s>>>8&255,n[i++]=s>>>16&255,n[i++]=s>>>24&255,n[i++]=c>>>0&255,n[i++]=c>>>8&255,n[i++]=c>>>16&255,n[i++]=c>>>24&255,n[i++]=l>>>0&255,n[i++]=l>>>8&255,n[i++]=l>>>16&255,n[i++]=l>>>24&255,n[i++]=u>>>0&255,n[i++]=u>>>8&255,n[i++]=u>>>16&255,n[i++]=u>>>24&255,n[i++]=d>>>0&255,n[i++]=d>>>8&255,n[i++]=d>>>16&255,n[i++]=d>>>24&255,n[i++]=f>>>0&255,n[i++]=f>>>8&255,n[i++]=f>>>16&255,n[i]=f>>>24&255}function rt(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0;n[i++]=a>>>0&511,n[i++]=a>>>9&511,n[i++]=a>>>18&511,n[i++]=(a>>>27|(o&15)<<5)&511,n[i++]=o>>>4&511,n[i++]=o>>>13&511,n[i++]=o>>>22&511,n[i++]=(o>>>31|(s&255)<<1)&511,n[i++]=s>>>8&511,n[i++]=s>>>17&511,n[i++]=(s>>>26|(c&7)<<6)&511,n[i++]=c>>>3&511,n[i++]=c>>>12&511,n[i++]=c>>>21&511,n[i++]=(c>>>30|(l&127)<<2)&511,n[i++]=l>>>7&511,n[i++]=l>>>16&511,n[i++]=(l>>>25|(u&3)<<7)&511,n[i++]=u>>>2&511,n[i++]=u>>>11&511,n[i++]=u>>>20&511,n[i++]=(u>>>29|(d&63)<<3)&511,n[i++]=d>>>6&511,n[i++]=d>>>15&511,n[i++]=(d>>>24|(f&1)<<8)&511,n[i++]=f>>>1&511,n[i++]=f>>>10&511,n[i++]=f>>>19&511,n[i++]=(f>>>28|(p&31)<<4)&511,n[i++]=p>>>5&511,n[i++]=p>>>14&511,n[i]=p>>>23&511}function it(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0,m=e[t+9]>>>0;n[i++]=a>>>0&1023,n[i++]=a>>>10&1023,n[i++]=a>>>20&1023,n[i++]=(a>>>30|(o&255)<<2)&1023,n[i++]=o>>>8&1023,n[i++]=o>>>18&1023,n[i++]=(o>>>28|(s&63)<<4)&1023,n[i++]=s>>>6&1023,n[i++]=s>>>16&1023,n[i++]=(s>>>26|(c&15)<<6)&1023,n[i++]=c>>>4&1023,n[i++]=c>>>14&1023,n[i++]=(c>>>24|(l&3)<<8)&1023,n[i++]=l>>>2&1023,n[i++]=l>>>12&1023,n[i++]=l>>>22&1023,n[i++]=u>>>0&1023,n[i++]=u>>>10&1023,n[i++]=u>>>20&1023,n[i++]=(u>>>30|(d&255)<<2)&1023,n[i++]=d>>>8&1023,n[i++]=d>>>18&1023,n[i++]=(d>>>28|(f&63)<<4)&1023,n[i++]=f>>>6&1023,n[i++]=f>>>16&1023,n[i++]=(f>>>26|(p&15)<<6)&1023,n[i++]=p>>>4&1023,n[i++]=p>>>14&1023,n[i++]=(p>>>24|(m&3)<<8)&1023,n[i++]=m>>>2&1023,n[i++]=m>>>12&1023,n[i]=m>>>22&1023}function at(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0,m=e[t+9]>>>0,h=e[t+10]>>>0;n[i++]=a>>>0&2047,n[i++]=a>>>11&2047,n[i++]=(a>>>22|(o&1)<<10)&2047,n[i++]=o>>>1&2047,n[i++]=o>>>12&2047,n[i++]=(o>>>23|(s&3)<<9)&2047,n[i++]=s>>>2&2047,n[i++]=s>>>13&2047,n[i++]=(s>>>24|(c&7)<<8)&2047,n[i++]=c>>>3&2047,n[i++]=c>>>14&2047,n[i++]=(c>>>25|(l&15)<<7)&2047,n[i++]=l>>>4&2047,n[i++]=l>>>15&2047,n[i++]=(l>>>26|(u&31)<<6)&2047,n[i++]=u>>>5&2047,n[i++]=u>>>16&2047,n[i++]=(u>>>27|(d&63)<<5)&2047,n[i++]=d>>>6&2047,n[i++]=d>>>17&2047,n[i++]=(d>>>28|(f&127)<<4)&2047,n[i++]=f>>>7&2047,n[i++]=f>>>18&2047,n[i++]=(f>>>29|(p&255)<<3)&2047,n[i++]=p>>>8&2047,n[i++]=p>>>19&2047,n[i++]=(p>>>30|(m&511)<<2)&2047,n[i++]=m>>>9&2047,n[i++]=m>>>20&2047,n[i++]=(m>>>31|(h&1023)<<1)&2047,n[i++]=h>>>10&2047,n[i]=h>>>21&2047}function ot(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0,m=e[t+9]>>>0,h=e[t+10]>>>0,g=e[t+11]>>>0;n[i++]=a>>>0&4095,n[i++]=a>>>12&4095,n[i++]=(a>>>24|(o&15)<<8)&4095,n[i++]=o>>>4&4095,n[i++]=o>>>16&4095,n[i++]=(o>>>28|(s&255)<<4)&4095,n[i++]=s>>>8&4095,n[i++]=s>>>20&4095,n[i++]=c>>>0&4095,n[i++]=c>>>12&4095,n[i++]=(c>>>24|(l&15)<<8)&4095,n[i++]=l>>>4&4095,n[i++]=l>>>16&4095,n[i++]=(l>>>28|(u&255)<<4)&4095,n[i++]=u>>>8&4095,n[i++]=u>>>20&4095,n[i++]=d>>>0&4095,n[i++]=d>>>12&4095,n[i++]=(d>>>24|(f&15)<<8)&4095,n[i++]=f>>>4&4095,n[i++]=f>>>16&4095,n[i++]=(f>>>28|(p&255)<<4)&4095,n[i++]=p>>>8&4095,n[i++]=p>>>20&4095,n[i++]=m>>>0&4095,n[i++]=m>>>12&4095,n[i++]=(m>>>24|(h&15)<<8)&4095,n[i++]=h>>>4&4095,n[i++]=h>>>16&4095,n[i++]=(h>>>28|(g&255)<<4)&4095,n[i++]=g>>>8&4095,n[i]=g>>>20&4095}function st(e,t,n,r){let i=r,a=e[t]>>>0,o=e[t+1]>>>0,s=e[t+2]>>>0,c=e[t+3]>>>0,l=e[t+4]>>>0,u=e[t+5]>>>0,d=e[t+6]>>>0,f=e[t+7]>>>0,p=e[t+8]>>>0,m=e[t+9]>>>0,h=e[t+10]>>>0,g=e[t+11]>>>0,_=e[t+12]>>>0,v=e[t+13]>>>0,y=e[t+14]>>>0,b=e[t+15]>>>0;n[i++]=a>>>0&65535,n[i++]=a>>>16&65535,n[i++]=o>>>0&65535,n[i++]=o>>>16&65535,n[i++]=s>>>0&65535,n[i++]=s>>>16&65535,n[i++]=c>>>0&65535,n[i++]=c>>>16&65535,n[i++]=l>>>0&65535,n[i++]=l>>>16&65535,n[i++]=u>>>0&65535,n[i++]=u>>>16&65535,n[i++]=d>>>0&65535,n[i++]=d>>>16&65535,n[i++]=f>>>0&65535,n[i++]=f>>>16&65535,n[i++]=p>>>0&65535,n[i++]=p>>>16&65535,n[i++]=m>>>0&65535,n[i++]=m>>>16&65535,n[i++]=h>>>0&65535,n[i++]=h>>>16&65535,n[i++]=g>>>0&65535,n[i++]=g>>>16&65535,n[i++]=_>>>0&65535,n[i++]=_>>>16&65535,n[i++]=v>>>0&65535,n[i++]=v>>>16&65535,n[i++]=y>>>0&65535,n[i++]=y>>>16&65535,n[i++]=b>>>0&65535,n[i]=b>>>16&65535}function ct(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0;n[i++]=t>>>0&1,n[i++]=t>>>1&1,n[i++]=t>>>2&1,n[i++]=t>>>3&1,n[i++]=t>>>4&1,n[i++]=t>>>5&1,n[i++]=t>>>6&1,n[i++]=t>>>7&1,n[i++]=t>>>8&1,n[i++]=t>>>9&1,n[i++]=t>>>10&1,n[i++]=t>>>11&1,n[i++]=t>>>12&1,n[i++]=t>>>13&1,n[i++]=t>>>14&1,n[i++]=t>>>15&1,n[i++]=t>>>16&1,n[i++]=t>>>17&1,n[i++]=t>>>18&1,n[i++]=t>>>19&1,n[i++]=t>>>20&1,n[i++]=t>>>21&1,n[i++]=t>>>22&1,n[i++]=t>>>23&1,n[i++]=t>>>24&1,n[i++]=t>>>25&1,n[i++]=t>>>26&1,n[i++]=t>>>27&1,n[i++]=t>>>28&1,n[i++]=t>>>29&1,n[i++]=t>>>30&1,n[i++]=t>>>31&1}}function lt(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0;n[i++]=t>>>0&3,n[i++]=t>>>2&3,n[i++]=t>>>4&3,n[i++]=t>>>6&3,n[i++]=t>>>8&3,n[i++]=t>>>10&3,n[i++]=t>>>12&3,n[i++]=t>>>14&3,n[i++]=t>>>16&3,n[i++]=t>>>18&3,n[i++]=t>>>20&3,n[i++]=t>>>22&3,n[i++]=t>>>24&3,n[i++]=t>>>26&3,n[i++]=t>>>28&3,n[i++]=t>>>30&3,n[i++]=r>>>0&3,n[i++]=r>>>2&3,n[i++]=r>>>4&3,n[i++]=r>>>6&3,n[i++]=r>>>8&3,n[i++]=r>>>10&3,n[i++]=r>>>12&3,n[i++]=r>>>14&3,n[i++]=r>>>16&3,n[i++]=r>>>18&3,n[i++]=r>>>20&3,n[i++]=r>>>22&3,n[i++]=r>>>24&3,n[i++]=r>>>26&3,n[i++]=r>>>28&3,n[i++]=r>>>30&3}}function ut(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0;n[i++]=t>>>0&7,n[i++]=t>>>3&7,n[i++]=t>>>6&7,n[i++]=t>>>9&7,n[i++]=t>>>12&7,n[i++]=t>>>15&7,n[i++]=t>>>18&7,n[i++]=t>>>21&7,n[i++]=t>>>24&7,n[i++]=t>>>27&7,n[i++]=(t>>>30|(r&1)<<2)&7,n[i++]=r>>>1&7,n[i++]=r>>>4&7,n[i++]=r>>>7&7,n[i++]=r>>>10&7,n[i++]=r>>>13&7,n[i++]=r>>>16&7,n[i++]=r>>>19&7,n[i++]=r>>>22&7,n[i++]=r>>>25&7,n[i++]=r>>>28&7,n[i++]=(r>>>31|(o&3)<<1)&7,n[i++]=o>>>2&7,n[i++]=o>>>5&7,n[i++]=o>>>8&7,n[i++]=o>>>11&7,n[i++]=o>>>14&7,n[i++]=o>>>17&7,n[i++]=o>>>20&7,n[i++]=o>>>23&7,n[i++]=o>>>26&7,n[i++]=o>>>29&7}}function dt(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0;n[i++]=t>>>0&15,n[i++]=t>>>4&15,n[i++]=t>>>8&15,n[i++]=t>>>12&15,n[i++]=t>>>16&15,n[i++]=t>>>20&15,n[i++]=t>>>24&15,n[i++]=t>>>28&15,n[i++]=r>>>0&15,n[i++]=r>>>4&15,n[i++]=r>>>8&15,n[i++]=r>>>12&15,n[i++]=r>>>16&15,n[i++]=r>>>20&15,n[i++]=r>>>24&15,n[i++]=r>>>28&15,n[i++]=o>>>0&15,n[i++]=o>>>4&15,n[i++]=o>>>8&15,n[i++]=o>>>12&15,n[i++]=o>>>16&15,n[i++]=o>>>20&15,n[i++]=o>>>24&15,n[i++]=o>>>28&15,n[i++]=s>>>0&15,n[i++]=s>>>4&15,n[i++]=s>>>8&15,n[i++]=s>>>12&15,n[i++]=s>>>16&15,n[i++]=s>>>20&15,n[i++]=s>>>24&15,n[i++]=s>>>28&15}}function ft(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0,c=e[a++]>>>0;n[i++]=t>>>0&31,n[i++]=t>>>5&31,n[i++]=t>>>10&31,n[i++]=t>>>15&31,n[i++]=t>>>20&31,n[i++]=t>>>25&31,n[i++]=(t>>>30|(r&7)<<2)&31,n[i++]=r>>>3&31,n[i++]=r>>>8&31,n[i++]=r>>>13&31,n[i++]=r>>>18&31,n[i++]=r>>>23&31,n[i++]=(r>>>28|(o&1)<<4)&31,n[i++]=o>>>1&31,n[i++]=o>>>6&31,n[i++]=o>>>11&31,n[i++]=o>>>16&31,n[i++]=o>>>21&31,n[i++]=o>>>26&31,n[i++]=(o>>>31|(s&15)<<1)&31,n[i++]=s>>>4&31,n[i++]=s>>>9&31,n[i++]=s>>>14&31,n[i++]=s>>>19&31,n[i++]=s>>>24&31,n[i++]=(s>>>29|(c&3)<<3)&31,n[i++]=c>>>2&31,n[i++]=c>>>7&31,n[i++]=c>>>12&31,n[i++]=c>>>17&31,n[i++]=c>>>22&31,n[i++]=c>>>27&31}}function pt(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0,c=e[a++]>>>0,l=e[a++]>>>0;n[i++]=t>>>0&63,n[i++]=t>>>6&63,n[i++]=t>>>12&63,n[i++]=t>>>18&63,n[i++]=t>>>24&63,n[i++]=(t>>>30|(r&15)<<2)&63,n[i++]=r>>>4&63,n[i++]=r>>>10&63,n[i++]=r>>>16&63,n[i++]=r>>>22&63,n[i++]=(r>>>28|(o&3)<<4)&63,n[i++]=o>>>2&63,n[i++]=o>>>8&63,n[i++]=o>>>14&63,n[i++]=o>>>20&63,n[i++]=o>>>26&63,n[i++]=s>>>0&63,n[i++]=s>>>6&63,n[i++]=s>>>12&63,n[i++]=s>>>18&63,n[i++]=s>>>24&63,n[i++]=(s>>>30|(c&15)<<2)&63,n[i++]=c>>>4&63,n[i++]=c>>>10&63,n[i++]=c>>>16&63,n[i++]=c>>>22&63,n[i++]=(c>>>28|(l&3)<<4)&63,n[i++]=l>>>2&63,n[i++]=l>>>8&63,n[i++]=l>>>14&63,n[i++]=l>>>20&63,n[i++]=l>>>26&63}}function mt(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0,c=e[a++]>>>0,l=e[a++]>>>0,u=e[a++]>>>0;n[i++]=t>>>0&127,n[i++]=t>>>7&127,n[i++]=t>>>14&127,n[i++]=t>>>21&127,n[i++]=(t>>>28|(r&7)<<4)&127,n[i++]=r>>>3&127,n[i++]=r>>>10&127,n[i++]=r>>>17&127,n[i++]=r>>>24&127,n[i++]=(r>>>31|(o&63)<<1)&127,n[i++]=o>>>6&127,n[i++]=o>>>13&127,n[i++]=o>>>20&127,n[i++]=(o>>>27|(s&3)<<5)&127,n[i++]=s>>>2&127,n[i++]=s>>>9&127,n[i++]=s>>>16&127,n[i++]=s>>>23&127,n[i++]=(s>>>30|(c&31)<<2)&127,n[i++]=c>>>5&127,n[i++]=c>>>12&127,n[i++]=c>>>19&127,n[i++]=(c>>>26|(l&1)<<6)&127,n[i++]=l>>>1&127,n[i++]=l>>>8&127,n[i++]=l>>>15&127,n[i++]=l>>>22&127,n[i++]=(l>>>29|(u&15)<<3)&127,n[i++]=u>>>4&127,n[i++]=u>>>11&127,n[i++]=u>>>18&127,n[i++]=u>>>25&127}}function ht(e,t,n,r){let i=r,a=t;for(let t=0;t<8;t++){let t=e[a++]>>>0,r=e[a++]>>>0,o=e[a++]>>>0,s=e[a++]>>>0,c=e[a++]>>>0,l=e[a++]>>>0,u=e[a++]>>>0,d=e[a++]>>>0;n[i++]=t>>>0&255,n[i++]=t>>>8&255,n[i++]=t>>>16&255,n[i++]=t>>>24&255,n[i++]=r>>>0&255,n[i++]=r>>>8&255,n[i++]=r>>>16&255,n[i++]=r>>>24&255,n[i++]=o>>>0&255,n[i++]=o>>>8&255,n[i++]=o>>>16&255,n[i++]=o>>>24&255,n[i++]=s>>>0&255,n[i++]=s>>>8&255,n[i++]=s>>>16&255,n[i++]=s>>>24&255,n[i++]=c>>>0&255,n[i++]=c>>>8&255,n[i++]=c>>>16&255,n[i++]=c>>>24&255,n[i++]=l>>>0&255,n[i++]=l>>>8&255,n[i++]=l>>>16&255,n[i++]=l>>>24&255,n[i++]=u>>>0&255,n[i++]=u>>>8&255,n[i++]=u>>>16&255,n[i++]=u>>>24&255,n[i++]=d>>>0&255,n[i++]=d>>>8&255,n[i++]=d>>>16&255,n[i++]=d>>>24&255}}function gt(e,t,n,r){let i=r,a=t;for(let t=0;t<128;t++){let t=e[a++]>>>0;n[i++]=t&65535,n[i++]=t>>>16&65535}}function _t(e,t,n,r,i){let a=We[i]>>>0,o=t,s=0,c=e[o]>>>0,l=r;for(let t=0;t<8;t++){for(let t=0;t<32;t++)if(s+i<=32){let r=c>>>s&a;n[l+t]=r|0,s+=i,s===32&&(s=0,o++,t!==31&&(c=e[o]>>>0))}else{let r=32-s,u=c>>>s;o++,c=e[o]>>>0;let d=i-r,f=-1>>>32-d>>>0,p=(u|(c&f)<<r)&a;n[l+t]=p|0,s=d}l+=32,s=0,t<7&&(c=e[o]>>>0)}}let vt=Je(Ge),yt=3*vt/256+vt|0;function bt(){let e=new Uint8Array(yt);return{dataToBePacked:Array(33),dataPointers:/* @__PURE__ */ new Int32Array(33),byteContainer:e,byteContainerI32:new Int32Array(e.buffer,e.byteOffset,e.byteLength>>>2),exceptionSizes:/* @__PURE__ */ new Int32Array(33)}}function xt(e=16){if(e<0)throw RangeError(`initialEncodedWordCapacity must be >= 0, got ${e}`);let t=Math.max(16,e|0);return{encodedWords:new Uint32Array(t),decoderWorkspace:bt()}}function St(e,t){if(t<=e.encodedWords.length)return e.encodedWords;let n=new Uint32Array(Math.max(16,t*2));return e.encodedWords=n,n}function Ct(e,t,n,r){r.byteContainer.length<n&&(r.byteContainer=new Uint8Array(n*2),r.byteContainerI32=void 0);let i=r.byteContainer,a=n>>>2;if(i.byteOffset&3)for(let n=0;n<a;n=n+1|0){let r=e[t+n|0]|0,a=n<<2;i[a]=r&255,i[a+1|0]=r>>>8&255,i[a+2|0]=r>>>16&255,i[a+3|0]=r>>>24&255}else{let n=r.byteContainerI32;(!n||n.buffer!==i.buffer||n.byteOffset!==i.byteOffset||n.length<a)&&(n=r.byteContainerI32=new Int32Array(i.buffer,i.byteOffset,i.byteLength>>>2)),n.set(e.subarray(t,t+a))}let o=n&3;if(o>0){let n=e[t+a|0]|0,r=a<<2;for(let e=0;e<o;e=e+1|0)i[r+e|0]=n>>>(e<<3)&255}return i}function wt(e,t,n){let r=e[t++]|0,i=n.dataToBePacked;for(let a=2;a<=32;a=a+1|0){if(!(r>>>a-1&1))continue;if(t>=e.length)throw Error(`FastPFOR decode: truncated exception stream header (bitWidth=${a}, streamWordIndex=${t}, needWords=1, availableWords=${e.length-t}, encodedWords=${e.length})`);let o=e[t++]>>>0,s=qe(o),c=o*a+31>>>5;if(t+c>e.length)throw Error(`FastPFOR decode: truncated exception stream (bitWidth=${a}, size=${o}, streamWordIndex=${t}, needWords=${c}, availableWords=${e.length-t}, encodedWords=${e.length})`);let l=i[a];(!l||l.length<s)&&(l=i[a]=new Uint32Array(s));let u=0;for(;u<o;u=u+32|0)Pt(e,t,l,u,a),t=t+a|0;let d=u-o|0;t=t-(d*a>>>5)|0,n.exceptionSizes[a]=o}return t}function Tt(e,t,n,r,i){switch(i){case 1:ct(e,t,n,r);break;case 2:lt(e,t,n,r);break;case 3:ut(e,t,n,r);break;case 4:dt(e,t,n,r);break;case 5:ft(e,t,n,r);break;case 6:pt(e,t,n,r);break;case 7:mt(e,t,n,r);break;case 8:ht(e,t,n,r);break;case 16:gt(e,t,n,r);break;default:_t(e,t,n,r,i)}return t+(i<<3)|0}function Et(e,t,n,r){if(n+2>t)throw Error(`FastPFOR decode: byteContainer underflow at block=${r} (need 2 bytes for [bitWidth, exceptionCount], bytePos=${n}, byteSize=${t})`);let i=e[n++],a=e[n++];if(i>32)throw Error(`FastPFOR decode: invalid bitWidth=${i} at block=${r} (expected 0..32). This likely indicates corrupted or truncated input.`);return{bitWidth:i,exceptionCount:a,bytePosIn:n}}function Dt(e,t,n,r,i,a){if(n+1>t)throw Error(`FastPFOR decode: exception header underflow at block=${a} (need 1 byte for maxBits, bytePos=${n}, byteSize=${t})`);let o=e[n++];if(o<r||o>32)throw Error(`FastPFOR decode: invalid maxBits=${o} at block=${a} (bitWidth=${r}, expected ${r}..32)`);let s=o-r|0;if(s<1||s>32)throw Error(`FastPFOR decode: invalid exceptionBitWidth=${s} at block=${a} (bitWidth=${r}, maxBits=${o})`);if(n+i>t)throw Error(`FastPFOR decode: exception positions underflow at block=${a} (need=${i}, have=${t-n})`);return{maxBits:o,exceptionBitWidth:s,bytePosIn:n}}function Ot(e,t,n,r,i,a,o,s,c){let{maxBits:l,exceptionBitWidth:u,bytePosIn:d}=Dt(i,a,o,n,r,c);if(o=d,u===1){let a=1<<n;for(let n=0;n<r;n=n+1|0){let n=i[o++];e[n+t|0]|=a}return o}let f=s.dataToBePacked[u];if(!f)throw Error(`FastPFOR decode: missing exception stream for exceptionBitWidth=${u} (bitWidth=${n}, maxBits=${l}) at block ${c}`);let p=s.dataPointers,m=p[u]|0,h=s.exceptionSizes[u]|0;if(m+r>h)throw Error(`FastPFOR decode: exception stream overflow for exceptionBitWidth=${u} (ptr=${m}, need ${r}, size=${h}) at block ${c}`);for(let a=0;a<r;a=a+1|0){let r=i[o++],a=f[m++]|0;e[r+t|0]|=a<<n}return p[u]=m,o}function kt(e,t,n,r,i,a,o,s,c,l){let u=n|0,d=0;for(let t=0;t<o;t=t+1|0){let n=Et(s,c,d,t);d=n.bytePosIn;let r=n.bitWidth,o=n.exceptionCount,f=a+t*256|0;switch(r){case 0:i.fill(0,f,f+256);break;case 32:for(let t=0;t<256;t=t+1|0)i[f+t|0]=e[u+t|0]|0;u=u+256|0;break;default:u=Tt(e,u,i,f,r)}o>0&&(d=Ot(i,f,r,o,s,c,d,l,t))}if(u!==r)throw Error(`FastPFOR decode: packed region mismatch (pageStart=${t}, packedStart=${n}, consumedPackedEnd=${u}, expectedPackedEnd=${r}, packedWords=${r-n}, encoded.length=${e.length})`)}function At(e,t,n,r,i,a){let o=n|0,s=e[o]|0;if(s<=0||o+s>e.length-1)throw Error(`FastPFOR decode: invalid whereMeta=${s} at pageStart=${o} (expected > 0 and pageStart+whereMeta < encoded.length=${e.length})`);let c=o+1|0,l=o+s|0,u=e[l]>>>0,d=u+3>>>2,f=l+1,p=f+d;if(p>=e.length)throw Error(`FastPFOR decode: invalid byteSize=${u} (metaInts=${d}, pageStart=${o}, packedEnd=${l}, byteContainerStart=${f}) causes bitmapPos=${p} out of bounds (encoded.length=${e.length})`);let m=Ct(e,f,u,a),h=u,g=wt(e,p,a);return a.dataPointers.fill(0),kt(e,o,c,l,t,r|0,i/256|0,m,h,a),g}function jt(e,t,n,r,i,a){let o=r+Ke(i,256),s=r,c=n;for(;s!==o;){let n=Math.min(vt,o-s);c=At(e,t,c,s,n,a),s=s+n|0}return c}function Mt(e,t,n,r,i,a){if(a===0)return t;let o=0,s=t,c=t+n,l=i,u=i,d=i+a,f=0,p=0;for(;s<c&&u<d;){let t=e[s]>>>o&255;if(o+=8,s+=o>>>5,o&=31,f|=(t&127)<<p,t&128)r[u++]=f|0,f=0,p=0;else if(p+=7,p>28)throw Error(`FastPFOR VByte: unterminated value (expected MSB=1 terminator within 5 bytes; shift=${p}, partial=${f}, decoded=${u-l}/${a}, inPos=${s}, inEnd=${c})`)}if(u!==d)throw Error(`FastPFOR VByte: truncated stream (decoded=${u-l}, expected=${a}, consumedWords=${s-t}/${n}, vbyteStart=${t}, vbyteEnd=${c})`);return s}function Nt(e,t,n){let r=0,i=0,a=new Uint32Array(t),o=n??bt();if(e.length>0){let t=e[r]|0;if(r=r+1|0,t&255)throw Error(`FastPFOR decode: invalid alignedLength=${t} (expected multiple of 256)`);if(i+t>a.length)throw Error(`FastPFOR decode: output buffer too small (outPos=${i}, alignedLength=${t}, out.length=${a.length})`);r=jt(e,a,r,i,t,o),i=i+t|0}let s=e.length-r|0,c=t-i|0;return Mt(e,r,s,a,i,c),a}function Pt(e,t,n,r,i){switch(i){case 2:Xe(e,t,n,r);return;case 3:Ze(e,t,n,r);return;case 4:Qe(e,t,n,r);return;case 5:$e(e,t,n,r);return;case 6:et(e,t,n,r);return;case 7:tt(e,t,n,r);return;case 8:nt(e,t,n,r);return;case 9:rt(e,t,n,r);return;case 10:it(e,t,n,r);return;case 11:at(e,t,n,r);return;case 12:ot(e,t,n,r);return;case 16:st(e,t,n,r);return;case 32:for(let i=0;i<32;i=i+1|0)n[r+i|0]=e[t+i|0]|0;return}let a=We[i]>>>0,o=t,s=0,c=e[o]>>>0;for(let t=0;t<32;t++)if(s+i<=32){let l=c>>>s&a;n[r+t]=l|0,s+=i,s===32&&(s=0,o++,t!==31&&(c=e[o]>>>0))}else{let l=32-s,u=c>>>s;o++,c=e[o]>>>0;let d=We[i-l]>>>0,f=(u|(c&d)<<l)&a;n[r+t]=f|0,s=i-l}}function Ft(e,t,n,r){if(t<0||n<0||t+n>e.length)throw RangeError(`decodeBigEndianInt32sInto: out of bounds (offset=${t}, byteLength=${n}, bytes.length=${e.length})`);let i=Math.floor(n/4),a=n%4!=0,o=a?i+1:i;if(r.length<o)throw RangeError(`decodeBigEndianInt32sInto: out.length=${r.length} < ${o}`);if(i>0){let n=e.byteOffset+t;if(n&3)for(let n=0;n<i;n++){let i=t+n*4;r[n]=e[i]<<24|e[i+1]<<16|e[i+2]<<8|e[i+3]}else{let t=new Uint32Array(e.buffer,n,i);for(let e=0;e<i;e++)r[e]=Ye(t[e])|0}}if(a){let a=t+i*4,o=n-i*4,s=0;for(let t=0;t<o;t++)s|=e[a+t]<<24-t*8;r[i]=s|0}return o}function H(e,t,n){let r=new Uint32Array(n),i=0,a=t.get();for(let t=0;t<r.length;t++){let t=e[a++],n=t&127;t<128||(t=e[a++],n|=(t&127)<<7,t<128||(t=e[a++],n|=(t&127)<<14,t<128||(t=e[a++],n|=(t&127)<<21,t<128||(t=e[a++],n|=(t&15)<<28)))),r[i++]=n}return t.set(a),r}function It(e,t,n){let r=new BigUint64Array(n);for(let n=0;n<r.length;n++)r[n]=Lt(e,t);return r}function Lt(e,t){let n=0n,r=0,i=t.get();for(;i<e.length;){let t=e[i++];if(n|=BigInt(t&127)<<BigInt(r),!(t&128))break;if(r+=7,r>=64)throw Error(`Varint too long`)}return t.set(i),n}function Rt(e,t,n){let r=t.get();if(n>e.length-r)throw zt(e,n);let i=new Float64Array(n);for(let t=0;t<n;t++){let n=e[r++],a=n&127;if(n<128||(n=e[r++],a|=(n&127)<<7,n<128)||(n=e[r++],a|=(n&127)<<14,n<128)||(n=e[r++],a|=(n&127)<<21,n<128)){i[t]=a;continue}n=e[r++],a|=(n&15)<<28;let o=(n&112)>>4;for(let t=3;n>=128;t+=7){if(t>31)throw Error(`Expected varint not more than 10 bytes`);n=e[r++],o|=(n&127)<<t}i[t]=(o>>>0)*4294967296+(a>>>0)}if(r>e.length)throw zt(e,n);return t.set(r),i}function zt(e,t){return/* @__PURE__ */ Error(`Unexpected end of buffer while decoding varints (expected ${t} values, buffer length ${e.length})`)}function Bt(e,t,n,r){return Vt(e,t,n,r,xt(n>>>2))}function Vt(e,t,n,r,i){let a=r.get();if(n&3)throw Error(`FastPFOR: invalid encodedByteLength=${n} at offset=${a} (encodedBytes.length=${e.length}; expected a multiple of 4 bytes for an int32 big-endian word stream)`);let o=n>>>2,s=St(i,o);Ft(e,a,n,s);let c=Nt(s.subarray(0,o),t,i.decoderWorkspace);return r.add(n),c}function U(e){return e>>>1^-(e&1)}function W(e){return e>>1n^-(e&1n)}function Ht(e){return e%2==1?(e+1)/-2:e/2}function Ut(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=U(e[n]);return t}function Wt(e){let t=new BigInt64Array(e.length);for(let n=0;n<e.length;n++)t[n]=W(e[n]);return t}function Gt(e){for(let t=0;t<e.length;t++)e[t]=Ht(e[t])}function Kt(e,t,n){if(n===void 0){n=0;for(let r=0;r<t;r++)n+=e[r]}let r=new Uint32Array(n),i=0;for(let n=0;n<t;n++){let a=e[n],o=e[n+t];r.fill(o,i,i+a),i+=a}return r}function qt(e,t,n){if(n===void 0){n=0;for(let r=0;r<t;r++)n+=Number(e[r])}let r=new BigUint64Array(n),i=0;for(let n=0;n<t;n++){let a=Number(e[n]),o=e[n+t];r.fill(o,i,i+a),i+=a}return r}function Jt(e,t,n){let r=new Float64Array(n),i=0;for(let n=0;n<t;n++){let a=e[n],o=e[n+t];r.fill(o,i,i+a),i+=a}return r}function Yt(e){let t=new Int32Array(e.length);t[0]=U(e[0]);let n=e.length/4*4,r=1;if(n>=4)for(;r<n-4;r+=4){let n=e[r],i=e[r+1],a=e[r+2],o=e[r+3];t[r]=U(n)+t[r-1],t[r+1]=U(i)+t[r],t[r+2]=U(a)+t[r+1],t[r+3]=U(o)+t[r+2]}for(;r!==e.length;++r)t[r]=U(e[r])+t[r-1];return t}function Xt(e){let t=new BigInt64Array(e.length);t[0]=W(e[0]);let n=e.length/4*4,r=1;if(n>=4)for(;r<n-4;r+=4){let n=e[r],i=e[r+1],a=e[r+2],o=e[r+3];t[r]=W(n)+t[r-1],t[r+1]=W(i)+t[r],t[r+2]=W(a)+t[r+1],t[r+3]=W(o)+t[r+2]}for(;r!==t.length;++r)t[r]=W(e[r])+t[r-1];return t}function Zt(e){e[0]=Ht(e[0]);let t=e.length/4*4,n=1;if(t>=4)for(;n<t-4;n+=4){let t=e[n],r=e[n+1],i=e[n+2],a=e[n+3];e[n]=Ht(t)+e[n-1],e[n+1]=Ht(r)+e[n],e[n+2]=Ht(i)+e[n+1],e[n+3]=Ht(a)+e[n+2]}for(;n!==e.length;++n)e[n]=Ht(e[n])+e[n-1]}function Qt(e,t,n){if(n===void 0){n=0;for(let r=0;r<t;r++)n+=e[r]}let r=new Int32Array(n),i=0;for(let n=0;n<t;n++){let a=e[n],o=e[n+t];o=U(o),r.fill(o,i,i+a),i+=a}return r}function $t(e,t,n){if(n===void 0){n=0;for(let r=0;r<t;r++)n+=Number(e[r])}let r=new BigInt64Array(n),i=0;for(let n=0;n<t;n++){let a=Number(e[n]),o=e[n+t];o=W(o),r.fill(o,i,i+a),i+=a}return r}function en(e,t,n){let r=new Float64Array(n),i=0;for(let n=0;n<t;n++){let a=e[n],o=e[n+t];o=Ht(o),r.fill(o,i,i+a),i+=a}return r}function tn(e){let t=e.length/4*4,n=1;if(t>=4)for(let r=e[0];n<t-4;n+=4)r=e[n]+=r,r=e[n+1]+=r,r=e[n+2]+=r,r=e[n+3]+=r;for(;n!==e.length;)e[n]+=e[n-1],++n}function nn(e){let t=0;for(let n=0;n<e.length;n++)e[n]+=t,t=e[n]}function rn(e){if(e.length<2)return new Int32Array(e);let t=new Int32Array(e.length);t[0]=U(e[0]),t[1]=U(e[1]);let n=e.length/4*4,r=2;if(n>=4)for(;r<n-4;r+=4){let n=e[r],i=e[r+1],a=e[r+2],o=e[r+3];t[r]=U(n)+t[r-2],t[r+1]=U(i)+t[r-1],t[r+2]=U(a)+t[r],t[r+3]=U(o)+t[r+1]}for(;r!==e.length;r+=2)t[r]=U(e[r])+t[r-2],t[r+1]=U(e[r+1])+t[r-1];return t}function an(e,t,n,r){if(e.length<2)return new Int32Array(e);let i=new Int32Array(e.length),a=U(e[0]),o=U(e[1]);i[0]=on(Math.round(a*t),n,r),i[1]=on(Math.round(o*t),n,r);let s=e.length/16,c=2;if(s>=4)for(;c<s-4;c+=4){let s=e[c],l=e[c+1],u=U(s)+a,d=U(l)+o;i[c]=on(Math.round(u*t),n,r),i[c+1]=on(Math.round(d*t),n,r);let f=e[c+2],p=e[c+3];a=U(f)+u,o=U(p)+d,i[c+2]=on(Math.round(a*t),n,r),i[c+3]=on(Math.round(o*t),n,r)}for(;c!==e.length;c+=2)a+=U(e[c]),o+=U(e[c+1]),i[c]=on(Math.round(a*t),n,r),i[c+1]=on(Math.round(o*t),n,r);return i}function on(e,t,n){return Math.min(n,Math.max(t,e))}function sn(e){let t=new Int32Array(e.length+1);t[0]=0,t[1]=U(e[0]);let n=t[1];for(let r=2;r!==t.length;++r){let i=U(e[r-1]);n+=i,t[r]=t[r-1]+n}return new Uint32Array(t)}function cn(e,t,n){let r=new Int32Array(n+1);r[0]=0;let i=1,a=r[0];for(let n=0;n<t;n++){let o=e[n],s=e[n+t];s=U(s);for(let e=i;e<i+o;e++)r[e]=s+a,a=r[e];i+=o}return r}function ln(e,t,n){let r=new Uint32Array(n+1);r[0]=0;let i=1,a=r[0];for(let n=0;n<t;n++){let o=e[n],s=e[n+t];for(let e=i;e<i+o;e++)r[e]=s+a,a=r[e];i+=o}return r}function un(e,t,n){let r=new Int32Array(n),i=0,a=0;for(let n=0;n<t;n++){let o=e[n],s=U(e[n+t]);for(let e=0;e<o;e++)a+=s,r[i++]=a}return r}function dn(e,t,n){let r=new BigInt64Array(n),i=0,a=0n;for(let n=0;n<t;n++){let o=Number(e[n]),s=W(e[n+t]);for(let e=0;e<o;e++)a+=s,r[i++]=a}return r}function fn(e){let t=new Uint32Array(e.length);t[0]=U(e[0])>>>0;for(let n=1;n<e.length;n++)t[n]=t[n-1]+U(e[n])>>>0;return t}function pn(e){let t=new BigUint64Array(e.length);t[0]=BigInt.asUintN(64,W(e[0]));for(let n=1;n<e.length;n++)t[n]=BigInt.asUintN(64,t[n-1]+W(e[n]));return t}function mn(e){if(e.length<2)return new Uint32Array(e);let t=new Uint32Array(e.length);t[0]=U(e[0])>>>0,t[1]=U(e[1])>>>0;for(let n=2;n<e.length;n+=2)t[n]=t[n-2]+U(e[n])>>>0,t[n+1]=t[n-1]+U(e[n+1])>>>0;return t}function hn(e,t,n,r){let i=an(e,t,n,r);return new Uint32Array(i)}function gn(e){return e[1]}function _n(e){return U(e[1])}function vn(e){if(e.length===2){let t=U(e[1]);return[t,t]}return[U(e[2]),U(e[3])]}function yn(e){return e[1]}function bn(e){return W(e[1])}function xn(e){if(e.length===2){let t=W(e[1]);return[t,t]}return[W(e[2]),W(e[3])]}var G;(function(e){e.PRESENT=`PRESENT`,e.DATA=`DATA`,e.OFFSET=`OFFSET`,e.LENGTH=`LENGTH`})(G||={});var K;(function(e){e.NONE=`NONE`,e.SINGLE=`SINGLE`,e.SHARED=`SHARED`,e.VERTEX=`VERTEX`,e.MORTON=`MORTON`,e.FSST=`FSST`})(K||={});var Sn;(function(e){e.VERTEX=`VERTEX`,e.INDEX=`INDEX`,e.STRING=`STRING`,e.KEY=`KEY`})(Sn||={});var q;(function(e){e.VAR_BINARY=`VAR_BINARY`,e.GEOMETRIES=`GEOMETRIES`,e.PARTS=`PARTS`,e.RINGS=`RINGS`,e.TRIANGLES=`TRIANGLES`,e.SYMBOL=`SYMBOL`,e.DICTIONARY=`DICTIONARY`})(q||={});let Cn=[G.PRESENT,G.DATA,G.OFFSET,G.LENGTH],wn=[B.NONE,B.DELTA,B.COMPONENTWISE_DELTA,B.RLE,B.MORTON],Tn=[V.NONE,V.FAST_PFOR,V.VARINT],En=[K.NONE,K.SINGLE,K.SHARED,K.VERTEX,K.MORTON,K.FSST],Dn=[Sn.VERTEX,Sn.INDEX,Sn.STRING,Sn.KEY],On=[q.VAR_BINARY,q.GEOMETRIES,q.PARTS,q.RINGS,q.TRIANGLES,q.SYMBOL,q.DICTIONARY];function J(e,t){let n=jn(e,t);return n.logicalLevelTechnique1===B.MORTON?kn(n,e,t):(B.RLE===n.logicalLevelTechnique1||B.RLE===n.logicalLevelTechnique2)&&V.NONE!==n.physicalLevelTechnique?An(n,e,t):n}function kn(e,t,n){let r=H(t,n,2);return{physicalStreamType:e.physicalStreamType,logicalStreamType:e.logicalStreamType,logicalLevelTechnique1:e.logicalLevelTechnique1,logicalLevelTechnique2:e.logicalLevelTechnique2,physicalLevelTechnique:e.physicalLevelTechnique,numValues:e.numValues,byteLength:e.byteLength,decompressedCount:e.decompressedCount,numBits:r[0],coordinateShift:r[1]}}function An(e,t,n){let r=H(t,n,2);return{physicalStreamType:e.physicalStreamType,logicalStreamType:e.logicalStreamType,logicalLevelTechnique1:e.logicalLevelTechnique1,logicalLevelTechnique2:e.logicalLevelTechnique2,physicalLevelTechnique:e.physicalLevelTechnique,numValues:e.numValues,byteLength:e.byteLength,decompressedCount:r[1],runs:r[0],numRleValues:r[1]}}function jn(e,t){let n=e[t.get()],r=Cn[n>>4],i={};switch(r){case G.DATA:i={dictionaryType:En[n&15]};break;case G.OFFSET:i={offsetType:Dn[n&15]};break;case G.LENGTH:i={lengthType:On[n&15]}}t.increment();let a=e[t.get()],o=wn[a>>5],s=wn[a>>2&7],c=Tn[a&3];t.increment();let l=H(e,t,2),u=l[0],d=l[1];return{physicalStreamType:r,logicalStreamType:i,logicalLevelTechnique1:o,logicalLevelTechnique2:s,physicalLevelTechnique:c,numValues:u,byteLength:d,decompressedCount:u}}var Y;(function(e){e[e.FLAT=0]=`FLAT`,e[e.CONST=1]=`CONST`,e[e.SEQUENCE=2]=`SEQUENCE`,e[e.DICTIONARY=3]=`DICTIONARY`,e[e.FSST_DICTIONARY=4]=`FSST_DICTIONARY`})(Y||={});var Mn=class{constructor(e,t){this.values=e,this._size=t}get(e){let t=Math.floor(e/8),n=e%8;return(this.values[t]>>n&1)==1}set(e,t){let n=Math.floor(e/8),r=e%8;this.values[n]=this.values[n]|+!!t<<r}getInt(e){let t=Math.floor(e/8),n=e%8;return this.values[t]>>n&1}size(){return this._size}getBuffer(){return this.values}};function Nn(e,t,n){if(!t)return e;let r=t.size(),i=new e.constructor(r);n!==0&&n!==0n&&i.fill(n);let a=t.getBuffer(),o=r+7>>3,s=255>>(o<<3)-r,c=0;for(let t=0;t<o;t++){let n=t<<3,r=a[t]&(t===o-1?s:255);for(;r!==0;){let t=31-Math.clz32(r&-r);i[n+t]=e[c++],r&=r-1}}return i}function Pn(e,t,n){if(!n)return e;let r=n.size(),i=new Mn(e,t),a=new Mn(new Uint8Array(Math.ceil(r/8)),r),o=0;for(let e=0;e<r;e++){let t=n.get(e)?i.get(o++):!1;a.set(e,t)}return a.getBuffer()}function Fn(e,t,n){for(let r=0;r<e;r++){let e=J(t,n);n.add(e.byteLength)}}function In(e,t,n,r,i){let a=Ln(e,Math.ceil(t/8),n,r);return i?Pn(a,t,i):a}function Ln(e,t,n,r){let i=new Uint8Array(t),a=0,o=r.get()+n;for(;a<t&&!(r.get()>=o);){let n=e[r.increment()];if(n<=127){let o=n+3,s=e[r.increment()],c=Math.min(a+o,t);i.fill(s,a,c),a=c}else{let o=256-n;for(let n=0;n<o&&a<t;n++)i[a++]=e[r.increment()]}}return r.set(o),i}function Rn(e,t,n,r){let i=t.get(),a=i+n*Float32Array.BYTES_PER_ELEMENT,o=new Uint8Array(e.subarray(i,a)).buffer,s=new Float32Array(o);return t.set(a),r?Nn(s,r,0):s}function zn(e,t,n,r){let i=t.get(),a=i+n*Float64Array.BYTES_PER_ELEMENT,o=new Uint8Array(e.subarray(i,a)).buffer,s=new Float64Array(o);return t.set(a),r?Nn(s,r,0):s}function Bn(e,t,n){let r=t.get(),i=n*Uint32Array.BYTES_PER_ELEMENT,a=new DataView(e.buffer,e.byteOffset,e.byteLength),o=new Uint32Array(n);for(let e=0;e<n;e++)o[e]=a.getUint32(r+e*Uint32Array.BYTES_PER_ELEMENT,!0);return t.add(i),o}function Vn(e,t,n){let r=t.get(),i=n*BigUint64Array.BYTES_PER_ELEMENT,a=new DataView(e.buffer,e.byteOffset,e.byteLength),o=new BigUint64Array(n);for(let e=0;e<n;e++)o[e]=a.getBigUint64(r+e*BigUint64Array.BYTES_PER_ELEMENT,!0);return t.add(i),o}let Hn=new TextDecoder(`utf-8`,{ignoreBOM:!0});function Un(e,t,n){return n-t>=12?Hn.decode(e.subarray(t,n)):Wn(e,t,n)}function Wn(e,t,n){let r=``,i=t;for(;i<n;){let t=e[i],a=null,o=t>239?4:t>223?3:t>191?2:1;if(i+o>n)break;let s,c,l;o===1?t<128&&(a=t):o===2?(s=e[i+1],(s&192)==128&&(a=(t&31)<<6|s&63,a<=127&&(a=null))):o===3?(s=e[i+1],c=e[i+2],(s&192)==128&&(c&192)==128&&(a=(t&15)<<12|(s&63)<<6|c&63,(a<=2047||a>=55296&&a<=57343)&&(a=null))):o===4&&(s=e[i+1],c=e[i+2],l=e[i+3],(s&192)==128&&(c&192)==128&&(l&192)==128&&(a=(t&15)<<18|(s&63)<<12|(c&63)<<6|l&63,(a<=65535||a>=1114112)&&(a=null))),a===null?(a=65533,o=1):a>65535&&(a-=65536,r+=String.fromCharCode(a>>>10&1023|55296),a=56320|a&1023),r+=String.fromCharCode(a),i+=o}return r}function Gn(e,t,n,r,i){return ar(qn(e,t,n),n,r,i)}function X(e,t,n,r,i){return or(qn(e,t,n),n,r,i)}function Kn(e,t,n){return ur(qn(e,t,n),n)}function qn(e,t,n){let r=n.physicalLevelTechnique;switch(r){case V.FAST_PFOR:return Bt(e,n.numValues,n.byteLength,t);case V.VARINT:return H(e,t,n.numValues);case V.NONE:return Bn(e,t,n.numValues);default:throw Error(`Specified physicalLevelTechnique ${r} is not supported (yet).`)}}function Jn(e,t,n){let r=n.physicalLevelTechnique;switch(r){case V.VARINT:return It(e,t,n.numValues);case V.NONE:return Vn(e,t,n.numValues);default:throw Error(`Specified physicalLevelTechnique ${r} is not supported (yet).`)}}function Yn(e,t,n){let r=qn(e,t,n);return r.length===1?U(r[0]):_n(r)}function Xn(e,t,n){let r=qn(e,t,n);return r.length===1?n.logicalLevelTechnique1===B.DELTA?U(r[0]):r[0]:gn(r)}function Zn(e,t,n){return vn(qn(e,t,n))}function Qn(e,t,n){return xn(It(e,t,n.numValues))}function $n(e,t,n,r){return sr(Jn(e,t,n),n,r)}function er(e,t,n,r){return cr(Jn(e,t,n),n,r)}function tr(e,t,n,r){let i=nr(e,t,n,!1);return r?Nn(i,r,0):i}function nr(e,t,n,r){if(n.physicalLevelTechnique===V.VARINT)return lr(Rt(e,t,n.numValues),n,r);let i=Jn(e,t,n),a=r?sr(i,n):cr(i,n);return Float64Array.from(a,Number)}function rr(e,t,n){let r=Jn(e,t,n);return r.length===1?W(r[0]):bn(r)}function ir(e,t,n){let r=Jn(e,t,n);return r.length===1?n.logicalLevelTechnique1===B.DELTA?W(r[0]):r[0]:yn(r)}function ar(e,t,n,r){let i;switch(t.logicalLevelTechnique1){case B.DELTA:if(t.logicalLevelTechnique2===B.RLE){let n=t;if(!r)return un(e,n.runs,n.numRleValues);e=Kt(e,n.runs,n.numRleValues),i=Yt(e)}else i=Yt(e);break;case B.RLE:i=Qt(e,t.runs,t.numRleValues);break;case B.MORTON:tn(e),i=new Int32Array(e);break;case B.COMPONENTWISE_DELTA:if(n&&!r)return an(e,n.scale,n.min,n.max);i=rn(e);break;case B.NONE:i=Ut(e);break;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}return r?Nn(i,r,0):i}function or(e,t,n,r){let i;switch(t.logicalLevelTechnique1){case B.DELTA:if(t.logicalLevelTechnique2===B.RLE){let n=t;i=fn(Kt(e,n.runs,n.numRleValues))}else i=fn(e);break;case B.RLE:i=Kt(e,t.runs,t.numRleValues);break;case B.MORTON:tn(e),i=e;break;case B.COMPONENTWISE_DELTA:i=n&&!r?hn(e,n.scale,n.min,n.max):mn(e);break;case B.NONE:i=e;break;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}return r?Nn(i,r,0):i}function sr(e,t,n){let r;switch(t.logicalLevelTechnique1){case B.DELTA:if(t.logicalLevelTechnique2===B.RLE){let i=t;if(!n)return dn(e,i.runs,i.numRleValues);e=qt(e,i.runs,i.numRleValues),r=Xt(e)}else r=Xt(e);break;case B.RLE:r=$t(e,t.runs,t.numRleValues);break;case B.NONE:r=Wt(e);break;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}return n?Nn(r,n,0n):r}function cr(e,t,n){let r;switch(t.logicalLevelTechnique1){case B.DELTA:if(t.logicalLevelTechnique2===B.RLE){let n=t;r=pn(qt(e,n.runs,n.numRleValues))}else r=pn(e);break;case B.RLE:r=qt(e,t.runs,t.numRleValues);break;case B.NONE:r=e;break;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}return n?Nn(r,n,0n):r}function lr(e,t,n){switch(t.logicalLevelTechnique1){case B.DELTA:if(t.logicalLevelTechnique2===B.RLE){let n=t;e=Jt(e,n.runs,n.numRleValues)}return Zt(e),e;case B.RLE:return pr(e,t,n);case B.NONE:return n&&Gt(e),e;default:throw Error(`The specified Logical level technique is not supported: ${t.logicalLevelTechnique1}`)}}function ur(e,t){if(t.logicalLevelTechnique1===B.DELTA&&t.logicalLevelTechnique2===B.NONE)return sn(e);if(t.logicalLevelTechnique1===B.RLE&&t.logicalLevelTechnique2===B.NONE){let n=t;return ln(e,n.runs,n.numRleValues)}if(t.logicalLevelTechnique1===B.NONE&&t.logicalLevelTechnique2===B.NONE){nn(e);let n=new Uint32Array(t.numValues+1);return n[0]=0,n.set(e,1),n}if(t.logicalLevelTechnique1===B.DELTA&&t.logicalLevelTechnique2===B.RLE){let n=t,r=cn(e,n.runs,n.numRleValues);return tn(r),new Uint32Array(r)}throw Error(`Only delta encoding is supported for transforming length to offset streams yet.`)}function dr(e,t,n,r,i=`int32`){let a=e.logicalLevelTechnique1;if(a===B.RLE)return e.runs===1?Y.CONST:Y.FLAT;if(a!==B.DELTA||e.logicalLevelTechnique2!==B.RLE)return e.numValues===1?Y.CONST:Y.FLAT;let o=t instanceof Mn?t.size():t,s=e;if(s.numRleValues!==o)return Y.FLAT;if(s.runs===1)return Y.SEQUENCE;if(s.runs!==2)return e.numValues===1?Y.CONST:Y.FLAT;let c=r.get();if(e.physicalLevelTechnique===V.VARINT)return fr(n,r,i)?Y.SEQUENCE:e.numValues===1?Y.CONST:Y.FLAT;let l=qn(n,r,e);return r.set(c),l[2]===2&&l[3]===2?Y.SEQUENCE:e.numValues===1?Y.CONST:Y.FLAT}function fr(e,t,n){let r=new He(t.get());if(n===`int64`){let t=It(e,r,4);return t[2]===2n&&t[3]===2n}let i=H(e,r,4);return i[2]===2&&i[3]===2}function pr(e,t,n){return n?en(e,t.runs,t.numRleValues):Jt(e,t.runs,t.numRleValues)}var mr=class extends Me{getValueFromBuffer(e){return this.dataBuffer[e]}},hr=class extends Fe{constructor(e,t,n,r,i){super(e,i?BigInt64Array.of(t):BigUint64Array.of(t),n,r)}getValueFromBuffer(e){return this.dataBuffer[0]+BigInt(e)*this.delta}};function gr(e,t,n){return{x:_r(e,t)-n,y:_r(e>>1,t)-n}}function _r(e,t){let n=0;for(let r=0;r<t;r++)n|=(e&1<<2*r)>>r;return n}var vr;(function(e){e[e.POINT=0]=`POINT`,e[e.LINESTRING=1]=`LINESTRING`,e[e.POLYGON=2]=`POLYGON`,e[e.MULTIPOINT=3]=`MULTIPOINT`,e[e.MULTILINESTRING=4]=`MULTILINESTRING`,e[e.MULTIPOLYGON=5]=`MULTIPOLYGON`})(vr||={});var yr;(function(e){e[e.POINT=0]=`POINT`,e[e.LINESTRING=1]=`LINESTRING`,e[e.POLYGON=2]=`POLYGON`})(yr||={});var br;(function(e){e[e.MORTON=0]=`MORTON`,e[e.VEC_2=1]=`VEC_2`,e[e.VEC_3=2]=`VEC_3`})(br||={});function Z(e,t){this.x=e,this.y=t}Z.prototype={clone(){return new Z(this.x,this.y)},add(e){return this.clone()._add(e)},sub(e){return this.clone()._sub(e)},multByPoint(e){return this.clone()._multByPoint(e)},divByPoint(e){return this.clone()._divByPoint(e)},mult(e){return this.clone()._mult(e)},div(e){return this.clone()._div(e)},rotate(e){return this.clone()._rotate(e)},rotateAround(e,t){return this.clone()._rotateAround(e,t)},matMult(e){return this.clone()._matMult(e)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(e){return this.x===e.x&&this.y===e.y},dist(e){return Math.sqrt(this.distSqr(e))},distSqr(e){let t=e.x-this.x,n=e.y-this.y;return t*t+n*n},angle(){return Math.atan2(this.y,this.x)},angleTo(e){return Math.atan2(this.y-e.y,this.x-e.x)},angleWith(e){return this.angleWithSep(e.x,e.y)},angleWithSep(e,t){return Math.atan2(this.x*t-this.y*e,this.x*e+this.y*t)},_matMult(e){let t=e[0]*this.x+e[1]*this.y,n=e[2]*this.x+e[3]*this.y;return this.x=t,this.y=n,this},_add(e){return this.x+=e.x,this.y+=e.y,this},_sub(e){return this.x-=e.x,this.y-=e.y,this},_mult(e){return this.x*=e,this.y*=e,this},_div(e){return this.x/=e,this.y/=e,this},_multByPoint(e){return this.x*=e.x,this.y*=e.y,this},_divByPoint(e){return this.x/=e.x,this.y/=e.y,this},_unit(){return this._div(this.mag()),this},_perp(){let e=this.y;return this.y=this.x,this.x=-e,this},_rotate(e){let t=Math.cos(e),n=Math.sin(e),r=t*this.x-n*this.y,i=n*this.x+t*this.y;return this.x=r,this.y=i,this},_rotateAround(e,t){let n=Math.cos(e),r=Math.sin(e),i=t.x+n*(this.x-t.x)-r*(this.y-t.y),a=t.y+r*(this.x-t.x)+n*(this.y-t.y);return this.x=i,this.y=a,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Z},Z.convert=function(e){if(e instanceof Z)return e;if(Array.isArray(e))return new Z(+e[0],+e[1]);if(e.x!==void 0&&e.y!==void 0)return new Z(+e.x,+e.y);throw Error(`Expected [x, y] or {x, y} point format`)};function xr(e){let t=Array(e.numGeometries),n=1,r=1,i=1,a=0,o=0,s=0,c=e.mortonSettings,l=e.topologyVector,u=l.geometryOffsets,d=l.partOffsets,f=l.ringOffsets,p=e.vertexOffsets,m=!p||p.length===0,h=e.containsPolygonGeometry(),g=e.vertexBuffer;for(let l=0;l<e.numGeometries;l++){let _=e.geometryType(l);switch(_){case vr.POINT:{let l,h;if(m)l=g[o++],h=g[o++];else if(e.vertexBufferType===br.MORTON){let e=gr(g[p[s++]],c.numBits,c.coordinateShift);l=e.x,h=e.y}else{let e=p[s++]*2;l=g[e],h=g[e+1]}t[a++]=[[new Z(l,h)]],u&&i++,d&&n++,f&&r++}break;case vr.MULTIPOINT:{let l=u[i]-u[i-1];i++;let d;if(m){d=Array(l);for(let e=0;e<l;e++){let t=g[o++],n=g[o++];d[e]=new Z(t,n)}}else d=Sr(e.vertexBufferType,g,p,s,l,!1,c),s+=l;t[a++]=d.map(e=>[e]),n+=l,r+=l}break;case vr.LINESTRING:{let l;h?(l=f[r]-f[r-1],r++):l=d[n]-d[n-1],n++;let _;m?(_=Cr(g,o,l,!1),o+=l*2):(_=Sr(e.vertexBufferType,g,p,s,l,!1,c),s+=l),t[a++]=[_],u&&i++}break;case vr.POLYGON:{let l=d[n]-d[n-1];n++;let h=Array(l-1),_,v=f[r]-f[r-1];if(r++,m){_=Cr(g,o,v,!0),o+=v*2;for(let e=0;e<h.length;e++)v=f[r]-f[r-1],r++,h[e]=Cr(g,o,v,!0),o+=v*2}else{_=Sr(e.vertexBufferType,g,p,s,v,!0,c),s+=v;for(let t=0;t<h.length;t++)v=f[r]-f[r-1],r++,h[t]=Sr(e.vertexBufferType,g,p,s,v,!0,c),s+=v}t[a++]=[_].concat(h),u&&i++}break;case vr.MULTILINESTRING:{let l=u[i]-u[i-1];i++;let _=Array(l);for(let t=0;t<l;t++){let i;if(h?(i=f[r]-f[r-1],r++):i=d[n]-d[n-1],n++,m)_[t]=Cr(g,o,i,!1),o+=i*2;else{let n=Sr(e.vertexBufferType,g,p,s,i,!1,c);_[t]=n,s+=i}}t[a++]=_}break;case vr.MULTIPOLYGON:{let l=u[i]-u[i-1];i++;let h=Array(l);for(let t=0;t<l;t++){let i=d[n]-d[n-1];n++;let a,l=Array(i-1),u=f[r]-f[r-1];r++,m?(a=Cr(g,o,u,!0),o+=u*2):(a=Sr(e.vertexBufferType,g,p,s,u,!0,c),s+=u);for(let t=0;t<l.length;t++){let n=f[r]-f[r-1];r++,m?(l[t]=Cr(g,o,n,!0),o+=n*2):(l[t]=Sr(e.vertexBufferType,g,p,s,n,!0,c),s+=n)}h[t]=[a].concat(l)}t[a++]=h.flat()}break;default:throw Error(`The specified geometry type (${_}) is currently not supported.`)}}return t}function Sr(e,t,n,r,i,a,o){return e===br.MORTON?Tr(t,n,r,i,a,o):wr(t,n,r,i,a)}function Cr(e,t,n,r){let i=Array(r?n+1:n);for(let r=0;r<n*2;r+=2){let n=e[t+r],a=e[t+r+1];i[r/2]=new Z(n,a)}return r&&(i[i.length-1]=i[0]),i}function wr(e,t,n,r,i){let a=Array(i?r+1:r);for(let i=0;i<r*2;i+=2){let r=t[n+i/2]*2,o=e[r],s=e[r+1];a[i/2]=new Z(o,s)}return i&&(a[a.length-1]=a[0]),a}function Tr(e,t,n,r,i,a){let o=Array(i?r+1:r);for(let i=0;i<r;i++){let r=gr(e[t[n+i]],a.numBits,a.coordinateShift);o[i]=new Z(r.x,r.y)}return i&&(o[o.length-1]=o[0]),o}var Er=class{constructor(e,t,n,r,i){this._vertexBufferType=e,this._topologyVector=t,this._vertexOffsets=n,this._vertexBuffer=r,this._mortonSettings=i}get vertexBufferType(){return this._vertexBufferType}get topologyVector(){return this._topologyVector}get vertexOffsets(){return this._vertexOffsets}get vertexBuffer(){return this._vertexBuffer}getSimpleEncodedVertex(e){let t=this.vertexOffsets?this.vertexOffsets[e]*2:e*2;return[this.vertexBuffer[t],this.vertexBuffer[t+1]]}getVertex(e){if(this.vertexOffsets&&this.mortonSettings){let t=this.vertexOffsets[e],n=gr(this.vertexBuffer[t],this.mortonSettings.numBits,this.mortonSettings.coordinateShift);return[n.x,n.y]}let t=this.vertexOffsets?this.vertexOffsets[e]*2:e*2;return[this.vertexBuffer[t],this.vertexBuffer[t+1]]}getGeometries(){return xr(this)}get mortonSettings(){return this._mortonSettings}};function Dr(e,t,n,r,i){return new kr(e,t,br.VEC_2,n,r,i)}function Or(e,t,n,r,i,a){return new kr(e,t,br.MORTON,n,r,i,a)}var kr=class extends Er{constructor(e,t,n,r,i,a,o){super(n,r,i,a,o),this._numGeometries=e,this._geometryType=t}geometryType(e){return this._geometryType}get numGeometries(){return this._numGeometries}containsPolygonGeometry(){return this._geometryType===vr.POLYGON||this._geometryType===vr.MULTIPOLYGON}containsSingleGeometryType(){return!0}};function Ar(e,t,n,r){return new Mr(br.VEC_2,e,t,n,r)}function jr(e,t,n,r,i){return new Mr(br.MORTON,e,t,n,r,i)}var Mr=class extends Er{constructor(e,t,n,r,i,a){super(e,n,r,i,a),this._geometryTypes=t}geometryType(e){return this._geometryTypes[e]}get numGeometries(){return this._geometryTypes.length}containsPolygonGeometry(){for(let e=0;e<this.numGeometries;e++)if(this.geometryType(e)===vr.POLYGON||this.geometryType(e)===vr.MULTIPOLYGON)return!0;return!1}containsSingleGeometryType(){return!1}},Nr=class{constructor(e,t,n,r){this._triangleOffsets=e,this._indexBuffer=t,this._vertexBuffer=n,this._topologyVector=r}get triangleOffsets(){return this._triangleOffsets}get indexBuffer(){return this._indexBuffer}get vertexBuffer(){return this._vertexBuffer}get topologyVector(){return this._topologyVector}getGeometries(){if(!this._topologyVector)throw Error(`Cannot convert GpuVector to coordinates without topology information`);let e=new Uint32Array(this.numGeometries);for(let t=0;t<this.numGeometries;t++)e[t]=this.geometryType(t);return Ar(e,this._topologyVector,void 0,this._vertexBuffer).getGeometries()}[Symbol.iterator](){return null}};function Pr(e,t,n,r,i,a){return new Fr(e,t,n,r,i,a)}var Fr=class extends Nr{constructor(e,t,n,r,i,a){super(n,r,i,a),this._numGeometries=e,this._geometryType=t}geometryType(e){return this._geometryType}get numGeometries(){return this._numGeometries}containsSingleGeometryType(){return!0}};function Ir(e,t,n,r,i){return new Lr(e,t,n,r,i)}var Lr=class extends Nr{constructor(e,t,n,r,i){super(t,n,r,i),this._geometryTypes=e}geometryType(e){return this._geometryTypes[e]}get numGeometries(){return this._geometryTypes.length}containsSingleGeometryType(){return!1}};function Rr(e,t,n,r,i){let a=J(e,n),o=dr(a,r,e,n),s,c,l,u;if(o===Y.CONST){let o=Xn(e,n,a),d,f,p,m;for(let r=0;r<t-1;r++){let t=J(e,n);switch(t.physicalStreamType){case G.LENGTH:switch(t.logicalStreamType.lengthType){case q.GEOMETRIES:d=Kn(e,n,t);break;case q.PARTS:f=Kn(e,n,t);break;case q.RINGS:p=Kn(e,n,t);break;case q.TRIANGLES:m=Kn(e,n,t)}break;case G.OFFSET:switch(t.logicalStreamType.offsetType){case Sn.VERTEX:s=X(e,n,t);break;case Sn.INDEX:u=X(e,n,t)}break;case G.DATA:if(K.VERTEX===t.logicalStreamType.dictionaryType)c=Gn(e,n,t,i);else{let r=t;l={numBits:r.numBits,coordinateShift:r.coordinateShift},c=X(e,n,t,i)}}}return u?d!==void 0||f!==void 0?Pr(r,o,m,u,c,{geometryOffsets:d,partOffsets:f,ringOffsets:p}):Pr(r,o,m,u,c):l===void 0?Dr(r,o,{geometryOffsets:d,partOffsets:f,ringOffsets:p},s,c):Or(r,o,{geometryOffsets:d,partOffsets:f,ringOffsets:p},s,c,l)}let d=X(e,n,a),f,p,m,h;for(let r=0;r<t-1;r++){let t=J(e,n);switch(t.physicalStreamType){case G.LENGTH:switch(t.logicalStreamType.lengthType){case q.GEOMETRIES:f=X(e,n,t);break;case q.PARTS:p=X(e,n,t);break;case q.RINGS:m=X(e,n,t);break;case q.TRIANGLES:h=Kn(e,n,t)}break;case G.OFFSET:switch(t.logicalStreamType.offsetType){case Sn.VERTEX:s=X(e,n,t);break;case Sn.INDEX:u=X(e,n,t)}break;case G.DATA:if(K.VERTEX===t.logicalStreamType.dictionaryType)c=Gn(e,n,t,i);else{let r=t;l={numBits:r.numBits,coordinateShift:r.coordinateShift},c=X(e,n,t,i)}}}let g,_,v;return f?(g=zr(d,f,2),p&&m?(_=Br(d,g,p,!1),v=Hr(d,g,_,m)):p&&(_=Vr(d,g,p))):p&&m?(_=zr(d,p,1),v=Br(d,_,m,!0)):p&&(_=zr(d,p,0)),u&&!_?Ir(d,h,u,c):u?Ir(d,h,u,c,{geometryOffsets:g,partOffsets:_,ringOffsets:v}):l===void 0?Ar(d,{geometryOffsets:g,partOffsets:_,ringOffsets:v},s,c):jr(d,{geometryOffsets:g,partOffsets:_,ringOffsets:v},s,c,l)}function zr(e,t,n){let r=new Uint32Array(e.length+1),i=0;r[0]=i;let a=0;for(let o=0;o<e.length;o++)i=r[o+1]=i+(e[o]>n?t[a++]:1);return r}function Br(e,t,n,r){let i=new Uint32Array(t[t.length-1]+1),a=0;i[0]=a;let o=1,s=0;for(let c=0;c<e.length;c++){let l=e[c],u=t[c+1]-t[c];if(l===5||l===2||r&&(l===4||l===1))for(let e=0;e<u;e++)a=i[o++]=a+n[s++];else for(let e=0;e<u;e++)i[o++]=++a}return i}function Vr(e,t,n){let r=new Uint32Array(t[t.length-1]+1),i=0;r[0]=i;let a=1,o=0;for(let s=0;s<e.length;s++){let c=e[s],l=t[s+1]-t[s];if(c===4||c===1)for(let e=0;e<l;e++)i=r[a++]=i+n[o++];else for(let e=0;e<l;e++)r[a++]=++i}return r}function Hr(e,t,n,r){let i=new Uint32Array(n[n.length-1]+1),a=0;i[0]=a;let o=1,s=1,c=0;for(let l=0;l<e.length;l++){let u=e[l],d=t[l+1]-t[l];if(u!==0&&u!==3)for(let e=0;e<d;e++){let e=n[o]-n[o-1];o++;for(let t=0;t<e;t++)a=i[s++]=a+r[c++]}else for(let e=0;e<d;e++)i[s++]=++a,o++}return i}var Ur=class extends je{constructor(e,t,n){super(e,t.getBuffer(),n),this.dataVector=t}getValueFromBuffer(e){return this.dataVector.get(e)}},Wr=class extends Me{getValueFromBuffer(e){return this.dataBuffer[e]}},Gr=class extends je{constructor(e,t,n,r){super(e,r?BigInt64Array.of(t):BigUint64Array.of(t),n)}getValueFromBuffer(e){return this.dataBuffer[0]}},Kr=class extends je{constructor(e,t,n,r){super(e,n,r),this.offsetBuffer=t}},qr=class extends Kr{constructor(e,t,n,r){super(e,t,n,r??t.length-1)}getValueFromBuffer(e){let t=this.offsetBuffer[e],n=this.offsetBuffer[e+1];return Un(this.dataBuffer,t,n)}},Jr=class extends Kr{constructor(e,t,n,r,i){super(e,n,r,i??t.length),this.indexBuffer=t,this.indexBuffer=t}getValueFromBuffer(e){let t=this.indexBuffer[e],n=this.offsetBuffer[t],r=this.offsetBuffer[t+1];return Un(this.dataBuffer,n,r)}};function Yr(e,t){let n=0;for(let r=0;r<t.length;r++){let i=t[r];i===255?(n++,r++):n+=e[i]}return n}function Xr(e,t,n){let r=new Uint32Array(t.length);for(let e=1;e<t.length;e++)r[e]=r[e-1]+t[e-1];let i=new Uint8Array(Yr(t,n)),a=0;for(let o=0;o<n.length;o++){let s=n[o];if(s===255)o++,i[a++]=n[o];else{let n=t[s],o=r[s];for(;n-->0;)i[a++]=e[o++]}}return i}var Zr=class extends Kr{constructor(e,t,n,r,i,a,o,s){super(e,n,r,o??t.length),this.indexBuffer=t,this.symbolOffsetBuffer=i,this.symbolTableBuffer=a,this.sharedDictionaryCache=s}getValueFromBuffer(e){this.decodedDictionary??(this.decodedDictionary=this.sharedDictionaryCache?.decodedDictionary,this.decodedDictionary??(this.decodedDictionary=this.decodeDictionary(),this.sharedDictionaryCache&&(this.sharedDictionaryCache.decodedDictionary=this.decodedDictionary)));let t=this.indexBuffer[e],n=this.offsetBuffer[t],r=this.offsetBuffer[t+1];return Un(this.decodedDictionary,n,r)}decodeDictionary(){return this.symbolLengthBuffer??=this.offsetToLengthBuffer(this.symbolOffsetBuffer),Xr(this.symbolTableBuffer,this.symbolLengthBuffer,this.dataBuffer)}offsetToLengthBuffer(e){let t=new Uint32Array(e.length-1),n=e[0];for(let r=1;r<e.length;r++){let i=e[r];t[r-1]=i-n,n=i}return t}};function Qr(e,t,n,r,i){let a,o,s,c,l,u=i,d,f;for(let e=0;e<r;e++){let e=J(t,n);switch(e.physicalStreamType){case G.PRESENT:{let r=new Mn(In(t,e.numValues,e.byteLength,n),e.numValues);u=i??r;break}case G.OFFSET:o=X(t,n,e,void 0,u);break;case G.LENGTH:{let r=Kn(t,n,e);q.DICTIONARY===e.logicalStreamType.lengthType?a=r:q.SYMBOL===e.logicalStreamType.lengthType?c=r:d=r;break}case G.DATA:{let r=t.subarray(n.get(),n.get()+e.byteLength);n.add(e.byteLength);let i=e.logicalStreamType.dictionaryType;K.FSST===i?l=r:K.SINGLE===i||K.SHARED===i?s=r:K.NONE===i&&(f=r);break}}}return $r(e,l,o,a,s,c,u)??ei(e,s,o,a,u)??ti(e,d,f,o,u)}function $r(e,t,n,r,i,a,o){if(t){if(!n||!r||!i||!a)throw Error(`Incomplete FSST dictionary string column \"${e}\"`);return new Zr(e,n,r,i,a,t,o)}}function ei(e,t,n,r,i){if(t){if(!n||!r)throw Error(`Incomplete dictionary string column \"${e}\"`);return i?new Jr(e,n,r,t,i):new Jr(e,n,r,t)}}function ti(e,t,n,r,i){if(t&&n){if(r)return i?new Jr(e,r,t,n,i):new Jr(e,r,t,n);if(i&&i.size()!==t.length-1){let r=new Uint32Array(i.size()),a=0;for(let e=0;e<i.size();e++)i.get(e)?r[e]=a++:r[e]=0;return new Jr(e,r,t,n,i)}return i?new qr(e,t,n,i):new qr(e,t,n)}}function ni(e,t,n,r){let i,a,o,s,c=!1;for(;!c;){let n=J(e,t);switch(n.physicalStreamType){case G.LENGTH:q.DICTIONARY===n.logicalStreamType.lengthType?i=Kn(e,t,n):o=Kn(e,t,n);break;case G.DATA:K.SINGLE===n.logicalStreamType.dictionaryType||K.SHARED===n.logicalStreamType.dictionaryType?(a=e.subarray(t.get(),t.get()+n.byteLength),c=!0):s=e.subarray(t.get(),t.get()+n.byteLength),t.add(n.byteLength)}}if(n.type!==`complexType`)throw Error(`Shared dictionary column ${n.name} must be a complex (struct) column.`);if(!i||!a)throw Error(`Incomplete shared dictionary for column \"${n.name}\"`);let l=n.complexType.children,u=[],d=s?{}:void 0,f=0;for(let c of l){let l=H(e,t,1)[0];if(l===0)continue;let p=c.name?`${n.name}${c.name}`:n.name;if(r&&!r.has(p)){Fn(l,e,t);continue}if(c.type!==`scalarField`||c.scalarField.physicalType!==z.STRING)throw Error(`Currently only scalar string fields are implemented for a struct.`);if(l>1&&!c.nullable||l===1&&c.nullable)throw Error(`The number of streams for the child field ${c.name} does not match its nullability. nullibilty: ${c.nullable}, numStreams: ${l}`);let m;if(c.nullable){let n=J(e,t);m=new Mn(In(e,n.numValues,n.byteLength,t),n.numValues)}let h=X(e,t,J(e,t),void 0,m);if(s){if(!o)throw Error(`Incomplete shared FSST dictionary for column \"${p}\"`);u[f++]=new Zr(p,h,i,a,o,s,m,d)}else u[f++]=new Jr(p,h,i,a,m)}return u}var ri=class extends je{constructor(e,t,n){super(e,/* @__PURE__ */ new Uint8Array,n??t.length),this.values=t}getValueFromBuffer(e){return this.values[e]}},ii;(function(e){e[e.STRING=1]=`STRING`,e[e.INT32=2]=`INT32`,e[e.UINT32=4]=`UINT32`,e[e.INT64=8]=`INT64`,e[e.UINT64=16]=`UINT64`,e[e.FLOAT=32]=`FLOAT`,e[e.DOUBLE=64]=`DOUBLE`,e[e.PRESENCE=128]=`PRESENCE`})(ii||={});var ai;(function(e){e[e.FALSE=0]=`FALSE`,e[e.TRUE=1]=`TRUE`,e[e.START_MAP=2]=`START_MAP`,e[e.START_LIST=3]=`START_LIST`,e[e.COUNT=4]=`COUNT`})(ai||={});function oi(e,t,n,r){let i=si(n);if(r===0)return i.map(e=>new ri(e,[]));let a=ci(e,t,r),o=(a.presentStream?a.presentCount:a.lengthStream.length)/i.length,s=[],c=0,l=0;for(let e=0;e<i.length;e++){let t=pi(a,e,o,c,l);s.push(new ri(i[e],t.value,t.nullabilityBuffer)),c=t.countsEnd,l=t.valuesEnd}return s}function si(e){let t=e.type===`complexType`?e.complexType.children:void 0;return!t||t.length===0?[e.name]:t.map(t=>e.name+(t.name??``))}function ci(e,t,n){let r=e[t.get()];t.add(1);let i=X(e,t,J(e,t)),a=n-1,o=[];r&ii.STRING&&(a-=li(e,t,o)),a-=ui(e,t,r,o),a-=di(e,t,r,o);let s,c=0;if(r&ii.PRESENCE){let n=fi(e,t);s=n.value,c=n.count,a--}let l=/* @__PURE__ */ new Uint32Array;if(a>0&&(l=X(e,t,J(e,t)),a--),a!==0)throw Error(`Unexpected number of remaining streams while decoding map column: ${a}`);return{lengthStream:i,dictionary:o,presentStream:s,presentCount:c,flattenedValues:l}}function li(e,t,n){let r=e[t.get()];t.add(1);let i=Qr(``,e,t,r);if(i)for(let e=0;e<i.size;e++)n.push(i.getValue(e));return r}function ui(e,t,n,r){let i=0;return n&ii.INT32?(yi(r,Gn(e,t,J(e,t))),i++):n&ii.INT64&&(yi(r,$n(e,t,J(e,t))),i++),n&ii.UINT32?(yi(r,X(e,t,J(e,t))),i++):n&ii.UINT64&&(yi(r,er(e,t,J(e,t))),i++),i}function di(e,t,n,r){let i=0;return n&ii.FLOAT&&(yi(r,Rn(e,t,J(e,t).numValues)),i++),n&ii.DOUBLE&&(yi(r,zn(e,t,J(e,t).numValues)),i++),i}function fi(e,t){let n=J(e,t);if(n.physicalStreamType!==G.PRESENT)throw Error(`Expected PRESENT stream for map column but found: ${n.physicalStreamType}`);let r=n.numValues,i=t.get(),a=new Mn(In(e,r,n.byteLength,t),r);return t.set(i+n.byteLength),{value:a,count:r}}function pi(e,t,n,r,i){let{lengthStream:a,flattenedValues:o,presentStream:s,dictionary:c}=e,l=t*n,u=n,d;if(s){d=new Mn(new Uint8Array(Math.ceil(n/8)),n),u=0;for(let e=0;e<n;e++)s.get(l+e)&&(d.set(e,!0),u++)}let f=r+u;if(f>a.length)throw Error(`Merged map counts underflow while decoding child streams`);let p=Array(n),m=r,h=i;for(let e=0;e<n;e++){if(s&&!s.get(l+e)){p[e]=null;continue}let t=h+a[m++];if(t>o.length)throw Error(`Map value stream underflow while decoding feature payload`);let n=mi(o,h,t,c);p[e]=n.value,h=n.nextIndex}let g=0;for(let e=r;e<f;e++)g+=a[e];let _=i+g;if(h!==_)throw Error(`Unused flattened map values remain after decode`);return{value:p,nullabilityBuffer:d,countsEnd:f,valuesEnd:_}}function mi(e,t,n,r){return n-t===1||e[t]===ai.START_LIST?gi(e,t,n,r):hi(e,t,n,r)}function hi(e,t,n,r){let i=Object.create(null),a=t;for(;a<n;){let t=vi(e[a++],r);if(typeof t!=`string`)throw Error(`Map key dictionary index does not resolve to a string: ${t}`);let o=gi(e,a,n,r);i[t]=o.value,a=o.nextIndex}return{value:i,nextIndex:a}}function gi(e,t,n,r){if(t>=n)throw Error(`Unexpected end of map value stream`);let i=e[t];if(i===ai.FALSE)return{value:!1,nextIndex:t+1};if(i===ai.TRUE)return{value:!0,nextIndex:t+1};if(i===ai.START_MAP){let i=_i(e,t,n);return{value:hi(e,t+2,i,r).value,nextIndex:i}}if(i===ai.START_LIST){let i=_i(e,t,n),a=[],o=t+2;for(;o<i;){let t=gi(e,o,i,r);a.push(t.value),o=t.nextIndex}return{value:a,nextIndex:i}}return{value:vi(i,r),nextIndex:t+1}}function _i(e,t,n){if(t+1>=n)throw Error(`Missing length for nested map/list payload`);let r=e[t+1];if(r<2)throw Error(`Invalid nested payload length: ${r}`);let i=t+r;if(i>n)throw Error(`Nested payload exceeds containing payload bounds`);return i}function vi(e,t){let n=e-ai.COUNT;if(n<0||n>=t.length)throw Error(`Scalar dictionary index out of range: ${e}`);return t[n]}function yi(e,t){for(let n of t)e.push(n)}function bi(e,t,n,r,i,a){return n.type===`scalarType`?a&&!a.has(n.name)?(Fn(r,e,t),null):xi(r,e,t,i,n.scalarType,n):n.complexType?.physicalType===Be.MAP?oi(e,t,n,r):r===0?null:ni(e,t,n,a)}function xi(e,t,n,r,i,a){let o;if(e===0)return null;if(a.nullable){let e=J(t,n),r=e.numValues,i=n.get(),a=In(t,r,e.byteLength,n);n.set(i+e.byteLength),o=new Mn(a,e.numValues)}let s=o??r;switch(i.physicalType){case z.UINT_32:case z.INT_32:return Ei(t,n,a,i,s);case z.STRING:{let r=a.nullable?e-1:e;return Qr(a.name,t,n,r,o)??null}case z.BOOLEAN:return Si(t,n,a,r,s);case z.UINT_64:case z.INT_64:return Ti(t,n,a,s,i);case z.FLOAT:return Ci(t,n,a,s);case z.DOUBLE:return wi(t,n,a,s);default:throw Error(`The specified data type for the field is currently not supported: ${i}`)}}function Si(e,t,n,r,i){let a=J(e,t),o=a.numValues,s=t.get(),c=Di(i)?i:void 0,l=In(e,o,a.byteLength,t,c);t.set(s+a.byteLength);let u=new Mn(l,o);return new Ur(n.name,u,i)}function Ci(e,t,n,r){let i=J(e,t),a=Di(r)?r:void 0,o=Rn(e,t,i.numValues,a);return new Wr(n.name,o,r)}function wi(e,t,n,r){let i=J(e,t),a=Di(r)?r:void 0,o=zn(e,t,i.numValues,a);return new Pe(n.name,o,r)}function Ti(e,t,n,r,i){let a=J(e,t),o=dr(a,r,e,t,`int64`),s=i.physicalType===z.INT_64;if(o===Y.FLAT){let i=Di(r)?r:void 0,o=s?$n(e,t,a,i):er(e,t,a,i);return new mr(n.name,o,r)}if(o===Y.SEQUENCE){let r=Qn(e,t,a);return new hr(n.name,r[0],r[1],a.numRleValues,s)}let c=s?rr(e,t,a):ir(e,t,a);return new Gr(n.name,c,r,s)}function Ei(e,t,n,r,i){let a=J(e,t),o=dr(a,i,e,t),s=r.physicalType===z.INT_32;if(o===Y.FLAT){let r=Di(i)?i:void 0,o=s?Gn(e,t,a,void 0,r):X(e,t,a,void 0,r);return new Ne(n.name,o,i)}if(o===Y.SEQUENCE){let r=Zn(e,t,a);return new Ie(n.name,r[0],r[1],a.numRleValues,s)}let c=s?Yn(e,t,a):Xn(e,t,a);return new Le(n.name,c,i,s)}function Di(e){return e instanceof Mn}let Q={ID:0,ID_NULLABLE:1,ID_LONG:2,GEOMETRY:4,SCALAR_BASE:10,STRUCT:30,MAP:31};function Oi(e){switch(e){case Q.ID:case Q.ID|Q.ID_NULLABLE:case Q.ID|Q.ID_LONG:case Q.ID|Q.ID_LONG|Q.ID_NULLABLE:return{nullable:(e&Q.ID_NULLABLE)!==0,columnScope:ze.FEATURE,type:`scalarType`,scalarType:{longID:(e&Q.ID_LONG)!==0,type:`logicalType`,logicalType:Ve.ID}};case Q.GEOMETRY:return{nullable:!1,columnScope:ze.FEATURE,type:`complexType`,complexType:{type:`physicalType`,physicalType:Be.GEOMETRY,children:[]}};case Q.STRUCT:return{nullable:!1,columnScope:ze.FEATURE,type:`complexType`,complexType:{type:`physicalType`,physicalType:Be.STRUCT,children:[]}};case Q.MAP:return{nullable:!0,columnScope:ze.FEATURE,type:`complexType`,complexType:{type:`physicalType`,physicalType:Be.MAP,children:[]}};default:return Pi(e)}}function ki(e){return e>=Q.SCALAR_BASE}function Ai(e){return e===Q.STRUCT||e===Q.MAP}function ji(e){if(e.type===`scalarType`){let t=e.scalarType;if(t.type===`physicalType`)switch(t.physicalType){case z.BOOLEAN:case z.INT_8:case z.UINT_8:case z.INT_32:case z.UINT_32:case z.INT_64:case z.UINT_64:case z.FLOAT:case z.DOUBLE:return!1;case z.STRING:return!0;default:return!1}if(t.type===`logicalType`)return!1}else if(e.type===`complexType`){let t=e.complexType;if(t.type===`physicalType`)switch(t.physicalType){case Be.GEOMETRY:case Be.STRUCT:case Be.MAP:return!0;default:return!1}}return console.warn(`Unexpected column type in hasStreamCount`,e),!1}function Mi(e){return e.type===`scalarType`&&e.scalarType?.type===`logicalType`&&e.scalarType.logicalType===Ve.ID}function Ni(e){return e.type===`complexType`&&e.complexType?.type===`physicalType`&&e.complexType.physicalType===Be.GEOMETRY}function Pi(e){let t;switch(e){case 10:case 11:t=z.BOOLEAN;break;case 12:case 13:t=z.INT_8;break;case 14:case 15:t=z.UINT_8;break;case 16:case 17:t=z.INT_32;break;case 18:case 19:t=z.UINT_32;break;case 20:case 21:t=z.INT_64;break;case 22:case 23:t=z.UINT_64;break;case 24:case 25:t=z.FLOAT;break;case 26:case 27:t=z.DOUBLE;break;case 28:case 29:t=z.STRING;break;default:return null}return{nullable:!!(e&1),columnScope:ze.FEATURE,type:`scalarType`,scalarType:{longID:!1,type:`physicalType`,physicalType:t}}}let Fi=new TextDecoder(`utf-8`,{ignoreBOM:!0}),Ii=`0-3(ID), 4(GEOMETRY), 10-29(scalars), 30(STRUCT), 31(MAP)`;function Li(e,t){let n=H(e,t,1)[0];if(n===0)return``;let r=t.get(),i=r+n,a=e.subarray(r,i);return t.add(n),Fi.decode(a)}function Ri(e){let t=e.name,n=e.nullable;return e.type===`scalarType`?{type:`scalarField`,scalarField:e.scalarType,name:t,nullable:n}:{type:`complexField`,complexField:e.complexType,name:t,nullable:n}}function zi(e,t){let n=H(e,t,1)[0]>>>0,r=n>=Q.SCALAR_BASE?Oi(n):null;if(!r)throw Error(`Unsupported field type code ${n}. Supported: 10-29(scalars), 30(STRUCT), 31(MAP)`);let i={...r,name:Li(e,t)};if(i.type===`complexType`&&Ai(n)){let n=i.complexType,r=H(e,t,1)[0]>>>0;n.children=Array(r);for(let i=0;i<r;i++)n.children[i]=zi(e,t)}return Ri(i)}function Bi(e,t){let n=H(e,t,1)[0]>>>0,r=Oi(n);if(!r)throw Error(`Unsupported column type code ${n}. Supported: ${Ii}`);let i;if(ki(n))i=Li(e,t);else if(n<Q.GEOMETRY)i=`id`;else if(n===Q.GEOMETRY)i=`geometry`;else throw Error(`Unsupported column type code ${n}. Supported: ${Ii}`);let a={...r,name:i};if(a.type===`complexType`&&Ai(n)){let n=H(e,t,1)[0]>>>0,r=a.complexType;r.children=Array(n);for(let i=0;i<n;i++)r.children[i]=zi(e,t)}return a}function Vi(e,t){let n={};n.featureTables=[];let r={};if(r.name=Li(e,t),r.name.length===0)throw Error(`Missing layer name`);let i=H(e,t,1)[0]>>>0,a=H(e,t,1)[0]>>>0;r.columns=Array(a);for(let n=0;n<a;n++)r.columns[n]=Bi(e,t);return n.featureTables.push(r),[n,i]}function Hi(e,t,n=!0){let r=new He(0),i=[];for(;r.get()<e.length;){let a=H(e,r,1)[0]>>>0,o=r.get()+a;if(o>e.length)throw Error(`Block overruns tile: ${o} > ${e.length}`);let s=H(e,r,1)[0]>>>0;if(s!==1&&s!==2){r.set(o);continue}let[c,l]=Vi(e,r),u=c.featureTables[0],d=null,f=null,p=[],m=0;for(let i of u.columns){let a=i.name;if(Mi(i)){let t=null;if(i.nullable){let n=J(e,r),i=r.get(),a=In(e,n.numValues,n.byteLength,r);r.set(i+n.byteLength),t=new Mn(a,n.numValues)}let o=J(e,r);m=t?t.size():o.decompressedCount,d=Ui(e,i,r,a,o,t??m,n)}else if(Ni(i)){let n=H(e,r,1)[0];if(m===0){let t=r.get();m=J(e,r).decompressedCount,r.set(t)}t&&(t.scale=t.extent/l),f=Rr(e,n,r,m,t)}else{let t=ji(i)?H(e,r,1)[0]:1;if(t===0)continue;let n=bi(e,r,i,t,m,void 0);if(n){if(Array.isArray(n))for(let e of n)p.push(e);else p.push(n)}}}let h=new Re(u.name,f,d,p,l);i.push(h),r.set(o)}return i}function Ui(e,t,n,r,i,a,o=!1){let s=t.scalarType?.longID?z.UINT_64:z.UINT_32,c=typeof a==`number`?void 0:a,l=dr(i,a,e,n,s===z.UINT_64?`int64`:`int32`);if(s===z.UINT_32)switch(l){case Y.FLAT:return new Ne(r,X(e,n,i,void 0,c),a);case Y.SEQUENCE:{let t=Zn(e,n,i);return new Ie(r,t[0],t[1],i.numRleValues,!1)}case Y.CONST:return new Le(r,Xn(e,n,i),a,!1)}switch(l){case Y.FLAT:return o?new Pe(r,tr(e,n,i,c),a):new mr(r,er(e,n,i,c),a);case Y.SEQUENCE:{let t=Qn(e,n,i);return new hr(r,t[0],t[1],i.numRleValues,!1)}case Y.CONST:return new Gr(r,ir(e,n,i),a,!1)}throw Error(`Vector type not supported for id column.`)}new TextEncoder;let Wi=Je(Ge);Wi/32*4,3*Wi/256+Wi|0,BigInt(2**53-1);var Gi=class{constructor(e,t,n,r,i){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=e,this._geometry=-1,this._keys=r,this._values=i;e.pos<t;){let t=e.readVarint();if(t===8)this.id=e.readVarint();else if(t===18){let t=e.readVarint()+e.pos;for(;e.pos<t;){let t=r[e.readVarint()],n=i[e.readVarint()];this.properties[t]=n}}else t===24?this.type=e.readVarint():(t===34&&(this._geometry=e.pos),e.skip(t))}}loadGeometry(){if(this._geometry<0)throw Error(`feature has no geometry`);let e=this._pbf;e.pos=this._geometry;let t=e.readVarint()+e.pos,n=[],r,i=1,a=0,o=0,s=0;for(;e.pos<t;){if(a<=0){let t=e.readVarint();if(i=t&7,a=t>>3,a===0)continue}if(a--,i===1)o+=e.readSVarint(),s+=e.readSVarint(),r&&n.push(r),r=[new Z(o,s)];else if(i===2)o+=e.readSVarint(),s+=e.readSVarint(),r&&r.push(new Z(o,s));else if(i===7)r&&r.push(r[0].clone());else throw Error(`unknown command ${i}`)}return r&&n.push(r),n}bbox(){if(this._geometry<0)throw Error(`feature has no geometry`);let e=this._pbf;e.pos=this._geometry;let t=e.readVarint()+e.pos,n=1,r=0,i=0,a=0,o=1/0,s=-1/0,c=1/0,l=-1/0;for(;e.pos<t;){if(r<=0){let t=e.readVarint();if(n=t&7,r=t>>3,r===0)continue}if(r--,n===1||n===2)i+=e.readSVarint(),a+=e.readSVarint(),i<o&&(o=i),i>s&&(s=i),a<c&&(c=a),a>l&&(l=a);else if(n!==7)throw Error(`unknown command ${n}`)}return[o,c,s,l]}toGeoJSON(e,t,n){let r=this.extent*2**n,i=this.extent*e,a=this.extent*t,o=this.loadGeometry();function s(e){return[(e.x+i)*360/r-180,360/Math.PI*Math.atan(Math.exp((1-(e.y+a)*2/r)*Math.PI))-90]}function c(e){return e.map(s)}let l;if(this.type===1){let e=[];for(let t of o)e.push(t[0]);let t=c(e);l=e.length===1?{type:`Point`,coordinates:t[0]}:{type:`MultiPoint`,coordinates:t}}else if(this.type===2){let e=o.map(c);l=e.length===1?{type:`LineString`,coordinates:e[0]}:{type:`MultiLineString`,coordinates:e}}else if(this.type===3){let e=Ki(o),t=[];for(let n of e)t.push(n.map(c));l=t.length===1?{type:`Polygon`,coordinates:t[0]}:{type:`MultiPolygon`,coordinates:t}}else throw Error(`unknown feature type`);let u={type:`Feature`,geometry:l,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};Gi.types=[`Unknown`,`Point`,`LineString`,`Polygon`];function Ki(e){let t=e.length;if(t<=1)return[e];let n=[],r,i;for(let a=0;a<t;a++){let t=qi(e[a]);t!==0&&(i===void 0&&(i=t<0),i===t<0?(r&&n.push(r),r=[e[a]]):r&&r.push(e[a]))}return r&&n.push(r),n}function qi(e){let t=0;for(let n=0,r=e.length,i=r-1,a,o;n<r;i=n++)a=e[n],o=e[i],t+=(o.x-a.x)*(a.y+o.y);return t}var Ji=class{constructor(e,t){for(this.version=1,this.name=``,this.extent=4096,this.length=0,this._pbf=e,this._keys=[],this._values=[],this._features=[],t===void 0&&(t=e.length);e.pos<t;){let t=e.readVarint();t===10?this.name=e.readString():t===18?(this._features.push(e.pos),e.skip(t)):t===26?this._keys.push(e.readString()):t===34?this._values.push(Yi(e)):t===40?this.extent=e.readVarint():t===120?this.version=e.readVarint():e.skip(t)}this.length=this._features.length}feature(e){if(e<0||e>=this._features.length)throw Error(`feature index out of bounds`);this._pbf.pos=this._features[e];let t=this._pbf.readVarint()+this._pbf.pos;return new Gi(this._pbf,t,this.extent,this._keys,this._values)}};function Yi(e){let t=null,n=e.readVarint()+e.pos;for(;e.pos<n;){let n=e.readVarint();t=n===10?e.readString():n===21?e.readFloat():n===25?e.readDouble():n===32?e.readVarint(!0):n===40?e.readVarint():n===48?e.readSVarint():n===56?e.readBoolean():(e.skip(n),null)}if(t==null)throw Error(`unknown feature value`);return t}var Xi=class{constructor(e,t=e.length){let n=Object.create(null);for(;e.pos<t;){let t=e.readVarint();if(t===26){let t=new Ji(e,e.readVarint()+e.pos);t.length&&(n[t.name]=t)}else e.skip(t)}this.layers=n}};let Zi=4294967296,Qi=1/Zi,$i=new TextDecoder;var ea=class{constructor(e){this.buf=ArrayBuffer.isView(e)?e:new Uint8Array(e),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(e,t,n=this.length){let r;for(;r=this.nextField(n);)e(r,t,this);return t}readMessage(e,t){return this.readFields(e,t,this.readVarint()+this.pos)}readFixed32(){let e=this.dataView.getUint32(this.pos,!0);return this.pos+=4,e}readSFixed32(){let e=this.dataView.getInt32(this.pos,!0);return this.pos+=4,e}readFixed64(){let e=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*Zi;return this.pos+=8,e}readSFixed64(){let e=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*Zi;return this.pos+=8,e}readFloat(){let e=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,e}readDouble(){let e=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,e}readVarint(e){let t=this.buf,n=t[this.pos++];if(n<128)return n;let r=n&127,i;return i=t[this.pos++],r|=(i&127)<<7,i<128||(i=t[this.pos++],r|=(i&127)<<14,i<128)||(i=t[this.pos++],r|=(i&127)<<21,i<128)?r:(i=t[this.pos],r|=(i&15)<<28,na(r,e,this))}readSVarint(){let e=this.readVarint();return e<4294967296?e>>>1^-(e&1):e%2==1?(e+1)/-2:e/2}readBoolean(){return!!this.readVarint()}readString(){let e=this.readVarint()+this.pos,t=this.pos;return this.pos=e,e-t>=(this.buf[t]<128?12:32)?$i.decode(this.buf.subarray(t,e)):_a(this.buf,t,e)}readBytes(){let e=this.readVarint()+this.pos,t=this.buf.subarray(this.pos,e);return this.pos=e,t}readPackedVarint(e=[],t){let n=this.readPackedEnd(),r=this.buf,i=this.pos;for(;i<n;){let n=r[i];if(n<128){e.push(n),i++;continue}let a=r[i+1];a<128?(e.push(n&127|a<<7),i+=2):(this.pos=i,e.push(this.readVarint(t)),i=this.pos)}return this.pos=i,e}readPackedSVarint(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readSVarint());return e}readPackedBoolean(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readBoolean());return e}readPackedFloat(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readFloat());return e}readPackedDouble(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readDouble());return e}readPackedFixed32(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readFixed32());return e}readPackedSFixed32(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readSFixed32());return e}readPackedFixed64(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readFixed64());return e}readPackedSFixed64(e=[]){let t=this.readPackedEnd();for(;this.pos<t;)e.push(this.readSFixed64());return e}readPackedEnd(){return this.type===2?this.readVarint()+this.pos:this.pos+1}nextField(e=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=e)return 0;let t=this.readVarint();return this.type=t&7,this._valueStart=this.pos,t>>>3}skip(e){let t=e&7;if(t===0)for(;this.buf[this.pos++]>127;);else if(t===2)this.pos=this.readVarint()+this.pos;else if(t===5)this.pos+=4;else if(t===1)this.pos+=8;else throw Error(`Unimplemented type: ${t}`)}},ta=class{constructor(e=/* @__PURE__ */ new Uint8Array(16)){this.buf=ArrayBuffer.isView(e)?e:new Uint8Array(e),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.length=this.buf.length}writeTag(e,t){this.writeVarint(e<<3|t)}realloc(e){let t=this.length||16;for(;t<this.pos+e;)t*=2;if(t!==this.length){let e=new Uint8Array(t);e.set(this.buf),this.buf=e,this.dataView=new DataView(e.buffer),this.length=t}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(e){this.realloc(4),this.dataView.setInt32(this.pos,e,!0),this.pos+=4}writeSFixed32(e){this.realloc(4),this.dataView.setInt32(this.pos,e,!0),this.pos+=4}writeFixed64(e){this.realloc(8),this.dataView.setInt32(this.pos,e&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(e*Qi),!0),this.pos+=8}writeSFixed64(e){this.realloc(8),this.dataView.setInt32(this.pos,e&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(e*Qi),!0),this.pos+=8}writeVarint(e){if(e=+e||0,e>=0&&e<128)this.pos>=this.length&&this.realloc(1),this.buf[this.pos++]=e;else if(e>0xfffffff||e<0)ia(e,this);else{for(this.realloc(4);e>127;)this.buf[this.pos++]=e&127|128,e>>>=7;this.buf[this.pos++]=e}}writeSVarint(e){this.writeVarint(e<0?-e*2-1:e*2)}writeBoolean(e){this.writeVarint(+e)}writeString(e){e=String(e),this.realloc(e.length*4),this.pos++;let t=this.pos;this.pos=va(this.buf,e,this.pos);let n=this.pos-t;n>=128&&sa(t,n,this),this.pos=t-1,this.writeVarint(n),this.pos+=n}writeFloat(e){this.realloc(4),this.dataView.setFloat32(this.pos,e,!0),this.pos+=4}writeDouble(e){this.realloc(8),this.dataView.setFloat64(this.pos,e,!0),this.pos+=8}writeBytes(e){let t=e.length;this.writeVarint(t),this.realloc(t),this.buf.set(e,this.pos),this.pos+=t}writeRawMessage(e,t){this.pos++;let n=this.pos;e(t,this);let r=this.pos-n;r>=128&&sa(n,r,this),this.pos=n-1,this.writeVarint(r),this.pos+=r}writeMessage(e,t,n){this.writeTag(e,2),this.writeRawMessage(t,n)}writePackedVarint(e,t){t.length&&this.writeMessage(e,ca,t)}writePackedSVarint(e,t){t.length&&this.writeMessage(e,la,t)}writePackedBoolean(e,t){t.length&&this.writeMessage(e,fa,t)}writePackedFloat(e,t){t.length&&this.writeMessage(e,ua,t)}writePackedDouble(e,t){t.length&&this.writeMessage(e,da,t)}writePackedFixed32(e,t){t.length&&this.writeMessage(e,pa,t)}writePackedSFixed32(e,t){t.length&&this.writeMessage(e,ma,t)}writePackedFixed64(e,t){t.length&&this.writeMessage(e,ha,t)}writePackedSFixed64(e,t){t.length&&this.writeMessage(e,ga,t)}writeBytesField(e,t){this.writeTag(e,2),this.writeBytes(t)}writeFixed32Field(e,t){this.writeTag(e,5),this.writeFixed32(t)}writeSFixed32Field(e,t){this.writeTag(e,5),this.writeSFixed32(t)}writeFixed64Field(e,t){this.writeTag(e,1),this.writeFixed64(t)}writeSFixed64Field(e,t){this.writeTag(e,1),this.writeSFixed64(t)}writeVarintField(e,t){this.writeTag(e,0),this.writeVarint(t)}writeSVarintField(e,t){this.writeTag(e,0),this.writeSVarint(t)}writeStringField(e,t){this.writeTag(e,2),this.writeString(t)}writeFloatField(e,t){this.writeTag(e,5),this.writeFloat(t)}writeDoubleField(e,t){this.writeTag(e,1),this.writeDouble(t)}writeBooleanField(e,t){this.writeVarintField(e,+t)}};function na(e,t,n){let r=n.buf,i,a;if(a=r[n.pos++],i=(a&112)>>4,a<128||(a=r[n.pos++],i|=(a&127)<<3,a<128)||(a=r[n.pos++],i|=(a&127)<<10,a<128)||(a=r[n.pos++],i|=(a&127)<<17,a<128)||(a=r[n.pos++],i|=(a&127)<<24,a<128)||(a=r[n.pos++],i|=(a&1)<<31,a<128))return ra(e,i,t);throw Error(`Expected varint not more than 10 bytes`)}function ra(e,t,n){return n?t*4294967296+(e>>>0):(t>>>0)*4294967296+(e>>>0)}function ia(e,t){let n,r;if(e>=0?(n=e%4294967296|0,r=e/4294967296|0):(n=~(-e%4294967296),r=~(-e/4294967296),n^0xffffffff?n=n+1|0:(n=0,r=r+1|0)),e>=0x10000000000000000||e<-0x10000000000000000)throw Error(`Given varint doesn't fit into 10 bytes`);t.realloc(10),aa(n,r,t),oa(r,t)}function aa(e,t,n){n.buf[n.pos++]=e&127|128,e>>>=7,n.buf[n.pos++]=e&127|128,e>>>=7,n.buf[n.pos++]=e&127|128,e>>>=7,n.buf[n.pos++]=e&127|128,e>>>=7,n.buf[n.pos]=e&127}function oa(e,t){let n=(e&7)<<4;t.buf[t.pos++]|=n|((e>>>=3)?128:0),e&&(t.buf[t.pos++]=e&127|((e>>>=7)?128:0),e&&(t.buf[t.pos++]=e&127|((e>>>=7)?128:0),e&&(t.buf[t.pos++]=e&127|((e>>>=7)?128:0),e&&(t.buf[t.pos++]=e&127|((e>>>=7)?128:0),e&&(t.buf[t.pos++]=e&127)))))}function sa(e,t,n){let r=t<=16383?1:t<=2097151?2:t<=0xfffffff?3:4;n.realloc(r),n.buf.copyWithin(e+r,e,n.pos)}function ca(e,t){let n=e.length,r=t.buf,i=t.pos,a=t.length;for(let o=0;o<n;o++){let n=e[o];if(n<0||i+10>a)t.pos=i,t.writeVarint(n),r=t.buf,i=t.pos,a=t.length;else{for(;n>127;)r[i++]=n%128|128,n=Math.floor(n/128);r[i++]=n}}t.pos=i}function la(e,t){for(let n=0;n<e.length;n++)t.writeSVarint(e[n])}function ua(e,t){for(let n=0;n<e.length;n++)t.writeFloat(e[n])}function da(e,t){for(let n=0;n<e.length;n++)t.writeDouble(e[n])}function fa(e,t){for(let n=0;n<e.length;n++)t.writeBoolean(e[n])}function pa(e,t){for(let n=0;n<e.length;n++)t.writeFixed32(e[n])}function ma(e,t){for(let n=0;n<e.length;n++)t.writeSFixed32(e[n])}function ha(e,t){for(let n=0;n<e.length;n++)t.writeFixed64(e[n])}function ga(e,t){for(let n=0;n<e.length;n++)t.writeSFixed64(e[n])}function _a(e,t,n){let r=``;for(let i=t;i<n;i++){let a=e[i];if(a>127){let r=e[i+1]^128,o=e[i+2]^128;if(a>=194&&a<224&&r<64&&i+1<n)a=(a&31)<<6|r,i++;else if((a&240)==224&&r<64&&o<64&&i+2<n&&(a=(a&15)<<12|r<<6|o)>=2048&&(a<55296||a>57343))i+=2;else return $i.decode(e.subarray(t,n))}r+=String.fromCharCode(a)}return r}function va(e,t,n){for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);if(i>=128)return ya(e,t,n,r);e[n++]=i}return n}function ya(e,t,n,r){let i;for(let a;r<t.length;r++){if(a=t.charCodeAt(r),a>55295&&a<57344){if(i){if(a<56320){e[n++]=239,e[n++]=191,e[n++]=189,i=a;continue}a=(i-55296<<10|a-56320)+65536,i=null}else{a>56319?(e[n++]=239,e[n++]=191,e[n++]=189):i=a;continue}}else i&&=(e[n++]=239,e[n++]=191,e[n++]=189,null);a<128?e[n++]=a:(a<2048?e[n++]=a>>6|192:(a<65536?e[n++]=a>>12|224:(e[n++]=a>>18|240,e[n++]=a>>12&63|128),e[n++]=a>>6&63|128),e[n++]=a&63|128)}return i&&(e[n++]=239,e[n++]=191,e[n++]=189),n}let ba=Math.PI/180,xa=180/Math.PI,Sa=2*Math.PI,Ca=[2,2,2,2,3,3,3,3,4,4,4,4],wa=[1,3,5,7,0,2,4,6,1,3,5,7],Ta=e=>Math.sin(Math.max(-90,Math.min(90,e))*ba),Ea=e=>Math.asin(Math.max(-1,Math.min(1,e)))*xa,Da=e=>(e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,(e|e<<1)&0x55555555),Oa=e=>(e&=0x55555555,e=(e|e>>1)&858993459,e=(e|e>>2)&0xf0f0f0f,e=(e|e>>4)&0xff00ff,(e|e>>8)&8191),ka=67108864;function Aa(e,t){let n=Da(e&8191)|Da(t&8191)<<1;return(Da(e>>>13)|Da(t>>>13)<<1)*ka+n}function ja(e,t=[0,0]){let n=e%ka,r=Math.floor(e/ka);return t[0]=Oa(n)|Oa(r)<<13,t[1]=Oa(n>>>1)|Oa(r>>>1)<<13,t}function Ma(e,t,n={face:0,x:0,y:0}){let r=Math.abs(e),i=t*2/Math.PI%4;if(i<0&&(i+=4),i>=4&&(i=0),r<=2/3){let t=.5+i-.75*e,r=.5+i+.75*e,a=Math.floor(t),o=Math.floor(r);n.face=a===o?a|4:a<o?a:o+8,n.x=r-o,n.y=1-(t-a)}else{let t=Math.min(3,Math.floor(i)),a=i-t,o=Math.sqrt(3*(1-r)),s=a*o,c=(1-a)*o;e>0?(n.face=t,n.x=1-c,n.y=1-s):(n.face=t+8,n.x=s,n.y=c)}return n.x=n.x<0?0:n.x>=1?1-2**-53:n.x,n.y=n.y<0?0:n.y>=1?1-2**-53:n.y,n}function Na(e,t,n,r=[0,0]){let i=Ca[e]-t-n,a=e>=4&&e<8,o,s;i<1&&!a?(o=i,s=1-o*o/3):i>3&&!a?(o=4-i,s=o*o/3-1):(o=1,s=(2-i)*2/3);let c=wa[e]*o+t-n;return c<0&&(c+=8*o),c>=8*o&&(c-=8*o),r[0]=s,r[1]=o<1e-15?0:Math.PI/4*c/o,r}function Pa(e,t,n){let r=e*ba%Sa;return r<0&&(r+=Sa),Ma(Ta(t),r,n)}function Fa(e,t,n,r=[0,0]){Na(e,t,n,r);let i=r[0],a=r[1]*xa;return r[0]=a>=180?a-360:a,r[1]=Ea(i),r}let Ia=(e,t,n,r)=>t*4**e+Aa(n,r);function La(e,t,n={face:0,ix:0,iy:0}){let r=4**e,i=Math.floor(t/r),a=ja(t-i*r);return n.face=i,n.ix=a[0],n.iy=a[1],n}function Ra(e,t,n){let r=Pa(e,t),i=2**n;return Ia(n,r.face,Math.min(i-1,Math.floor(r.x*i)),Math.min(i-1,Math.floor(r.y*i)))}function za(e,t,n=1){let r=La(e,t),i=2**e,a=r.ix/i,o=r.iy/i,s=1/i,c=[],l=(e,t)=>{let n=Fa(r.face,e,t);c.push([n[0],n[1]])};for(let e=0;e<n;e++)l(a+s*e/n,o);for(let e=0;e<n;e++)l(a+s,o+s*e/n);for(let e=0;e<n;e++)l(a+s-s*e/n,o+s);for(let e=0;e<n;e++)l(a,o+s-s*e/n);return c}let Ba=[[8,9,10,11,-1,-1,-1,-1,10,11,8,9],[5,6,7,4,8,9,10,11,9,10,11,8],[-1,-1,-1,-1,5,6,7,4,-1,-1,-1,-1],[4,5,6,7,11,8,9,10,11,8,9,10],[0,1,2,3,4,5,6,7,8,9,10,11],[1,2,3,0,0,1,2,3,5,6,7,4],[-1,-1,-1,-1,7,4,5,6,-1,-1,-1,-1],[3,0,1,2,3,0,1,2,4,5,6,7],[2,3,0,1,-1,-1,-1,-1,0,1,2,3]],Va=[[0,0,3],[0,0,6],[0,0,0],[0,0,5],[0,0,0],[5,0,0],[0,0,0],[6,0,0],[3,0,0]];function Ha(e,t,n,r,i={face:0,ix:0,iy:0}){let a=2**e,o=4;n<0?(n+=a,--o):n>=a&&(n-=a,o+=1),r<0?(r+=a,o-=3):r>=a&&(r-=a,o+=3);let s=Ba[o][t];if(s<0)return null;let c=Va[o][t>>2];if(c&1&&(n=a-n-1),c&2&&(r=a-r-1),c&4){let e=n;n=r,r=e}return i.face=s,i.ix=n,i.iy=r,i}let Ua=[-1,-1,0,1,1,1,0,-1],Wa=[0,1,1,1,0,-1,-1,-1];function Ga(e,t){return e<=14?qa(e,t):Ka(e,t)}function Ka(e,t){let n=La(e,t),r={face:0,ix:0,iy:0},i=[];for(let t=0;t<8;t++)i.push(Ha(e,n.face,n.ix+Ua[t],n.iy+Wa[t],r)?Ia(e,r.face,r.ix,r.iy):-1);return i}function qa(e,t){let n=2*e,r=2**n,i=Math.floor(t/r),a=t-i*r|0,o=2**n-1,s=0x55555555&o,c=0xaaaaaaaa&o,l=a&s,u=a&c,d=(a|c)+1&s,f=l-1&s,p=(a|s)+1&c,m=u-1&c,h=l===s,g=l===0,_=u===c,v=u===0,y=[];for(let e=0;e<8;e++){let t=Ua[e],n=Wa[e],a=(t>0?d:t<0?f:l)|(n>0?p:n<0?m:u),o=4+(t>0&&h?1:t<0&&g?-1:0)+(n>0&&_?3:n<0&&v?-3:0);if(o===4){y.push(i*r+a);continue}let b=Ba[o][i];if(b<0){y.push(-1);continue}let x=Va[o][i>>2];x&1&&(a^=s),x&2&&(a^=c),x&4&&(a=(a&s)<<1|(a&c)>>>1),y.push(b*r+a)}return y}let Ja=Math.PI/180,Ya=180/Math.PI,Xa={authalic:!1,e2:0,e:0,qp:2};function Za(e,t){let n=t*(2-t),r=Math.sqrt(n);return{authalic:!0,ellipsoid:e,e2:n,e:r,qp:(1-n)*(1/(1-n)+Math.atanh(r)/r)}}let Qa={WGS84:Za(`WGS84`,1/298.257223563),GRS80:Za(`GRS80`,1/298.257222101)};function $a(e){let{lat:t,ellipsoid:n}=e;if(t===void 0||t===`geodetic`){if(n!==void 0&&n!==`WGS84`&&n!==`GRS80`)throw Error(`EqualTiles: unknown ellipsoid ${JSON.stringify(n)} in index.json`);return Xa}if(t!==`authalic`)throw Error(`EqualTiles: unknown lat ${JSON.stringify(t)} in index.json (expected \"authalic\" or \"geodetic\")`);if(n===void 0||n===`WGS84`)return Qa.WGS84;if(n===`GRS80`)return Qa.GRS80;throw Error(`EqualTiles: unknown ellipsoid ${JSON.stringify(n)} in index.json (expected \"WGS84\" or \"GRS80\")`)}function eo(e,t){let n=t.e*e;return(1-t.e2)*(e/(1-n*n)+Math.atanh(n)/t.e)}function to(e,t){return t.authalic?e>=1?1:e<=-1?-1:eo(e,t)/t.qp:e}function no(e,t){if(!t.authalic)return e;if(e>=1)return 1;if(e<=-1)return-1;let n=e*t.qp,r=2*(1-t.e2),i=e;for(let e=0;e<2;e++){let e=1-t.e2*i*i;i-=(eo(i,t)-n)*e*e/r}return i>1?1:i<-1?-1:i}function ro(e,t){return t.authalic?Math.asin(to(Math.sin(e*Ja),t))*Ya:e}let io=Math.sqrt(Math.PI/3);function ao(e,t,n,r,i=0){let a=Math.max(Math.cos(t*Math.PI/180),1e-6),o=Math.round(e+Math.log2(io/(2*Math.PI*a))+i);return Math.max(n,Math.min(r,o))}function oo(e,t){let n=[],r=t;for(let[t,i]of e){let e=t+360*Math.round((r-t)/360);n.push([e,i]),r=e}let i=360*Math.round((t-n[0][0])/360);if(i!==0)for(let e of n)e[0]+=i;return n}function so(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function co(e,t,n,r){let i=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]));return i(e,t,n)!==i(e,t,r)&&i(n,r,e)!==i(n,r,t)}function lo(e,t){if(e.some(([e,n])=>e>=t.west&&e<=t.east&&n>=t.south&&n<=t.north))return!0;let n=[[t.west,t.south],[t.east,t.south],[t.east,t.north],[t.west,t.north]];if(n.some(([t,n])=>so(t,n,e)))return!0;for(let t=0;t<e.length;t++){let r=e[t],i=e[(t+1)%e.length];for(let e=0;e<4;e++)if(co(r,i,n[e],n[(e+1)%4]))return!0}return!1}function uo(e,t,n=Xa){let r=n.authalic?{...t,south:ro(t.south,n),north:ro(t.north,n)}:t,i=(r.west+r.east)/2,a=Ra(i,(r.south+r.north)/2,e),o=/* @__PURE__ */ new Set([a]),s=[],c=[a];for(;c.length;){let t=c.shift(),n=oo(za(e,t,8),i);if(t===a||lo(n,r)){s.push(t);for(let n of Ga(e,t))n>=0&&!o.has(n)&&(o.add(n),c.push(n))}}return s.sort((e,t)=>e-t)}let fo=(e,t)=>e/t*360-180,po=(e,t)=>{let n=Math.PI*(1-2*e/t);return Math.atan(Math.sinh(n))*180/Math.PI};function mo(e,t,n){let r=2**e;return{west:fo(t,r),east:fo(t+1,r),north:po(n,r),south:po(n+1,r)}}let ho=e=>e<<1^e>>31;function go(e,t){t.length=0;let n=0,r=0;if(e.type===1){let i=0;for(let t=0;t<e.geometry.length;t++){let n=e.geometry[t];i+=n instanceof Int32Array?n.length>>1:n.length}t.push(i<<3|1);for(let i=0;i<e.geometry.length;i++){let a=e.geometry[i];if(a instanceof Int32Array)for(let e=0;e<a.length;e+=2){let i=a[e],o=a[e+1];t.push(ho(i-n),ho(o-r)),n=i,r=o}else for(let e=0;e<a.length;e++){let i=a[e][0],o=a[e][1];t.push(ho(i-n),ho(o-r)),n=i,r=o}}return t}let i=e.type===3;for(let a=0;a<e.geometry.length;a++){let o=e.geometry[a];if(t.push(9),o instanceof Int32Array){let e=o.length>>1,i=o[0],a=o[1];t.push(ho(i-n),ho(a-r)),n=i,r=a,t.push(e-1<<3|2);for(let i=1;i<e;i++){let e=o[2*i],a=o[2*i+1];t.push(ho(e-n),ho(a-r)),n=e,r=a}}else{let e=o[0][0],i=o[0][1];t.push(ho(e-n),ho(i-r)),n=e,r=i,t.push(o.length-1<<3|2);for(let e=1;e<o.length;e++){let i=o[e][0],a=o[e][1];t.push(ho(i-n),ho(a-r)),n=i,r=a}}i&&t.push(15)}return t}function _o(e,t){typeof e==`string`?t.writeStringField(1,e):typeof e==`boolean`?t.writeBooleanField(7,e):Number.isInteger(e)&&Math.abs(e)<=2**53-1?e<0?t.writeSVarintField(6,e):t.writeVarintField(5,e):t.writeDoubleField(3,e)}function vo(e,t){e.id!==void 0&&e.id>=0&&t.writeVarintField(1,e.id),t.writePackedVarint(2,e.tags),t.writeVarintField(3,e.type),t.writePackedVarint(4,e.geom)}function yo(e,t){t.writeVarintField(15,2),t.writeStringField(1,e.name);let n=[],r=/* @__PURE__ */ new Map,i=[],a=/* @__PURE__ */ new Map,o=/* @__PURE__ */ new Map,s=[void 0,void 0],c={id:void 0,type:1,tags:[],geom:[]},l=c.tags,u=c.geom;for(let d=0;d<e.features.length;d++){let f=e.features[d];l.length=0;let p=f.properties;for(let e in p){let t=p[e];if(t==null)continue;let c=r.get(e);c===void 0&&(c=n.length,n.push(e),r.set(e,c));let u;if(typeof t==`string`)u=a.get(t),u===void 0&&(u=i.length,i.push(t),a.set(t,u));else if(typeof t==`number`)u=o.get(t),u===void 0&&(u=i.length,i.push(t),o.set(t,u));else{let e=+!!t;u=s[e],u===void 0&&(u=i.length,i.push(t),s[e]=u)}l.push(c,u)}go(f,u),c.id=f.id,c.type=f.type,t.writeMessage(2,vo,c)}for(let e=0;e<n.length;e++)t.writeStringField(3,n[e]);for(let e=0;e<i.length;e++)t.writeMessage(4,_o,i[e]);t.writeVarintField(5,e.extent)}function bo(e){let t=new ta;for(let n=0;n<e.length;n++)e[n].features.length&&t.writeMessage(3,yo,e[n]);return t.finish()}var xo=class{a;n=0;constructor(e){this.a=e}clear(){return this.n=0,this}ensure(e){let t=e<<1;if(t>this.a.length){let e=this.a.length;for(;e<t;)e<<=1;let n=new this.a.constructor(e);n.set(this.a),this.a=n}}push(e,t){let n=this.n<<1;if(n+2>this.a.length){let e=new this.a.constructor(this.a.length<<1);e.set(this.a),this.a=e}this.a[n]=e,this.a[n+1]=t,this.n++}x(e){return this.a[e<<1]}y(e){return this.a[(e<<1)+1]}copy(e=0,t=this.n){return this.a instanceof Int32Array?this.a.slice(e<<1,t<<1):Int32Array.from(this.a.subarray(e<<1,t<<1))}};let So=new xo(/* @__PURE__ */ new Float64Array(4096)),Co=new xo(/* @__PURE__ */ new Float64Array(4096));function wo(e,t,n,r=15){let i=e.n;So.ensure(i);let a=e.a,o=So.a;for(let e=0,t=i<<1;e<t;e++)o[e]=a[e];So.n=i;let s=So,c=Co;if(r&1&&s.n>0){let e=s.n,n=s.a;c.ensure(e<<1);let r=c.a,i=0;for(let a=0;a<e;a++){let o=a<<1,s=(a+1===e?0:a+1)<<1,c=n[o],l=n[o+1],u=n[s],d=n[s+1],f=c>=t,p=u>=t;if(f&&(r[i++]=c,r[i++]=l),f!==p){let e=(t-c)/(u-c);r[i++]=t,r[i++]=l+e*(d-l)}}c.n=i>>1;let a=s;s=c,c=a}if(r&2&&s.n>0){let e=s.n,t=s.a;c.ensure(e<<1);let r=c.a,i=0;for(let a=0;a<e;a++){let o=a<<1,s=(a+1===e?0:a+1)<<1,c=t[o],l=t[o+1],u=t[s],d=t[s+1],f=c<=n,p=u<=n;if(f&&(r[i++]=c,r[i++]=l),f!==p){let e=(n-c)/(u-c);r[i++]=n,r[i++]=l+e*(d-l)}}c.n=i>>1;let a=s;s=c,c=a}if(r&4&&s.n>0){let e=s.n,n=s.a;c.ensure(e<<1);let r=c.a,i=0;for(let a=0;a<e;a++){let o=a<<1,s=(a+1===e?0:a+1)<<1,c=n[o],l=n[o+1],u=n[s],d=n[s+1],f=l>=t,p=d>=t;if(f&&(r[i++]=c,r[i++]=l),f!==p){let e=(t-l)/(d-l);r[i++]=c+e*(u-c),r[i++]=t}}c.n=i>>1;let a=s;s=c,c=a}if(r&8&&s.n>0){let e=s.n,t=s.a;c.ensure(e<<1);let r=c.a,i=0;for(let a=0;a<e;a++){let o=a<<1,s=(a+1===e?0:a+1)<<1,c=t[o],l=t[o+1],u=t[s],d=t[s+1],f=l<=n,p=d<=n;if(f&&(r[i++]=c,r[i++]=l),f!==p){let e=(n-l)/(d-l);r[i++]=c+e*(u-c),r[i++]=n}}c.n=i>>1;let a=s;s=c,c=a}return s}function To(e,t,n,r){let i=So.clear(),a=e.a,o=e.n;for(let e=0;e+1<o;e++){let o=e<<1,s=a[o],c=a[o+1],l=a[o+2],u=a[o+3],d=l-s,f=u-c,p=0,m=1;if(d===0){if(s<t||s>n){i.n>1&&r(i),i.clear();continue}}else{let e=(s-t)/-d,a=(n-s)/d;if(d>0){if(e>m||a<p){i.n>1&&r(i),i.clear();continue}e>p&&(p=e),a<m&&(m=a)}else{if(a>m||e<p){i.n>1&&r(i),i.clear();continue}a>p&&(p=a),e<m&&(m=e)}}if(f===0){if(c<t||c>n){i.n>1&&r(i),i.clear();continue}}else{let e=(c-t)/-f,a=(n-c)/f;if(f>0){if(e>m||a<p){i.n>1&&r(i),i.clear();continue}e>p&&(p=e),a<m&&(m=a)}else{if(a>m||e<p){i.n>1&&r(i),i.clear();continue}a>p&&(p=a),e<m&&(m=e)}}i.n===0&&(p===0?i.push(s,c):i.push(s+p*d,c+p*f)),m===1?i.push(l,u):i.push(s+m*d,c+m*f),m<1&&(i.n>1&&r(i),i.clear())}i.n>1&&r(i)}function Eo(e,t,n){let r=e.n;n.ensure(r);let i=e.a,a=n.a,o=0,s=NaN,c=NaN;for(let e=0,t=r<<1;e<t;e+=2){let t=Math.round(i[e]),n=Math.round(i[e+1]);(t!==s||n!==c)&&(a[o++]=t,a[o++]=n,s=t,c=n)}let l=o>>1;return t&&l>1&&a[0]===s&&a[1]===c&&l--,n.n=l,n}let Do=/* @__PURE__ */ new Uint8Array(4096),Oo=/* @__PURE__ */ new Int32Array(4096);function ko(e,t,n,r){n>Do.length&&(Do=new Uint8Array(Math.max(n,Do.length*2))),Do.fill(0,0,n),Do[0]=Do[n-1]=1;let i=0;for(Oo[i++]=0,Oo[i++]=n-1;i;){let n=Oo[--i],a=Oo[--i],o=t+a<<1,s=t+n<<1,c=e[o],l=e[o+1],u=e[s],d=e[s+1],f=u-c,p=d-l,m=f*f+p*p,h=0,g=-1;if(m!==0)for(let r=a+1;r<n;r++){let n=t+r<<1,i=e[n],a=e[n+1],o=((i-c)*f+(a-l)*p)/m,s,_;o>1?(s=u,_=d):o>0?(s=c+f*o,_=l+p*o):(s=c,_=l);let v=i-s,y=a-_,b=v*v+y*y;b>h&&(h=b,g=r)}else for(let r=a+1;r<n;r++){let n=t+r<<1,i=e[n]-c,a=e[n+1]-l,o=i*i+a*a;o>h&&(h=o,g=r)}if(g>=0&&h>r){if(Do[g]=1,i+4>Oo.length){let e=new Int32Array(Oo.length<<1);e.set(Oo),Oo=e}Oo[i++]=a,Oo[i++]=g,Oo[i++]=g,Oo[i++]=n}}return Do}function Ao(e,t,n){let r=e.n;n.ensure(r);let i=e.a,a=n.a;if(r<=2||t<=0){for(let e=0,t=r<<1;e<t;e++)a[e]=i[e];return n.n=r,n}let o=ko(i,0,r,t*t),s=0;for(let e=0;e<r;e++)if(o[e]){let t=e<<1;a[s++]=i[t],a[s++]=i[t+1]}return n.n=s>>1,n}let jo=new xo(/* @__PURE__ */ new Int32Array(4096));function Mo(e,t,n){let r=e.n;n.ensure(r);let i=e.a,a=n.a;if(r<=3||t<=0){for(let e=0,t=r<<1;e<t;e++)a[e]=i[e];return n.n=r,n}let o=i[0],s=i[1],c=0,l=-1;for(let e=1;e<r;e++){let t=e<<1,n=i[t]-o,r=i[t+1]-s,a=n*n+r*r;a>l&&(l=a,c=e)}let u=t*t,d=ko(i,0,c+1,u),f=0;for(let e=0;e<=c;e++)if(d[e]){let t=e<<1;a[f++]=i[t],a[f++]=i[t+1]}let p=r-c+1;if(p<=2)return n.n=f>>1,n;jo.ensure(p);let m=jo.a,h=0;for(let e=c<<1,t=r<<1;e<t;e++)m[h++]=i[e];m[h++]=o,m[h++]=s,d=ko(m,0,p,u);for(let e=1;e<p-1;e++)if(d[e]){let t=e<<1;a[f++]=m[t],a[f++]=m[t+1]}return n.n=f>>1,n}function No(e,t=e instanceof Int32Array||e instanceof Float64Array?e.length>>1:e.n){let n=e instanceof Int32Array||e instanceof Float64Array?e:e.a,r=0;for(let e=0,i=t-1;e<t;i=e++){let t=e<<1,a=i<<1;r+=n[a]*n[t+1]-n[t]*n[a+1]}return r/2}var Po=class{coords=/* @__PURE__ */ new Int32Array(4096);parts=/* @__PURE__ */ new Uint32Array(1024);feats=/* @__PURE__ */ new Uint32Array(256);nv=0;np=0;nf=0;features=[];ensureCoords(e){let t=this.nv+e<<1;if(t>this.coords.length){let e=this.coords.length;for(;e<t;)e<<=1;let n=new Int32Array(e);n.set(this.coords),this.coords=n}}vertex(e,t){let n=this.nv<<1;if(n+2>this.coords.length){let e=new Int32Array(this.coords.length<<1);e.set(this.coords),this.coords=e}this.coords[n]=e,this.coords[n+1]=t,this.nv++}copyRange(e,t,n,r){let i=r?n+1:n;this.ensureCoords(i);let a=this.nv<<1,o=n<<1;if(e instanceof Int32Array)this.coords.set(e.subarray(t,t+o),a);else for(let n=0;n<o;n++)this.coords[a+n]=e[t+n];r&&n>0&&(this.coords[a+o]=this.coords[a],this.coords[a+o+1]=this.coords[a+1]),this.nv+=i}again(e){this.vertex(this.coords[2*e],this.coords[2*e+1])}part(){if(this.np+2>this.parts.length){let e=new Uint32Array(this.parts.length*2);e.set(this.parts),this.parts=e}this.parts[this.np++]=this.nv}feature(e){if(this.nf+2>this.feats.length){let e=new Uint32Array(this.feats.length*2);e.set(this.feats),this.feats=e}this.feats[this.nf++]=this.np,this.features.push(e)}finish(e,t){let n=new Uint32Array(this.nf+1),r=new Uint32Array(this.np+1);return n.set(this.feats.subarray(0,this.nf)),n[this.nf]=this.np,r.set(this.parts.subarray(0,this.np)),r[this.np]=this.nv,{name:e,extent:t,features:this.features,featureStart:n,partStart:r,coords:this.coords.slice(0,2*this.nv)}}};function Fo(e){return e.map(e=>{let t=new Po;for(let n of e.features){t.feature({id:n.id,type:n.type,properties:n.properties});for(let e of n.parts){t.part();for(let n of e)t.vertex(n.x,n.y)}}return t.finish(e.name,e.extent)})}function Io(e){let t=new ea(e),n=/* @__PURE__ */ new Map;for(;t.pos<t.length;){let e=t.readVarint();if(e!==26){t.skip(e);continue}let r=t.readVarint()+t.pos,i=``,a=4096,o=[],s=[],c=[];for(;t.pos<r;){let e=t.readVarint();e===10?i=t.readString():e===18?(c.push(t.pos),t.skip(e)):e===26?o.push(t.readString()):e===34?s.push(Lo(t)):e===40?a=t.readVarint():t.skip(e)}if(!c.length)continue;let l=new Po;for(let e of c){t.pos=e;let n=t.readVarint()+t.pos,r=Object.create(null),i,a=0,c=-1;for(;t.pos<n;){let e=t.readVarint();if(e===8)i=t.readVarint();else if(e===18){let e=t.readVarint()+t.pos;for(;t.pos<e;){let e=o[t.readVarint()];r[e]=s[t.readVarint()]}}else e===24?a=t.readVarint():(e===34&&(c=t.pos),t.skip(e))}if(l.feature({id:i,type:a===1?3:a===2?4:a===3?5:-1,properties:r}),c<0)continue;t.pos=c;let u=t.readVarint()+t.pos,d=0,f=0,p=-1;for(;t.pos<u;){let e=t.readVarint(),n=e&7,r=e>>3;if(r!==0){if(n===2){if(p<0)for(let e=0;e<r;e++)d+=t.readSVarint(),f+=t.readSVarint();else{l.ensureCoords(r);let e=l.coords,n=l.nv<<1;for(let i=0;i<r;i++)d+=t.readSVarint(),f+=t.readSVarint(),e[n++]=d,e[n++]=f;l.nv+=r}}else if(n===1){l.ensureCoords(r);for(let e=0;e<r;e++){d+=t.readSVarint(),f+=t.readSVarint(),l.part(),p=l.nv;let e=l.nv<<1;l.coords[e]=d,l.coords[e+1]=f,l.nv++}}else if(n===7){if(p>=0)for(let e=0;e<r;e++)l.again(p)}else throw Error(`unknown command ${n}`)}}}t.pos=r,n.set(i,l.finish(i,a))}return[...n.values()]}function Lo(e){let t=null,n=e.readVarint()+e.pos;for(;e.pos<n;){let n=e.readVarint();t=n===10?e.readString():n===21?e.readFloat():n===25?e.readDouble():n===32?e.readVarint(!0):n===40?e.readVarint():n===48?e.readSVarint():n===56?e.readBoolean():(e.skip(n),null)}if(t==null)throw Error(`unknown feature value`);return t}function Ro(e){let t=Hi(e),n=Array(t.length);for(let e=0;e<t.length;e++){let r=t[e],i=r.geometryVector,a=i.vertexBuffer,o=i.topologyVector;if(a&&o&&!i.mortonSettings){let t=new Po,s=r.numFeatures,c=r.idVector,l=r.propertyVectors,u=l.length,d=Array(u);for(let e=0;e<u;e++)d[e]=l[e]?.name??``;let f=o.geometryOffsets,p=o.partOffsets,m=o.ringOffsets,h=i.vertexOffsets,g=!h||h.length===0,_=i.containsPolygonGeometry(),v=1,y=1,b=1,x=0,S=0,C=(e,n)=>{let r=n?e+1:e;t.ensureCoords(r);let i=t.coords,o=t.nv<<1,s=o;for(let t=0;t<e;t++){let e=h[S++]<<1;i[o++]=a[e],i[o++]=a[e+1]}n&&e>0&&(i[o++]=i[s],i[o++]=i[s+1]),t.nv+=r};for(let e=0;e<s;e++){let n;if(c){let t=c.getValue(e);t!==null&&(n=t)}let r={};for(let t=0;t<u;t++){let n=l[t];if(!n)continue;let i=n.getValue(e);i!==null&&(r[d[t]]=i)}let o=i.geometryType(e);if(t.feature({id:n,type:o,properties:r}),o===0){if(t.part(),g)t.vertex(a[x++],a[x++]);else{let e=h[S++]<<1;t.vertex(a[e],a[e+1])}f&&b++,p&&v++,m&&y++}else if(o===3){let e=f[b]-f[b-1];if(b++,g)for(let n=0;n<e;n++)t.part(),t.vertex(a[x++],a[x++]);else for(let n=0;n<e;n++){t.part();let e=h[S++]<<1;t.vertex(a[e],a[e+1])}v+=e,y+=e}else if(o===1){let e;_?(e=m[y]-m[y-1],y++):e=p[v]-p[v-1],v++,t.part(),g?(t.copyRange(a,x,e,!1),x+=e<<1):C(e,!1),f&&b++}else if(o===2){let e=p[v]-p[v-1];v++;for(let n=0;n<e;n++){let e=m[y]-m[y-1];y++,t.part(),g?(t.copyRange(a,x,e,!0),x+=e<<1):C(e,!0)}f&&b++}else if(o===4){let e=f[b]-f[b-1];b++;for(let n=0;n<e;n++){let e;_?(e=m[y]-m[y-1],y++):e=p[v]-p[v-1],v++,t.part(),g?(t.copyRange(a,x,e,!1),x+=e<<1):C(e,!1)}}else if(o===5){let e=f[b]-f[b-1];b++;for(let n=0;n<e;n++){let e=p[v]-p[v-1];v++;for(let n=0;n<e;n++){let e=m[y]-m[y-1];y++,t.part(),g?(t.copyRange(a,x,e,!0),x+=e<<1):C(e,!0)}}}else throw Error(`The specified geometry type (${o}) is currently not supported.`)}n[e]=t.finish(r.name,r.extent)}else{let t=new Po;for(let e of r.getFeatures()){t.feature({id:e.id,type:e.geometry.type,properties:e.properties});for(let n of e.geometry.coordinates){t.part();for(let e of n)t.vertex(e.x,e.y)}}n[e]=t.finish(r.name,r.extent)}}return n}function zo(e){let t=[],n=/* @__PURE__ */ new Map;for(let r of e){if(r.type!==3){t.push(r);continue}let e=JSON.stringify(Object.entries(r.properties).sort(([e],[t])=>e<t?-1:1)),i=n.get(e);if(i)i.geometry.push(...r.geometry);else{let i={type:r.type,geometry:[...r.geometry],properties:r.properties};n.set(e,i),t.push(i)}}return t}function Bo(e){let t={};for(let n in e){let r=e[n];typeof r==`string`||typeof r==`boolean`?t[n]=r:typeof r==`number`?Number.isFinite(r)&&(t[n]=r):typeof r==`bigint`?t[n]=Number.isSafeInteger(Number(r))?Number(r):r.toString():r!=null&&(t[n]=JSON.stringify(r))}return t}let Vo=Math.sin(Math.PI/180*85.0511287798066),Ho=1/(4*Math.PI),Uo=1/(2*Math.PI),Wo=Math.PI/4,Go=[2,2,2,2,3,3,3,3,4,4,4,4],Ko=[1,3,5,7,0,2,4,6,1,3,5,7],qo=[0,0];function Jo(e,t,n,r,i=Xa){Na(e,t,n,qo);let a=qo[1]*Uo+.5;a>=1&&--a;let o=i.authalic?no(qo[0],i):qo[0],s=o>Vo?Vo:o<-Vo?-Vo:o;return r[0]=a,r[1]=.5-Math.log((1+s)/(1-s))*Ho,r}function Yo(e,t,n,r,i=Xa){let a=Xo(e)?e:Fo(e),o=2**t,s=[0,0];Jo(n.face,(n.ix+.5)/o,(n.iy+.5)/o,s,i);let c=i.authalic,l=s[0],u=s[1],d=n.face,f=n.ix,p=n.iy,m=1/o,h=Go[d],g=Ko[d],_=d>=4&&d<8,v=0,y=1/0,b=-1/0,x=[];for(let e of a){if(r&&!r(e.name))continue;let t=1/e.extent,n=e.coords,a=e.partStart,s=e.featureStart,d=e.features.length,S=0,C=0;for(let t=0;t<d;t++){let r=e.features[t].type,i=r===0||r===3?1:r===1||r===4?2:r===2||r===5?3:0;if(i)for(let e=s[t],r=s[t+1];e<r;e++){let t=a[e],r=a[e+1]-t;if(i===1){S+=r,C+=r;continue}let o=i===3,s=o&&r>1&&n[t<<1]===n[t+r-1<<1]&&n[(t<<1)+1]===n[(t+r-1<<1)+1]?r-1:r;S++,C+=s;let c=o?s:s-1;for(let e=0;e<c;e++){let r=t+e<<1,i=t+(e+1===s?0:e+1)<<1,a=Math.abs(n[i]-n[r]),o=Math.abs(n[i+1]-n[r+1]);(a>256||o>256)&&(C+=Math.ceil((a>o?a:o)/256)-1)}}}let w=[],T=new Uint32Array(d+1),E=new Uint32Array(S+1),D=new Float32Array(2*C),O=new Float32Array(4*S),k=new Uint8Array(S),A=0,j=0,M=l,ee=(e,n)=>{let r=(f+e*t)*m,a=(p+n*t)*m,s=h-r-a,d,v;s<1&&!_?(d=s,v=1-d*d/3):s>3&&!_?(d=4-s,v=d*d/3-1):(d=1,v=(2-s)*2/3);let y=g*d+r-a;y<0&&(y+=8*d),y>=8*d&&(y-=8*d);let b=(d<1e-15?0:Wo*y/d)*Uo+.5;b>=1&&--b,c&&(v=no(v,i));let x=v>Vo?Vo:v<-Vo?-Vo:v,S=.5-Math.log((1+x)/(1-x))*Ho;b+=Math.round(M-b),M=b,D[A]=(b-l)*o,D[A+1]=(S-u)*o,A+=2},N=e=>{let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=e;a<A;a+=2){let e=D[a],o=D[a+1];e<t&&(t=e),e>r&&(r=e),o<n&&(n=o),o>i&&(i=o)}let a=j<<2;O[a]=t,O[a+1]=n,O[a+2]=r,O[a+3]=i,t<y&&(y=t),r>b&&(b=r),j++,E[j]=A>>1};for(let t=0;t<d;t++){let r=e.features[t],i=r.type,o=i===0||i===3?1:i===1||i===4?2:i===2||i===5?3:0;if(!o)continue;T[w.length]=j;for(let e=s[t],r=s[t+1];e<r;e++){let t=a[e],r=a[e+1]-t;if(o===1){for(let r=t,i=a[e+1];r<i;r++){let e=A;M=l,ee(n[r<<1],n[(r<<1)+1]),N(e)}continue}let i=o===3,s=i&&r>1&&n[t<<1]===n[t+r-1<<1]&&n[(t<<1)+1]===n[(t+r-1<<1)+1]?r-1:r,c=A;M=l;let u=0;for(let e=0;e<s;e++){let r=t+e<<1,a=n[r],o=n[r+1];if(ee(a,o),i){let r=t+(e===0?s-1:e-1)<<1;u+=(n[r]-a)*(o+n[r+1])}if(!i&&e===s-1)continue;let c=t+(e+1===s?0:e+1)<<1,l=n[c],d=n[c+1],f=Math.abs(l-a),p=Math.abs(d-o);if(f>256||p>256){let e=Math.ceil((f>p?f:p)/256);for(let t=1;t<e;t++)ee(a+(l-a)*t/e,o+(d-o)*t/e)}}i&&(k[j]=+(u>0)),N(c)}let c=typeof r.id==`bigint`?Number.isSafeInteger(Number(r.id))?Number(r.id):void 0:r.id,u=r.id!==void 0&&!Number.isSafeInteger(c);w.push({id:c,...u?{unsafeId:!0}:{},type:o,properties:Bo(r.properties)})}T[w.length]=j,v+=C,x.push({name:e.name,features:w,featureStart:T.subarray(0,w.length+1),partStart:E,coords:D,bbox:O,outer:k})}return{order:t,ax:l,ay:u,minX:y,maxX:b,layers:x,vertices:v}}let Xo=e=>e.length>0&&`coords`in e[0],Zo=new xo(/* @__PURE__ */ new Int32Array(4096)),Qo=new xo(/* @__PURE__ */ new Int32Array(4096)),$o=new xo(/* @__PURE__ */ new Int32Array(4096));function es(e,t,n,r,i,a,o,s){let c=n-t;s.ensure(c);let l=s.a,u=0,d=NaN,f=NaN;for(let o=t<<1,s=n<<1;o<s;o+=2){let t=Math.round(r+e[o]*a),n=Math.round(i+e[o+1]*a);(t!==d||n!==f)&&(l[u++]=t,l[u++]=n,d=t,f=n)}let p=u>>1;return o&&p>1&&l[0]===d&&l[1]===f&&p--,s.n=p,s}function ts(e){let t=e.n,n=e.a,r=new Int32Array(t<<1);for(let e=0,i=t-1<<1,a=t<<1;e<a;e+=2,i-=2)r[e]=n[i],r[e+1]=n[i+1];return r}function ns(e,t,n=/* @__PURE__ */ new Map){let r=2**t.z,i=t.extent*r/2**e.order,a=1/i,o=-t.buffer,s=t.extent+t.buffer,c=t.simplify??0,l=c*c;for(let u of[0,-1,1]){let d=((e.ax+u)*r-t.x)*t.extent,f=(e.ay*r-t.y)*t.extent;if(d+e.maxX*i<o||d+e.minX*i>s)continue;let p=(o-d)*a,m=(s-d)*a,h=(o-f)*a,g=(s-f)*a,_=p+a,v=m-a,y=h+a,b=g-a;for(let r of e.layers){let e=r.bbox,a=r.coords,u=r.partStart,x=r.featureStart,S=r.outer,C=[];for(let n=0,w=r.features.length;n<w;n++){let w=r.features[n],T=x[n],E=x[n+1],D=[];if(w.type===1)for(let e=T;e<E;e++){let n=u[e]<<1,r=Math.round(d+a[n]*i),o=Math.round(f+a[n+1]*i);if(r>=0&&r<t.extent&&o>=0&&o<t.extent){let e=/* @__PURE__ */ new Int32Array(2);e[0]=r,e[1]=o,D.push(e)}}else if(w.type===2)for(let t=T;t<E;t++){let n=t<<2,r=e[n],l=e[n+1],_=e[n+2],v=e[n+3];if(_<p||r>m||v<h||l>g)continue;let y=es(a,u[t],u[t+1],d,f,i,!1,Zo);if(r>=p&&_<=m&&l>=h&&v<=g){let e=c>0?Ao(y,c,$o):y;e.n>1&&D.push(e.copy())}else To(y,o,s,e=>{let t=Eo(e,!1,Qo),n=c>0?Ao(t,c,$o):t;n.n>1&&D.push(n.copy())})}else{let t=!1;for(let n=T;n<E;n++){let r=S[n]===1;if(!r&&!t)continue;let x=n<<2,C=e[x],w=e[x+1],T=e[x+2],E=e[x+3];if(T<p||C>m||E<h||w>g){r&&(t=!1);continue}let O=es(a,u[n],u[n+1],d,f,i,!0,Zo);C>=p&&T<=m&&w>=h&&E<=g||(O=Eo(wo(O,o,s,C<_|(T>v?2:0)|(w<y?4:0)|(E>b?8:0)),!0,Qo)),c>0&&(O=Mo(O,c,$o)),O.n<3||c>0&&Math.abs(No(O))<l?r&&(t=!1):(r&&(t=!0),D.push(ts(O)))}}D.length&&C.push({id:w.id,...w.unsafeId?{unsafeId:w.unsafeId}:{},type:w.type,geometry:D,properties:w.properties})}if(!C.length)continue;let w=n.get(r.name);w?w.push(...C):n.set(r.name,C)}}return n}let rs=[[1,0],[2,-1],[3,-2],[4,-3],[0,0],[1,-1],[2,-2],[3,-3],[0,-1],[1,-2],[2,-3],[3,-4]];6371008.8*Math.sqrt(Math.PI/3);let is=new Map(rs.map(([e,t],n)=>[`${e},${t}`,n]));function as(e,t,n){let r=e-3;if(r<0)return null;let i=2**r,a=t+0*i,o=+i-n-1,s=Math.floor(a/i),c=Math.floor(o/i),l=is.get(`${s},${c}`);return l===void 0?null:{face:l,order:r,ix:a-s*i,iy:o-c*i}}function os(e){let t={};for(let n in e){let r=e[n];typeof r==`string`||typeof r==`boolean`?t[n]=r:typeof r==`number`?Number.isFinite(r)&&(t[n]=r):typeof r==`bigint`?t[n]=Number.isSafeInteger(Number(r))?Number(r):r.toString():r!=null&&(t[n]=JSON.stringify(r))}return t}function ss(e){let t=Array(e.length);for(let n=0;n<e.length;n++){let r=e[n],i=r.extent,a=r.coords,o=r.partStart,s=r.featureStart,c=[];for(let e=0,t=r.features.length;e<t;e++){let t=r.features[e],n=t.type,l=n===0||n===3?1:n===1||n===4?2:n===2||n===5?3:0;if(!l)continue;let u=[],d=s[e],f=s[e+1];if(l===1)for(let e=d;e<f;e++)for(let t=o[e],n=o[e+1];t<n;t++){let e=t<<1,n=/* @__PURE__ */ new Int32Array(2);n[0]=a[e],n[1]=i-a[e+1],u.push(n)}else if(l===2)for(let e=d;e<f;e++){let t=o[e],n=o[e+1]-t;if(n<=1)continue;let r=new Int32Array(n<<1);for(let e=0,o=t<<1,s=n<<1;e<s;e+=2,o+=2)r[e]=a[o],r[e+1]=i-a[o+1];u.push(r)}else for(let e=d;e<f;e++){let t=o[e],n=o[e+1]-t;if(n>1&&a[t<<1]===a[t+n-1<<1]&&a[(t<<1)+1]===a[(t+n-1<<1)+1]&&n--,n<=2)continue;let r=new Int32Array(n<<1);for(let e=0,o=t+n-1<<1,s=n<<1;e<s;e+=2,o-=2)r[e]=a[o],r[e+1]=i-a[o+1];u.push(r)}if(!u.length)continue;let p=typeof t.id==`bigint`?Number.isSafeInteger(Number(t.id))?Number(t.id):void 0:t.id;c.push({id:p,type:l,geometry:u,properties:os(t.properties)})}t[n]={name:r.name,extent:i,features:c}}return t}function cs(e){return e.map(e=>{let t=e.extent,n=[];for(let r of e.features){let e=r.type===0||r.type===3?1:r.type===1||r.type===4?2:r.type===2||r.type===5?3:0;if(!e)continue;let i=r.parts.map(n=>{let r=n.map(e=>[e.x,t-e.y]);if(e===3){let e=r[0],t=r[r.length-1];r.length>1&&e[0]===t[0]&&e[1]===t[1]&&r.pop(),r.reverse()}return r}).filter(t=>t.length>(e===3?2:+(e===2)));if(!i.length)continue;let a=typeof r.id==`bigint`?Number.isSafeInteger(Number(r.id))?Number(r.id):void 0:r.id;n.push({id:a,type:e,geometry:e===1?i.flat().map(e=>[e]):i,properties:os(r.properties)})}return{name:e.name,extent:t,features:n}})}function ls(e,t,n){let r=t[0],i=t[1],a=n[0]-r,o=n[1]-i;if(a!==0||o!==0){let t=((e[0]-r)*a+(e[1]-i)*o)/(a*a+o*o);t>1?(r=n[0],i=n[1]):t>0&&(r+=a*t,i+=o*t)}return a=e[0]-r,o=e[1]-i,a*a+o*o}function us(e,t){if(e.length<=2||t<=0)return e;let n=t*t,r=new Uint8Array(e.length);r[0]=r[e.length-1]=1;let i=[[0,e.length-1]];for(;i.length;){let[t,a]=i.pop(),o=0,s=-1;for(let n=t+1;n<a;n++){let r=ls(e[n],e[t],e[a]);r>o&&(o=r,s=n)}s>=0&&o>n&&(r[s]=1,i.push([t,s],[s,a]))}return e.filter((e,t)=>r[t])}function ds(e,t){if(e.length<=3||t<=0)return e;let n=0,r=-1;for(let t=1;t<e.length;t++){let i=(e[t][0]-e[0][0])**2+(e[t][1]-e[0][1])**2;i>r&&(r=i,n=t)}let i=us(e.slice(0,n+1),t),a=us([...e.slice(n),e[0]],t);return[...i,...a.slice(1,-1)]}let fs=([e,t])=>`${e},${t}`;function ps(e,t,n){let r=e.get(t);r?r.push(n):e.set(t,[n])}function ms(e,t){if(e.unsafeId||t.unsafeId||e.id!==t.id)return!1;let n=Object.keys(e.properties);return n.length===Object.keys(t.properties).length&&n.every(n=>Object.hasOwn(t.properties,n)&&Object.is(e.properties[n],t.properties[n]))}function hs(e,t){return e.feature-t.feature||e.part-t.part}function gs(e){let t=[],n=/* @__PURE__ */ new Map;e.forEach((e,r)=>{e.type===2&&e.geometry.forEach((e,i)=>{if(e.length<2)return;let a=fs(e[0]),o=fs(e[e.length-1]),s={feature:r,part:i,points:e,closed:a===o,links:[]};t.push(s),ps(n,a,{line:s,side:0}),ps(n,o,{line:s,side:1})})});for(let t of n.values()){if(t.length!==2)continue;let[n,r]=t;n.line.closed||r.line.closed||!ms(e[n.line.feature],e[r.line.feature])||(n.line.links[n.side]=r,r.line.links[r.side]=n)}let r=/* @__PURE__ */ new Map,i=/* @__PURE__ */ new Map;for(let n of t){let[t,a]=n.links;if(!!t==!!a||r.get(n.feature)?.has(n.part))continue;let o=[],s=n,c={line:n,side:+!!t};for(;c;){let e=c.line,t=c.side;hs(e,s)<0&&(s=e);let n=r.get(e.feature);n||r.set(e.feature,n=/* @__PURE__ */ new Set),n.add(e.part);let i=t===0?e.points:e.points.slice().reverse();for(let e=+!!o.length;e<i.length;e++)o.push(i[e]);c=e.links[+(t===0)]}ps(i,s.feature,{part:s.part,feature:{...e[s.feature],geometry:[o]}})}return r.size===0?e:e.flatMap((e,t)=>{let n=r.get(t);if(!n)return[e];let a=i.get(t)??[],o=e.geometry.filter((e,t)=>!n.has(t));return o.length&&a.push({part:e.geometry.findIndex((e,t)=>!n.has(t)),feature:{...e,geometry:o}}),a.sort((e,t)=>e.part-t.part).map(e=>e.feature)})}function _s(e){let t=0n;for(let n=0,r=e[e.length-1];n<e.length;n++){let i=e[n];t+=BigInt(r[0])*BigInt(i[1])-BigInt(r[1])*BigInt(i[0]),r=i}return t}function vs(e){let t=Array.from(e);return[t.sort((e,t)=>e[0]-t[0]),t.slice().sort((e,t)=>e[1]-t[1])]}function ys(e,t,n,r){let i=0,a=e.length;for(;i<a;){let o=i+Math.floor((a-i)/2),s=e[o][t];s<n||!r&&s===n?i=o+1:a=o}return i}function*bs(e,t,n){let r=Math.min(e[0],t[0]),i=Math.max(e[0],t[0]),a=Math.min(e[1],t[1]),o=Math.max(e[1],t[1]),s=ys(n[0],0,r,!0),c=ys(n[0],0,i,!1),l=ys(n[1],1,a,!0),u=ys(n[1],1,o,!1),d=BigInt(t[0])-BigInt(e[0]),f=BigInt(t[1])-BigInt(e[1]),p=c-s<=u-l,m=n[+!p];for(let n=p?s:l,h=p?c:u;n<h;n++){let s=m[n];s===e||s===t||s[0]<r||s[0]>i||s[1]<a||s[1]>o||(BigInt(s[0])-BigInt(e[0]))*f===(BigInt(s[1])-BigInt(e[1]))*d&&(yield s)}}function xs(e,t,n){return(BigInt(t[0])-BigInt(e[0]))*(BigInt(n[1])-BigInt(e[1]))-(BigInt(t[1])-BigInt(e[1]))*(BigInt(n[0])-BigInt(e[0]))}function Ss(e,t,n){return(e[0]-t[0])*(e[0]-n[0])<=0&&(e[1]-t[1])*(e[1]-n[1])<=0}function Cs(e){let t=e.map((t,n)=>{let r=e[(n+1)%e.length];return{a:t,b:r,minX:Math.min(t[0],r[0]),maxX:Math.max(t[0],r[0]),minY:Math.min(t[1],r[1]),maxY:Math.max(t[1],r[1])}}).sort((e,t)=>e.minX-t.minX);for(let e=0;e<t.length;e++){let{a:n,b:r,maxX:i,minY:a,maxY:o}=t[e];for(let s=e+1;s<t.length&&t[s].minX<=i;s++){let{a:e,b:i,minY:c,maxY:l}=t[s];if(c>o||l<a)continue;let u=xs(n,r,e),d=xs(n,r,i),f=xs(e,i,n),p=xs(e,i,r);if(u===0n&&e!==n&&e!==r&&Ss(e,n,r)||d===0n&&i!==n&&i!==r&&Ss(i,n,r)||f===0n&&n!==e&&n!==i&&Ss(n,e,i)||p===0n&&r!==e&&r!==i&&Ss(r,e,i)||u*d<0n&&f*p<0n)return!1}}return!0}function ws(e){let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map,r=/* @__PURE__ */ new Map;e.forEach((e,i)=>{if(e.type===3)for(let a of e.geometry){if(!a.every(e=>e.every(Number.isSafeInteger)))continue;let o=a.map(fs);o.forEach((e,t)=>n.set(e,a[t]));let s=[];for(let e=0;e<o.length;e++){let t=o[e],n=o[(e+1)%o.length];if(t===n)continue;let a={feature:i,from:t,to:n};s.push(a),ps(r,t<n?`${t}:${n}`:`${n}:${t}`,a)}if(e.geometry.length===1&&o.length>=3&&new Set(o).size===o.length){let e=_s(a);e>0n&&t.set(i,{edges:s,area:e})}}});let i=[],a=/* @__PURE__ */ new Map;for(let o of r.values()){if(o.length!==2)continue;let[r,s]=o;r.feature!==s.feature&&r.from===s.to&&t.has(r.feature)&&t.has(s.feature)&&ms(e[r.feature],e[s.feature])&&(i.push([r,s]),a.set(r.from,n.get(r.from)),a.set(r.to,n.get(r.to)))}if(i.length===0)return e;let o=vs(n.values()),s=vs(a.values()),c=/* @__PURE__ */ new Set;for(let[e]of r.values())for(let t of bs(n.get(e.from),n.get(e.to),s))c.add(t);let l=/* @__PURE__ */ new Set,u=/* @__PURE__ */ new Map;for(let[e,t]of i){let r=n.get(e.from),i=n.get(e.to);c.has(r)||c.has(i)||!bs(r,i,o).next().done||(l.add(e),l.add(t),ps(u,e.feature,t.feature),ps(u,t.feature,e.feature))}let d=/* @__PURE__ */ new Set,f=/* @__PURE__ */ new Map,p=/* @__PURE__ */ new Set;for(let r of u.keys()){if(d.has(r))continue;let i=[r];d.add(r);for(let e of i)for(let t of u.get(e))d.has(t)||(d.add(t),i.push(t));let a=/* @__PURE__ */ new Map,o=0n,s=0,c=r;for(let e of i){c=Math.min(c,e);let n=t.get(e);o+=n.area;for(let e of n.edges)l.has(e)||(s++,a.set(e.from,e.to))}if(s<3||a.size!==s)continue;let m=a.keys().next().value,h=[],g=m;do h.push(n.get(g)),g=a.get(g);while(g!==void 0&&g!==m&&h.length<s);if(g===m&&h.length===s&&_s(h)===o&&Cs(h)){f.set(c,{...e[c],geometry:[h]});for(let e of i)e!==c&&p.add(e)}}return p.size===0?e:e.flatMap((e,t)=>p.has(t)?[]:[f.get(t)??e])}function Ts(e){let t=/* @__PURE__ */ new Map;return ws(gs(e.map(e=>{let n=e.type===2||e.type===3?e.geometry.map(e=>Array.from({length:e.length/2},(t,n)=>[e[n*2],e[n*2+1]])):[],r={...e,geometry:n};return t.set(r,e),r}))).map(e=>t.get(e)??{...e,geometry:e.geometry.map(e=>Int32Array.from(e.flat()))})}function Es(e,t,n,r=-.5){let{minOrder:i,maxOrder:a}=n,o=ao(e,t,i,a,r),s=n.levels?.step??1;return Number.isInteger(s)&&s>1?i+Math.floor((o-i)/s)*s:o}function Ds(e){return Hi(e).map(e=>({name:e.name,extent:e.extent,features:e.getFeatures().map(e=>({id:e.id,type:e.geometry.type,parts:e.geometry.coordinates,properties:e.properties}))}))}function Os(e){let t=new Xi(new ea(e));return Object.values(t.layers).map(e=>{let t=[];for(let n=0;n<e.length;n++){let r=e.feature(n);t.push({id:r.id,type:r.type===1?3:r.type===2?4:r.type===3?5:-1,parts:r.loadGeometry(),properties:r.properties})}return{name:e.name,extent:e.extent,features:t}})}function ks(e){let t=0;for(;t<e.length&&e[t]&128;)t++;return e[t+1]===1}function As(e){return e.length===0?[]:ks(e)?Ds(e):Os(e)}function js(e){return e.length===0?[]:ks(e)?Ro(e):Io(e)}function Ms(e,t){let n=[];for(let r of e){if(r.type!==3){n.push(r);continue}let e=[],i=!1;for(let n of r.geometry){let r;if(n instanceof Int32Array)r=No(n);else{r=0;for(let e=0,t=n.length-1;e<n.length;t=e++)r+=n[t][0]*n[e][1]-n[e][0]*n[t][1];r/=2}r>0&&(i=r>=t),i&&e.push(n)}e.length&&n.push({...r,geometry:e})}return n}function Ns(e,t){return e===!1||t>6?!1:{minZoom:e?.minZoom??0,layers:e?.layers}}function Ps(e,t){let n=.06*(Math.sqrt(Math.PI/3)/2**t*(180/Math.PI)),r=Math.max(Math.abs(e.north),Math.abs(e.south)),i=n/Math.max(Math.cos(r*Math.PI/180),.01);return{west:Math.max(-180,e.west-i),east:Math.min(180,e.east+i),south:Math.max(-90,e.south-n),north:Math.min(90,e.north+n)}}async function Fs(e){let t=await fetch(e);if(!t.ok)throw Error(`EqualTiles: ${e} returned ${t.status}`);let n=new Uint8Array(await t.arrayBuffer()),r;if(n[0]===31&&n[1]===139){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`));r=await new Response(e).text()}else r=new TextDecoder().decode(n);return JSON.parse(r)}var Is=class{baseUrl;opts;layerMinOrder;flipped=/* @__PURE__ */ new Map;built=/* @__PURE__ */ new Map;builtBytes=0;building=/* @__PURE__ */ new Map;reading=/* @__PURE__ */ new Map;overview;overviewOption;minZoom;cachedVertices=0;cacheSizes=/* @__PURE__ */ new Map;layerMaxOrder;readTile;indexPromise;loadedIndex;lat=Xa;faces=/* @__PURE__ */ new Map;cache=/* @__PURE__ */ new Map;constructor(e,t={}){this.baseUrl=e.replace(/\\/+$/,``);let n={...t,...t.bundles?.[this.baseUrl]??{}};this.opts={orderOffset:n.orderOffset??-.5,maxSourceTiles:n.maxSourceTiles??32,cacheSize:n.cacheSize??256,extent:n.extent??4096,buffer:n.buffer??64,simplify:n.simplify??1,stitchFeatures:n.stitchFeatures??!1,maxRequests:n.maxRequests??16,cacheVertices:n.cacheVertices??8e6,wholeFeatures:n.wholeFeatures??!1,cacheTileBytes:n.cacheTileBytes??67108864,floorMaxTiles:n.floorMaxTiles??64,floorMinArea:n.floorMinArea??36},this.overviewOption=n.overview,this.minZoom=n.minZoom,this.overview=!1,this.layerMaxOrder=n.layerMaxOrder??{},this.layerMinOrder=n.layerMinOrder??{},this.indexPromise=(n.index?Promise.resolve(n.index):Fs(`${this.baseUrl}/index.json`)).then(e=>(this.lat=$a(e),this.loadedIndex=e,e)),this.indexPromise.catch(()=>{}),this.readTile=n.readTile??((e,t,n,r)=>this.readFromPmtiles(e,t,n,r))}index(){return this.indexPromise}async readFromPmtiles(e,t,n,r){let i=(await this.indexPromise).faces.find(t=>t.face===e);if(!i)return;let a=this.faces.get(e);return a||(a=new Ae(new ke(`${this.baseUrl}/${i.file}`),{maxRequests:this.opts.maxRequests}),this.faces.set(e,a)),a.read(t,n,r)}readRaw(e,t,n,r){return this.readTile(e,t,n,r)}requestStats(){let e={requests:0,bytes:0,tiles:0};for(let t of this.faces.values())e.requests+=t.stats.requests,e.bytes+=t.stats.bytes,e.tiles+=t.stats.tiles;return e}projectedTile(e,t,n){let r=`${e}/${t}${n?`/`+n.join(`,`):``}`,i=this.cache.get(r);if(i)return this.cache.delete(r),this.cache.set(r,i),i;let a=La(e,t),o=n?e=>n.includes(e):void 0,s=this.readTile(a.face,e,a.ix,a.iy);this.reading.set(r,s);let c=()=>{this.reading.get(r)===s&&this.reading.delete(r)};s.then(c,c);let l=s.then(t=>t?Yo(js(t),e,a,o,this.lat):null);return this.cache.set(r,l),l.then(e=>{this.cache.get(r)===l&&e&&(this.cacheSizes.set(r,e.vertices),this.cachedVertices+=e.vertices,this.evict())},()=>this.drop(r)),this.evict(),l}readDone(e,t,n){return this.reading.get(`${e}/${t}${n?`/`+n.join(`,`):``}`)?.catch(()=>{})??Promise.resolve()}drop(e){this.cache.delete(e);let t=this.cacheSizes.get(e);t!==void 0&&(this.cachedVertices-=t,this.cacheSizes.delete(e))}evict(){for(;this.cache.size>this.opts.cacheSize||this.cachedVertices>this.opts.cacheVertices&&this.cache.size>1;)this.drop(this.cache.keys().next().value)}async plan(e,t,n){let r=await this.indexPromise,i=mo(e,t,n),a=this.orderFor(e,i,r);return{order:a,tiles:uo(a,this.opts.wholeFeatures?Ps(i,a):i,this.lat)}}orderFor(e,t,n,r=this.opts.orderOffset){return Es(e,(t.north+t.south)/2,n,r)}waitForIndex(e){return e?new Promise((t,n)=>{let r=()=>n(e.reason);e.addEventListener(`abort`,r,{once:!0}),this.indexPromise.then(t,n).then(()=>e.removeEventListener(`abort`,r))}):this.indexPromise}async mercatorTile(e,t,n,r,i,a){r?.throwIfAborted();let o=this.loadedIndex??await this.waitForIndex(r);r?.throwIfAborted();let s=mo(e,t,n),c=this.orderFor(e,s,o,a);return this.shared(`${e}/${t}/${n}/${c}`,(r,i)=>this.buildMercatorTile(e,t,n,s,o,c,r,i),r,i)}shared(e,t,n,r){let i=this.built.get(e);if(i)return this.built.delete(e),this.built.set(e,i),r?.(),Promise.resolve(i);let a=this.building.get(e);if(!a){let n=new AbortController,r,i=new Promise(e=>{r=e}),o=t(n.signal,r).then(t=>(this.keep(e,t),t));o.then(r,r),a={promise:o,fetched:i,ac:n,waiters:0,pinned:!1},this.building.set(e,a);let s=()=>{this.building.get(e)===a&&this.building.delete(e)};o.then(s,s)}let o=a;return r&&o.fetched.then(r),n?n.aborted?Promise.reject(n.reason??new DOMException(`Aborted`,`AbortError`)):(o.waiters++,new Promise((t,r)=>{let i=()=>{o.waiters--,o.waiters===0&&!o.pinned&&(this.building.get(e)===o&&this.building.delete(e),o.ac.abort()),r(n.reason??new DOMException(`Aborted`,`AbortError`))};n.addEventListener(`abort`,i,{once:!0}),o.promise.then(e=>{n.removeEventListener(`abort`,i),o.waiters--,t(e)},e=>{n.removeEventListener(`abort`,i),o.waiters--,r(e)})})):(o.pinned=!0,o.promise)}hasMercatorTile(e,t,n,r){if(!this.loadedIndex)return!1;let i=this.orderFor(e,mo(e,t,n),this.loadedIndex,r);return this.built.has(`${e}/${t}/${n}/${i}`)}keep(e,t){for(this.built.set(e,t),this.builtBytes+=t.byteLength+64;this.builtBytes>this.opts.cacheTileBytes&&this.built.size>1;){let[e,t]=this.built.entries().next().value;this.built.delete(e),this.builtBytes-=t.byteLength+64}}async buildMercatorTile(e,t,n,r,i,a,o,s){let c=uo(a,this.opts.wholeFeatures?Ps(r,a):r,this.lat);this.overview=Ns(this.overviewOption,i.minOrder);let l=e<i.minOrder+2&&!!this.overview;if(l&&this.overview&&e<this.overview.minZoom)return/* @__PURE__ */ new Uint8Array;let u=!l&&e<i.minOrder+1;if(u&&(this.minZoom===void 0||e<this.minZoom||c.length>this.opts.floorMaxTiles)||!l&&!u&&c.length>this.opts.maxSourceTiles)return/* @__PURE__ */ new Uint8Array;let d=/* @__PURE__ */ new Map;for(let[e,t]of Object.entries(this.layerMaxOrder))t>=a||(d.has(t)||d.set(t,/* @__PURE__ */ new Set),d.get(t).add(e));let f=/* @__PURE__ */ new Map;for(let[e,t]of Object.entries(this.layerMinOrder))t<=a||(f.has(t)||f.set(t,/* @__PURE__ */ new Set),f.get(t).add(e));let p=(await this.index()).layers,m=new Set([...d.values(),...f.values()].flatMap(e=>[...e])),h=m.size&&p?p.filter(e=>!m.has(e)):void 0,g=[{order:a,tiles:c,layers:l&&this.overview?this.overview.layers??h:h}];for(let[e,t]of d)g.push({order:e,tiles:uo(e,r,this.lat),layers:[...t].sort()});let _=/* @__PURE__ */ new Set;for(let[e,t]of f){let n=uo(e,r,this.lat);if(!(n.length>this.opts.floorMaxTiles)){g.push({order:e,tiles:n,layers:[...t].sort()});for(let e of t)_.add(e)}}let v=g.map(e=>Promise.all(e.tiles.map(t=>this.projectedTile(e.order,t,e.layers))));Promise.all(g.flatMap(e=>e.tiles.map(t=>this.readDone(e.order,t,e.layers)))).then(s);let y=await Promise.all(v);o.throwIfAborted();let b=/* @__PURE__ */ new Map,x={z:e,x:t,y:n,extent:this.opts.extent,buffer:this.opts.buffer,simplify:this.opts.simplify};for(let e of y)for(let t of e)t&&ns(t,x,b);let S=this.opts.floorMinArea*(this.opts.extent/512)**2,C=[];for(let[e,t]of b){let n=_.has(e),r=n||u?Ms(t,S):t;this.opts.stitchFeatures&&(r=Ts(r)),n&&(r=zo(r)),n&&u&&(r=Ms(r,S)),l&&(r=zo(r)),r.length&&C.push({name:e,extent:this.opts.extent,features:r})}return bo(C)}async gridTileBelow(e,t,n,r,i){if(this.minZoom===void 0||e<this.minZoom)return/* @__PURE__ */ new Uint8Array;let a=2**(r-e);if(a*a>this.opts.floorMaxTiles)return/* @__PURE__ */ new Uint8Array;let o=+!!this.opts.wholeFeatures,s=[],c=[];for(let e=-o;e<a+o;e++)for(let i=-o;i<a+o;i++){let o=as(r,t*a+i,n*a+e);o&&(i>=0&&i<a&&e>=0&&e<a&&s.push({face:o.face,a:i,b:e}),c.push(this.flippedTile(o.face,o.order,o.ix,o.iy).then(t=>({a:i,b:e,tile:t}))))}let l=await Promise.all(c);i?.throwIfAborted();let u=zs(l,a,this.opts.buffer),d=this.opts.floorMinArea*(this.opts.extent/512)**2;return d>0&&(u=u.map(e=>({...e,features:Ms(e.features,d)})).filter(e=>e.features.length)),s.length&&u.push(Vs(s,a)),bo(u)}flippedTile(e,t,n,r){let i=`${e}/${t}/${n}/${r}`,a=this.flipped.get(i);if(a)return this.flipped.delete(i),this.flipped.set(i,a),a;let o=this.readTile(e,t,n,r).then(e=>e?Ls(ss(js(e))):null);for(o.catch(()=>this.flipped.delete(i)),this.flipped.set(i,o);this.flipped.size>64;)this.flipped.delete(this.flipped.keys().next().value);return o}healpixTile(e,t,n,r,i){return this.shared(`healpix/${e}/${t}/${n}`,r=>this.buildHealpixTile(e,t,n,r),r,i)}async buildHealpixTile(e,t,n,r){let i=(await this.index()).minOrder+3;if(e>=i){let i=as(e,t,n);if(!i)return/* @__PURE__ */ new Uint8Array;let a;if(this.opts.wholeFeatures){let e=2**i.order,t=[];await Promise.all([-1,0,1].flatMap(n=>[-1,0,1].map(async r=>{let a=i.ix+r,o=i.iy+n;a<0||o<0||a>=e||o>=e||t.push({dx:r,dy:n,tile:await this.flippedTile(i.face,i.order,a,o)})}))),r?.throwIfAborted(),a=Bs(t,this.opts.buffer)}else{let e=await this.readTile(i.face,i.order,i.ix,i.iy);r?.throwIfAborted(),a=e?ss(js(e)):[]}return a.push(Vs([{face:i.face,a:0,b:0}],1)),bo(a)}if(this.overview=Ns(this.overviewOption,(await this.index()).minOrder),!this.overview)return this.gridTileBelow(e,t,n,i,r);if(e<this.overview.minZoom)return/* @__PURE__ */ new Uint8Array;let a=2**(i-e),o=this.overview.layers,s=[],c=[];for(let e=0;e<a;e++)for(let r=0;r<a;r++){let l=as(i,t*a+r,n*a+e);l&&(c.push({face:l.face,a:r,b:e}),s.push(this.readTile(l.face,l.order,l.ix,l.iy).then(t=>t?{a:r,b:e,layers:cs(As(t).filter(e=>!o||o.includes(e.name)))}:null)))}let l=await Promise.all(s);r?.throwIfAborted();let u=/* @__PURE__ */ new Map;for(let e of l)if(e)for(let t of e.layers){let n=u.get(t.name);n||(n={name:t.name,extent:t.extent,features:[]},u.set(t.name,n));let r=t.extent;for(let i of t.features)n.features.push({...i,geometry:i.geometry.map(t=>t.map(([t,n])=>[(e.a*r+t)/a,(e.b*r+n)/a]))})}let d=[...u.values()].map(e=>({...e,features:zo(Hs(e.features,this.opts.simplify))}));return c.length&&d.push(Vs(c,a)),bo(d)}};function Ls(e){return{layers:e,bboxes:e.map(e=>{let t=e.features.length,n=new Float32Array(t<<2);for(let r=0;r<t;r++){let t=1/0,i=1/0,a=-1/0,o=-1/0,s=e.features[r].geometry;for(let e=0;e<s.length;e++){let n=s[e];for(let e=0;e<n.length;e+=2){let r=n[e],s=n[e+1];r<t&&(t=r),r>a&&(a=r),s<i&&(i=s),s>o&&(o=s)}}let c=r<<2;n[c]=t,n[c+1]=i,n[c+2]=a,n[c+3]=o}return n})}}let $=new xo(/* @__PURE__ */ new Float64Array(1024));function Rs(e){let t=e.n<<1,n=e.a,r=new Int32Array(t);for(let e=0;e<t;e++)r[e]=Math.round(n[e]);return r}function zs(e,t,n){let r=/* @__PURE__ */ new Map;for(let i of e){if(!i.tile)continue;let e=i.a>=0&&i.a<t&&i.b>=0&&i.b<t;for(let a=0;a<i.tile.layers.length;a++){let o=i.tile.layers[a],s=i.tile.bboxes[a],c=o.extent,l=-n,u=c+n,d=i.a*c,f=i.b*c,p=1/t,m=l*t-d,h=u*t-d,g=l*t-f,_=u*t-f,v=r.get(o.name);v||(v={name:o.name,extent:c,features:[]},r.set(o.name,v));for(let t=0,n=o.features.length;t<n;t++){let n=o.features[t];if(n.type===1){if(e){let e=Array(n.geometry.length);for(let t=0;t<n.geometry.length;t++){let r=n.geometry[t],i=new Int32Array(r.length);for(let e=0;e<r.length;e+=2)i[e]=Math.round((r[e]+d)*p),i[e+1]=Math.round((r[e+1]+f)*p);e[t]=i}v.features.push({...n,geometry:e})}continue}let r=t<<2;if(s[r+2]<m||s[r]>h||s[r+3]<g||s[r+1]>_)continue;let i=[];if(n.type===2)for(let e=0;e<n.geometry.length;e++){let t=n.geometry[e],r=t.length>>1;$.ensure(r);let a=$.a;for(let e=0;e<t.length;e+=2)a[e]=(t[e]+d)*p,a[e+1]=(t[e+1]+f)*p;$.n=r,To($,l,u,e=>{e.n>1&&i.push(Rs(e))})}else{let e=!1;for(let t=0;t<n.geometry.length;t++){let r=n.geometry[t],a=r.length>>1;$.ensure(a);let o=$.a;for(let e=0;e<r.length;e+=2)o[e]=(r[e]+d)*p,o[e+1]=(r[e+1]+f)*p;$.n=a;let s=No($)>0;if(!s&&!e)continue;let c=wo($,l,u),m=c.n>=3;s&&(e=m),m&&i.push(Rs(c))}}i.length&&v.features.push({...n,geometry:i})}}}return[...r.values()].filter(e=>e.features.length)}function Bs(e,t){let n=/* @__PURE__ */ new Map;for(let r of e){if(!r.tile)continue;let e=r.dx===0&&r.dy===0;for(let i=0;i<r.tile.layers.length;i++){let a=r.tile.layers[i],o=r.tile.bboxes[i],s=a.extent,c=r.dx*s,l=-r.dy*s,u=-t,d=s+t,f=u-c,p=d-c,m=u-l,h=d-l,g=n.get(a.name);g||(g={name:a.name,extent:s,features:[]},n.set(a.name,g));for(let t=0,n=a.features.length;t<n;t++){let n=a.features[t];if(n.type===1){e&&g.features.push(n);continue}let r=t<<2,i=o[r],s=o[r+1],_=o[r+2],v=o[r+3];if(_<f||i>p||v<m||s>h)continue;if(e&&i>=u&&_<=d&&s>=u&&v<=d){g.features.push(n);continue}let y=[];if(n.type===2)for(let e=0;e<n.geometry.length;e++){let t=n.geometry[e],r=t.length>>1;$.ensure(r);let i=$.a;for(let e=0;e<t.length;e+=2)i[e]=t[e]+c,i[e+1]=t[e+1]+l;$.n=r,To($,u,d,e=>{e.n>1&&y.push(Rs(e))})}else{let e=!1;for(let t=0;t<n.geometry.length;t++){let r=n.geometry[t],i=r.length>>1;$.ensure(i);let a=$.a;for(let e=0;e<r.length;e+=2)a[e]=r[e]+c,a[e+1]=r[e+1]+l;$.n=i;let o=No($)>0;if(!o&&!e)continue;let s=wo($,u,d),f=s.n>=3;o&&(e=f),f&&y.push(Rs(s))}}y.length&&g.features.push({...n,geometry:y})}}}return[...n.values()].filter(e=>e.features.length)}function Vs(e,t){let n=4096,r=/* @__PURE__ */ new Map;for(let i of e){let e=Math.round(i.a*n/t),a=Math.round((i.a+1)*n/t),o=Math.round(i.b*n/t),s=Math.round((i.b+1)*n/t),c=[[e,o],[a,o],[a,s],[e,s]];r.has(i.face)||r.set(i.face,[]),r.get(i.face).push(c)}return{name:`healpix`,extent:n,features:[...r].map(([e,t])=>({type:3,geometry:t,properties:{face:e}}))}}function Hs(e,t){let n=[];for(let r of e){let e=[],i=!1;for(let n of r.geometry){let a=[];for(let[e,t]of n){let n=Math.round(e),r=Math.round(t),i=a[a.length-1];i&&i[0]===n&&i[1]===r||a.push([n,r])}if(r.type===3){a.length>1&&a[0][0]===a[a.length-1][0]&&a[0][1]===a[a.length-1][1]&&a.pop();let n=t>0?ds(a,t):a,r=0;for(let e=0,t=n.length-1;e<n.length;t=e++)r+=n[t][0]*n[e][1]-n[e][0]*n[t][1];let o=r>0;if(!o&&!i)continue;let s=n.length>=3&&Math.abs(r/2)>=Math.max(t*t,.5);o&&(i=s),s&&e.push(n)}else if(r.type===2){let n=t>0?us(a,t):a;n.length>1&&e.push(n)}else e.push(a)}e.length&&n.push({...r,geometry:e})}return n}let Us=/* @__PURE__ */ new Uint32Array(256),Ws=/* @__PURE__ */ new Uint32Array(256),Gs=/* @__PURE__ */ new Uint32Array(256),Ks=/* @__PURE__ */ new Uint32Array(256);(()=>{for(let e=0;e<256;e++){let t=e;for(let e=0;e<8;e++)t=t&1?0xedb88320^t>>>1:t>>>1;Us[e]=t>>>0}for(let e=0;e<256;e++){let t=Us[e];t=Us[t&255]^t>>>8,Ws[e]=t>>>0,t=Us[t&255]^t>>>8,Gs[e]=t>>>0,t=Us[t&255]^t>>>8,Ks[e]=t>>>0}})();function qs(e,t,n){let r=0xffffffff,i=t,a=n-3;for(;i<a;)r^=e[i]|e[i+1]<<8|e[i+2]<<16|e[i+3]<<24,r=Ks[r&255]^Gs[r>>>8&255]^Ws[r>>>16&255]^Us[r>>>24],i+=4;for(;i<n;)r=Us[(r^e[i++])&255]^r>>>8;return(r^0xffffffff)>>>0}function Js(e,t,n){let r=3*e,i=r+1,a=i*t,o=Math.max(1,Math.ceil(a/65535)),s=2+a+5*o+4,c=new Uint8Array(33+(12+s)+12),l=new DataView(c.buffer);c.set([137,80,78,71,13,10,26,10],0);let u=8,d=(e,t,n)=>{l.setUint32(u,t);for(let t=0;t<4;t++)c[u+4+t]=e.charCodeAt(t);n(u+8),l.setUint32(u+8+t,qs(c,u+4,u+8+t)),u+=12+t};return d(`IHDR`,13,n=>{l.setUint32(n,e),l.setUint32(n+4,t),c.set([8,2,0,0,0],n+8)}),d(`IDAT`,s,e=>{c[e]=120,c[e+1]=1;let t=e+2,o=0,s=1,u=0,d=0,f=0;for(;o<a||o===0;){let e=Math.min(65535,a-o);c[t]=+(o+e===a),c[t+1]=e&255,c[t+2]=e>>8,c[t+3]=~e&255,c[t+4]=~e>>8&255,t+=5;let l=t,p=e;for(;p>0&&!(f===0&&(c[t++]=0,f=1,p--,p===0));){let e=i-f,a=p<e?p:e,o=d*r+(f-1);c.set(n.subarray(o,o+a),t),t+=a,p-=a,f+=a,f===i&&(f=0,d++)}let m=l,h=l+e;for(;m<h;){let e=m+5552<h?m+5552:h,t=e-3;for(;m<t;)s+=c[m],u+=s,s+=c[m+1],u+=s,s+=c[m+2],u+=s,s+=c[m+3],u+=s,m+=4;for(;m<e;)s+=c[m++],u+=s;s%=65521,u%=65521}if(o+=e,e===0)break}l.setUint32(t,(u<<16|s)>>>0)}),d(`IEND`,0,()=>{}),c}async function Ys(e){let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`deflate-raw`));return new Uint8Array(await new Response(t).arrayBuffer())}function Xs(e){if(e[0]!==72||e[1]!==68)throw Error(`hpxd: bad magic`);let t=e[2],n=e[3],r=e[4],i=e[5]|e[6]<<8;if(t!==1&&t!==2)throw Error(`hpxd: unknown version ${t}`);let a=7,o=1;t===2&&(o=e[a++]);let s=i*i,c=null,l=s;if(n&1){c=new Uint8Array(s),l=0;let t=s>>3;for(let n=0;n<t;n++){let t=e[a+n];if(t===0)continue;let r=n<<3;t===255?(c[r]=1,c[r+1]=1,c[r+2]=1,c[r+3]=1,c[r+4]=1,c[r+5]=1,c[r+6]=1,c[r+7]=1,l+=8):(t&1&&(c[r]=1,l++),t&2&&(c[r+1]=1,l++),t&4&&(c[r+2]=1,l++),t&8&&(c[r+3]=1,l++),t&16&&(c[r+4]=1,l++),t&32&&(c[r+5]=1,l++),t&64&&(c[r+6]=1,l++),t&128&&(c[r+7]=1,l++))}a+=t}let u=new Int32Array(l),d=e.length;for(let t=0;t<l;t++){if(a>=d)throw Error(`hpxd: truncated`);let n=e[a++];if(n<128){u[t]=n>>>1^-(n&1);continue}if(a>=d)throw Error(`hpxd: truncated`);let r=e[a++];if(r<128){let e=n&127|r<<7;u[t]=e>>>1^-(e&1);continue}let i=n&127|(r&127)<<7,o=14;do{if(a>=d)throw Error(`hpxd: truncated`);n=e[a++],i+=(n&127)*2**o,o+=7}while(n&128);u[t]=i<0x80000000?i>>>1^-(i&1):i%2==1?-(i+1)/2:i/2}if(a!==e.length)throw Error(`hpxd: ${e.length-a} bytes left over`);return{version:t,tol:r,width:i,div:o,valid:c,q:u}}let Zs=/* @__PURE__ */ new Map;function Qs(e,t){let n=e<<1|t>0,r=Zs.get(n);if(!r){let i=e-1,a=new Int32Array(e),o=new Int32Array(e),s=new Float64Array(e);for(let n=0;n<e;n++){let e=t+n*.5-.25;e<0?e=0:e>i&&(e=i);let r=e|0;a[n]=r,o[n]=r<i?r+1:i,s[n]=e-r}r={C0:a,C1:o,FX:s},Zs.set(n,r)}return r}function $s(e,t,n,r){let i=e.width,a=i-1,o=i>>1,s=new Float32Array(i*i),c=(r&1)*o,l=(r>>1)*o,u=e.div,d=1/u,f=(2*e.tol+1)/u,p=e.q,m=e.valid,h=0;if(!m&&!n&&!(i&1)&&i>=4){let e=(r&1)==1;for(let n=0;n<i;n++){let r=l+n*.5-.25;r<0?r=0:r>a&&(r=a);let m=r|0,g=m<a?m+1:a,_=r-m,v=1-_,y=m*i,b=g*i,x=n*i,S=1,C=c;if(e){let e=o-1,n=(t[y+e]*.25+t[y+o]*.75)*v+(t[b+e]*.25+t[b+o]*.75)*_;s[x]=(u===1?Math.round(n):Math.round(n*u)*d)+p[h++]*f}else{let e=t[y]*v+t[b]*_;s[x]=(u===1?Math.round(e):Math.round(e*u)*d)+p[h++]*f}let w=i-1;if(u===1)for(;S<w;S+=2,C++){let e=t[y+C],n=t[y+C+1],r=t[b+C],i=t[b+C+1],a=(e*.75+n*.25)*v+(r*.75+i*.25)*_,o=(e*.25+n*.75)*v+(r*.25+i*.75)*_;s[x+S]=Math.round(a)+p[h++]*f,s[x+S+1]=Math.round(o)+p[h++]*f}else for(;S<w;S+=2,C++){let e=t[y+C],n=t[y+C+1],r=t[b+C],i=t[b+C+1],a=(e*.75+n*.25)*v+(r*.75+i*.25)*_,o=(e*.25+n*.75)*v+(r*.25+i*.75)*_;s[x+S]=Math.round(a*u)*d+p[h++]*f,s[x+S+1]=Math.round(o*u)*d+p[h++]*f}if(e){let e=t[y+a]*v+t[b+a]*_;s[x+a]=(u===1?Math.round(e):Math.round(e*u)*d)+p[h++]*f}else{let e=t[y+C],n=t[y+C+1],r=t[b+C],i=t[b+C+1],o=(e*.75+n*.25)*v+(r*.75+i*.25)*_;s[x+a]=(u===1?Math.round(o):Math.round(o*u)*d)+p[h++]*f}}return s}let{C0:g,C1:_,FX:v}=Qs(i,c);for(let e=0;e<i;e++){let r=l+e*.5-.25;r<0?r=0:r>a&&(r=a);let o=r|0,c=o<a?o+1:a,y=r-o,b=1-y,x=o*i,S=c*i,C=e*i;if(m&&!n){if(u===1)for(let e=0;e<i;e++){let n=C+e,r=g[e],i=_[e],a=v[e],o=1-a,c=(t[x+r]*o+t[x+i]*a)*b+(t[S+r]*o+t[S+i]*a)*y;s[n]=m[n]?Math.round(c)+p[h++]*f:c}else for(let e=0;e<i;e++){let n=C+e,r=g[e],i=_[e],a=v[e],o=1-a,c=(t[x+r]*o+t[x+i]*a)*b+(t[S+r]*o+t[S+i]*a)*y;s[n]=m[n]?Math.round(c*u)*d+p[h++]*f:c}}else if(!m&&n){if(u===1)for(let e=0;e<i;e++){let r=g[e],i=_[e],a=x+r,o=x+i,c=S+r,l=S+i;if(!(n[a]&&n[o]&&n[c]&&n[l]))s[C+e]=p[h++]*f;else{let n=v[e],r=1-n,i=(t[a]*r+t[o]*n)*b+(t[c]*r+t[l]*n)*y;s[C+e]=Math.round(i)+p[h++]*f}}else for(let e=0;e<i;e++){let r=g[e],i=_[e],a=x+r,o=x+i,c=S+r,l=S+i;if(!(n[a]&&n[o]&&n[c]&&n[l]))s[C+e]=p[h++]*f;else{let n=v[e],r=1-n,i=(t[a]*r+t[o]*n)*b+(t[c]*r+t[l]*n)*y;s[C+e]=Math.round(i*u)*d+p[h++]*f}}}else for(let e=0;e<i;e++){let r=C+e,i=g[e],a=_[e],o=x+i,c=x+a,l=S+i,w=S+a;if(!m[r]){let n=v[e],i=1-n;s[r]=(t[o]*i+t[c]*n)*b+(t[l]*i+t[w]*n)*y}else if(!(n[o]&&n[c]&&n[l]&&n[w]))s[r]=p[h++]*f;else{let n=v[e],i=1-n,a=(t[o]*i+t[c]*n)*b+(t[l]*i+t[w]*n)*y;s[r]=(u===1?Math.round(a):Math.round(a*u)*d)+p[h++]*f}}}return s}function ec(e,t){let n=e.width*e.width,r=new Float32Array(n),i=(2*e.tol+1)/e.div,a=0;for(let o=0;o<n;o++)e.valid&&!e.valid[o]?r[o]=NaN:r[o]=(t?t[o]:0)+e.q[a++]*i;return r}function tc(e,t,n){let r=e+32768;r>0?r>65535.99&&(r=65535.99):r=0;let i=Math.floor(r);t[n]=i>>8,t[n+1]=i&255,t[n+2]=Math.floor((r-i)*256)}function nc(e,t,n,r,i,a=0){let o=2**e,s=Math.atan(Math.sinh(Math.PI*(1-2*(t+.5)/o))),c=Math.sqrt(Math.PI/3)*n*o/(r*2*Math.PI*Math.cos(s));return Math.max(0,Math.min(i,Math.ceil(Math.log2(c)+a-1e-9)))}var rc=class{read;index;tileSize;orderOffset;cacheTiles;cacheOutput;grids=/* @__PURE__ */ new Map;built=/* @__PURE__ */ new Map;building=/* @__PURE__ */ new Map;constructor(e,t,n={}){this.read=e,this.index=t,this.tileSize=n.tileSize??512,this.orderOffset=n.orderOffset??-1,this.cacheTiles=n.cacheTiles??64,this.cacheOutput=n.cacheOutput??32}grid(e,t,n,r){let i=`${e}/${t}/${n}/${r}`,a=this.grids.get(i);if(a)return this.grids.delete(i),this.grids.set(i,a),a;let o=(async()=>{let i=(await this.index).rootOrder??2,a=this.read(e,t,n,r),o=t>i?this.grid(e,t-1,n>>1,r>>1):Promise.resolve(null),[s,c]=await Promise.all([a,o]);if(!s||t>i&&!c)return null;let l=Xs(await Ys(s)),u=l.width;if(t<=i){let e=ec(l,null);for(let t=0;t<e.length;t++)Number.isNaN(e[t])&&(e[t]=0);return{order:t,width:u,fill:e,valid:l.valid}}let d=n&1|(r&1)<<1;return{order:t,width:u,fill:$s(l,c.fill,c.valid,d),valid:l.valid}})();for(this.grids.set(i,o),o.catch(()=>this.grids.delete(i));this.grids.size>this.cacheTiles;)this.grids.delete(this.grids.keys().next().value);return o}async resolve(e,t,n,r){for(let i=t;i>=0;i--){let a=await this.grid(e,i,n>>t-i,r>>t-i);if(a)return a}return null}hasMercatorTile(e,t,n){return this.built.has(`${e}/${t}/${n}`)}mercatorTile(e,t,n,r){let i=`${e}/${t}/${n}`,a=this.built.get(i);if(a)return this.built.delete(i),this.built.set(i,a),Promise.resolve(a);let o=this.building.get(i);return o||(o=this.buildMercatorTile(e,t,n).then(e=>{for(this.built.set(i,e);this.built.size>this.cacheOutput;)this.built.delete(this.built.keys().next().value);return e}).finally(()=>this.building.delete(i)),this.building.set(i,o)),r?new Promise((e,t)=>{let n=()=>t(Object.assign(/* @__PURE__ */ Error(`aborted`),{name:`AbortError`}));r.aborted?n():(r.addEventListener(`abort`,n,{once:!0}),o.then(e,t))}):o}healpixTile(e,t,n){let r=`healpix/${e}/${t}/${n}`,i=this.built.get(r);if(i)return this.built.delete(r),this.built.set(r,i),Promise.resolve(i);let a=this.building.get(r);return a||(a=this.buildHealpixTile(e,t,n).then(e=>{for(this.built.set(r,e);this.built.size>this.cacheOutput;)this.built.delete(this.built.keys().next().value);return e}).finally(()=>this.building.delete(r)),this.building.set(r,a)),a}async buildHealpixTile(e,t,n){let r=await this.index;$a(r);let i=r.width??512,a=as(e,t,n),o=a?await this.resolve(a.face,Math.min(a.order,r.maxOrder),a.ix>>Math.max(0,a.order-r.maxOrder),a.iy>>Math.max(0,a.order-r.maxOrder)):null,s=new Uint8Array(i*i*3);if(!a||!o){for(let e=0;e<i*i;e++)tc(0,s,e*3);return Js(i,i,s)}let c=a.order-o.order,l=2**c,u=o.width,d=o.fill,f=a.ix-(a.ix>>c<<c),p=a.iy-(a.iy>>c<<c);for(let e=0;e<i;e++){let t=(p+1-(e+.5)/i)/l*u-.5;t=t<0?0:t>u-1?u-1:t;let n=Math.floor(t),r=Math.min(u-1,n+1),a=t-n;for(let t=0;t<i;t++){let o=(f+(t+.5)/i)/l*u-.5;o=o<0?0:o>u-1?u-1:o;let c=Math.floor(o),p=Math.min(u-1,c+1),m=o-c;tc(m===0&&a===0?d[n*u+c]:(d[n*u+c]*(1-m)+d[n*u+p]*m)*(1-a)+(d[r*u+c]*(1-m)+d[r*u+p]*m)*a,s,(e*i+t)*3)}}return Js(i,i,s)}async buildMercatorTile(e,t,n){let r=await this.index,i=$a(r),a=r.width??512,o=this.tileSize,s=2**e,c=nc(e,n,o,a,r.maxOrder,this.orderOffset),l=2**c,u=l*a,d=u-1,f=!(a&a-1),p=f?Math.log2(a):0,m=a-1,h=(e,t,n)=>(e*l+n)*l+t,g=new Uint8Array(o*o),_=new Float64Array(o*o),v=new Float64Array(o*o),y=/* @__PURE__ */ new Map,b=-1,x=(e,t,n)=>{let r=f?t>>p:Math.floor(t/a),i=f?n>>p:Math.floor(n/a),o=(e*l+i)*l+r;o!==b&&(b=o,y.has(o)||y.set(o,[e,r,i]))},S=new Float64Array(o),C=new Uint8Array(o),w=new Float64Array(o);for(let e=0;e<o;e++){let n=((t+(e+.5)/o)/s-.5)*4%4;n<0&&(n+=4),n>=4&&(n=0),S[e]=n;let r=n<3?Math.floor(n):3;C[e]=r,w[e]=n-r}let T=1-2**-53;for(let e=0;e<o;e++){let t=(n+(e+.5)/o)/s,r=to(Math.tanh(Math.PI*(1-2*t)),i),c=r<0?-r:r,l=e*o;if(c<=2/3){let e=.75*r;for(let t=0;t<o;t++){let n=S[t],r=.5+n-e,i=.5+n+e,o=r|0,s=i|0,c=o===s?o|4:o<s?o:s+8,p=i-s,h=1-(r-o);p<0?p=0:p>=1&&(p=T),h<0?h=0:h>=1&&(h=T);let y=l+t,b=p*u-.5,C=h*u-.5;g[y]=c,_[y]=b,v[y]=C;let w=b<0?0:b|0,E=C<0?0:C|0,D=w+1<d?w+1:d,O=E+1<d?E+1:d;x(c,w<d?w:d,E<d?E:d),(f?(D&m)===0||(O&m)===0:D%a===0||O%a===0)&&(x(c,D,E),x(c,w,O),x(c,D,O))}}else{let e=Math.sqrt(3*(1-c)),t=r>0;for(let n=0;n<o;n++){let r=C[n],i=w[n],o=i*e,s=(1-i)*e,c=t?r:r+8,p=t?1-s:o,h=t?1-o:s;p<0?p=0:p>=1&&(p=T),h<0?h=0:h>=1&&(h=T);let y=l+n,b=p*u-.5,S=h*u-.5;g[y]=c,_[y]=b,v[y]=S;let E=b<0?0:b|0,D=S<0?0:S|0,O=E+1<d?E+1:d,k=D+1<d?D+1:d;x(c,E<d?E:d,D<d?D:d),(f?(O&m)===0||(k&m)===0:O%a===0||k%a===0)&&(x(c,O,D),x(c,E,k),x(c,O,k))}}}let E=/* @__PURE__ */ new Map;await Promise.all([...y].map(async([e,[t,n,r]])=>{E.set(e,await this.resolve(t,c,n,r))}));let D=(e,t,n)=>{t=t<0?0:t>d?d:t,n=n<0?0:n>d?d:n;let r=f?t>>p:Math.floor(t/a),i=f?n>>p:Math.floor(n/a),o=E.get(h(e,r,i));if(!o)return 0;let s=c-o.order;if(s===0)return o.fill[(n-i*a)*a+(t-r*a)];let l=2**s,u=o.width,m=(t+.5)/l-.5-(r>>s)*u,g=(n+.5)/l-.5-(i>>s)*u;m=m<0?0:m>u-1?u-1:m,g=g<0?0:g>u-1?u-1:g;let _=m|0,v=g|0,y=_<u-1?_+1:u-1,b=v<u-1?v+1:u-1,x=m-_,S=g-v,C=o.fill;return(C[v*u+_]*(1-x)+C[v*u+y]*x)*(1-S)+(C[b*u+_]*(1-x)+C[b*u+y]*x)*S},O=new Uint8Array(o*o*3),k=-1,A,j=o*o,M=a-1;if(f)for(let e=0,t=0;e<j;e++,t+=3){let n=g[e],r=_[e],i=v[e],o=r>=0?r|0:Math.floor(r),s=i>=0?i|0:Math.floor(i),u=r-o,d=i-s,f;if(o>=0&&s>=0){let e=o&m,r=s&m;if(e<M&&r<M){let i=(n*l+(s>>p))*l+(o>>p);i!==k&&(k=i,A=E.get(i));let m=A;if(!m){O[t]=128;continue}if(m.order===c){let n=m.fill,i=(r<<p)+e,o=1-u;f=(n[i]*o+n[i+1]*u)*(1-d)+(n[i+a]*o+n[i+a+1]*u)*d;let s=f+32768;s>0?s>65535.99&&(s=65535.99):s=0;let c=s|0;O[t]=c>>8,O[t+1]=c&255,O[t+2]=(s-c)*256|0;continue}}}let h=1-u;f=(D(n,o,s)*h+D(n,o+1,s)*u)*(1-d)+(D(n,o,s+1)*h+D(n,o+1,s+1)*u)*d;let y=f+32768;y>0?y>65535.99&&(y=65535.99):y=0;let b=y|0;O[t]=b>>8,O[t+1]=b&255,O[t+2]=(y-b)*256|0}else for(let e=0,t=0;e<j;e++,t+=3){let n=g[e],r=_[e],i=v[e],o=Math.floor(r),s=Math.floor(i),u=r-o,d=i-s,f;if(o>=0&&s>=0){let e=Math.floor(o/a),r=Math.floor(s/a),i=o-e*a,p=s-r*a;if(i<M&&p<M){let o=(n*l+r)*l+e;o!==k&&(k=o,A=E.get(o));let s=A;if(!s){O[t]=128;continue}if(s.order===c){let e=s.fill,n=p*a+i,r=1-u;f=(e[n]*r+e[n+1]*u)*(1-d)+(e[n+a]*r+e[n+a+1]*u)*d;let o=f+32768;o>0?o>65535.99&&(o=65535.99):o=0;let c=o|0;O[t]=c>>8,O[t+1]=c&255,O[t+2]=(o-c)*256|0;continue}}}let p=1-u;f=(D(n,o,s)*p+D(n,o+1,s)*u)*(1-d)+(D(n,o,s+1)*p+D(n,o+1,s+1)*u)*d;let m=f+32768;m>0?m>65535.99&&(m=65535.99):m=0;let h=m|0;O[t]=h>>8,O[t+1]=h&255,O[t+2]=(m-h)*256|0}return Js(o,o,O)}},ic=class{options;archives=/* @__PURE__ */ new Map;dems=/* @__PURE__ */ new Map;constructor(e={}){this.options=e}dem(e){let t=this.dems.get(e);if(!t){let n=this.archive(e);t=n.index().then(e=>e.kind===`raster-dem`?new rc((e,t,r,i)=>n.readRaw(e,t,r,i),Promise.resolve(e),{...this.options.dem,...this.options.bundles?.[n.baseUrl]?.dem}):null),t.catch(()=>this.dems.delete(e)),this.dems.set(e,t)}return t}archive(e){let t=this.archives.get(e);return t||(t=new Is(e,this.options),this.archives.set(e,t)),t}add(e){this.archives.set(e.baseUrl,e)}async tile(e,t,n,r,i,a,o){let s=await this.dem(e),c=s?await s.mercatorTile(t,n,r,i):await this.archive(e).mercatorTile(t,n,r,i,a,o);return s&&a?.(),c.buffer.slice(c.byteOffset,c.byteOffset+c.byteLength)}async healpixTile(e,t,n,r,i,a){let o=await this.dem(e),s=o?await o.healpixTile(t,n,r):await this.archive(e).healpixTile(t,n,r,i,a);return o&&a?.(),s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength)}async prefetch(e,t,n,r,i=!1,a){let o=await this.dem(e);i?o?await o.healpixTile(t,n,r):await this.archive(e).healpixTile(t,n,r):o?await o.mercatorTile(t,n,r):await this.archive(e).mercatorTile(t,n,r,void 0,void 0,a)}index(e){return this.archive(e).index()}};function ac(e,t=e=>new ic(e)){let n=t({}),r=/* @__PURE__ */ new Map;return async i=>{if(i.type===`init`){n=t(i.options);return}if(i.type===`cancel`){r.get(i.id)?.abort();return}let a=new AbortController;r.set(i.id,a);try{if(i.type===`tile`){let t=await n.tile(i.base,i.z,i.x,i.y,a.signal,()=>e({id:i.id,fetched:!0}),i.orderOffset);e({id:i.id,ok:!0,data:t},[t])}else if(i.type===`healpixTile`){let t=await n.healpixTile(i.base,i.z,i.x,i.y,a.signal,()=>e({id:i.id,fetched:!0}));e({id:i.id,ok:!0,data:t},[t])}else i.type===`prefetch`?(await n.prefetch(i.base,i.z,i.x,i.y,i.healpix,i.orderOffset),e({id:i.id,ok:!0,data:/* @__PURE__ */ new ArrayBuffer(0)})):e({id:i.id,ok:!0,data:await n.index(i.base)})}catch(t){let n=a.signal.aborted;e({id:i.id,ok:!1,error:t instanceof Error?t.message:String(t),aborted:n})}finally{r.delete(i.id)}}}let oc=self,sc=ac((e,t)=>oc.postMessage(e,t??[]));oc.onmessage=e=>{sc(e.data)}})();\n//# sourceMappingURL=worker-B7sF9DPU.js.map", Hc = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Vc], { type: "text/javascript;charset=utf-8" });
function Uc(e) {
	let t;
	try {
		if (t = Hc && (self.URL || self.webkitURL).createObjectURL(Hc), !t) throw "";
		let n = new Worker(t, { name: e?.name });
		return n.addEventListener("error", () => {
			(self.URL || self.webkitURL).revokeObjectURL(t);
		}), n;
	} catch {
		return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Vc), { name: e?.name });
	}
}
// src/reproject.ts
function Wc(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map();
	for (let [o, s] of gs(ls(e, t, n, void 0, i), r)) a.set(o, _s(s));
	return a;
}
// src/shift-style-zoom.ts
var Gc = /* @__PURE__ */ new Set([
	"line-width",
	"line-gap-width",
	"line-offset",
	"circle-radius",
	"circle-stroke-width",
	"text-size",
	"icon-size",
	"text-max-width",
	"symbol-spacing"
]);
function Kc(e) {
	return Array.isArray(e) && e.length === 1 && e[0] === "zoom";
}
function qc(e, t) {
	if (Array.isArray(e)) {
		let n = e[0];
		if (n === "literal") return;
		let r = n === "step" && Kc(e[1]), i = (n === "interpolate" || n === "interpolate-hcl" || n === "interpolate-lab") && Kc(e[2]);
		if (r || i) {
			r && qc(e[2], t);
			for (let n = 3; n + 1 < e.length; n += 2) typeof e[n] == "number" && (e[n] += t), qc(e[n + 1], t);
		} else for (let n of e) qc(n, t);
	} else if (e && typeof e == "object") {
		let n = e;
		if (Array.isArray(n.stops) && n.property === void 0) for (let e of n.stops) Array.isArray(e) && typeof e[0] == "number" && (e[0] += t, qc(e[1], t));
		else for (let e of Object.values(n)) qc(e, t);
	}
}
function Jc(e, t, { sizeShift: n = t } = {}) {
	if (!Number.isFinite(t) || !Number.isFinite(n)) throw RangeError("EqualTiles: style zoom shifts must be finite");
	let r = structuredClone(e);
	if (t === 0 && n === 0) return r;
	for (let e of r.layers) {
		if (t !== 0) {
			let n = e.minzoom === void 0 ? void 0 : e.minzoom - t, r = e.maxzoom === void 0 ? void 0 : e.maxzoom - t;
			n !== void 0 && (e.minzoom = Math.max(0, Math.min(24, n))), r !== void 0 && (r > 24 ? delete e.maxzoom : e.maxzoom = Math.max(0, r)), (n !== void 0 && n > 24 || r !== void 0 && r <= 0) && (e.layout = {
				...e.layout,
				visibility: "none"
			});
		}
		"filter" in e && qc(e.filter, -t);
		for (let r of [e.layout, e.paint]) if (r) for (let [e, i] of Object.entries(r)) qc(i, -(Gc.has(e) ? n : t));
	}
	return r;
}
// src/index.ts
var Yc = class extends Lc {
	constructor(e = {}) {
		super({
			createWorker: () => new Uc(),
			...e
		});
	}
};
export { kc as DemArchive, oc as EqualTilesArchive, Cs as FACE_METRES, vs as FACE_OFFSET, oo as GEODETIC, ys as GRID_ZOOM_OFFSET, Ac as LocalBackend, Yc as Protocol, Mc as WorkerBackend, mo as authalicLat, fo as authalicZ, ac as bundleLatitude, Ys as chooseBundleOrder, _o as chooseOrder, Co as coverBounds, jc as createWorkerHandler, Xs as decodeMlt, Zs as decodeMvt, $s as decodeVectorTile, Oc as demOrderFor, No as encodeMvt, yc as encodePng, js as flipLayers, ho as geodeticLat, po as geodeticSin, Ds as gridToTile, Os as healpixCrs, Ec as heightsOf, bc as inflateRaw, Qs as isMlt, lo as latitudeOf, Ts as lonLatToPlane, xc as parseHpxd, Es as planeToLonLat, Sc as predictChild, Wc as reprojectLayers, Jc as shiftStyleZoom, Dc as terrariumOf, Do as tileBounds };

//# sourceMappingURL=index.js.map