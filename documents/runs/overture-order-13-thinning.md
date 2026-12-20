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
201 building parts. The first run used a style without a
`label/symbol` layer. The follow-up below uses the layer from
[PR #69](https://github.com/dwg7/mix/pull/69).

## Recommendation

Keep order 14 as the candidate first order, with full order 15 above
it. Order 13 exceeds the cap in Tallinn even after removing most local
roads. The same order-14 rule fit both test boxes. In Tallinn it leaves
a much sparser set of symbols at zoom 16. These two boxes give a local
check of the rule. Publication is waiting for Fujimura's go.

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

## Follow-up with the symbol layer

2026-12-20. mix `7841409`, with #69 merged. Same camera as above,
zoom 16, 1024 × 768, base map hidden. Both nightsky and starlight
draw the circles below the text layers.

| Tallinn at zoom 16 | Unique rendered `label/symbol` features | Ranks |
|---|---:|---|
| Full order 15 | 382 | 0.05 to 0.4 |
| Order 14 candidate | 25 | 0.2 or 0.4 |

The same 25 source IDs appear in both styles. They match all
reference symbols at rank 0.2 or higher in the view. The circles
include 13 information points, five artworks, two viewpoints, and
the Balti jaam bus stop. Most small dots disappear, including 82
trees, 65 waste baskets, and 58 benches. These counts exclude
`label/symbol-text`, whose rank threshold is 0.5 at order 14.

### Second city

Central Sapporo, around Sapporo Station and Odori. Same Overture
release and baker, with all roads and buildings kept. The clip
contained 27,900 mapped features before thinning. The symbol
threshold kept 439 of 6,298, and the text threshold kept 382 of
15,002 before cell assignment.

| Order-14 bundle | Cells verified | Max raw bytes | Over 512 KiB | PMTiles bytes |
|---|---:|---:|---:|---:|
| Tallinn Old Town | 26/26 | 462,488 | 0 | 1,227,608 |
| Central Sapporo | 33/33 | 331,920 | 0 | 1,321,204 |

To repeat, use the Sapporo yozora input from the
[transcoding run](overture-transcoding.md). Set
`box=141.3446,43.0528,141.3666,43.0689` and
`in=out/overture-sapporo/yozora.geojsonl`, then run the `labels.geojson`
preparation, order-14 bake, and verification above.
