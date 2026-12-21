# Helsinki MTK, extended to Otaniemi and Vantaa, as EqualTiles A

Date: 2026-12-22. Issue: dwg7/mix#106. Run on `slate`. Published as `mtk-helsinki-3.equat` (see Published).

## Area and input

Box W 24.80, S 60.14, E 25.10, N 60.328 (about 16.6 by 21 km: South
Harbour, Otaniemi, Vantaa to the airport). Six sheets of the 2025 MTK
archive (funet mirror, `.../maastotietokanta/2025/shp/L4/L41/`), each 12 by
12 km; their SHA-256 are in the table. L4133L matches the first input check.

| Sheet | SHA-256 |
|---|---|
| L4122R | edfa4ad369f175718fd2630eda64deb952fb2982dfad88b16fe2e81560eaaade |
| L4123L | f05720d58dd1fbad58c614fb8be5cb61ef49b2ef14ecae1a6366ea64a830e765 |
| L4123R | 8d20fae3d93962a0e6216044f4f71731aa69c3ffbd6f02c135f1420a5e192b00 |
| L4132R | f4776e2543223dbb883dddfbddbf12e1e0d49a96f71c26a42fc7c80e3308ff78 |
| L4133L | 00dfe53d7954260b8436c2374a77a3e96c06c91fa4591c860dcd36fb25ec25dd |
| L4133R | 93df31a9371c3d27578b47a6565ba253918ae1f9a260198fd48c2bc99b28d737 |

## Steps

1. `tools/mtk_extract.py SRC_DIR --bbox 24.80 60.14 25.10 60.328`: all sheets in one
   directory, 46 s, 99 505 features. Building polygons (`r_p`) are not cut at the
   box, and pieces cut at sheet edges are joined (`tools/join_fragments.py`): 26 237
   buildings became 26 177 (60 joins). Each building goes to the baker whole.
2. `tools/transcode.py ... finland-mtk` with the existing table.
3. `tools/authalic_bake_input.py` with `14=` and `15=` (orders as in `mtk-helsinki-1`).
4. bvmapet `bake-geojson.mjs --whole-layers building` (hfu/bvmapet#2), orders 14, 15.
5. `lat: "authalic"` and `ellipsoid: "WGS84"` written into `index.json` by hand, as
   in `equaltiles-a-publication.md`.

## Result

| Order | Cells | Empty (sea, outside) | Largest raw tile | p99 |
|---|---|---|---|---|
| 14 | 2 340 | 1 223 | 37 780 B | 27 287 B |
| 15 | 9 094 | 4 931 | 17 338 B | 10 432 B |

Numbers in this table are the first pass; see Mapping for the final bake. All tiles are far below the
512 KiB limit (hypothesis 3 holds).
Position: at Olympiaranta (24.9570, 60.1613), order 15, road vertices read as A
are 0.0 m from the source roads (median and 95 %), read as G 10 033 m
(`tools/check_a_draft.mjs`, now with a LON LAT argument). Not checked in the same
way at Otaniemi and Vantaa: the checker failed there with an error in the vendored
reader (outside face 0 bounds); not investigated.

## Mapping: reviewed

First pass with the harbour table: 54 533 mapped, 44 972 not. About 27 000 of the
unmapped are the line copies of building areas (`r_v` 42111, 42112, 42121,
42122, 42131, 42141, 42161, 42200 and similar). They duplicate the `r_p`
polygons, so they stay unmapped on purpose.

Class names were read in the NLS feature guide (Maastotietokohteet_2023_05).
`mappings/finland-mtk.csv` now also maps: road class I (12111, 12112) and
driveable track (12316); non-electrified rail and rapid tram (14112, 14151);
car and air traffic areas as `road-component`; fields, gardens, meadow, fill,
sand, boulders, marsh, cemetery and bare rock as `landcover`; lakes and river
areas as `water`; built-up area as `settlement`; building areas 42220 and
42231; scarp and slope (34400, 34800) as `landform-line`; small streams
(36311, 36312); power lines (22311, 22312); short jetties; place names of
areas, capes and waters (`label/text`).

Ferry (12151, 2 features) is mapped to `transport/ferry` (class from dwg7/mix#107).

| | First pass | After review |
|---|---|---|
| Mapped | 54 533 | 61 632 |
| Unmapped | 44 972 | 37 873 |

By plane: building 26 095, transport 24 214, contour 5 692, zone 2 465,
stream 2 133, works 576, label 455. Rebaked on slate: 14.5 MB, 11 434 tiles,
largest raw tile 42 122 B (order 14) and 17 597 B (order 15), `verify.mjs`
passes. Still unmapped and left for later: shipping lanes, protected areas,
municipal borders, fences, tree rows, house labels.

## Not done

- No picture. `mtk-helsinki-1` and `-2.equat` stay as they are.
- Cross-sheet joins for lines and areas other than buildings.

## Published

Packed with equat at `c2d9147` (`pack`, then `verify --against`: OK, 11 434
tiles). `mtk-helsinki-3.equat`, 13 930 130 bytes, on Source Cooperative at
`smartmaps/foil4gr1/mix/mtk-helsinki-3.equat` (next free number after listing
the prefix; hfu gave the go). The catalog says `lat: "authalic"`,
`ellipsoid: "WGS84"`. HTTP HEAD returns 200 with the same size.

## Site check

Drawn locally with the site map page (a temporary `helsinki-mtk-wide` entry,
bundle `-3`, A), nightsky and starlight, from the published file: South
Harbour (roads, buildings, water, names), Otaniemi (road net) and Vantaa
airport (terminal, runways, names Lentoasema and Lentokenttä) all draw. The
position check script still fails at those points, so the visual check is the
only one there.

The entry is **not** in `docs/places.json`. `tests/test_site.py` now needs a
`geodeticBundle` and a top page card with an image for every place, and this
extension has no geodetic bundle. It can be added once those exist.

## Second publication

With the ferry row the bundle was rebaked and published as
`mtk-helsinki-4.equat` (13 947 641 bytes, 11 434 tiles, `verify --against` OK,
HTTP HEAD 200, same size). `-1`, `-2.equat` and `-3.equat` are untouched.
`-3` is the same data without the two ferry features.
