# Sapporo bvmap building seams

Issue #43. Joining from source geometry alone gives **178 pairs** in the
16-tile Sapporo sample. Requiring both reference sources gives nine.
The experiment weighs visible source cuts more heavily and keeps the
stricter run available for comparison.

## Evidence of a shared building

The z16 source had 4,121 `BldA` records. The raw protobuf gave none of
them an MVT feature ID. Their only attributes were `vt_code` and
`vt_lvorder`. Geometry is clipped as far as 80 grid units outside each
4096-unit tile. Neighboring tiles therefore have a shared buffer.
See the [GSI vector tile source](https://github.com/gsi-cyberjapan/optimal_bvmap).

The pilot checks adjacent z16 tiles, including corner neighbors. The
two fragments must have matching attributes and no competing z16
overlap. At least one outline must have an edge exactly on its buffer
limit. The fragments must have positive-area overlap, and their shapes
inside the shared buffer must have at least 99.5% intersection over union
(IoU). Their union must be a valid single polygon with a former outline
inside it.

In the corroborated run, a single z15 footprint with the same building code must cover the union
with at least 95% IoU. The union must lie inside that z15 tile. One
independent footprint must also match the union at 95% IoU and cover
at least 98% of each fragment. Another footprint covering 5% or more of
the smaller footprint or union vetoes the join. A matched building ID
can be used once. The reference is 2020 PLATEAU LOD0 for Sapporo, as
converted by [Flateau](https://source.coop/pacificspatial/flateau).

| Outcome for neighboring records that intersect | Pairs |
| --- | ---: |
| Touch only | 25 |
| Different bvmap attributes | 59 |
| No edge on a tile buffer limit | 51 |
| Duplicate or insufficient shared shape | 197 |
| Competing z16 fragments | 66 |
| No unique z15 match | 148 |
| No unique PLATEAU match | 21 |
| **Joined** | **9** |

All nine union geometries match the union of their input fragments.
The trial removed about 342 m of internal outline, measured at least one
z16 grid unit inside the joined footprints. The 25 touch-only pairs
were rejected. The unit tests also cover a shared edge between different
buildings and a deceptive buffered overlap that a single z15 footprint
would allow but two PLATEAU IDs veto.

A check of real neighbors found 102 disjoint same-code pairs across
adjacent tiles within 40 grid units (about 4.4 m), with distinct
PLATEAU IDs and both source records left as-is. For that check, a
reference had to cover at least 95% of the fragment and the fragment
had to cover at least half of the reference. One example is input
lines 3813 and 5980 (`3102`), separated by about 0.46 m. PLATEAU is
an older survey and can miss or generalize buildings. These checks
support the nine joins in this sample. Citywide accuracy and the true
count of all joinable buildings remain unknown.

## EqualTiles before and after the corroborated run

| Measure | Before | After |
| --- | ---: | ---: |
| bvmap source and mapped records | 8,593 | 8,584 |
| Building records | 4,121 | 4,112 |
| EqualTiles cells at orders 13 / 14 / 15 | 12 / 35 / 108 | 12 / 35 / 108 |
| PMTiles archive size | 723,366 B | 722,926 B |

Both archives passed the baker verifier. The site viewer drew both
at zoom 19 in starlight and nightsky with HTTP 206 tile responses.
In the example below, the internal vertical lines disappear from two
joined buildings. The gaps to their neighboring buildings remain.

| Before | After |
| --- | --- |
| ![Two buildings with vertical lines through their interiors](img/bvmap-sapporo-building-seams-before.jpg) | ![Same buildings with clean interiors and separate neighboring footprints](img/bvmap-sapporo-building-seams-after.jpg) |

Starlight at `141.3556364,43.0550472`. Display data: Geospatial
Information Authority of Japan, optimal vector tiles (bvmap).

## Source geometry alone

The wider run keeps the same code, overlap, tile-cut and ambiguity
checks. It uses z15 and PLATEAU for auditing. With the two references
required independently, 30 of the 178 pairs match a unique z15 footprint
and 48 match a unique PLATEAU footprint. Nine match both.

All 102 pairs of nearby different-ID buildings from the control stayed
separate. The 178 joins preserve the combined footprint of each pair
and leave the other 8,237 records unchanged. The estimated internal
outline removed rises from 342 m to about 4.4 km. Some joins lack a
reference match, so the rate of incorrect building identities remains
unknown. The opt-in bake maps 8,415 records, including 3,943 building
records, and passes the verifier for the same 155 EqualTiles cells.

| Corroborated run | Source geometry alone | Source geometry and reader stitching |
| --- | --- | --- |
| ![Vertical Z/X/Y cuts and diagonal EqualTiles cuts](img/bvmap-sapporo-building-seams-corroborated.jpg) | ![The vertical cuts are gone and diagonal cuts remain](img/bvmap-sapporo-building-seams-geometry-only.jpg) | ![The diagonal cuts are also gone](img/bvmap-sapporo-building-seams-reader.jpg) |

Starlight at zoom 19 and `141.3557751,43.0632571`. Both variants also
drew in nightsky. Display data: Geospatial Information Authority of
Japan, optimal vector tiles (bvmap).

## Which stage joins each cut

mix joins fragments cut by the source Z/X/Y grid before baking. The
[reader's stitching proposal](https://github.com/yuiseki/maplibre-gl-equaltiles/pull/3)
works after projecting the EqualTiles cells into a requested Mercator
tile and clipping to that output tile, before MVT encoding. In that
pass, matching polygon shells with exactly reversed shared edges can
join when the integer area is preserved. It runs within a single
requested Mercator tile and defaults to off. The proposal compares
edge geometry, properties and IDs. It does not record which grid
caused each edge.

The diagonal cuts in the middle image align with the order 15 grid.
The right image uses the same archive with `stitchFeatures: true`
in a temporary copy of the site. It uses the checked-in reader build.
The first two views use the default setting. The current proposal
head (`1b7fa58`) also passed all 10 stitching tests and type checking.

## Reproduce

Use [the previous run](bvmap-tile-orientation.md) for the z16 input,
bounding box, pinned baker and settings. Use Python with Shapely 2.0.7
and GDAL with GeoParquet support.

```sh
run=$(mktemp -d)
python3 tools/bvmap_extract.py 16 58499 24064 58502 24067 "$run/source.geojsonl"
python3 tools/bvmap_extract.py 15 29249 12032 29251 12033 "$run/z15.geojsonl"
url=https://flateau.s3.ap-northeast-1.amazonaws.com/data/plateau/2022/buildings202312/gpqt
curl -fL "$url/01100_sapporo-shi_2020_building_lod0.parquet" -o "$run/sapporo.parquet"
ogr2ogr -f GeoJSON -spat 141.342 43.050 141.370 43.072 -a_srs EPSG:4326 \
  -select gml_id -dim XY "$run/plateau.geojson" "$run/sapporo.parquet"
python3 tools/bvmap_building_seams.py "$run/source.geojsonl" "$run/joined.geojsonl" "$run/joins.json"
python3 tools/bvmap_building_seams.py "$run/source.geojsonl" "$run/strict.geojsonl" "$run/strict.json" \
  --parents "$run/z15.geojsonl" --plateau "$run/plateau.geojson"
python3 -m unittest discover -s tests -p test_bvmap_building_seams.py
```

`joins.json` lists the two source line numbers, tile coordinates,
reference ID, and internal outline length per accepted pair. For the
after view, transcode and bake `joined.geojsonl` with the same settings
as the before view. Serve both bundles with HTTP Range and supply
`bundle` to `docs/map.html`. The source tile URLs can change over time.
