# Wellington LINZ pilot

2026-12-27 · [Issue #156](https://github.com/dwg7/mix/issues/156) · Local trial

The Wellington waterfront sample fits the existing yozora classes.
The archive opens in ecu by itself and over `osm-world-1`. The
drawing uses pilot defaults for the address-road data.

## Input and mapping

The WGS84 seed box is `174.773,-41.293,174.785,-41.283`. Running
`bake_town.mjs plan` at order 14 gives the whole-cell envelope
`174.767761,-41.296366,174.789734,-41.277775`. Query an envelope
padded by 0.003° and clip the response to a 0.002° pad. The bake
retains the 16 order-14 cells intersecting the seed box and their
order-15 children.

Read the following public ArcGIS layer endpoints with `inSR=4326`,
`outSR=4326`, and an envelope intersection. Get the object IDs
first and compare each response against the requested IDs. The
building responses used batches of 75.

| Layer endpoint | Fetched | Kept after clip |
| --- | ---: | ---: |
| [LINZ building outlines](https://services.arcgis.com/xdsHIIxuCWByZiCB/ArcGIS/rest/services/LINZ_NZ_Building_Outlines/FeatureServer/0) | 4,854 | 4,012 |
| [LINZ address roads](https://services.arcgis.com/xdsHIIxuCWByZiCB/ArcGIS/rest/services/LINZ_NZ_Addresses_Roads/FeatureServer/0) | 308 | 269 |
| [LINZ NZGB names](https://services.arcgis.com/xdsHIIxuCWByZiCB/ArcGIS/rest/services/LINZ_NZ_Place_Names/FeatureServer/0) | 14 | 12 |
| [NIWA mirror of LINZ coastal land](https://services3.arcgis.com/fp1tibNcN9mbExhG/ArcGIS/rest/services/NZ_Coastlines_and_Islands_Polygons_Topo_1_50k/FeatureServer/0) | 1 | 1 |

Of the 14 names, one was outside the clip and one was marked
`Unofficial Replaced`. The coastal source is the North Island polygon.
The mirror reports its data edit as April 2022. The source date should
be checked against the current LINZ coastline before using it in a
production bake.

Clip the land to the padded envelope. Make sea from the envelope
less land. Derive the coastline from the source boundary before
clipping so the envelope edge cannot become a shoreline. Apply
[linz.csv](../../mappings/linz.csv) with a local adapter that supplies
the input layer, preserves source attributes, and copies the road
and Gazetteer names to `name`. All 4,296 mapped input features,
including the two derived features, matched a row. No schema change
was needed. Road ranks and vertical states are trial defaults for
address lines. See [mapping notes](../../mappings/linz.md).

## Bake and checks

Run `bake_prep.py --authalic` and `bake_town.mjs bake` for orders
14 and 15 with bvmapet `21e4f54` and equat `e81e920`. The local
archive has MLT in EqualTiles A on WGS84, bounds and source credit.
It is 147,028 bytes, SHA-256
`4698d97008c657a23c00220a0e8f0576515e3ee24143da712cfd24266b0e131a`.

| Order | Tiles | Ground coverage in ecu | Largest raw tile |
| --- | ---: | ---: | ---: |
| 14 | 16 | 16/16 | 21,372 B |
| 15 | 64 | 64/64 | 8,381 B |

All cells are on face 9. `equat verify --against` and `equat check`
passed. The only cut point without an exact match was one tile unit
off. ecu `7f12040` decoded and tested all 80 cells with its 16 × 16
ground test.

In the local ecu stack over `osm-world-1`, the waterfront shows
buildings, roads, the coast, and names including Whairepo Lagoon.
At 1:2,600, all 19 visible cells came from the Wellington archive.
At 1:4,800, the town supplied 16 of the 17 visible cells and the
world supplied the other. At 1:6,500, ecu selects order 13, below
the town archive's minimum, and the view uses the coarser world
alone. The scale step is visible. No archive or screenshot was
uploaded.
