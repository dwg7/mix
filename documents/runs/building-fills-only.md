# Building fills without outlines

2026-12-20. [Issue #84](https://github.com/dwg7/mix/issues/84).
The shared style generator now draws only building fills for levels
0, 1 and 2 or higher. This removes the separate outline strokes
that drew cell edges across a cut building polygon. The fill colors
and the order of the road, rail and building layers stay the same.

## Nightsky check

Read the public archives and use the proposed styles in the site
page, at the default center of each place, with the base map on.
The viewport was 1100 × 790. Numbers are rendered building fill
records from MapLibre's query. A building can have several tile records.

| Place | Zoom 16 | Zoom 17 |
|---|---:|---:|
| Helsinki MTK | 77 | 13 |
| Tallinn ETAK | 509 | 214 |
| Tallinn Overture | 946 | 366 |
| Sapporo bvmap | 871 | 163 |

Each view had building fills and no building outline layer. The
same rule applies to the generated starlight style.

## Thin lines in the Helsinki view

At zoom 16, center 24.953, 60.1635, the remaining faint diagonal near
screen points (155, 247) and (164, 255) comes from `2-contour-line`,
the MTK contour class (source code 52100). The thin line near
(380, 316) comes from `base-road-minor`, the base map's roads layer.
MapLibre's rendered-feature query found these layers. Hiding each
layer in turn removed its line at the probe. Those layers keep
their current styles in this change.
