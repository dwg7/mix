# National ETAK parent edges in nightsky

2026-12-25 · [Issue #127](https://github.com/dwg7/mix/issues/127)

The sample shows visible road-area outlines on tile cuts at zoom 17.
The strongest examples are in Tallinn and Tartu. The same layer draws
a short, less visible stroke in Kuressaare. The sampled building fills,
road centerlines, and shorelines continue across their parent edges.

## Setup

Serve the [national archive](etak-national-a-draft.md) on loopback
with HTTP range requests. Open the mix map at
`4bc68b60222b20afcd25045aa615276953350e43` with
`place=tallinn-etak&style=nightsky&base=0` and a local `.equat` bundle
override. Use the site's MapLibre 5.19.0 and vendored EqualTiles reader.
The base was hidden to isolate ETAK.

For each place, intersect source buildings, road centerlines, and
shorelines with an order-10 parent edge. Center the camera on the
crossing and inspect both zoom 16 (order 14) and zoom 17 (order 15).
Compare the normal map to a second view with the parent edge marked.
The browser loaded the archive by HTTP 206 and rendered all 18 views.
The same source ID was present at each marked location in the rendered
style. Screenshots stayed local.

| Area | Adjacent order-10 parents | Feature | ETAK ID | Camera (lon, lat) |
| --- | --- | --- | ---: | --- |
| Tallinn | 926166 / 926167 | Building | 7745313 | 24.744982, 59.439951 |
| Tallinn | 926166 / 926167 | Road centerline | 5013363 | 24.746759, 59.439097 |
| Tallinn | 926166 / 926167 | Coastline | 3031070 | 24.707801, 59.457808 |
| Tartu | 920433 / 920436 | Building | 724874 | 26.741922, 58.381318 |
| Tartu | 920433 / 920436 | Road centerline | 4686349 | 26.737405, 58.383639 |
| Tartu | 920433 / 920436 | Inland shoreline | 7110964 | 26.703515, 58.401041 |
| Kuressaare, Saaremaa | 751439 / 751461 | Building | 181962 | 22.483539, 58.251351 |
| Kuressaare, Saaremaa | 751439 / 751461 | Road centerline | 4750129 | 22.479183, 58.245024 |
| Kuressaare, Saaremaa | 751439 / 751461 | Coastline | 3031887 | 22.476871, 58.241666 |

In the archive, the named feature was present in both adjacent child
tiles at both orders for each crossing. Building coverage along the
shared edge matched exactly. The nearest road and shoreline endpoints
matched to the integer tile unit. Tartu's sample is an inland shoreline.

## Visible road-area strokes

At zoom 16 the sampled crossings showed no conspicuous seam. At zoom
17 a thin diagonal stroke crosses the road in Tallinn and Tartu.
Kuressaare has a shorter stroke near the selected junction. The
strokes line up with the parent edge, which is also a child tile edge.

In the same camera view, hide only `5-road-component`. The cross-road
strokes disappear and the road centerlines remain continuous. Hiding
only `5-road-edge` leaves the strokes in place. The pixels in the test
crops remained identical when that layer was hidden. The intersected
features were ETAK road-area polygons from `e_501_tee_a`, with IDs
6593308 in Tallinn, 6593477 in Tartu, and 1949787 in Kuressaare. Their
rings have segments on the child tile edge. The style draws those
rings as lines starting at zoom 17.

The screenshots show an outline drawn along the clipped road-area
edge. The road centerline coordinates matched across the edge.
The review covered nine source crossings, and gives no countrywide
visual coverage. Keep publication on hold for hfu's decision about the
zoom-17 road-area outlines. The archive and screenshots remain local.

## ETAK outline filter

[Issue #129](https://github.com/dwg7/mix/issues/129) applies the filter
to the shared nightsky and starlight styles. The road-component layer
excludes only features whose `src_dataset` is `etak`. All other layers
keep their existing filters.

Repeat the local nightsky views above with the old and new styles,
the same archive, and the base off. All nine zoom-16 pairs match
pixel for pixel. At zoom 17, the three road strokes disappear.
Rendered road centerline geometry and properties match in all 18
ETAK pairs. Rendered features in all other layers also match.

As controls, render the existing Sapporo bvmap, Tallinn Overture,
and Helsinki MTK archives at their catalog centers at both zooms.
All six before and after pairs match pixel for pixel. The Sapporo
zoom-17 view still shows all 11 rendered road-component fragments.
The national archive and the review images remain local.
