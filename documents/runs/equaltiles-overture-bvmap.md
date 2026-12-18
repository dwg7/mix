# Overture and bvmap in EqualTiles

2026-12-19. Issue #23. Builds on #25 (`tools/bake_prep.py`,
`tools/viewer_equaltiles.html`, `documents/runs/etak-tallinn-equaltiles.md`).
Inputs are the yozora outputs of `documents/runs/overture-transcoding.md`
(Tallinn, 15321 features) and `documents/runs/bvmap-sapporo-transcoding.md`
(Sapporo, 8593 features). Bake order and display zoom are separate: the
reader draws Mercator zoom z from bake order z - 2.

## What was added to the prep step

`tools/bake_prep.py` got two options. The yozora file is not changed.

- `--clip W,S,E,N`: cut geometry to the box plus a margin (needs
  `shapely`).
- `--thin PLANE/CLASS=ORDER:MINRANK,...`: write `_orders` by `rank`.

## Results

| | Overture, Tallinn | bvmap, Sapporo |
|---|---:|---:|
| Features in the bake input | 15312 | 8593 |
| Bake orders | 15, 16 | 13, 14, 15 |
| HEALPix face | 0 | 1 |
| Cells (per order) | 79, 259 | 12, 35, 108 |
| Largest raw tile (bytes) | 239732, 151939 | 94475, 32188, 13087 |
| Archive (bytes) | 5534514 | 734106 |
| `verify.mjs` | all checks passed | all checks passed |
| Planes in the bundle | 7 | 9 |

Overture: 15321 features, 9 dropped by the clip (their geometry lies
outside the box). 105 polygons were cut. All 8593 bvmap features were kept. The bvmap input is the output
of one tile block that the box covers.

## Lessons

1. **Clip before baking.** An Overture bbox query returns whole features. The
   Tallinn box brought polygons of 6.6 MB, 4.7 MB and 3.6 MB (a protected
   area, a bay, the ocean). Without the clip the bake ran more than 7
   minutes and was stopped; with it, 7.9 s. Sources that return whole
   features need this step.
2. **Every feature is in every order.** The baker does not generalize.
   Overture in Tallinn is over the 512 KB tile cap at orders 12, 13 and 14
   (2.3 MB, 2.0 MB, 613 KB) and passes from order 15. ETAK passes from 12.
   The first order depends on the density of the source.
3. **`_orders` thins by order.** `place` points got `_orders` from rank
   (rank >= 0.5 in order 15, all in 16): 217 of 3375 in order 15, 3375 in
   order 16. The largest order-15 tile fell from 398 KB to 240 KB. The reader
   honors it: at Mercator z17 (order 15) the places drawn have rank >=
   0.546; at z18 (order 16) down to 0.03. Importance as a function of
   order works as a property of the feature. The rule (what rank, which
   orders) is still a judgment.
4. The null and nested values are removed by `prepare` (from #25).
   Without that, MapLibre fails with `unknown feature value`.

## Same map from tiles as from GeoJSON

Same style, same center and zoom (z16). Gray-level difference between
the GeoJSON drawing and the EqualTiles drawing:

| Pair | Mean difference | Pixels differing by more than 40/255 |
|---|---:|---:|
| Overture, Tallinn, nightsky | 2.1 / 255 | 0.24% |
| bvmap, Sapporo, nightsky | 2.3 / 255 | 0.35% |

The remaining differences are label placement and edge pixels. The
hypothesis (the same styles draw the same map from tiles) held.

| | nightsky | starlight |
|---|---|---|
| Overture, Tallinn | ![](img/overture-tallinn-equaltiles-nightsky-z16.jpg) | ![](img/overture-tallinn-equaltiles-starlight-z16.jpg) |
| bvmap, Sapporo | ![](img/bvmap-sapporo-equaltiles-nightsky-z16.jpg) | ![](img/bvmap-sapporo-equaltiles-starlight-z16.jpg) |

## Repeat the run

First do the setup in `etak-tallinn-equaltiles.md` (baker and reader in
`out/equaltiles-deps`). This run used instead the local bvmapet checkout
(its `tools/bake-geojson.mjs`, `cellassign.mjs`, `mvt-encode.mjs` and
`pmtiles-writer.mjs` are identical to the pinned commit a8d47b7) and the
reader `maplibre-gl-equaltiles` 0.1.0 from its `node_modules`, not the
pinned reader commit. Issue #26 tests the pinned setup. `shapely` is needed.

```sh
b=path/to/bvmapet   # the baker
# Overture, Tallinn (inputs: see overture-transcoding.md)
bbox=24.735,59.432,24.757,59.447
python3 tools/bake_prep.py out/overture-tallinn/yozora.geojsonl --clip $bbox \
  --thin label/symbol-text=15:0.5,16:0 > out/overture-tallinn/yozora-bake.geojson
node $b/tools/bake-geojson.mjs --input out/overture-tallinn/yozora-bake.geojson \
  --bbox $bbox --orders 15,16 --out out/overture-tallinn/equaltiles \
  --name 'Tallinn Old Town Overture' --source-desc 'Overture Maps 2026-12-16.0' \
  --attribution 'Overture Maps Foundation, OpenStreetMap contributors (ODbL), others'
node $b/tools/verify.mjs --dir out/overture-tallinn/equaltiles --bbox $bbox

# bvmap, Sapporo
bbox=141.3445,43.0527,141.3667,43.0690
python3 tools/bake_prep.py out/bvmap-sapporo/yozora.geojsonl --clip $bbox \
  > out/bvmap-sapporo/yozora-bake.geojson
node $b/tools/bake-geojson.mjs --input out/bvmap-sapporo/yozora-bake.geojson \
  --bbox $bbox --orders 13,14,15 --out out/bvmap-sapporo/equaltiles \
  --name 'Sapporo bvmap' --source-desc 'GSI optimal vector tiles bvmap' \
  --attribution 'Geospatial Information Authority of Japan'
node $b/tools/verify.mjs --dir out/bvmap-sapporo/equaltiles --bbox $bbox
```

View with `tools/viewer_equaltiles.html?bundle=../out/<name>/equaltiles&style=nightsky&c=<lon,lat>&z=16`
from a static server that answers HTTP Range.

## Publishing (not done)

Nothing was published. For a site on GitHub Pages with the PMTiles on
Source Cooperative: not tested whether Source Cooperative answers Range
and CORS for a browser; GitHub Pages has a 1 GB site limit, so the
bundles do not belong in `docs/`. The attribution given to the baker
(`--attribution`) is the only licence information in the bundle. Overture
is mostly OpenStreetMap (ODbL), ETAK needs "Map data: Republic of Estonia
Land and Spatial Development Board <year>", bvmap needs the GSI credit.
Terms for redistributing baked tiles are not yet checked. Decide before
publishing.
