# OpenMapTiles mapping review

Date: 2026-12-21. Issue: dwg7/mix#70. Table: `mappings/openmaptiles.csv`.
Run on `slate` with the Tallinn box of `planet.pmtiles`, the same input as
`planet-a-buildings.md`. All rows stay `provisional`.

## What changed

Rows follow what the other mapping tables already do (ETAK, Overture).

| Source | Now | Why |
|---|---|---|
| `transportation` `pier` (line, area) | `works/structure` | ETAK maps piers and jetties there |
| `transportation` `bridge` (area) | `works/structure`, level 1, `bridge` | ETAK bridge areas; level 1 is a judgment |
| `transportation` `path` (area: pedestrian, platform, steps) | `transport/road-component` 0.1 | ETAK road areas and squares |
| `*_construction`, `raceway` (line) | `transport/road`, rank of the class | `src_code` keeps "construction" |
| `aeroway` runway, taxiway (line) | `transport/road` 0.5, 0.3 | |
| `aeroway` runway, apron (area) | `transport/road-component` 0.1 | |
| `aerodrome_label` | `label/symbol-text` 0.5 | Overture airport symbols |
| `water_name` | `label/text` 0.4 | |
| `mountain_peak` peak, volcano, saddle | `contour/elevation-value` | elevation values and survey points; none in the Tallinn box |
| `place` | rank from `class` (country 1.0 ... hamlet 0.3) | was no rank |
| `boundary` | rank from `admin_level` (2: 1.0 ... 8: 0.4) | was 0.6 for all |
| `transportation` lines | `level` from `layer` (not below 0) | was 0 |

`tools/transcode.py` got three rules: `omt-place`, `omt-boundary` and
`omt-layer`. Tests in `tests/test_omt.py`.

## Result (Tallinn, source zoom 14)

| | Before | After |
|---|---|---|
| Features read | 303 289 | 303 289 |
| Mapped | 245 620 | 246 869 |
| Not mapped | 57 669 | 56 420 |
| New plane `works` | 0 | 591 |

Order 12 largest raw tile 504 789 B (limit 524 288 B). `verify.mjs` passes.

## Decisions by hfu, 2026-12-21, and what was done

| Layer | Decision | Done |
|---|---|---|
| `housenumber` (48 906) | Start at order 13 or 14 | `label/text` rank 0.05, only at orders 13 and 14 (`authalic_bake_input.py --layer-orders housenumber=13,14`) |
| `transportation_name` (7 173) | Line labels go into `label`; do the style | `label/text` on lines, only at orders 13 and 14 (at order 12 they overfill: 531 651 B). Style layer `9-label-text-line`, `symbol-placement: line`, from zoom 14 |
| `ferry` (105) | A ferry class in `transport` | `transport/ferry` added to `schema/yozora.md`; dashed line in both styles |
| `aeroway` gate, helipad, aerodrome | Decide the classes | aerodrome area `zone/settlement`; gate and helipad point `label/symbol`; helipad area `transport/road-component` |
| `mountain_peak` cliff, ridge | Decide the class | They are lines, not points: `contour/landform-line` |

Also mapped: `water_name` lines (`label/text`), `transportation_name` points.
Both styles: points of `label/text` below rank 0.1 (addresses) are drawn small
from zoom 17; the other text points as before.

Orders 13 and 14 carry all layers (the reader draws one order at a time), cut
finer from the zoom-14 source, so a bundle of orders 8-14 is 3.5 times larger
than one of orders 8-12 (22.9 MB against 6.5 MB for the Tallinn box).

## Decision on orders (hfu, 2026-12-21): option 2

Orders 13 and 14 each carry every layer, cut finer from the zoom-14 source
(the reader draws one order at a time). In the Tallinn box the bundle is
6.6 MB for orders 8-12, 15.7 MB with order 14 added, 22.5 MB with 13 and 14.
hfu chose to stop at order 12. So `housenumber` and `transportation_name`
(rows kept in the table, limited to orders 13 and 14) are **not baked**: run
the bake with pairs up to order 12 only. They come back if orders above 12 are
published later.

## Result (Tallinn, orders 8-14; measured before that decision)

| Order | Tiles | Largest raw tile |
|---|---|---|
| 12 | 191 | 505 346 B (limit 524 288) |
| 13 | 665 | 244 645 B |
| 14 | 2 507 | 87 541 B |

`verify.mjs` passes. Not mapped at zoom 14: 8 of 303 289 (park names,
`aerialway`). Pictures in the browser (starlight style, Tallinn): road names
run along the roads, address numbers show at zoom 18, ferry routes are
dashed, piers are drawn as works.

## Still open

- Order 12 has little room (505 KB of 524 KB). Dense cities will exceed it;
  the planet run needs a size budget per order (what moves to 13).
- Ranks and the new classes are judgments, not checked by a second source.
- The names `name:xx` are only kept as `src_*`.
- Orders below 8 were not looked at.
- Not checked: how the maplibre reader draws `symbol-placement: line` labels
  from EqualTiles tiles (the picture used the GeoJSON viewer).
