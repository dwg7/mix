# Sapporo v4 publication

Issue #49. [Sapporo v4](https://data.source.coop/smartmaps/foil4gr1/mix/bvmap-sapporo-4/index.json)
uses bvmapet's core-edge stitching before mix maps features to yozora.
The site switches Sapporo to v4 and keeps its existing EqualTiles
reader stitching.

## Replay and verify

The rebuild used mix `39ee5469dc814240c35b952562faad79a452ee47`
and bvmapet `a8d47b71b8b4b9d154395d689752805f6a41c119`.
The 77 cached z16 tiles, tile hashes, and bvmapet-to-mix source
GeoJSON Lines matched the [comparison run](bvmapet-sapporo-comparison.md).
All 38,361 source records mapped to yozora. One `RailCL` rank remained
unresolved, as in the comparison.

The public bake keeps the v3 bounding box,
`141.3445,43.0527,141.3667,43.0690`, and orders 13, 14 and 15.
The verifier found all 155 cells (12, 35 and 108 by order). The
three files retrieved from Source Cooperative matched the local files.
`face1.pmtiles` is 840,816 bytes. Its SHA-256 is
`ecbe422e8cd21405827fd497f9a8c86b0623be9681cb49fcf5841017d8af93e3`.
The Pages origin received HTTP 206 with `Access-Control-Allow-Origin: *`
for bytes 0–127, which matched the local archive.

## Same-site comparison

The browser used the live Pages code and public archives, with the
place settings supplied from the main tip for v3 and the PR for v4.
Both views kept reader stitching on.

In starlight at zoom 19 and `141.3627369,43.0649531`, two
horizontal source cuts across a large building in v3 are absent in
v4. The building perimeter and the upper outline are visible in both.
At the earlier comparison point, `141.3557751,43.0632571`, both
bundles draw the checked building without the earlier vertical source
cuts or diagonal EqualTiles cuts. v4 also drew the first view in
nightsky and the normal opening view at zoom 16. In all six browser
runs, archive requests returned HTTP 206.

| v3 | v4 |
| --- | --- |
| ![Horizontal source cuts cross the building in v3](img/bvmap-sapporo-v4-before.jpg) | ![The horizontal cuts are absent in v4](img/bvmap-sapporo-v4-after.jpg) |

Display data: Geospatial Information Authority of Japan, optimal
vector tiles (bvmap).

The v3 and v4 building data cover the same study rectangle, but v4
adds the bvmapet neighboring source tiles during preparation. In this
release comparison, outlines in the interior of matching building
coverage total about 3.36 km in v3 and 0.35 km in v4. These figures
are a geometric proxy, not a count of visible defects. The
[same-input comparison](bvmapet-sapporo-comparison.md#building-comparison)
separately controls for the two fetch ranges.

## Reproduce

Use the [same-input replay commands](bvmapet-sapporo-comparison.md#reproduce)
with the verified 77-tile cache. Keep order 14 for the upstream audit
that selects z16 source MVTs. In the final `bake-geojson.mjs` command
after yozora conversion, use `--orders 13,14,15` for the published bundle.
