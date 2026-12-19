# Tallinn reader stitching and the Snelli Pond line

Issue #62. Both panels in the Tallinn comparison opt into the
bundled reader's `stitchFeatures` option. The published order-15
bundles, style layers and regular map settings stay as configured.

## Visible effect

The browser used the Pages origin, the PR's HTML and the published
Tallinn bundles. Both panels rendered with stitching on and off at
the same center, style and zoom. Requests for tiles returned HTTP 206.
The grid control was used in a separate diagnostic view.

| Starlight at zoom 17 | What changed |
| --- | --- |
| Old Town | Many diagonal lines across buildings and other areas disappear in both views. Rendered building fragments drop from 292 to 260 in ETAK and from 416 to 374 in Overture. |
| Snelli Pond | Some cut lines disappear. One long diagonal remains visible in ETAK. |
| Harbour | Some diagonal lines disappear in both views. The shore and the main mapped outlines remain. |

![Old Town before reader stitching](img/tallinn-reader-stitching-before.png)

![Old Town with reader stitching enabled](img/tallinn-reader-stitching-after.png)

## Trace the remaining Snelli Pond line

At `24.7363198,59.4378123`, the visible stroke comes from
`5-road-component`, source layer `e_501_tee_a`, ETAK ID `9302974`.
The source road-area polygon and its clipped bake input are valid.
Neither covers the probe point. The pond's ETAK ID is `1980744`.
Hiding only the road-area feature in a temporary browser probe
makes the line disappear at that point.

Decoding the upstream PR's output Mercator tile `17/74542/38469`
shows that pond fragments have exactly reversed shared edges
`[704,617] ↔ [1211,1096]`. Stitching joins those fragments.
The road-area fragment still has overlapping outward and return
edges in the same ring, from `[44,-5]` towards `[4160,3878]`
and from `[4077,3799]` back to `[44,-5]`.

Reading the [public ETAK PMTiles](https://data.source.coop/smartmaps/foil4gr1/mix/etak-tallinn-compare-1/order15/face0.pmtiles)
directly shows the defect before reader reprojection. In face 0,
cell `15/17427/26953`, the road ring goes from `[4096,0]` to
`[4096,4096]`, then back to `[4096,506]`. The overlapping span is
3,590 tile units on the cell edge. The ring is self-intersecting.
Re-running the pinned baker's cell assignment for the road feature
reproduces that archived ring, up to the closing vertex.

The [baker's ring clipper](https://github.com/hfu/bvmapet/blob/a8d47b71b8b4b9d154395d689752805f6a41c119/tools/cellassign.mjs#L66-L88)
emits one walk for each input ring even when clipping splits a
concave polygon or a polygon with holes. The walk can trace the
cell edge in both directions. An independent polygon intersection
in face coordinates gives a valid polygon for `15/17427/26953`
and separate polygons in nearby cells. The duplicated edge becomes
a visible road outline after projection.

![Snelli Pond after reader stitching; the road-area edge still crosses the pond](img/tallinn-reader-stitching-snelli.png)

## Where to fix it

[The reader PR](https://github.com/yuiseki/maplibre-gl-equaltiles/pull/3)
cancels exact, oppositely directed edges between eligible features.
It skips pairs of edges from the same feature. The visible Snelli
stroke is a retrace inside one invalid ring. There is no second
feature edge for the patch to cancel. The corresponding fix belongs
first in the baker: clip complete polygons with holes against the
cell, emit separate valid components, and preserve area. A
reader-side repair for existing archives would need its own tests
for invalid rings, holes and near-collinear edges after rounding.

### Reproduce the distinction

1. Decode `getZxy(15, 17427, 26953)` from the public archive. In
   layer `transport`, select `src_etak_id = 9302974`. Read its native
   ring in tile coordinates and check for the reversed overlap.
2. Use reader PR commit `1b7fa58` with `stitchFeatures` off and on.
   Ask `Protocol.tile` for `equaltiles://<ETAK bundle>/17/74542/38469`.
   Decode `zone` for ID `1980744` and `transport` for ID `9302974`.
3. At zoom 17, open the comparison's Snelli Pond preset in starlight.
   In the ETAK frame, query rendered features at the probe above.
   Water is stitched across the cell. The residual stroke matches
   the road-component outline.

Display data: Republic of Estonia Land and Spatial Development Board
(ETAK), Overture Maps Foundation and OpenStreetMap contributors.
