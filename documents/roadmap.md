# mix review and roadmap

Proposal for hfu, 2026-12-19. Review base e762215. The existing
[plan](plan.md) sets the direction. This proposal adds release checks and
open-data candidates.

**Read this first (2026-12-27).** The review below describes main on 2026-12-19, and
several of its gaps are closed. The table of candidate countries is still in use.
Finland is done as a first town (Helsinki). The next work is now the world map and the
towns, in [tile-production.md](tile-production.md); a new country comes after that,
or when hfu asks for it.

## Review of main

| Step | Evidence on main | Gap to close |
| --- | --- | --- |
| Extract | bvmap, Overture, and ETAK have source adapters and small runs. | Record the release, area, expected input parts, failed requests, and counts. Stop if the input is incomplete. |
| Transcode | Three mapping tables and one shared transcoder report explicit, pattern, and unmapped results. | Keep a small input fixture for each source. Compare source coverage and codes before comparing styles. |
| Bake and verify | The [Tallinn ETAK run](runs/etak-tallinn-equaltiles.md) verified 39 cells and kept all 3561 source IDs at orders 12 to 14. | Verify by source and by order. Report clip and thinning losses, target cell coverage, largest raw tile, elapsed time, and peak memory. |
| Draw and deliver | Shared nightsky and starlight styles and a local Range-capable viewer exist. | Check readable maps at several zooms. A release needs archive Range and CORS checks, attribution, and a link from the published viewer. |
| Routine checks | 14 unit tests and the link check for 30 Markdown files passed at the review base. | Run offline fixtures and style checks on PRs. Keep live input and rendering checks repeatable in run records. |

### Findings

- **High: an Overture run can pass incomplete input downstream.**
  In an isolated test, a failed STAC item lookup was silently skipped.
  A failed DuckDB export returned normally and reported the row count
  from an older output file. Fail on unreadable catalog items and export
  errors. Write replacements only after successful export. See
  [the extractor](../tools/overture_extract.py).
