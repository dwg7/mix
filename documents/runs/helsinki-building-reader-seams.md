# Helsinki building seams at EqualTiles boundaries

2026-12-20. [Issue #82](https://github.com/dwg7/mix/issues/82).
The public `mtk-helsinki-1` bundle shows thin lines inside building
fills. This run tested whether the bundled reader's `stitchFeatures`
setting is enough to remove them.

## Compare the same view

Use nightsky, center 24.953, 60.1635, and a 1100 × 790 viewport.
Use the public archive and the normal base map. Make a second run
with only `helsinki-mtk.stitchFeatures` set to true in
`docs/places.json`. Query the rendered `6-building-line-L0` features
after idle. Both runs use order 14 at zoom 16 and order 15 at zoom 17.

To measure interior linework, project the polygon ring boundaries
from the render query back to EPSG:3067. Intersect them with the
original MTK building interiors from the
[mapping run](finland-helsinki-mapping.md), after buffering each
footprint inward by 0.75 m. Union the linework before measuring and
trim the camera bounds inward by 0.0002° longitude and 0.00015°
latitude so that screen-edge cuts do not dominate the count.

| Zoom | Interior building linework, off | Interior building linework, on |
|---|---:|---:|
| 16 | 798.2 m | 594.2 m |
| 17 | 116.4 m | 112.8 m |

At zoom 16, one footprint with five courtyards near
24.95083, 60.16523 still contributed 129.0 m of interior linework.
A footprint without holes near 24.94902, 60.16174 still contributed
122.9 m. The reader requires an exact reversed edge between
eligible one-ring fragments. It cannot join every shape in the
sample.

## Result

Keep the current site setting until a fuller fix is tested. A way
to preserve the original outline is to make an outline line from
the source footprint, including courtyard rings, before cell
assignment. Draw the resulting line layer over the tiled fills.
Check that independent segments meet across the cell edge and
that real outline and courtyard edges stay visible.
