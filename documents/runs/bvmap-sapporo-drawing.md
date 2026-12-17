# Run record: drawing the yozora features of central Sapporo

2026-12-18. Input: the output of `documents/runs/bvmap-sapporo-transcoding.md`
(8593 yozora features).

## How it was drawn

- **Not EqualTiles.** No tiles were baked. The viewer reads the
  GeoJSON Lines output directly and MapLibre GL JS 5.19.0 slices it
  in the browser. EqualTiles baking is a separate step, not done here.
- `tools/make_style.py` writes `styles/yozora-nightsky.json` and
  `styles/yozora-starlight.json`. A style reads only `plane`, `class`,
  `rank`, `level`, `state`. It has no bvmap codes. Layer order is the
  plane order of `schema/yozora.md`.
- Palettes are the grays of the bvmap nightsky and starlight styles,
  one color per role.
- Viewer: `tools/viewer.html`, served from the repo root.
  `?style=nightsky|starlight`. Glyphs come from `stars.optgeo.org/font`.

```
python3 tools/make_style.py styles
python3 -m http.server 8765        # at the repo root
# open http://127.0.0.1:8765/tools/viewer.html?style=nightsky
```

## Screenshots (z16, Sapporo Station area)

| nightsky | starlight |
|---|---|
| ![nightsky](img/bvmap-sapporo-nightsky-z16.jpg) | ![starlight](img/bvmap-sapporo-starlight-z16.jpg) |

## What is visible

- Both styles read the same features. Only the palette differs.
- Roads are outlined lines (casing and fill), rail is above road
  (display parameter; `--road-over-rail` flips it).
- Labels are text only. No sprite icons: the symbol part of
  `symbol-text` is not drawn.

## Differences from the bvmap styles

- **Building and transport.** Decided by hfu: `building` is above
  `transport`. Exceptions use the per-feature `level`. The styles
  draw level 0 in plane order, then level 1, then level 2 and above,
  each as transport then building (the order bvmap shows). In this
  area 30 transport features and 102 buildings have level 1 or more,
  so the effect is small.
- **Correction.** An earlier version of this record said the broad band
  at the station was an elevated structure drawn in the wrong order.
  That was wrong. The band is a level 0 building (code 3102, the
  station building). Building above transport hides the tracks under
  it, as bvmap does at level 0. The level rule was not needed for it.
- Road widths come from `rank` (five steps), not from bvmap `vt_width`.
  Widths differ from bvmap by design.
- Zoom ranges are not reproduced, except that road edges and
  components start at z17 and rail tracks at z16.
- Tile-clipped features are drawn piece by piece. Fills of the same
  color hide the seams; thin outlines of clipped buildings may show
  one.

## Not checked

- Only the z16 view of one area. No other zoom: source tiles
  below z16 were not transcoded, and z17 was not viewed.
- No side-by-side pixel comparison with the bvmap styles.
