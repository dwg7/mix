# Compare source stitching on the same Sapporo tiles

Issue #47. Run both methods on the same z16 bvmap MVTs, then try
passing bvmapet's stitched features to mix. The experiment leaves the
published Sapporo bundle and site configuration in place.

## Same source and extent

Use bvmapet `a8d47b71b8b4b9d154395d689752805f6a41c119` and the
Sapporo rectangle `141.3445,43.0527,141.3667,43.0690`.
At order 14, bvmapet selects the source tiles covering the 35 target
HEALPix cells and includes a one-tile ring for stitching partners.
It selected 77 z16 tiles. The cache started with the 16 tiles from
the Sapporo v3 run, and bvmapet fetched the other 61.
The mix run read exactly the 77 MVT byte streams chosen by bvmapet.
The ordered tile SHA-256 manifest has SHA-256
`ecee1a4a0c0bace5ae27470f31db88ef8357f2f030ad69602214a18d681652e3`.

The [audit runner](../../tools/bvmapet_mvt_audit.mjs) supplies an MVT
decoder that passes integer tile coordinates to bvmapet's MLT decoder
interface. It records the selected tiles and copies the stitched feature
output before HEALPix assignment. The upstream selection, core clipping,
stitching, and seam accounting execute in place. On this single-order
run there is no coarser input level for ancestor pruning.

## Building comparison

The [measurement](../../tools/compare_bvmapet_buildings.py) uses the
same geographic rectangle and the same z16 integer grid for both.
It measures original polygon outlines inside the union of their
attribute group, excluding a one-grid-unit margin along the union's
perimeter. This is a proxy for visible overlapping outlines. It can
also count a real overlap between same-attribute buildings.

| Within the study rectangle | Raw buffered MVT | mix buffer overlap | bvmapet core-edge cancellation |
| --- | ---: | ---: | ---: |
| Intersecting building records | 4,379 | 4,118 | 3,683 |
| Internal outline | 10,663.12 m | 5,091.33 m | 345.20 m |
| Coverage lost vs. raw per-attribute union | — | 11.28 m² | 101.23 m² |
| Coverage added vs. raw per-attribute union | — | 20.73 m² | 0.00 m² |

The raw per-attribute area was 1,094,704.59 m². The bvmapet difference
is about 0.009% of that baseline, and the largest connected loss patch
was about 2.12 m². This comparison measures the effect of clipping and
stitching together. The raw buffered union is a reference for geometry
changes. It does not establish building identity or absolute accuracy.
Both methods group by attributes and apply spatial conditions.

Across all 77 tiles, bvmapet's native BldA seam-edge count falls from
3,017 to 436. The all-layer count falls from 3,473 to 491. Of those
491 edges, 345 were on the fetch-range boundary and 146 were internal.
The verifier reported zero failed stitch groups and orphan holes, and
a 0.067 m p99 building vertex deviation for the sampled output.
The native edge counts and the in-box outline lengths use different
definitions and cover different extents.

## Convergence with mix

The adapter wrote 38,361 bvmapet features as source GeoJSON Lines
with their original layers and codes. mix mapped all of them to yozora
with its current table. One `RailCL` record had an unresolved rank.
The existing GeoJSON baker then wrote and verified 35 order-14
EqualTiles cells with the nine mapped planes. No published bundle
was switched. A cold fetch produced slightly different all-layer join
counts from the warm replay. The measurements above come from the
cached run, and the building measurements matched between the runs.

The next production step can reuse bvmapet's source-tile selection,
edge joining and diagnostics through an explicit source-feature export.
The comparison hook relies on the pinned tool's implementation and
serves as the integration test for that export. Keep topology changes
before yozora mapping so broad common classes do not become grounds
for joining unrelated source records. Preserve attributes and stable
source IDs when available. Track source-cache hashes, residual internal
and outer edges, and coverage changes separately.

Overture GeoParquet and ETAK WFS already provide source features, so
their extraction can feed the same mapping and bake without any source
tile stitching. Re-baking the cached Tallinn inputs through the same
boundary passed the verifier for ETAK (3,561 bake inputs, 39 cells) and
Overture (15,312 bake inputs, 338 cells). For a future tiled source,
apply its own boundary and identity rules only where its delivery
format splits features. The shared mix path begins at source features,
then applies the source mapping, the yozora bake preparation and the
EqualTiles bake. EqualTiles cell stitches remain a reader operation.

## Reproduce

Run from the mix root with Node.js 22.15 or newer and Python with
`mapbox-vector-tile==2.2.0` and `shapely==2.0.7`.

```sh
run=$(mktemp -d)
b=$run/bvmapet
git clone https://github.com/hfu/bvmapet.git "$b"
git -C "$b" checkout --detach a8d47b71b8b4b9d154395d689752805f6a41c119
npm install --prefix "$run" --save-exact \
  @mapbox/vector-tile@2.0.4 pbf@4.0.1 polygon-clipping@0.15.7 pmtiles@4.5.0
node tools/bvmapet_mvt_audit.mjs "$b" "$run"
# Replay the same on-disk MVTs for the comparison.
node tools/bvmapet_mvt_audit.mjs "$b" "$run"
python3 -m tools.compare_bvmapet_buildings "$run"
bbox=141.3445,43.0527,141.3667,43.0690
node "$b/tools/verify.mjs" --dir "$run/bvmapet-bundle" --bbox "$bbox"
python3 tools/transcode.py "$run/bvmapet-source.geojsonl" mappings/bvmap.csv "$run/mix-native"
python3 tools/bake_prep.py "$run/mix-native/yozora.geojsonl" --clip "$bbox" > "$run/yozora-bake.geojson"
node "$b/tools/bake-geojson.mjs" --input "$run/yozora-bake.geojson" \
  --bbox "$bbox" --orders 14 --out "$run/mix-native/equaltiles" \
  --attribution 'Geospatial Information Authority of Japan, optimal vector tiles (bvmap)'
node "$b/tools/verify.mjs" --dir "$run/mix-native/equaltiles" --bbox "$bbox"
```

Keep `source-cache/` and `tile-hashes.json` to repeat the comparison.
The live source and the warm cache can represent different snapshots.
See the [ETAK](etak-tallinn-equaltiles.md) and
[Overture](equaltiles-overture-bvmap.md) run records for the untiled replay.
