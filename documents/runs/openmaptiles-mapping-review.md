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

## Not mapped, and why: for hfu to decide

| Layer | Features (z14) | Problem |
|---|---|---|
| `housenumber` | 48 906 | Mapped as `label/text` they push the largest order-12 tile to 559 871 B, over the limit (524 288 B). Needs a size budget or a separate bundle. |
| `transportation_name` | 7 173 | Line labels that repeat the road geometry. yozora labels are points; a line label needs a plane rule and style support. |
| `transportation` `ferry` | 105 | No ferry class in `transport`. |
| `aeroway` gate, helipad, aerodrome | 32 | No decision on class. |
| `mountain_peak` cliff, ridge | 186 | Landform points; no class. |
| `transportation` `aerialway` | 2 | `works/utility` is for power lines. |

## Not checked

The ranks are judgments, not tested in a style. No picture was made. Low
source zooms (orders below 8) were not looked at. The names `name:xx` are
still only kept as `src_*`.
