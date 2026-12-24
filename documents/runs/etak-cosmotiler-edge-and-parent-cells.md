# ETAK tile edges and parent-cell bakes

2026-12-25 · [Issue #121](https://github.com/dwg7/mix/issues/121) · Local trial

A national parent-cell prototype can proceed locally. The two repeat
pilots preserved every child tile. Resolve the vector metadata warning
and test single-archive assembly before treating any national output
as ready for production.

## Tallinn edge trace

Use the input and integrated cosmotiler commit
`17ab5257656cc0b5885243e71f86080b8934e008` from the
[Tallinn comparison](tallinn-etak-cosmotiler.md). Disabling
simplification did not remove the edge differences in
[issue #120](https://github.com/dwg7/mix/issues/120). This trace covers
the three largest building span differences (including two tied cases)
and both water span differences from the direct order-15 archive.
Each sample is a source ID and a pair of adjacent cells on face 0.

Bake each feature by itself at order 15 with default simplification.
Log the projected source, the simplified polygon sent to the clipper,
the floating-point rings returned by the clipper, and the rounded rings.
Independently intersect the projected source and simplified polygon with
the two cell rectangles in Shapely. Compare the union of their covered
intervals along the shared edge. Differences below 0.000001 tile units
are treated as zero. The source and simplified references agreed on
both sides for all five edges.

| ETAK ID | Neighboring cells (x/y) | Floating-point difference | Integer difference | Cause in the direct bake |
| --- | --- | ---: | ---: | --- |
| Building 5700234 | 17357/26932, 17357/26933 | 0 | 11 | A triangle 0.383 units deep collapsed to a line after rounding. |
| Building 577729 | 17391/26915, 17392/26915 | 3.759448 | 4 | The clipper removed a short chain on one side. |
| Building 479655 | 17416/26901, 17417/26901 | 3.764661 | 4 | The clipper removed a short chain on one side. |
| Water 2050406 | 17335/26916, 17335/26917 | 1.935780 | 3 | A short chain was removed, and rounding added one unit of difference elsewhere on the edge. |
| Water 1980415 | 17332/26942, 17332/26943 | 0 | 2 | Two interior vertices rounded onto the edge, adding one unit each. |

The clipper uses a four-unit threshold for short or needle-like chains
at extent 4096. In a sample-only build with that threshold set to zero,
the two building differences went from four units to zero and water
2050406 went from three to one. This confirms the clipper's role.
Keep the default filter until a broader geometry check covers the
self-crossing chains it was written to guard against.

The earlier bvmapet control had equal spans on both sides for these
five edges. For building 5700234 it omitted the narrow source interval
from both cells. An equal-span result alone cannot establish source
fidelity. Both identified causes occur before the archive writer.

## Parent-cell repeat

Use the same Tartu and Kuressaare blocks, order-10 parents, and ETAK
GeoPackage snapshot as the [first parent-cell run](etak-parent-cells.md).
Extract and clip once at the common outer bounds. Map with the current
ETAK CSV. Set `layer` from `plane` and normalize integer `src_code` values
to strings in `zone` and `works`, as in the Tallinn comparison.

Route complete geometries by padded authalic parent envelopes. Keep the
serialized input geodetic so the baker applies the A transform once.
Both arms use orders 14 and 15, WGS84, and four Rayon threads. The local
owner build adds one filter before tile encoding: keep a tile when its
face matches and each tile coordinate shifted right by
`child_order - parent_order` gives the job's parent coordinate. The
control allows all four parents and reads the full input. Each split
job allows one parent and reads all routed features for that parent.
The owner build SHA-256 is
`58ba7f83b19912c9a1f12cbe1f49ceb0be155cfbead818e76c3ebbaa333ab5dd`.

| Area | Input features | Exact order-14 payloads | Exact order-15 payloads | Max raw bytes, order 14 / 15 | Split archive bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Tartu | 107,150 | 1,024 | 4,096 | 38,336 / 18,725 | 17,056,103 |
| Saaremaa | 34,126 | 1,024 | 4,096 | 31,313 / 13,694 | 7,379,970 |

Every matching tile was byte-identical after decompression. There were
zero missing tiles, extra tiles, duplicate tile addresses, tiles with a
wrong owner, or tiles above 512 KiB. The independent crossing check requires
at least 4 m² of building or water area or 2 m of line on each side of a
shared parent edge. Each passing source crossing was present at order 15.

| Area | Building | Road centerline | Coastline | Water area | Missing sides |
| --- | ---: | ---: | ---: | ---: | ---: |
| Tartu | 97 | 166 | 19 | 16 | 0 |
| Saaremaa | 36 | 36 | 10 | 15 | 0 |

| Area | Route time / peak RSS | Control bake / peak RSS | Four split bakes / largest peak RSS |
| --- | ---: | ---: | ---: |
| Tartu | 5.36 s / 34.17 MiB | 2.03 s / 165.64 MiB | 2.08 s / 145.42 MiB |
| Saaremaa | 2.15 s / 36.47 MiB | 0.59 s / 67.66 MiB | 0.80 s / 61.25 MiB |

The bakes ran in sequence on macOS arm64. Times include direct writing.
They exclude extraction, transcoding, routing and verification. Routing
is timed separately. A national run still needs a measured assembly
step and per-window disk and memory limits.

## Current equat check

The eight split archives and two controls passed `verify` at
[equat 31c93c2](https://github.com/hfu/equat/tree/31c93c2c01bb6f689c42c9d7ea7870f9fcb456bd).
That reader warns about explicit `kind: "vector"`, even though its
`usable` flag is true. The newer format uses the MLT tile type with
`kind` omitted for vector archives. Unpacking the Tartu control, dropping
`kind`, and packing it again removed the warning. All 5,120 compressed
tile payloads matched the direct archive byte for byte.

For a national prototype, query the official GeoPackage in parent
windows, assign each child once, and measure archive assembly with
duplicate-address rejection. Before production, align the direct vector
metadata, verify the assembled archive, and check the treatment of
short clipped and rounded fragments at the national sample sites.
All trial data stayed local.
