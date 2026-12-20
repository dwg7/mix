# Tallinn Overture thinning at orders 13 and 14

2026-12-20. [Issue #58](https://github.com/dwg7/mix/issues/58).
Same Tallinn box and Overture release as the [first bake](equaltiles-overture-bvmap.md).
This run used bvmapet main at `7d6fc54` with the polygon cut fix.

## Size

Raw MVT limit is 524,288 bytes (512 KiB). Gzip totals sum all tiles at that order.
PMTiles sizes include all orders in the test archive.

| Input | Order | Cells | Max raw bytes | Over limit | Gzip tile bytes | PMTiles bytes |
|---|---:|---:|---:|---:|---:|---:|
| Full | 13 | 9 | 3,485,835 | 4 | 1,779,196 | 6,408,873 (13–15) |
| Full | 14 | 26 | 1,185,018 | 7 | 2,065,079 | |
| Full | 15 | 79 | 376,468 | 0 | 2,559,455 | |
| Claude's earlier trial | 13 | 9 | 1,836,485 | 4 | 1,213,498 | 2,666,881 (13–14) |
| Claude's earlier trial | 14 | 26 | 549,072 | 2 | 1,448,941 | |
| Labels thinned | 13 | 9 | 1,235,908 | 4 | 967,315 | 2,194,978 (13–14) |
| Labels and roads thinned | 13 | 9 | 851,927 | 2 | 619,136 | 1,846,799 (13–14) |
| Labels thinned, roads kept | 14 | 26 | 462,488 | 0 | 1,223,022 | 1,227,608 (14 only) |

The buildings-only control fits at order 13 (401,735 bytes in its
largest tile). In the worst full order-13 tile (face 0, 4357/6737),
the label layer is 2,329,806 bytes and transport is 533,717 bytes.
Even with the label and road cuts, that tile still has 401,735 bytes
of buildings and 370,313 bytes of transport, works and zone combined.
The order-14 candidate passed `verify.mjs` for all 26 cells.

## Draw

Local starlight view at Tallinn Old Town (24.746, 59.4395),
1024 × 768, with the base map hidden. The test reader was allowed
to draw the order-15 reference at zooms 15 and 16. Numbers are
unique source features from MapLibre's rendered-feature query.

| Zoom | Candidate vs. order-15 reference | Roads (reference → candidate) | Named labels (reference → candidate) |
|---|---|---:|---:|
| 15 | Order 13, with road and label cuts | 1,262 → 176 | 212 → 56 |
| 16 | Order 14, with label cuts | 258 → 258 | 161 → 49 |

At zoom 16, both views also show 550 building footprints and
201 building parts. The style in this run has no layer for
`label/symbol`. [PR #69](https://github.com/dwg7/mix/pull/69)
adds one, so check those points with the updated style before release.

## Recommendation

Start at order 14 for this Tallinn sample and keep the full order 15
above it. Order 13 exceeds the cap even after removing most local roads.
Test a second dense area and the symbol layer before promotion.
Publication is waiting for Fujimura's go.

## Repeat

Use the [first bake's](equaltiles-overture-bvmap.md) Tallinn yozora
input (Overture 2026-12-16.0, 15,321 features before clipping).
Keep the default 0.002° clip margin for each bake.

```sh
box=24.735,59.432,24.757,59.447
in=out/overture-tallinn/yozora.geojsonl
b=path/to/bvmapet
python3 tools/bake_prep.py "$in" --clip "$box" > full.geojson
python3 tools/bake_prep.py "$in" --clip "$box" \
  --thin label/symbol-text=13:0.7,14:0.5,15:0 \
  --thin label/symbol=13:0.4,14:0.2,15:0 > labels.geojson
# Add --thin transport/road=13:0.3,14:0,15:0 for the road trial.
node "$b/tools/bake-geojson.mjs" --input full.geojson --bbox "$box" \
  --orders 13,14,15 --out full
node "$b/tools/bake-geojson.mjs" --input labels.geojson --bbox "$box" \
  --orders 14 --out order14
node "$b/tools/verify.mjs" --dir order14 --bbox "$box"
```
