# Reader pinned to upstream f78f77f

Issue #91. 2026-12-20.

The vendored file was a local build that matched none of the upstream
commits tried. It is now the build of `f78f77f`, which reads `lat` and
`ellipsoid` per bundle. Two clean builds gave the same sha256
(`docs/vendor/equaltiles/README.md`). Upstream tests: 203 passed.
Size: 371 KB before, 405 KB after.

## Published places, same as before

Rendered features at zoom 16, default centre, local site. The old
reader was counted from a copy of `origin/main`.

| Place | mix features | base features | old = new |
| --- | --- | --- | --- |
| Tallinn ETAK | 1177 | 126 | yes |
| Tallinn Overture | 2032 | 126 | yes |
| Sapporo bvmap | 1435 | 123 | yes |
| Helsinki MTK (stitch on) | 344 | 78 | yes |

No console errors. The grid and `compare.html` draw.

## Authalic bundle

Tried in a temporary copy with the G-only guard removed, not in this
change. The Tallinn `A-draft` bundle from planet.pmtiles (with `lat`
added) has roads a median 7 m from the ETAK roads (G bundle). Different
sources, so this is a check of placement, not of accuracy.

## Not usable yet: the new authalic base map

`equaltiles-osm-mlt` has every second order only (`levels.step: 2`:
4, 6, 8, 10, 12). This reader does not read `levels`. In Tallinn and
Tokyo, Mercator zooms 5 to 14 gave empty tiles whenever the chosen
order was 5, 7, 9 or 11. The site does not use this base map.

## Unchanged

The site still refuses anything but G. Upstream has open issues on
`stitchFeatures` (#5, #6, #7), which Helsinki and `compare.html` use.
