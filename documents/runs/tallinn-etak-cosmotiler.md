# Tallinn ETAK with direct .equat output

[Issue #118](https://github.com/dwg7/mix/issues/118) · 2026-12-25 · Local trial

The integrated build produced all 5,618 populated cells. It was 105 times
faster in this run and used 82% less peak memory. Keep the national bake
on hold until the extra edge differences are traced and a split run is
tested. The archives stayed local.

## Inputs and build

- Use the same [national ETAK GeoPackage ZIP](https://geoportaal.maaruum.ee/eng/Spatial-Data/Estonian-Topographic-Database/Download-Topographic-Data-p618.html)
  as the [earlier city run](tallinn-city-a.md). Its SHA-256 is
  `9e4ea99959b07d020cf49de66fd1970b6a8436ff3b866ce1e02e24b8a91907f3`.
- Fetch Tallinn EHAK 0784 from the [EHAK WFS](https://gsavalik.envir.ee/geoserver/ehak/wfs)
  (`ehak:omavalitsuste_piirid`, EPSG:4326). The selected 12-part feature
  covers 159.41 km² and has SHA-256
  `4909247098bbda7c947d9ea079d308d3872ecca842b718225b2962859bd02476`.
  With the earlier rectangle, 204,797 candidates yielded 143,358 mapped
  features and zero unmapped. The refreshed boundary has a different
  hash. This run clipped three fewer features than the earlier run,
  so the comparison below uses a fresh control from the same input.
- Extract, clip, and transcode with the tools and ETAK CSV from
  mix `542db068e95ab44a85612b5445f6457698cbfc0a`. Use
  [bake preparation](../../tools/bake_prep.py) to set `layer` from
  `plane`. Keep the shared GeoJSON Lines input in geodetic coordinates.
  The candidate rejected mixed scalar types for `src_code`. Convert
  integer codes to strings in the `zone` and `works` planes in both arms
  (14,864 and 16,851 records, respectively). The shared input SHA-256 is
  `65815b6b02807c4e72b5b9ef988f7f9bbfd862b79c16f553c9513f47e8911356`.
- Cosmotiler upstream main was
  `e96f1afa0b5d2ec3e28b2c2dc3368d0f9c599d67`. The local integration
  `17ab5257656cc0b5885243e71f86080b8934e008` combines
  [passthrough PR #3](https://github.com/yuiseki/cosmotiler/pull/3)
  at `8177fdaac78330854b4d0af1959ccbc9f8ceef05` and
  [direct output PR #4](https://github.com/yuiseki/cosmotiler/pull/4)
  at `0ff459234a9784b49d295511e1b310c1521b19cc`. The integration sends
  passthrough `.equat` output to `finish_equat` and preserves the bundle
  directory path for other outputs. Two passthrough integration tests
  passed. The Rust 1.100.0 release binary SHA-256 is
  `cdf5512cf5210752c5b859f0aaa8f7ee8e2f9f08d386ebbf53cf58992059ef76`.

## Replay and cost

On macOS arm64, the control used Node 22.19.0: run bake preparation with
`--authalic`, run [bvmapet at 7d6fc54](https://github.com/hfu/bvmapet/tree/7d6fc54afac25b29e22bc87d92acc13b92b5af94)
at orders 14 and 15 with the authalic bounds from the earlier run,
then pack. Set `lat: "authalic"` and `ellipsoid: "WGS84"` in the control
catalog before packing. The candidate transforms latitude as it bakes,
using the same ellipsoid as the control.

```sh
RAYON_NUM_THREADS=4 cosmotiler vector comparison-input.geojsonl etak-tallinn-city-A-draft.equat \
  --geojson-passthrough --projection healpix --latitude authalic --ellipsoid wgs84 \
  --min-order 14 --max-order 15 --cache scratch \
  --attribution 'Estonian Land and Spatial Development Board'
```

Wall time and the largest process RSS are from one run per path.
Both omit source extraction, the shared preparation, and verification.
The control time includes its separate authalic conversion, bake, and
pack (8.73 s, 230.94 s, and 0.54 s).

| Path | Time | Peak RSS | Archive bytes | SHA-256 |
| --- | ---: | ---: | ---: | --- |
| bvmapet + pack | 240.21 s | 1,065.25 MiB | 32,539,224 | `a02be64cf0ab55c9e324499310f38c5b60a658dc194d1ea1af4f86fafb09effa` |
| cosmotiler direct | 2.29 s | 186.48 MiB | 26,178,031 | `fd4dd1de4260383f9f3d67335f6c86980ff2cfdb01caec551f0b70646e481257` |

Both archives passed verification with
[equat at ed31305](https://github.com/hfu/equat/tree/ed31305156ed0df7ea2b2dfd4663e70d312390bf).
Populated cell addresses match exactly. Both had zero tiles over 512 KiB.

| Order | Populated cells | Stored cells, control → direct | Max raw tile, control → direct |
| --- | ---: | ---: | ---: |
| 14 | 1,189 | 3,758 → 1,189 | 73,664 → 40,708 B |
| 15 | 4,429 | 14,695 → 4,429 | 25,304 → 16,737 B |

## Geometry and display

Decode each stored MVT at extent 4096. Count distinct source layer and
ETAK ID pairs (use source FID if ETAK ID is absent). Compare total
polygon area or line length in tile coordinates within each order.

| Group | IDs missing in direct, order 14 | IDs missing in direct, order 15 | Change in area or length, order 14 | Change, order 15 |
| --- | ---: | ---: | ---: | ---: |
| Buildings | 268 | 0 | −0.01386% | +0.00020% |
| Road centerlines | 1 | 4 | −0.00031% | −0.00008% |
| Road areas | 3 | 0 | −0.00127% | −0.00017% |
| Coastlines | 0 | 0 | −0.00138% | −0.00055% |
| Water polygons | 10 | 0 | −0.00099% | −0.00002% |

The direct output added zero IDs in these groups. The 268 missing
order-14 buildings were 0.16–9.66 m² in the clipped source. The ten
missing water polygons were 1.08–22.33 m². Four missing order-15
road lines were 0.012–0.051 m long after the city clip.

For each shared cell edge, compare endpoints of the same source ID
found on both sides. Count endpoints without a partner within one
tile unit. Simplification and legitimate endpoints can affect this count.
Also count IDs present on only one side of the edge. The check found
zero exact same-cell duplicate shapes and zero coordinates outside their
cell for the five groups.

| Group | Unmatched endpoints, order 14 control → direct | Order 15 control → direct | IDs on one side only, order 15 control → direct |
| --- | ---: | ---: | ---: |
| Buildings | 33 → 105 | 41 → 113 | 66 → 169 |
| Road centerlines | 3 → 3 | 5 → 5 | 38 → 38 |
| Road areas | 134 → 91 | 110 → 135 | 6 → 28 |
| Coastlines | 1 → 1 | 3 → 3 | 1 → 1 |
| Water polygons | 1 → 0 | 1 → 11 | 18 → 110 |

The site's vendored reader decoded and reprojected both archives at
zoom 16 and 17 at Snelli, Lasnamäe, Nõmme, Pirita, and Aegna. The sampled
class fragment counts matched in eight of ten views. At zoom 16 the
direct Lasnamäe tile had one fewer road area fragment and the Pirita
tile had two fewer building fragments. The Snelli order-15 sample at
`24.7363198,59.4378123` had three simple pond rings in both outputs
(ID 1980744) and the nearest pond edge was 219 reprojected tile units
away. The neighboring road area (ID 9302974) had two non-simple rings
in both outputs, over 3,260 units from the probe. These are reader-level
checks. Pixel appearance was not measured.

## National gate

Trace building and water edge changes before choosing a production
simplification policy. Repeat on neighboring parent cells with the
[Tartu and Saaremaa test](etak-parent-cells.md), including coastline
crossings and peak memory per split. The city cost supports that trial.
National memory, disk use, and boundary behavior remain unmeasured.
