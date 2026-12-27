# Brest harbor IGN BD TOPO pilot

2026-12-27 · [Issue #158](https://github.com/dwg7/mix/issues/158)

Buildings, roads and the high-water shoreline fit the existing yozora
classes. The local nightsky map draws Pont de Recouvrance above
Boulevard de la Marine, as indicated by BD TOPO.

## Input

Query the [Géoplateforme WFS](https://data.geopf.fr/wfs) with WFS 2.0.0
and the `BDTOPO_V3:` prefix. Use GeoJSON, `srsName=EPSG:4326`, and
`bbox=-4.510870,48.369567,-4.471512,48.403055,EPSG:4326`.
Sort by `cleabs` and request pages of 750. Unique IDs matched the
reported feature count for each layer. This was a live extract on
2026-12-27 UTC.

| Layer | Fetched | Kept |
| --- | ---: | ---: |
| `batiment` | 10,647 | 9,690 |
| `troncon_de_route` | 3,228 | 2,974 |
| `limite_terre_mer` | 24 | 8 high-water lines |
| `surface_hydrographique` | 16 | 9 permanent water polygons |
| `commune` | 1 | 1 land-side reference |

The WGS84 seed box is `-4.505,48.376,-4.478,48.394`. Use
`bake_town.mjs plan` at order 14. Its returned envelope is
`-4.507870,48.372567,-4.474512,48.400055`. Clip to that envelope
padded by 0.002°. Drop Z. Make invalid shapes valid before clipping
and retain only the original geometry dimension.

Node the high-water lines and the clip boundary together and polygonize.
This gives six polygons that cover the clip envelope. Mark a polygon
as land if more than half its area overlaps the Brest commune. The
rest is sea. The shared land–sea edge follows the high-water lines
inside the envelope. Subtract the permanent inland water from land.
Use the source high-water lines for the drawn coastline.

Apply the [pilot mapping](../../mappings/ign-bdtopo.md) through
`transcode.py` using a local adapter that passes the layer and
the signed road level group to the table. Copy the left road name,
or the right if it is missing, to `name`. The 12,683 inputs
include two derived ground features. All matched. Of the roads,
2,956 are at grade, 14 are raised and 4 are below grade.

## Bake and render

Run `bake_prep.py --authalic` and `bake_town.mjs bake` for
orders 14 and 15 with bvmapet `21e4f54` and equat `e81e920`.
The result is EqualTiles A, WGS84, MLT, on face 3.
It is 523,221 bytes, SHA-256
`b00f0a888410d91fd2a3078a193eb1a8d8413d5ba810b855bbd584812c4faf16`.

| Order | Tiles | Cells with full ground in ecu | Largest raw tile |
| --- | ---: | ---: | ---: |
| 14 | 39 | 39/39 | 42,050 B |
| 15 | 156 | 155/156 | 13,876 B |

`equat verify --against` and `equat check` passed. Of 5,334
cut points, 5,328 matched exactly, five were one tile unit off
and one had no match. The ecu `7f12040` 16 × 16 ground test
missed one sample in face 3, order 15, ix 31338, iy 5602.
The point at `-4.498013167,48.387074547` is covered by land
before baking and lies about 4 mm from the source high-water
line. The gap appears after baking. Its exact clipping or
rounding step was not isolated.

Use the mix map with the local archive, `base=0`, and the
committed nightsky style. Zooms 16 and 17 read order 14.
A close view at zoom 18.5 reads order 15. Buildings, the
water fill and the coastline render with the road network.
At `-4.494791662,48.384456229`, the top rendered road is
Pont de Recouvrance (IGN `TRONROUT0000000301369033`,
level 1). Boulevard de la Marine (`TRONROUT0000000023833341`,
level 0) is below it. Both orders showed this result.
Moving the level-1 road layers below the level-0 layers in
the browser reversed the order at the same pixel.

The bundle was served locally over HTTP Range (206).
Map data credit is © IGN, BD TOPO, Licence Ouverte 2.0.