- **High for larger areas: the ETAK WFS extractor makes one request per
  layer.** The provider sets a 5000-feature limit. The wider Tallinn
  check hit that limit on two layers. A larger WFS run needs paging and
  a count check. Use the official file extract for a national input.
  [Extractor](../tools/etak_extract.py) ·
  [WFS measurement](runs/etak-tallinn-source.md) ·
  [Official ETAK downloads](https://geoportaal.maaruum.ee/eng/spatial-data/estonian-topographic-database/download-topographic-data-p618.html)
- **Scale needs a separate bake check.** The prep tool builds a full
  FeatureCollection in memory. The current baker reads that collection
  in one pass and holds the encoded tiles before writing the archives.
  Measure a larger regional cut before choosing the national bake
  layout. Test cells at partition and face edges. [Prep tool](../tools/bake_prep.py) ·
  [Pinned baker](https://github.com/hfu/bvmapet/blob/a8d47b71b8b4b9d154395d689752805f6a41c119/tools/bake-geojson.mjs)

## Where to expand

For each candidate, record an official publisher, a stable product
version, a downloadable feature sample, and terms that cover reuse and
redistribution of the derived tiles. A public viewer is only a lead.
Use one small area and one comparison question for each first run.

| Candidate | Public source and status | First check |
| --- | --- | --- |
| **Muroran, Hokkaido** | The city publishes its 2023 urban planning base map as a public Feature Service. Its item states PDL 1.0. A query returned a polyline record. The layer exposes a classification code. [Hokkaido catalog](https://www.harp.lg.jp/opendata/dataset/2039.html) · [Publisher item](https://www.arcgis.com/sharing/rest/content/items/36b69285608a40d7a83da8c919b57c8d?f=pjson) | Inventory line codes in a town and port cut. Compare road edges and waterfront with bvmap. Look for polygon sources before testing building fills. The [older layer-by-layer edition](https://www.harp.lg.jp/opendata/dataset/1933/resource/6906/content.html) is another lead. |
| **Finland** | NLS Topographic Database has municipality or area GeoPackages, an EPSG:3067 source CRS, and CC BY 4.0 terms. NLS plans the KMTK production rollout for January 2027. KMTK lists place names and administrative boundaries as separate sources. [MTK product](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/product-descriptions/topographic-database) · [GeoPackage download guide](https://www.maanmittauslaitos.fi/en/geopackage) · [KMTK product](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/product-descriptions/national-topographic-database) | Pick one Helsinki coastal cut. Record exactly which product and release was used. Inventory roads, buildings, water, and contours. Test names and boundaries only with the documented source for the chosen product. |
| **Poland** | GUGiK BDOT10k is free for any purpose. District GeoPackages are available. BDOO is a separate vector product of major features. [BDOT10k](https://www.geoportal.gov.pl/en/data/topographic-objects-database-bdot10k/) · [Downloads and formats](https://www.gov.pl/web/gugik/nowe-formaty-bdot10k-do-pobierania-w-serwisie-wwwgeoportalgovpl) · [BDOO](https://www.geoportal.gov.pl/en/data/database-of-general-geographic-objects-bdoo/) | Try a single district, then compare detailed and generalised products on the same area. |
| **Czechia** | ČÚZK publishes ZABAGED vectors under CC BY 4.0, including GeoPackage by ATOM. [Product](https://geoportal.cuzk.gov.cz/Default.aspx?head_tab=sekce-02-gp&lng=EN&menu=24&mode=TextMeta&side=zabaged&text=dSady_zabaged) · [GeoPackage feed metadata](https://geoportal.cuzk.cz/Default.aspx?lng=EN&metadataID=CZ-CUZK-ATOM-ZABAGED-GPKG&metadataXSL=full&mode=TextMeta&side=WFS.ATOM_OSTATNI) | Compare its topographic codes and contour coverage with the Polish or Finnish pilot. |
| **Netherlands** | Kadaster TOP10NL is CC BY. TOPNL also offers coarser source products. PDOK BGT offers finer object data with bbox queries. [TOPNL](https://www.kadaster.nl/zakelijk/producten/geo-informatie/topnl) · [BGT feature API](https://www.pdok.nl/ogc-apis/-/article/basisregistratie-grootschalige-topografie-bgt-) | Use one canal or port area to compare line and area representation. Check terms and edition for each product used. |
| **Denmark** | GeoDanmark base data is CC BY 4.0 and has vector extracts through Dataforsyningen. [Extracts](https://www.geodanmark.dk/home/vejledninger/geodk-2/) · [Licence](https://www.geodanmark.dk/home/vejledninger/vilkaar-for-data-anvendelse/) | Test roads, building polygons, and shoreline in one coastal area. |
| **Norway** | Kartverket N50 Kartdata is CC BY 4.0. The mainland catalog also lists coarser national products. [N50 metadata](https://kartkatalog.geonorge.no/no/metadata/ea192681-d039-42ec-b1bc-f3ce04c189ac) · [Mainland products](https://kartverket.no/en/api-and-data/kartgrunnlag-fastlands-norge) | Use a fjord and the nearby settlement to test coastline, contours, and high-latitude tile density. |
| **Great Britain** | OS OpenMap Local has GeoPackage and other vector downloads under the Open Government Licence. Its scope is Great Britain. Northern Ireland needs separate source checks. [OS open products](https://www.ordnancesurvey.co.uk/products/open-data) · [OpenMap Local formats](https://docs.os.uk/os-downloads/products/maps-and-imagery-portfolio/os-openmap-local/os-openmap-local-overview) | Test buildings and surface water in one tile. Check OS Open Roads separately if needed. |
| **Hungary** | Lechner reports free nationwide transport and hydrography data, plus selected boundaries and elevation products. Terms for the exact extracts and a building source still need checking. [2026 release notice](https://lechnerkozpont.hu/cikk/tovabb-nyilik-a-lechner-teradatvagyona-ujabb-adatok-erhetok-el-dijmentesen) · [Transport dataset](https://data.lechnerkozpont.hu/adatkor/kozlekedesi-halozatok-adatbazis) · [Hydrography dataset](https://data.lechnerkozpont.hu/adatkor/vizrajzi-adatbazis) | Read the transport and water product terms before choosing a combined pilot. |
| **Alaska** | Anchorage municipality had 287155 residents in the 2025 Census estimate and offers municipal GIS downloads. USGS provides National Map data, including Alaska elevation and hydrography products. [Census](https://www.census.gov/quickfacts/fact/table/anchoragemunicipalityalaska/PST045223) · [Anchorage GIS](https://www.muni.org/departments/public_works_infrastructure/geographic_data_and_information_center/index.php) · [USGS Alaska Mapping Initiative](https://www.usgs.gov/ngp-user-engagement-office/alaska-mapping-initiative) | Pair an Anchorage cut with a sparsely settled coastal or inland area. Verify road and building coverage and terms for both. |
| **Mongolia** | The official open-data catalog lists aimag and capital boundaries and a district-level JSON dataset under CC0. The geoportal describes WFS and vector downloads for open layers. [Open-data catalog](https://opendata.gov.mn/data) · [Geoportal access](https://www.nsdi.gov.mn/service-page/24) | Start with the boundary sample. Check specific downloads and reuse terms for roads, buildings, and water before proposing a full source. |
| **Uzbekistan** | The government has an open-data portal and lists a public national GIS for cadastral information. A reusable official topographic vector extract is still unverified. [Open data portal](https://egov.uz/en/projects/open-data) · [National GIS](https://dgov.uz/uz/solution/detail/52/) | Verify a vector export and terms for a relevant layer such as roads or water. |
| **Kazakhstan** | The official NSDI Geoportal and the national spatial data fund offer catalog leads. A reusable topographic vector extract is still unverified. [NSDI Geoportal](https://map.gov.kz/) · [Official map product overview](https://www.gov.kz/org/maidd/activities/1358?lang=ru&parentId=132) | Check what can be downloaded and the reuse conditions for one product. |
| **Belarus** | A national geoportal is documented. A reusable topographic vector extract is still unverified. [Official property committee](https://t.me/s/gki_bel?before=1546) · [UNECE data-access review](https://unece.org/sites/default/files/2021-03/Belarus%20Country%20Maturity%20Report%20EN.pdf) | Keep it on the source watch list until a publisher offers a suitable extract with clear terms. |

Asahikawa has a [1:2500 PDF series](https://www.city.asahikawa.hokkaido.jp/700/735/747/751/d079131.html)
for reference. Keep Switzerland, Austria, and Germany outside this
candidate round.

## Proposed sequence (2026-12-20)

Updated 2026-12-20, after the whole-repository review and hfu's
decisions of the same day. The baseline work is done: the
independent runs of [#23](https://github.com/dwg7/mix/issues/23) and
[#26](https://github.com/dwg7/mix/issues/26), the Muroran inventory
([#31](https://github.com/dwg7/mix/issues/31),
[#33](https://github.com/dwg7/mix/issues/33)), the three-source
bake, the Source Cooperative publication, and the site with the
small-scale base map.

1. **Finland first.** The next international pilot is Finland.
   hfu approved starting it on 2026-12-20. Whoever starts opens a
   claim issue first, records exactly which MTK or KMTK product
   and release is used, and takes one Helsinki coastal cut.
   Poland or Czechia is a useful next comparison. Keep coverage
   separate by source so that missing geography and missing
   mapping stay visible.
2. **Close the small-scale follow-ups.** Bake Overture from
   order 13 with thinning
   ([#58](https://github.com/dwg7/mix/issues/58)). Write the
   latitude cut into bundle metadata as `latitude: "authalic"`,
   without waiting for the EqualTiles spec to define A, and
   rebake and republish the bundles under new names
   ([#59](https://github.com/dwg7/mix/issues/59); hfu gave the go
   on 2026-12-20). Decide on a cross-fade at zoom 15 after
   looking at the live site
   ([#60](https://github.com/dwg7/mix/issues/60); low priority).
3. **Test regional and overview delivery.** Use one dense area, one
   sparse area, and one coastal area. Compare the received features,
   decoded tiles, and screenshots at fixed views. Treat bake-order
   selection, the reader's order choice, and style visibility as three
   decisions. For a coarse bake, test retaining major road and water
   networks and reducing minor objects or label density. Keep full
   detail at the finest order being tested. Compare feature counts by
   plane and order, raw tile p95 and maximum, bytes transferred, time
   to first map, and readability.
4. **Make a release only after the gates pass.** Record each source's
   version, licence and attribution alongside the bundle. Confirm that
   the host serves HTTP Range and that the published viewer can read it.
   Keep the large-area ETAK bake with its owner and use its results to
   decide whether the same delivery approach scales.

hfu can use the pilot results to choose the next source and approve
any new schema or display rules.
