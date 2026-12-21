# Helsinki MTK, extended to Otaniemi and Vantaa, as EqualTiles A

Date: 2026-12-21. Issue: dwg7/mix#106. Run on `slate`. Nothing was published.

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

12.6 MB, 11 434 tiles; `verify.mjs` passes. All tiles are far below the
512 KiB limit (hypothesis 3 holds).
Position: at Olympiaranta (24.9570, 60.1613), order 15, road vertices read as A
are 0.0 m from the source roads (median and 95 %), read as G 10 033 m
(`tools/check_a_draft.mjs`, now with a LON LAT argument). Not checked in the same
way at Otaniemi and Vantaa: the checker failed there with an error in the vendored
reader (outside face 0 bounds); not investigated.

## Mapping: hypothesis 1 is half wrong

Of 99 505 source features, 54 533 are mapped and **44 972 are not**. Mapped:
transport 23 030, building 24 219, contour 4 990, stream 1 589, zone 491,
label 214. The table is the trial one for the harbour. Largest unmapped codes
(layer, code, features): `r_v` 42111 (10 134), 42161 (6 134), 42200 (4 444),
42112 (3 992), 42131 (1 877), `m_v` 30211 (3 156), `r_p` 42231 (1 875),
`m_p` 34100 (1 650), `m_s` 34100 (514). Landcover has only two classes
mapped, so the larger area draws little ground cover. The table needs a
review with the NLS code list before this bundle is published.

## Not done

- No picture. No pack to `.equat`. No upload (hfu's go and the next free number
  are needed; `mtk-helsinki-1` and `-2.equat` stay as they are).
- Cross-sheet joins for lines and areas other than buildings.
