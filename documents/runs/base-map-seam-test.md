# Base map and a mix bundle in one map: seam test

Date: 2026-12-20. Issue: dwg7/mix#52. Page: `tools/viewer_seam_test.html`
(serve the repository root over HTTP with Range support, then open
`/tools/viewer_seam_test.html?mode=switch&z=14.9`).

Setup: MapLibre GL JS 5.19.0, reader 0.1.0 (`docs/vendor/equaltiles`), nightsky
style for the mix layers, ETAK Tallinn bundle from Source Cooperative, base map
`osm-world-base-mlt` from `tiles.equaltiles.org`. The base map is drawn with a
five-layer test style (earth, landuse, water, roads by kind); it is not a
proposal for the final style. Counts are `queryRenderedFeatures` after the
tiles settled, in a pane of about 1200 x 900 px. Modes: `base` (base map
only), `mix`, `overlap` (both at every zoom), `switch` (base map below zoom 15,
mix bundle from zoom 15).

## Results

| Check | Result |
|---|---|
| Two EqualTiles bundles in one map | Works with two `Protocol` instances registered under different schemes: `new Protocol({scheme: 'eqbase', ...})`. The second needs its own `scheme`; without it the base map loads its `index.json` and no tiles. |
| Base map alone, zoom 14 (order 12) | 650 road features drawn; credit "OpenStreetMap, © OpenStreetMap contributors, ODbL" shown |
| Overlap at zoom 16 | base 126, ETAK 1648; the ETAK count equals the single-bundle count, so the second source costs the first nothing |
| Switch, zoom 14.9 | base 271, mix 0 |
| Switch, zoom 15.1 | base 0, mix 3926; no empty tiles in either view |
| Credit in switch mode | Each source's credit is shown only while its layers are drawn: OSM below 15, ETAK from 15 |
| Alignment | At zoom 16 the base roads lie along the ETAK roads (thin lines beside them); the measured offset is in `base-map-latitude-and-seam.md` (median 0.1 m) |
| Switch outside the mix bundle's coverage, zoom 15.5 at 24.83, 59.43 | **Nothing is drawn** (base 0, mix 0) |
| Base map alone, zoom 17.5 at the same place | Drawn, enlarged from order 12: 4 road features in view, sparse but present |

## What this means for the proposal

1. The seam at order 12 | 13 (zoom 14 | 15) works technically.
2. A mix bundle covers a small area. Below zoom 15 the base map is the only
   source; at zoom 15 and above a plain switch leaves a blank outside the
   bundle. The base map therefore has to stay underneath above zoom 15, enlarged
   from order 12.
3. Under the mix layers the base map shows as thin lines beside the mix roads
   (overlap mode). Whether to mute it above zoom 15, for example by an opacity
   ramp, is not tested.
4. The change at zoom 15 is large: the base map has roads and water only, the mix
   bundle adds buildings, zones and labels. Whether a cross-fade over zoom 14.5 to
   15.5 helps is not tested.

## Not tested

- Starlight style, a phone-sized window, Overture and bvmap with the base map.
- Thinned Overture at orders 13 and 14.
- The face 1 overlay (Sapporo).
