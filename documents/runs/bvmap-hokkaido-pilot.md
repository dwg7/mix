# Hokkaido pilot from the national bvmap archive

2026-12-27 · [Issue #165](https://github.com/dwg7/mix/issues/165)

The published [bvmap-japan-1 archive](bvmap-japan-1.md) supplies A,
GRS80, MLT tiles through order 14. The pilot reads a 3 × 3 group
of order-14 cells at each of three centres. It reuses the tile
addresses and integer coordinates. It reads those tiles over HTTP
Range requests.

| Area | Centre (lon, lat) | Tiles | Mapped features | Full ground in ecu |
| --- | --- | ---: | ---: | ---: |
| Sapporo | 141.3556, 43.0608 | 9 | 3,480 | 9/9 |
| Otaru | 141.005, 43.201 | 9 | 1,740 | 9/9 |
| Asahikawa | 142.364, 43.766 | 9 | 2,681 | 9/9 |

Use the archive's GRS80 cut to find the centre cells. Decode MLT
with equat and send the original layer name, geometry type and
source properties to `tools/transcode.py` with
[bvmap.csv](../../mappings/bvmap.csv). Join the returned properties
back to the source tile features by their input position. Keep
`plane`, `class`, `rank`, `level`, `state`, and `name` in this
light archive. Group the integer geometries by plane and encode
MLT again, then write those tiles under the original addresses.

Each of the 7,901 features matched a mapping row. The decoded
coordinates matched for every output feature. The 162,405-byte
local archive is named `bvmap-hokkaido-A-draft.equat`. Sha-256:
`25ea2969aa3b231e3608b23d0c7b37e798430746e8a00f315f080e4e1e18c8b9`.
The largest raw tile was 28,853 bytes. `equat verify` and
`equat check` passed. All 1,655 checked cut points matched
their neighbour exactly.

## Same view in Sapporo

Compare the centre order-14 address with the same address in
`bvmap-sapporo-7` and its four order-15 children. The published
Sapporo file uses WGS84. The two cuts put the sample centre in
the same tile address.

| Archive and order | Tiles | Building features | Road centreline features |
| --- | ---: | ---: | ---: |
| National-derived, order 14 | 1 | 92 | 88 |
| Sapporo, order 14 | 1 | 107 | 88 |
| Sapporo, order 15 | 4 | 116 | 107 |

These are counts of features in tile payloads. A line can appear
in more than one child tile. The lower building count is already
present at order 14 in the national source. It is not a conversion
loss in this sample.

At 1:2,200, ecu drew the pilot in Sapporo, Otaru and Asahikawa
at order 14. At the same scale it drew the published Sapporo
view at order 15. Building fills, roads, and the coast at Otaru
are visible. [Browser views](img/bvmap-hokkaido-pilot.jpg).

The next test is to count the occupied Hokkaido cells from the
source directory, choose a delivery extent and orders, and
measure a streaming conversion. Keep the order-15 Sapporo
detail available while testing broader coverage. The pilot
archive stayed local.
