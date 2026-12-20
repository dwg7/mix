# Helsinki MTK mapping and nightsky check

2026-12-20. [Issue #78](https://github.com/dwg7/mix/issues/78).
Same 2025 MTK sheet L4133L and South Harbour cut as the
[first input check](finland-helsinki-input.md). NLS Finland Topographic
Database, March 2025, CC BY 4.0.

The [provisional mapping](../../mappings/finland-mtk.md) produced
2,062 yozora features from 3,999 clipped records and line pieces.
The 1,937 unclassified records stayed in the unmapped output.

## Road grade separation

The 1,039 mapped road and path records include 1,018 surface
records, 18 bridges, two underpasses and one tunnel. Rail has
213 surface records, two bridges and two tunnels. Both above-
and below-surface road records retain their original `VERSUH`.

A geometry crossing check found three interior crossings between
level 1 bridges and level 0 covered roads by the passenger
terminal. At each crossing, the two centerlines have different
source relations. Shared endpoints were excluded from this check.

| Longitude | Latitude | Upper way |
|---:|---:|---|
| 24.95700045 | 60.16111410 | Pedestrian and cycle route |
| 24.95703043 | 60.16126558 | Olympiaranta |
| 24.95694455 | 60.16103439 | Ehrenströmintie |

## Shoreline

27 source line pieces matched the dissolved sea boundary: 10
artificial shores (5,881.8 m) and 17 clear area edges (1,308.8 m).
Another 103 clear-edge pieces, about 22.9 km, stayed unmapped.
No mapped coast line overlaps an edge of the trial bbox. Every
mapped coast line is within 5 cm of the sea boundary after
projection and clipping. That tolerance was used only for the
independent comparison; extraction uses shared linework in the
source coordinates.

## EqualTiles

bvmapet at `7d6fc54` baked and verified all 158 G cells.

| Order | Verified cells | Largest raw tile |
|---|---:|---:|
| 14 | 37/37 | 26,478 B |
| 15 | 121/121 | 12,752 B |

The face 0 archive was 511,316 bytes. The local nightsky map
fetched the archive with HTTP 206 and displayed NLS attribution.
At zoom 17, the harbour view drew `30100` through the coastline
layer. At zoom 18, a view centred at 24.9656, 60.1621 drew
`30211` through the same layer. At zoom 19 the render query put
the level 1 road fill and casing above the dashed level 0 covered
road at all three crossing points. All views read order 15.

Map data and tiles used in this check stayed local.

## Repeat

Use the original SHP ZIP and checksum from the
[first input check](finland-helsinki-input.md), GDAL, and the Python
dependencies in `tools/requirements.txt`. Run from the repository root.

```sh
b=path/to/bvmapet
python3 tools/mtk_extract.py L4133L --bbox 24.933 60.155 24.967 60.172 > src.geojsonl
python3 tools/transcode.py src.geojsonl mappings/finland-mtk.csv out finland-mtk
python3 tools/bake_prep.py out/yozora.geojsonl > bake.geojson
node "$b/tools/bake-geojson.mjs" --input bake.geojson \
  --bbox 24.933,60.155,24.967,60.172 --orders 14,15 --out equaltiles \
  --attribution 'National Land Survey of Finland, Topographic Database, March 2025 (CC BY 4.0)'
node "$b/tools/verify.mjs" --dir equaltiles --bbox 24.933,60.155,24.967,60.172
```
