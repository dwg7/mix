# Yoshida A base and places check

Date: 2026-12-21. [Issue #97](https://github.com/dwg7/mix/issues/97).

The [A base catalog](https://huggingface.co/datasets/KenjiYoshida/equaltiles-osm-mlt/resolve/main/index.json)
lists four layers, 31,127,447 tiles and orders 4, 6, 8, 10 and 12.
The [places catalog](https://huggingface.co/datasets/KenjiYoshida/equaltiles-osm-mlt/resolve/main/places/index.json)
lists 825,811 tiles at orders 2, 6 and 10. The two catalogs declare
authalic latitude. Both carry OpenStreetMap data under ODbL. The map
credits Kenji Yoshida and OpenStreetMap contributors and links the
license.

Use the published city A bundles and a 1,000 × 740 viewport. Open
`map.html?place=<place>&lat=authalic&equat=1&bundle=<bundle>`, with the
public bundle URL minus the `.equat` suffix. Change zoom using
`mixMap.jumpTo`, wait for idle, then count `base-places` and
`yozora` sources from `mixMap.queryRenderedFeatures()`.

## Land and sea

Raw A tile checks at five points in Sapporo, Tallinn and Helsinki
found `earth` at orders 4, 6 and 8. No `earth` was present at
orders 10 or 12 in those samples. The A base reads `earth` at a
maximum order of 8 and draws it over an ocean background. Roads and
inland water still use their normal orders. This keeps the shore
visible when a finer base order is selected.

At zoom 12, nightsky returned the `base-earth` layer at Helsinki
(24.941, 60.170) and Tallinn (24.742, 59.436). The corresponding
sea points (24.965, 60.151 and 24.773, 59.458) had no land fill and
showed the ocean background. There were 12 and 7 visible land
fragments and 38 inland-water draws in each view.

The [publisher's catalog of data sets](https://github.com/kenjiyoshidahome2026-bit/equaltiles/blob/main/DATA.md)
also lists buildings, elevation and satellite imagery. The coast in
this map comes from the OpenStreetMap base's own land mask.

## Labels and zoom handoff

All 30 views loaded: three cities, both styles, and zooms 8, 12, 14,
15 and 16. The base used the existing road, rail, land use and water
styles. Land and roads continued under the mix layers after the
handoff. Places labels ended at zoom 15, when the mix style started.

| City | Places draws at zoom 12 | Places draws at zoom 14 | Mix draws at zoom 15 |
| --- | ---: | ---: | ---: |
| Sapporo | 7 | 177 | 4,817 |
| Tallinn | 44 | 12 | 3,134 |
| Helsinki | 59 | 16 | 1,057 |
