# Tallinn Overture order-14 release

2026-12-20. [Issue #58](https://github.com/dwg7/mix/issues/58).
Fujimura approved the [measured order-14 rule](overture-order-13-thinning.md)
for Tallinn and kept the two finer orders already served by the site.

The new bundle is [`overture-tallinn-3`](https://data.source.coop/smartmaps/foil4gr1/mix/overture-tallinn-3/index.json).
It uses Overture Maps 2026-12-16.0 and EqualTiles G. In order 14,
keep `label/symbol` at rank 0.2 and above and `label/symbol-text`
at rank 0.5 and above. Orders 15 and 16 receive all 15,312 features
from the same clipped yozora input.

| Order | Cells verified | Max raw MVT bytes | Payload comparison |
|---|---:|---:|---|
| 14 | 26/26 | 462,488 | Identical to the tested order-14 bundle |
| 15 | 79/79 | 376,468 | Identical to the full bake at order 15 |
| 16 | 259/259 | 151,912 | Identical to the full bake at order 16 |

`verify.mjs` passed all 364 cells. The raw payloads match byte for
byte in each comparison. Source Cooperative lists the two new
files. Both downloaded files matched the local bytes:

| File | Bytes | ETag |
|---|---:|---|
| `face0.pmtiles` | 7,375,448 | `6bb7f1a8b84006a9f291f82986f10860` |
| `index.json` | 521 | `d1a5e62980497d8ddf680b5e4e4811f9` |

The archive answers HTTP 206 with `Content-Range: bytes 0-127/7375448`
and `Access-Control-Allow-Origin: *`. The catalog has
`latitude: "geodetic"`.

## Repeat the bake

Use the Tallinn input and clip from the [previous run](overture-order-13-thinning.md)
with bvmapet at `7d6fc54`. Keep the default clip margin.

```sh
box=24.735,59.432,24.757,59.447
in=out/overture-tallinn/yozora.geojsonl
b=path/to/bvmapet
python3 tools/bake_prep.py "$in" --clip "$box" \
  --thin label/symbol=14:0.2,15:0,16:0 \
  --thin label/symbol-text=14:0.5,15:0,16:0 > release.geojson
node "$b/tools/bake-geojson.mjs" --input release.geojson --bbox "$box" \
  --orders 14,15,16 --out release --name 'Tallinn Old Town, Overture' \
  --source-desc 'Overture Maps 2026-12-16.0' \
  --attribution 'Overture Maps Foundation, OpenStreetMap contributors (ODbL), others'
node "$b/tools/verify.mjs" --dir release --bbox "$box"
```

Add `latitude: "geodetic"` to `index.json` before upload.

## Site check before merge

The preview used the site map page and the changed place catalog.
No bundle URL override was needed. The map read the public
archive with HTTP 206 responses and kept the base map underneath.

| Map zoom | EqualTiles order | Unique point symbols in view (each style) | Lowest drawn symbol rank |
|---|---:|---:|---:|
| 16 | 14 | 25 | 0.2 |
| 17 | 15 | 37 | 0.05 |

Nightsky and starlight both drew buildings, roads, point symbols
and named labels at both zooms. The center was 24.746, 59.4395
with a 1024 × 768 viewport. Zoom 17 covers a smaller ground area.
