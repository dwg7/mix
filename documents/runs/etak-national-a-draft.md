# Local national ETAK EqualTiles A bake

2026-12-25 · [Issue #123](https://github.com/dwg7/mix/issues/123)

The trial uses the national ETAK core GeoPackage from the
[official download page](https://geoportaal.maaruum.ee/eng/Spatial-Data/Estonian-Topographic-Database/Download-Topographic-Data-p618.html),
the same December 20 snapshot as the [Tallinn comparison](tallinn-etak-cosmotiler.md)
and the [parent-cell repeat](etak-cosmotiler-edge-and-parent-cells.md).
The source ZIP SHA-256 is
`9e4ea99959b07d020cf49de66fd1970b6a8436ff3b866ce1e02e24b8a91907f3`.
The trial includes all 39 core layers and uses A on WGS84 at orders 14
and 15. It includes the sea geometries supplied in the source.
The archive stays local.

## Method

Extract each core layer with the mix GeoPackage tool and the spatial
window removed. Audit counts against an independent SQLite count of
every source table. The first extraction stopped after FID 200000 of
`E_305_puittaimestik_p` with a GDAL reprojection error. Keep the complete
prefix and continue from the next FID using the non-Arrow GDAL path.
The combined extraction has 5,030,031 features, matching all 39 source
table counts. One vegetation point has no geometry (ETAK ID 5482390, FID 255840).
Keep that record in the local unmapped output. The remaining 5,030,030
features are mapped. The direct baker works on two-dimensional geometry.

Apply the [ETAK mapping](../../mappings/etak.csv). Prepare GeoJSON Lines
with `layer` from `plane`. Keep input positions in geodetic longitude and
latitude so the baker applies the authalic transform once.

Use cosmotiler integration `17ab5257656cc0b5885243e71f86080b8934e008`.
The local release binary SHA-256 is
`fe2c9ae334fc664c71066657528517b332d626f7e89e3a44d944cc228db16075`.
It uses a 128 MiB spill budget and four Rayon threads.
In the local build, project each full input feature once and spill tile
pieces into 16×16 child-tile buckets. An order-10 parent owns one bucket
at order 14 and up to four at order 15. Assign each bucket to a parent
using its face and integer cell coordinates. Encode one parent's
buckets at a time and write one PMTiles part with the full tile
addresses. This keeps the same clipping code as the regional runs.

Use [equat at 31c93c2](https://github.com/hfu/equat/tree/31c93c2c01bb6f689c42c9d7ea7870f9fcb456bd)
to pack the parts with a 128 MiB sort budget. The parts catalog names
the parent order and each file's face and parent coordinates. The
vector bundle uses MLT, `lat: "authalic"`, `ellipsoid: "WGS84"`, and
extent 4096. It omits `kind`.

The local driver enables the parent output mode as follows. The archive
header bounds are the union of the layer extents transformed from
EPSG:3301 to geodetic longitude and latitude.

```sh
ETAK_PARENT_PARTS=1 RAYON_NUM_THREADS=4 cosmotiler vector etak-estonia.geojsonl parts \
  --geojson-passthrough --projection healpix --latitude authalic --ellipsoid wgs84 \
  --min-order 14 --max-order 15 --spill-memory 128M --cache baker-cache \
  --attribution 'Estonian Land and Spatial Development Board'
equat pack parts -o etak-estonia-A-draft.equat --memory 128 \
  --bbox 21.2567014585,57.4659584634,28.4973765034,59.9599069148
equat verify etak-estonia-A-draft.equat --against parts
```

The local pilot matched all 5,120 compressed payloads from the earlier
Tartu control and had no metadata warnings. A negative test gave the
equat writer two records for the same address. A second test gave
`equat pack` a PMTiles part with two records at tile ID 1309364219.
Both paths rejected the address and produced no archive. Equal payloads at different addresses
can still share stored content.

## National result

The local archive is `etak-estonia-A-draft.equat`, 2,251,500,945 bytes.
Its SHA-256 is
`ce33713595faae06cd74edaa54a03caf634839685c1e57635d6474eb16066a0e`.
There are 1,945 order-10 parent parts and 2,301,110 addressed tiles,
all on face 0. The directory has 1,465,683 entries and 1,379,260
distinct stored contents.

| Order | Addressed tiles | Largest raw tile | Largest gzip tile | Raw tiles over 512 KiB |
| --- | ---: | ---: | ---: | ---: |
| 14 | 461,429 | 40,597 B | 24,957 B | 0 |
| 15 | 1,839,681 | 18,640 B | 9,741 B | 0 |

`equat verify --against parts` matched all addresses and tile payloads.
The current reader reports zero warnings and recognizes the bundle
as usable. The site's reader reprojected and decoded tiles at
zooms 16 and 17 in Tallinn, Tartu, Kuressaare, Narva, Võru, Pärnu, and
Kärdla. All 14 samples contained buildings and road centerlines.
This is a reader check.

## Cost

Measured on macOS arm64 with GDAL 3.13.1, Rust 1.100.0, and Node
22.19.0. RSS is the biggest child RSS reported for each stage.
Extraction and transcoding times include the retained partial work
and the resumed runs.

| Stage | Wall time | Peak RSS |
| --- | ---: | ---: |
| Extract and resume | 229.58 s | 2,050.16 MiB |
| Transcode and resume | 212.25 s | 18.86 MiB |
| Profile and normalize attributes | 196.34 s | 11.97 MiB |
| Bake order-10 parts | 246.03 s | 280.28 MiB |
| Pack single archive | 72.23 s | 234.20 MiB |
| Verify archive against parts | 61.31 s | 189.27 MiB |
| Audit tile sizes and metadata | 4.73 s | 145.48 MiB |

The measured stages took 17 min 02 s in total. Elapsed time from
extraction start through the final checksum was 18 min 39 s,
including gaps between stages. Within the bake, projection and
spill took 58.99 s for 19,511,986 tile pieces. Encoding and writing
the parts took 185.13 s.

A one-second sample of allocated blocks in the run directory peaked
at 25.72 GiB, including extracted GeoJSON, mapped files, recovery
copies, parts and archive. This excludes the pre-existing GeoPackage,
the tools, and the separate Tartu test. The sampled peak for the
parts, final archive and pack scratch together was 4.30 GiB.
Baker scratch peaked at 1.17 GiB, pack scratch at 2.17 GiB, and
verification scratch at 0.21 GiB.

The local national prototype is complete. The clipper and rounding
policies from the [edge trace](etak-cosmotiler-edge-and-parent-cells.md)
were kept for this run. The full payload check verifies the assembled
archive against its parts. A countrywide visual seam review was outside
this trial. The archive was not uploaded.
