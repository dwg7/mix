# EqualTiles A for Tallinn city

[Issue #104](https://github.com/dwg7/mix/issues/104). Local trial.

## Inputs

- ETAK core data from the [national GeoPackage download](https://geoportaal.maaruum.ee/eng/Spatial-Data/Estonian-Topographic-Database/Download-Topographic-Data-p618.html).
  The ZIP was 1,445,930,097 bytes and its Last-Modified date was 2026-12-20.
  SHA-256: `9e4ea99959b07d020cf49de66fd1970b6a8436ff3b866ce1e02e24b8a91907f3`.
  Use the Board's [open data licence](https://geoportaal.maaruum.ee/opendata-licence).
- Overture Maps 2026-12-16.0. The STAC catalog and each Parquet
  filter select data by the WGS 84 bounding box. The run checked
  completion for all 13 types before transcoding. Infrastructure
  was read from the matching Azure asset after the AWS query timed
  out. The 13 intersecting row-group spans carried 43,013,789 bytes.
  The result matched an independent count of 129,350 candidates.
- Both sources were clipped to the same 12-part municipality
  polygon, Tallinn EHAK 0784, from the [official boundary service](https://geoportaal.maaruum.ee/eng/Spatial-Data/Administrative-and-Settlement-Division-p312.html).
  Its import date was 2026-12-21 and its projected area was
  159.41 km² (EPSG:3301). The boundary feature used in this run
  has SHA-256 `fb74b814db172c0d9df851ed522effaf3ab29a78300983b668ca6d3059072073`.
- Geodetic bounds were `24.55038060690879,59.35180082936962,24.92628382607874,59.59148427781891`.
  The bounds supplied to the baker were
  `24.55038060690879,59.23916638894066,24.92628382607874,59.47936821277469`.

## Replay

Extract ETAK with [the GeoPackage tool](../../tools/etak_gpkg_extract.py),
and Overture with [the release extractor](../../tools/overture_extract.py).
Use the four geodetic bounds for both. Clip both sets of GeoJSON Lines
with [the clip tool](../../tools/clip_topography.py) and the same
boundary feature. This drops boundary touches that have only a lower
dimension and reports geometry repairs.

Run [the transcoder](../../tools/transcode.py) with the existing ETAK
or Overture CSV. Run [bake preparation](../../tools/bake_prep.py)
with `--authalic`. Overture uses the existing rank floors at order 14
(0.2 for symbols and 0.5 for symbol text) and every mapped feature
at order 15. ETAK uses every mapped feature at both orders. Bake with [bvmapet at 7d6fc54](https://github.com/hfu/bvmapet/tree/7d6fc54afac25b29e22bc87d92acc13b92b5af94).
Check the original `stats.json`, mark the catalogs
`lat: "authalic"` and `ellipsoid: "WGS84"`, and run `verify.mjs`.
Pack and verify with [equat at c2d9147](https://github.com/hfu/equat/tree/c2d91473ab4d782f3709385330dd1c043c7de04c).

Baker tile counts cover the full outer rectangle and include empty
cells outside the municipality. Raw sizes are uncompressed MVT bytes.
Time is wall time. Peak RSS is the highest reported process RSS in
the stage, in bytes on macOS. Source downloads are timed separately
from the bake and pack. The two bakes overlapped.

## Source counts

| Source | Rectangle candidates | In city | Mapped | Unmapped |
| --- | ---: | ---: | ---: | ---: |
| ETAK, 39 layers | 204,797 | 143,361 | 143,361 | 0 |
| Overture, 13 types | 490,083 | 409,223 | 285,288 | 123,935 |

The city boundary cut 1,250 ETAK and 1,121 Overture features.
No invalid input geometry needed repair within the area. The existing
Overture mapping leaves 88,350 connectors and 32,065 parking-space
features unmapped. The unmapped records remain in the transcode report
and its side output.

| Stage | ETAK elapsed | ETAK peak RSS | Overture elapsed | Overture peak RSS |
| --- | ---: | ---: | ---: | ---: |
| Local GeoPackage window extraction | 26.16 s | 427 MiB | | |
| City clip | 20.08 s | 37 MiB | 35.97 s | 203 MiB |
| Transcode | 7.51 s | 18 MiB | 16.67 s | 22 MiB |
| Authalic bake preparation | 7.89 s | 931 MiB | 23.15 s | 1,049 MiB |
| Bake | 248.01 s | 1,059 MiB | 875.34 s | 1,272 MiB |
| Tile verification | 4.48 s | 183 MiB | 4.59 s | 239 MiB |
| Pack | 0.58 s | 83 MiB | 0.59 s | 96 MiB |
| Archive verification | 0.57 s | 95 MiB | 0.58 s | 126 MiB |

## Tiles and archives

| Source | Order | Addressed tiles | With features | Max raw tile | Above 512 KiB | Cut errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| ETAK | 14 | 3,758 | 1,189 | 73,647 B | 0 | 0 |
| ETAK | 15 | 14,695 | 4,429 | 25,290 B | 0 | 0 |
| OVERTURE | 14 | 3,758 | 1,189 | 495,932 B | 0 | 0 |
| OVERTURE | 15 | 14,695 | 4,429 | 464,241 B | 0 | 0 |

| Local file | Bytes | SHA-256 |
| --- | ---: | --- |
| `etak-tallinn-city-14,15.equat` | 32,488,310 | `5a453ce3b11061232427a055895b303171c9bea4d770a94143e6de05eb5358bb` |
| `overture-tallinn-city-14,15.equat` | 77,405,831 | `c203bd1a0d5bf7b881cdf7a6c9c9f5889e2ca8286c58c2c6fcd1e719f4fa0add` |

## Drawing

Each pair used the same camera and style with the background base off. Both
archives served HTTP 206 locally. Counts include features split at cell edges
and drawn through more than one style layer.

| Place | Zoom | Style | ETAK draws | Overture draws |
| --- | ---: | --- | ---: | ---: |
| Old Town | 16 | nightsky | 953 | 1,594 |
| Old Town | 17 | starlight | 331 | 553 |
| Lasnamäe | 16 | nightsky | 438 | 881 |
| Lasnamäe | 17 | starlight | 178 | 459 |
| Nõmme | 16 | nightsky | 732 | 654 |
| Nõmme | 17 | starlight | 251 | 289 |
| Pirita | 16 | nightsky | 232 | 567 |
| Pirita | 17 | starlight | 111 | 247 |
| Aegna | 16 | nightsky | 181 | 199 |
| Aegna | 17 | starlight | 123 | 168 |


## Estonia

The city run supports a regional pilot for a country build. Partition by
parent EqualTiles cells and pass each job all source features that intersect
its target cells. Write each target cell once. Verify crossings and
coastlines at partition edges. The current baker loads its full GeoJSON
input and retains encoded tiles in memory. This run measures one city.

Start with ETAK on a second urban area and a western island. The Overture
order-14 limit has little headroom. Measure the densest cells again before
committing to the existing rank floors across the country. Keep the city
bundles local while publication is on hold.
