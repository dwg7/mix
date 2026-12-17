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

- **Building and transport.** yozora draws all `building` above all
  `transport`. bvmap draws roads and rails of a higher `level` above
  buildings of a lower one. In the screenshots, the elevated station
  structure shows as a broad band over the street grid instead of
  carrying the tracks above it. This is the open question in
  `schema/yozora.md` (Open 3), seen on real data.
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
