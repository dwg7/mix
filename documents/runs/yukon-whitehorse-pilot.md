# Whitehorse GeoYukon pilot

2026-12-27 · [Issue #160](https://github.com/dwg7/mix/issues/160) · Local trial

A small part of Whitehorse fits the existing yozora classes. The
nightsky view shows the Yukon River, roads and buildings together.
The [mapping](../../mappings/yukon.md) uses Yukon and City of
Whitehorse sources throughout.

## Inputs

Use the live ArcGIS REST layer URLs in the mapping notes. The
WGS84 seed box is `-135.063,60.709,-135.034,60.731`.
`bake_town.mjs plan` at order 14 gives the whole-cell envelope
`-135.070741,60.703485,-135.026512,60.735880`. Query it with a
0.003° pad. Fetch intersecting object IDs and request the features
as WGS84 GeoJSON in ID batches of 250. Returned IDs matched all
requested IDs. Use the current service layer names to check order
numbers, which have changed since some catalog entries were written.

| Layer | Fetched | Kept |
| --- | ---: | ---: |
| Building footprints | 2,210 | 1,711 |
| NG911 road centre lines | 1,527 | 1,407 |
| NG911 water polygons | 26 | 24 |
| NG911 hydrology lines | 14 | 6 |

Drop Z, repair invalid shapes, and clip to the whole-cell envelope
with a 0.002° pad. Draw hydrology lines where they are outside the
water polygons. Add land from the clip window less the water union.
Apply the table through a local adapter that passes the layer and
road class to `transcode.py`. All 3,149 mapped features, including
one derived land feature, matched a row. All roads use level 0
and surface state in this trial. The trial does not verify bridges.

## Archive and map

Run `bake_prep.py --authalic` and `bake_town.mjs bake` for
orders 14 and 15 with bvmapet `21e4f54` and equat `e81e920`.
The A, WGS84, MLT archive on face 2 is 178,531 bytes. SHA-256:
`c17553572460e9b7808810e42a54848fa5c83a601f46a7dda1d43605f0ad9b35`.

| Order | Tiles | Ground coverage in ecu | Largest raw tile |
| --- | ---: | ---: | ---: |
| 14 | 43 | 43/43 | 19,536 B |
| 15 | 172 | 172/172 | 7,882 B |

`equat verify --against` and `equat check` passed. Of 4,922 cut
points, 4,918 matched exactly, two were one unit off, and two had
no match. The ecu `7f12040` ground test checked the 16 × 16 grid
of every stored cell.

Open the archive with the mix map at `-135.043,60.719`,
`base=0`, and nightsky. Zoom 16 reads order 14 and zoom 17 reads
order 15. Both show building fill, road lines, and the Yukon
River bank defined by the water fill. The archive stayed local.
