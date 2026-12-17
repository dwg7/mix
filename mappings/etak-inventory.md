# ETAK source inventory

Source: the Estonian Topographic Database (ETAK) core WFS from Maa- ja
Ruumiamet (Estonian Land and Spatial Development Board). The
[WFS 2.0.0 capabilities](https://gsavalik.envir.ee/geoserver/etak/ows?service=WFS&version=2.0.0&request=GetCapabilities)
on 2026-12-18 listed 39 feature types. All advertise EPSG:3301 as the
default CRS. The layer descriptions list 17 area, 14 line, and 8 point
types. These are layer counts.

[DescribeFeatureType](https://gsavalik.envir.ee/geoserver/etak/ows?service=WFS&version=2.0.0&request=DescribeFeatureType)
declares a generic GML geometry type for all 39 layers. The geometry
column below follows the layer descriptions. Of the 39 layers, 34
declare both `tyyp` (an integer type code) and `tyyp_tekst` (its text).

| WFS feature type | Geometry | What the source contains |
| --- | --- | --- |
| `etak:e_101_kivi_p` | Point | Boulders and groups of stones |
| `etak:e_102_nolv_j` | Line | Slopes, natural cliffs, and quarry edges |
| `etak:e_103_pinnavorm_j` | Line | Ditches, embankments, and waterfalls |
| `etak:e_103_pinnavorm_p` | Point | Pits, mounds, caves, rough terrain, and rapids |
| `etak:e_201_meri_a` | Area | Sea |
| `etak:e_202_seisuveekogu_a` | Area | Lakes, reservoirs, ponds, and other standing water |
| `etak:e_202_seisuveekogu_p` | Point | Springs |
| `etak:e_203_vooluveekogu_a` | Area | Watercourses wider than 8 m |
| `etak:e_203_vooluveekogu_j` | Line | Rivers, canals, streams, and ditches |
| `etak:e_204_kaldajoon_j` | Line | Shorelines |
| `etak:e_205_hudrotehniline_rajatis_j` | Line | Piers, dams, and boat jetties |
| `etak:e_206_truup_j` | Line | Culverts |
| `etak:e_301_muu_kolvik_a` | Area | Green space and wasteland |
| `etak:e_301_muu_kolvik_ka` | Area | Cemeteries, ports, airfields, landfills, sports complexes, and quarries |
| `etak:e_301_muu_kolvik_p` | Point | Individual graves and monuments |
| `etak:e_302_ou_a` | Area | Private and industrial yards |
| `etak:e_303_haritav_maa_a` | Area | Fields and horticultural land |
| `etak:e_304_lage_a` | Area | Open land, including grassland, sand, and shingle |
| `etak:e_305_puittaimestik_a` | Area | Forest and scrub |
| `etak:e_305_puittaimestik_j` | Line | Rows of trees or shrubs |
| `etak:e_305_puittaimestik_p` | Point | Sparse trees, groves, and individual trees or shrubs |
| `etak:e_306_margala_a` | Area | Wetlands, including fens and bogs |
| `etak:e_306_margala_ka` | Area | Reed beds |
| `etak:e_307_turbavali_a` | Area | Peat extraction fields, including abandoned ones |
| `etak:e_401_hoone_ka` | Area | Buildings, foundations, ruins, and buildings under construction |
| `etak:e_402_korgrajatis_p` | Point | Tall structures such as chimneys, masts, and towers |
| `etak:e_403_muu_rajatis_ka` | Area | Greenhouses, shelters, and other structures |
| `etak:e_403_muu_rajatis_p` | Point | Other structures under 18 m high |
| `etak:e_404_maaalune_hoone_ka` | Area | Underground structures such as cellars and garages |
| `etak:e_405_piire_j` | Line | Fences and walls |
| `etak:e_501_tee_a` | Area | Road areas and open squares |
| `etak:e_501_tee_j` | Line | Roads and streets |
| `etak:e_502_roobastee_j` | Line | Railways |
| `etak:e_503_siht_j` | Line | Forest cutlines |
| `etak:e_505_liikluskorralduslik_rajatis_j` | Line | Crossings, road barriers, footbridges, and tunnels |
| `etak:e_505_liikluskorralduslik_rajatis_ka` | Area | Bridges and viaducts |
| `etak:e_601_elektriliin_j` | Line | Power lines of 1 kV and above |
| `etak:e_602_tehnopaigaldis_p` | Point | Transformers, wind turbines, and tanks |
| `etak:e_603_torujuhe_j` | Line | Above-ground pipelines |

## Separate sources

This ETAK WFS has no dedicated administrative boundary or place-name
layer. Some ETAK features carry names. For example, the schemas for
standing-water areas and road lines both declare `nimetus`.

- **Administrative boundaries.** The separate [Administrative and Settlement Division WFS](https://teenus-ogc-ms.geoportaal.ee/ows/ajakohane-haldusjaotus?service=wfs&version=2.0.0&request=GetCapabilities)
  publishes `ms:ehak_piir` for administrative and settlement boundaries,
  `ms:riigipiir` for the state border, and `ms:merepiir` for the sea boundary.
  See the [service metadata](https://metadata.geoportaal.ee/geonetwork/srv/api/records/80339e73-3b67-4996-ad6f-b406df460424).
- **Place names.** The [National Place Names Register (KNR)](https://maaruum.ee/en/maps-geodata-and-addresses/addresses-and-place-names/place-names)
  holds official, unofficial, and former names. Its public AKS search has
  a CSV export for query results. See the [export instructions](https://maaruum.ee/en/node/872/chapter/158).
