# Finland topographic data inventory

The National Land Survey of Finland (NLS, Maanmittauslaitos) publishes
national topographic vector data under [CC BY 4.0][licence]. Credit the
publisher, dataset and delivery date. The file used for the Helsinki
check is from the [2025 MTK archive][archive].

| Product | What it contains | Access |
|---|---|---|
| [Topographic Database (MTK)][mtk] | Roads, buildings and structures, hydrography, land cover, elevation, names and boundaries. | [MapSite][mapsite] offers map-sheet Shapefile and GML and GeoPackage by municipality or custom area. The [GeoPackage guide][gpkg] lists elevation and other features as separate nationwide downloads. |
| [MTK feature service][features] | Topographic feature collections with their own GeoJSON schemas. | OGC API Features. The [open interface][interface] uses an API key. This run uses the archived files. |
| [National Topographic Database (KMTK)][kmtk] | New feature model for topography. Water, buildings, transport, land cover, elevation and other themes. | NLS lists January 2027 for the production rollout. Treat it as a separate input model. |
| [Geographical names][names] | Named places, names in different languages, and map names. | NLS distributes files and an OGC API Features service. Use this source for names when testing KMTK. |
| [Division into administrative areas][admin] | Administrative polygons, including municipalities, at several scales. | Annual vector editions. Use this source for administrative boundaries when testing KMTK. |
| [Topographic map (vector)][general] | Generalised layers at several map scales. | A source to consider for lower orders. This run uses the detailed MTK. |

MTK includes names and boundaries. NLS documents those as separate
products for KMTK. MTK's projected CRS is ETRS-TM35FIN (EPSG:3067).
The mix input test uses longitude and latitude.

## Helsinki MTK map sheet

The [L4133L Shapefile package][sheet] contains 34 layers and 67,320
records. The South Harbour cut has 3,997 records in 22 layers and
90 distinct numeric `LUOKKA` codes. Counts below refer to the cut
after clipping. Each short layer name omits `_L4133L`; for example,
`l_v` means `l_L4133L_v`. The suffixes `p`, `v`, `s` and `t` are
area, line, symbol point and text point in this package.

| Layer | Sheet records | Cut records | Cut codes (records) |
|---|---:|---:|---|
| `e_p` | 1 | 0 | — |
| `e_t` | 4 | 0 | — |
| `e_v` | 2 | 0 | — |
| `f_s` | 1 | 0 | — |
| `h_p` | 2 | 1 | 84200 (1) |
| `h_t` | 9 | 1 | 84302 (1) |
| `h_v` | 4 | 0 | — |
| `j_s` | 126 | 1 | 22395 (1) |
| `j_v` | 99 | 1 | 22312 (1) |
| `k_s` | 16 | 0 | — |
| `k_t` | 39 | 2 | 52191 (2) |
| `k_v` | 3,286 | 60 | 52100 (60) |
| `l_s` | 444 | 30 | 12200 (15), 14191 (1), 14200 (3), 16124 (1), 16125 (1), 16145 (2), 16146 (4), 16153 (2), 16196 (1) |
| `l_t` | 140 | 8 | 14201 (6), 16503 (2) |
| `l_v` | 18,498 | 1,261 | 12121 (42), 12122 (195), 12131 (422), 12132 (6), 12141 (9), 12151 (1), 12313 (188), 12314 (175), 14111 (8), 14131 (2), 14141 (95), 14142 (112), 16511 (5), 16521 (1) |
| `m_p` | 2,039 | 72 | 32421 (11), 32470 (2), 32900 (35), 33100 (5), 34100 (18), 36211 (1) |
| `m_s` | 606 | 2 | 32713 (1), 34100 (1) |
| `m_t` | 388 | 12 | 32401 (4), 35040 (2), 35070 (4), 36500 (2) |
| `m_v` | 5,041 | 163 | 30100 (10), 30211 (120), 34400 (10), 34800 (1), 35200 (22) |
| `n_p` | 99 | 0 | — |
| `n_s` | 689 | 3 | 38511 (1), 38512 (1), 38513 (1) |
| `n_t` | 121 | 0 | — |
| `n_v` | 240 | 0 | — |
| `o_s` | 223 | 1 | 96001 (1) |
| `r_p` | 15,287 | 673 | 42211 (11), 42212 (254), 42221 (66), 42222 (179), 42241 (4), 42242 (34), 42251 (5), 42252 (3), 42260 (2), 42261 (71), 42262 (32), 42270 (7), 44300 (5) |
| `r_s` | 198 | 22 | 44800 (1), 44900 (20), 45000 (1) |
| `r_t` | 527 | 45 | 42102 (30), 48111 (2), 48120 (13) |
| `r_v` | 18,800 | 1,634 | 42111 (8), 42112 (129), 42120 (1), 42121 (55), 42122 (54), 42141 (3), 42142 (10), 42151 (4), 42160 (2), 42161 (57), 42162 (6), 42170 (7), 42200 (1,275), 44211 (4), 44300 (5), 45111 (11), 45112 (1), 45700 (2) |
| `s_p` | 58 | 0 | — |
| `s_s` | 29 | 1 | 72320 (1) |
| `s_t` | 102 | 0 | — |
| `s_v` | 63 | 0 | — |
| `u_p` | 58 | 2 | 40200 (2) |
| `u_v` | 81 | 2 | 40100 (2) |

Buildings have polygon and line representations. For example,
`42212` is a residential building area with at least three storeys,
while `42112` is the matching building line class. Road centerlines
have road class and `VERSUH` vertical relation. Code `36211` is sea
water. Code `30211` is a generic area edge; a coastline rule would need
to identify the adjacent water. Contours use `52100` and `KORARV`
for height in metres. Names have `TEKSTI`. See the [NLS code guide][codes].

All 3,997 records have `PYSYVAID=0` in this snapshot. This field cannot
identify or join features in this package. A current service or a
different distribution needs its own ID check.

See the [Helsinki input check](../documents/runs/finland-helsinki-input.md)
for the clipping, temporary class choices and EqualTiles results.

[sheet]: https://www.nic.funet.fi/index/geodata/mml/maastotietokanta/2025/shp/L4/L41/L4133L.shp.zip
[codes]: https://www.nic.funet.fi/index/geodata/mml/maastotietokanta/2025/Maastotietokohteet_2023_05.pdf

[licence]: https://www.maanmittauslaitos.fi/en/opendata-licence-cc40
[archive]: https://www.nic.funet.fi/index/geodata/mml/maastotietokanta/2025/
[mtk]: https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/product-descriptions/topographic-database
[mapsite]: https://www.maanmittauslaitos.fi/en/e-services/mapsite
[gpkg]: https://www.maanmittauslaitos.fi/en/geopackage
[features]: https://www.maanmittauslaitos.fi/en/maastotietokannan-kyselypalvelu/tekninen-kuvaus
[interface]: https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/general-information-about-interface-services
[kmtk]: https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/product-descriptions/national-topographic-database
[names]: https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/product-descriptions/geographic-names
[admin]: https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/product-descriptions/division-administrative-areas-vector
[general]: https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/product-descriptions/topographic-map-series-vector
