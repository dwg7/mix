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
