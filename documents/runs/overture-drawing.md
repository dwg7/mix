# Run record: drawing Overture in the yozora styles

2026-12-18. Issue #14. Input: the pass-2 output of
`documents/runs/overture-transcoding.md`. Method as in
`documents/runs/bvmap-sapporo-drawing.md`: GeoJSON Lines read by
`tools/viewer.html`, MapLibre GL JS 5.19.0, **not EqualTiles**, z16.

```
python3 tools/make_style.py styles
python3 -m http.server 8765        # at the repo root
# http://127.0.0.1:8765/tools/viewer.html?style=nightsky&data=../out/overture-sapporo/yozora.geojsonl&z=16&c=141.3508,43.0687
```

## One change to the styles

Overture is the first source that fills `zone` classes `landcover` and
`settlement`. bvmap never did, so the styles had no layer for them and
those Sapporo features (534 of the output) were not drawn. `tools/make_style.py` now has
two polygon fills, after water, in the order the schema gives
(`water, land, landcover, settlement`). The palettes add one quiet color
each. Nothing else changed. The bvmap drawing has no such classes, so it
is the same as before. The style test (reads only yozora properties) passes.

## Thinning places (a display step)

`place` is 15002 points in Sapporo. Drawn all, the labels cover the
station area. The table gives each place a `rank`. The thinned files keep
`place` features with `rank` >= 0.5 and everything else: 382 places in
Sapporo, 217 in Tallinn. This filter is not in the transcoder; it was
applied to the yozora output only to draw.

| All places | Rank >= 0.5 |
|---|---|
| ![all](img/overture-sapporo-nightsky-z16-all.jpg) | ![thin](img/overture-sapporo-nightsky-z16-thin.jpg) |

## Sapporo, same style, same center

bvmap (left) and Overture (right), nightsky, center 141.3611, 43.0610, z16.
Same center and zoom.

| bvmap | Overture |
|---|---|
| ![bvmap](img/sapporo-side-bvmap-nightsky-z16.jpg) | ![overture](img/sapporo-side-overture-nightsky-z16.jpg) |

Starlight, Sapporo Station, Overture:

![starlight](img/overture-sapporo-starlight-z16-thin.jpg)

## Tallinn Old Town (Overture only)

| nightsky | starlight |
|---|---|
| ![nightsky](img/overture-tallinn-nightsky-z16-thin.jpg) | ![starlight](img/overture-tallinn-starlight-z16-thin.jpg) |

The same styles draw a medieval town with no change: the town wall
(`works`, from `barrier/city_wall` lines) and the tower footprints
(`tower/defensive`) show as structures. The styles contain no country
knowledge.

## What the comparison shows

1. **Footways draw as roads.** Overture has 1597 footways among 2717
   Sapporo lines, all `road` with rank 0.1. The style draws every `road`
   as casing plus fill, so each sidewalk is a double line and the blocks
   look like a grid of ladders. bvmap has no sidewalks. This is a real
   difference between sources, not a bug in one. A style rule on `rank`
   alone (rank below 0.2: one thin line) would fix it without any country
   knowledge, but it also changes how bvmap's narrowest roads draw
   (rank 0.1, width under 3 m). Not changed here. Needs hfu's view: is
   a pedestrian way a `road` with a low rank, or does it need its own
   class?
2. **The label plane is not common content.** bvmap labels are town and
   block names (丁目) and a few facilities. Overture labels are shops,
   clinics and hotels. The 丁目 names exist in Overture only as
   `division_area` (205 neighborhoods), which has no row. So the same
   `label` plane carries different things per source. This is evidence for
   the open question on label commonality: the plane is common, the
   content is not.
3. **Rail and tram.** Overture's tram and subway lines draw as rail,
   dashed, in the same place as bvmap's. Elevated rail comes only from
   whole-line flags (see the transcoding record), so some bridge sections
   are drawn at ground level.
4. **Water differs.** All 38 Overture water features in the Sapporo box
   are drawn (23 polygons, 15 lines), yet the wide river at the lower right
   of the bvmap image has no dark water area in the Overture image. Not
   checked whether this is Overture's coverage or a mapping gap.
5. **Points are carried, not drawn.** 6298 `label` / `symbol` points
   (street lamps, trees, crossings) have no style layer. No new plane was
   needed.

## Not done here

- The same-area comparison with ETAK. It follows the ETAK mapping.
- EqualTiles baking.
