# Helsinki MTK publication

2026-12-20. [Issue #80](https://github.com/dwg7/mix/issues/80).
Fujimura approved the release of the archive from the
[Helsinki mapping run](finland-helsinki-mapping.md).
The public bundle is
[`mtk-helsinki-1`](https://data.source.coop/smartmaps/foil4gr1/mix/mtk-helsinki-1/index.json).
The site entry is `helsinki-mtk`.

## Bundle

EqualTiles G, orders 14 and 15, face 0. The catalog declares
`latitude: "geodetic"`. The PMTiles payload is the same as in
the mapping run. All 158 cells passed `verify.mjs`, 37 at order
14 and 121 at order 15. The attribution covers the Finnish
National Land Survey's March 2025 Topographic Database (CC BY 4.0).

Both public objects matched the local files byte for byte.

| File | Bytes | ETag |
|---|---:|---|
| `index.json` | 516 | `6bd1360bd7bc4ca190d72fae52ab5fa9` |
| `face0.pmtiles` | 511,316 | `f888604ab46e407557436d1031174717` |

The archive returned HTTP 206 with `Content-Range: bytes 0-127/511316`
and `Access-Control-Allow-Origin: *`. The PMTiles SHA-256 is
`e4cb1eb8b0d83ea4487b610c17196800b22775b7d7070e936afdb69990f1da17`.

## Site checks

The site PR preview read the public bundle through its place catalog.
It used nightsky with the base map enabled. Each view read the archive
with HTTP 206 and displayed the NLS credit.
Open the harbour view at 24.9553, 60.1653 and the junction view
near Olympiaranta at 24.95703043, 60.16126558.
At both zooms the harbour view draws the sea fill and code 30100
through the coastline layer. The junction view draws the level 1
fill and casing above the level 0 covered road at each of the three
crossings in the mapping run.

| Map zoom | EqualTiles order | Harbour coast code | Road crossings checked |
|---|---:|---:|---:|
| 16 | 14 | 30100 | 3/3 |
| 17 | 15 | 30100 | 3/3 |
