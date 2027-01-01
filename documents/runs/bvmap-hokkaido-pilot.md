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

## Wider sample with parallel reads

The converter fetches up to eight cells concurrently, in tile ID
order. It maps eight cells at a time and writes tile bytes and
directory records to disk. Missing source cells are counted
separately from tiles that do not fill the ground.

| Area | Cells requested | Tiles written | Ground filled | Mapped features |
| --- | ---: | ---: | ---: | ---: |
| Sapporo | 9 | 9 | 9 | 3,480 |
| Otaru coast | 361 | 358 | 351 | 64,432 |
| Asahikawa inland | 361 | 361 | 361 | 154,988 |
| Total | 731 | 728 | 721 | 222,900 |

All 222,900 features mapped and kept their integer coordinates. The
largest raw tile was 42,912 bytes. The final archive is 4,888,892 bytes.
Two runs took 43.44–50.21 s, both with 179 MiB maximum RSS. On the original
27-cell sample, one read at a time took 11.24 s and eight at a time
took 5.37 s. The two archives from that sample were byte-identical.

The wider run returned no source tile at three Otaru addresses.
Seven other Otaru tiles were present and did not pass ecu's full-ground
test. Check those cells against the lower-order base before release.
In `equat check`, 54,105 of 54,133 cut points matched exactly, six
differed by one coordinate unit, and 22 had no match. The check passed.

### Hokkaido planning estimate

The source directory contains 1,212,977 tile addresses at orders
10–14 in the face-1 rectangle enclosing roughly 139–146° E and
41–46° N. The rectangle includes sea and land outside Hokkaido.
At 14.6–16.8 cells/s, the working ETA is 20–23 hours for orders
10–14, or 15–17 hours for order 14 alone. These are extrapolations
from order 14 over HTTP. Lower orders can contain more features,
and source throughput and retries can change the total.

Allow about 300 MiB peak RSS for planning, with at least 512 MiB of
headroom for the converter process. This estimate starts at the
measured 179 MiB and allows for the writer's 64 MiB workspace and
growth of the bounded reader cache. The full input has not been
measured. Its job should iterate the sorted source directory instead
of building a list of every address. Measure orders 10–13 before
committing to the full-run budget.

### Stack in ecu

Chromium rendered both archives in one ecu map at 1:2,200 with
nightsky. The local Hokkaido draft was underneath
`bvmap-sapporo-7.equat`. After each view settled, `drawnTiles()`
reported these tiles in the last frame.

| View | Hokkaido order 14 | Sapporo detail order 15 |
| --- | ---: | ---: |
| [Sapporo](img/bvmap-hokkaido-stack-sapporo.png) | 0 | 17 |
| [Otaru](img/bvmap-hokkaido-stack-otaru.png) | 7 | 0 |
| [Asahikawa](img/bvmap-hokkaido-stack-asahikawa.png) | 7 | 0 |

### Repeat the wider sample

Build the equat packages at revision `e81e920` and use ecu revision
`bf4e4a7`. Run from the mix checkout with Node 22 and Python 3.
Serve the output with HTTP Range support. For the stack, pass the
local archive first and the published Sapporo archive second to
`Ecu.open` and use the centres in the first table above.

```sh
work=$(mktemp -d)
/usr/bin/time -l node tools/bvmap_hokkaido_sample.mjs "$work" "$equat" "$ecu" 8 9
node "$equat/packages/writer/dist/cli.js" verify "$work/bvmap-hokkaido-A-draft.equat"
node "$equat/packages/writer/dist/cli.js" check "$work/bvmap-hokkaido-A-draft.equat"
```
