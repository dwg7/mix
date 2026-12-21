# ETAK parent-cell bakes in Tartu and Saaremaa

Date: 2026-12-22. [Issue #109](https://github.com/dwg7/mix/issues/109).

This local trial uses the [ETAK core national GeoPackage](https://geoportaal.maaruum.ee/eng/Spatial-Data/Estonian-Topographic-Database/Download-Topographic-Data-p618.html)
snapshot from 2026-12-20, also used in the
[Tallinn run](tallinn-city-a.md). The four order-10 parents in each
trial cover about 162 km². The Tartu block is centered on the city.
The Saaremaa block covers Kuressaare and nearby coast. Both are
pilot blocks chosen by the EqualTiles grid.

| Area | Geodetic seed (lon, lat) | NESTED parent cells |
| --- | --- | --- |
| Tartu | 26.7225, 58.3776 | 920411, 920433, 920414, 920436 |
| Saaremaa | 22.4889, 58.2488 | 751438, 751460, 751439, 751461 |

## Method

- The [planner](../../tools/plan_parent_cells.mjs) finds the closest
  grid vertex to the seed and selects its four adjacent parents.
  Each parent owns its 256 order-14 children and 1,024 order-15
  children. The two trials are on EqualTiles face 0.
- Use the plan's `geodeticBounds` for the
  [ETAK extractor](../../tools/etak_gpkg_extract.py). Clip once at
  that shared outer rectangle using [the clip tool](../../tools/clip_topography.py)
  and run the [ETAK mapping](../../mappings/etak.csv).
- The [router](../../tools/partition_etak_input.py) transforms the
  features to A and sends the complete geometry to each intersecting
  parent envelope. The envelopes are padded by 0.002° on each axis.
  The control gets the same complete input in one file.
- Use [bvmapet at 7d6fc54](https://github.com/hfu/bvmapet/tree/7d6fc54afac25b29e22bc87d92acc13b92b5af94)
  from the Tallinn run. Apply
  `git apply --unidiff-zero /path/to/mix/tools/bvmapet-select-cells.patch`
  at that commit. Run `bake-geojson.mjs --input <file> --bbox <plan.bounds>
  --orders 14,15 --cells <job-or-control.cells.json> --out <dir>`.
  Child ownership is enforced before writing and before cell clipping.
  The same tile clipping logic runs in the partitioned and control bakes.
- Add `lat: "authalic"` and `ellipsoid: "WGS84"` to each catalog.
  Pack and verify each local archive with
  [equat at c2d9147](https://github.com/hfu/equat/tree/c2d91473ab4d782f3709385330dd1c043c7de04c).
- Run [the tile audit](../../tools/check_parent_tiles.mjs) with the
  bvmapet directory, the built equat writer directory, and the run
  directory. It checks the planned addresses and compares decoded
  properties and geometry as a multiset when tile bytes differ.
- Run [the crossing audit](../../tools/check_parent_crossings.py)
  with `plan.json`, the mapped geodetic GeoJSON Lines and the tile
  audit JSON. It tests source features on shared parent edges
  where at least 4 m² of building area or 2 m of line lies on
  each side. A crossing is a feature-edge pair. Both archives must
  contain its source ID at order 15.

Bakes were measured by elapsed seconds and peak resident set size
on macOS. The four partition jobs ran in sequence per area. The
control and partition runs overlapped, and both areas ran together.

## Results

Each area had 1,024 order-14 and 4,096 order-15 tiles in both the
control and the partitioned run. Raw tile bytes matched for all
10,240 addresses across the two areas. There were no missing or
extra addresses, duplicate tile addresses, duplicate decoded
features within a tile, or reported cut errors. All eight partition
archives and both controls passed `equat verify --against`.

| Area | Mapped input features | Max raw tile at order 14 | Max raw tile at order 15 |
| --- | ---: | ---: | ---: |
| Tartu | 107,150 | 81,193 B | 34,682 B |
| Saaremaa | 34,126 | 55,518 B | 20,191 B |

| Area | Building crossings | Road centerline crossings | Shoreline crossings | Missing sides |
| --- | ---: | ---: | ---: | ---: |
| Tartu | 97 | 166 | 19 | 0 |
| Saaremaa | 36 | 36 | 10 | 0 |

The Tartu shoreline class covers inland water. The Saaremaa block
also includes the sea coast around Kuressaare. Two crossings were
within 10 m of the main-island exterior in the Board's
[ETAK islands layer](https://geoportaal.maaruum.ee/eng/Spatial-Data/Estonian-Topographic-Database/Download-Topographic-Data-p618.html)
(Saaremaa, `saar_id=1`). Source IDs 3031887 and 3031163
were present in both archives on their respective edges.

| Area | Control bake | Four partition bakes (sum) | Control peak RSS | Largest partition peak RSS |
| --- | ---: | ---: | ---: | ---: |
| Tartu | 275.58 s | 260.16 s | 643 MiB | 469 MiB |
| Saaremaa | 232.51 s | 227.37 s | 393 MiB | 246 MiB |

Routing took a further 7.07 s and 33 MiB peak RSS for Tartu and
2.94 s and 33 MiB for Saaremaa. Summed bake times exclude packing
and checks. Overlapping jobs mean the times describe this run.
Peak bake RSS fell by 27% in Tartu and 38% on Saaremaa.

## Estonia

Proceed to a partitioned national bake prototype. Query the
national GeoPackage in parent windows so no process loads the
whole country. Preserve the source geometry across parent edges
and author each child tile once. Keep the coastline and dense
urban checks in the national run.

The pilot wrote one local `.equat` per parent. A national run still
needs a measured single-archive assembly step, with duplicate
tile IDs rejected and a check of elapsed time, peak memory, and
storage use. Total national time and size were not measured. The
data files remain local.
