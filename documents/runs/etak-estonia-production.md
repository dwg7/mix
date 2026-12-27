# National ETAK production bake

2026-12-27 · [Issue #162](https://github.com/dwg7/mix/issues/162)

## Input and ground

Use the 5,030,030 mapped features from the [national trial](etak-national-a-draft.md),
from the 2026-12-20 ETAK core GeoPackage. The source and unmapped records
stay with the trial. The production input keeps the display fields
`plane`, `class`, `rank`, `level`, `state`, and `name`. It uses the
plane as the tile layer. Source fields stay in the mapped intermediate.

Use the 15 landward county polygons from the [official administrative
division download](https://geoportaal.maaruum.ee/eng/Maps-and-Data/Administrative-and-Settlement-Division-p312.html).
The [county ZIP](https://s3.pilw.io/rp-kemit-kataster/EHAK/maakond_shp.zip)
has SHA-256
`8c48fabe4e04006641cd82347b12f82561282aa0d10c79df251ed42a08926e46`.
The download page dates it 2026-11-09. The source field `EKSPORT`
is 2026-11-01. Convert the counties to GeoJSON in EPSG:3301, union
them, split them on a 20 km grid, and transform them to WGS84.
The result has 2,706 land features. The pieces have the same total
area as the union, 43,464.279 km² in EPSG:3301. Keep ETAK's original
water features with this land.

The official clipping mask was also tested. It covers 58,016.944 km²,
including Valka and a second test point in Latvia. The landward county
union includes Valga and Narva and excludes both Latvian test points,
Ivangorod and Tallinn Bay.

## Bake

Run [etak_national_input.py](../../tools/etak_national_input.py) on the
mapped trial input and the county GeoJSON. The baker gets geodetic
coordinates and applies the authalic cut once. Use the pinned baker
and parent-cell settings of the national trial, with
`--mlt-profile web`. Keep orders 14 and 15. Pack the parent parts
into one A, WGS84, MLT archive using equat, with a 128 MiB sort limit.
The input keeps the existing source polygon and line clipping rules.

## Result

`etak-estonia-1.equat` is 965,961,429 bytes on face 0. SHA-256:
`4e904170e1d7c073dc6f7f3c58b7598f0fa021c2846c737703aecf483eb28180`.
The file is 57.1% smaller than the local national trial. The fine
orders are the same. Below them the world map remains the fallback.

| Order | Addressed tiles | Largest raw tile | Largest gzip tile | Ground test passed |
| --- | ---: | ---: | ---: | ---: |
| 14 | 461,429 | 27,428 B | 22,437 B | 1,012 / 1,024 |
| 15 | 1,839,684 | 9,657 B | 8,383 B | 1,016 / 1,024 |

Baking took 88.22 s (peak RSS 344.56 MiB), packing 63.97 s
(199.92 MiB), and verification 62.54 s (182.81 MiB) locally on
macOS arm64. The verifier matched all 2,301,113 addresses and
payloads against the parts. No raw tile exceeds 512 KiB.

### Geometry and ground

`equat check --max-tiles 8000` decoded 7,990 sampled tiles.
It matched 185,904 of 186,036 cut points exactly; 44 were one
unit off and 88 had no match. It reported two winding failures
among 36,908 polygons. The flagged first rings both have zero
signed area. They are ETAK pond 2001983 at `0/14/8679/13094` and
woodland 3199177 at `0/15/16309/27298` (face/order/ix/iy).
The integer rings are identical to those in the national trial at
the same addresses. Neither feature is part of the new land mask.

Run ecu's 16 × 16 test on every 451st order-14 tile and every
1,797th order-15 tile. The 20 partly covered cells contain 2,531
uncovered sample points, all outside the official land mask.
A land-only sample estimates 58.73% and 59.85% land respectively,
over the stored tiles. Five cells at each order around each of
Tallinn, Tartu, Kuressaare, Narva, Pärnu, and Valga all covered
their samples. So did five Lake Peipus cells at each order.

### Drawing

The local HTTP Range server ran both readers. At 1:2,600, ecu
drew order 15 in Tallinn, Tartu and Kuressaare with the national
file alone. Over `osm-world-1`, it used the same 18, 19, and 18
visible town cells respectively and zero world cells at these views.
At Valka, ecu used the world for 19 visible cells and ETAK for
12, showing the fallback across the national edge.

The mix nightsky map drew buildings and road centre lines at
zoom 16 (order 14) and zoom 17 (order 15) in Tallinn, Tartu
and Kuressaare. The road-area outlines stayed hidden with the
current geometry filter.

[Captures from both readers](img/etak-estonia-production.jpg).

The archive was checked locally. The existing Tallinn catalog
entry is kept for the town comparison.

## Publication

[etak-estonia-1.equat on Source Cooperative](https://data.source.coop/smartmaps/foil4gr1/mix/etak-estonia-1.equat)
was published on 2026-12-27 as a new object in 15 multipart uploads.
The server returned HTTP 206, `Content-Range: bytes 0-15/965961429`
and `Access-Control-Allow-Origin: *` for the Pages origin.

The main map entry now opens the national file in Tartu at zoom 16.
The place ID stays `tallinn-etak` so existing links and ecu's catalog
lookup reach the national file. The embedded comparison continues
to use `etak-tallinn-4.equat` with `overture-tallinn-5.equat`.
The browser confirmed both comparison cameras at zoom 17 and
`24.746,59.4395`.

With the proposed catalog, the mix map read the public file in Tartu
at zooms 16 and 17, with order 14 and 15 respectively. ecu read
19 order-15 cells at 1:2,600 from the public file and no world cells
in that view. It made 26 requests to the national file for 90,261 bytes.

The public multipart ETag matches the local 64 MiB part sequence:
`a3be8110073683ad5e282b1723be74fd-15`.
The full public download also matched the archive SHA-256 given above.
