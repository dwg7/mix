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
table counts. The direct baker works on two-dimensional geometry.

Apply the [ETAK mapping](../../mappings/etak.csv). Prepare GeoJSON Lines
with `layer` from `plane`. Keep input positions in geodetic longitude and
latitude so the baker applies the authalic transform once.

Use cosmotiler integration `17ab5257656cc0b5885243e71f86080b8934e008`.
In the local build, project each full input feature once and spill tile
pieces into 16×16 child-tile buckets. An order-10 parent owns one bucket
at order 14 and up to four at order 15. Assign each bucket to a parent
using its face and integer cell coordinates. Encode one parent's
buckets at a time and write one PMTiles part with the full tile
addresses. This keeps the same clipping code as the regional runs.

Use the current equat writer to pack the parts. The parts catalog names
the parent order and each file's face and parent coordinates. The
vector bundle uses MLT, `lat: "authalic"`, `ellipsoid: "WGS84"`, and
extent 4096. It omits `kind`.

The local pilot matched all 5,120 compressed payloads from the earlier
Tartu control and had no metadata warnings. A negative test gave the
equat writer two records for the same address. The writer rejected
them and produced no archive. Equal payloads at different addresses
can still share stored content.
