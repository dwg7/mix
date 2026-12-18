# Base map: latitude cut and the seam order

Date: 2026-12-19. Issue: dwg7/mix#52. Script: `tools/check_base_map_latitude.mjs`.
Everything is read-only (HTTP Range) against
`https://tiles.equaltiles.org/osm-world-base-mlt` and our Overture bundle on
Source Cooperative.

## Base map facts (from its `index.json`)

- Bundle made 2026-12-05. Orders 4 to 12, extent 4096, MLT.
- Layers: `earth`, `landuse`, `water`, `roads`, `places`. No buildings, boundaries
  or contours. Road kinds in the Tallinn tile: major_road 41, minor_road 133, path 33,
  rail 3.
- 33.4 GB, 40.9 million tiles, 12 faces. The host answers Range with 206 and
  `access-control-allow-origin: *`.
- Source and credit: OpenStreetMap, ODbL.
- A `places` layer exists, but the tiles read at orders 6 to 12 around Tallinn and
  Sapporo held no place points. It was not used for the check.

## 1. Which cut is the base map

Tile: face 0, order 12, ix 2178, iy 3368 (the G cell of Tallinn Old Town; the
tile holds 210 roads). The 16 x 16 order-16 children of it were read from our
Overture bundle (78 of 256 have data; 1341 road lines).

| Base tile decoded as | Road vertices (inside covered children) | Median distance to nearest Overture road | Within 15 m |
|---|---|---|---|
| G, geodetic | 4682 | 0.1 m | 95% |
| A, authalic, then back to geodetic | 4682 | 11677 m | 0% |

Result: the base map is cut by geodetic latitude (G). It is also true that the two
sources agree to 0.1 m in the median, which is expected if Overture's roads come
from OpenStreetMap; that was not checked. Only Tallinn (face 0) was measured.

The authalic conversion is the standard closed form on WGS84 (e² =
0.00669437999014), written for this check and not compared with another
implementation.

## 2. Which order is read at which zoom

`chooseOrder(z, lat, minOrder, maxOrder)` of reader 0.1.0 at Tallinn (59.44°N) and
Sapporo (43.06°N) gives the same orders:

| Mercator zoom | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 and up |
|---|---|---|---|---|---|---|---|---|
| order (unclamped) | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13, 14, ... |

The base map stops at order 12, so it serves zoom 14 and below, and at zoom 15 and
above the reader would draw its order-12 tiles enlarged. Our bundles clamp to their
own range: ETAK 12 to 14, bvmap 13 to 15, Overture 15 to 16.

## 3. What each side holds at the seam

- Base map, order 12, Tallinn tile: 34904 bytes as read, roads and water only.
- ETAK, order 12: 4 tiles, median 213545 bytes raw, none over the 512 KB cap.
- bvmap, order 13: 12 tiles, median 34834 bytes raw.
- Overture, order 15: median 107973 bytes raw. At orders 12, 13 and 14 it is over
  the cap (2.3 MB, 2.0 MB and 613 KB; `equaltiles-overture-bvmap.md`).
- Both sides are G, so one base order-12 tile is the parent of four order-13 tiles
  of ours. No reprojection is needed.

## Not measured

- Two bundles drawn in one map (base map and a mix bundle together).
- Overture at orders 13 and 14 after thinning with `_orders`.
- The look of the seam at zoom 14 to 15.
- The overlay check on face 1 (Sapporo).
