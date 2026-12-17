# Overture topographic inventory

The [2026-12-16.0 data release](https://docs.overturemaps.org/blog/2026/12/16/release-notes/)
uses [schema v2.1.0](https://github.com/OvertureMaps/schema/releases/tag/overture-schema-v2.1.0).
The [release catalog](https://stac.overturemaps.org/2026-12-16.0/catalog.json)
lists six themes and 15 feature types. The table lists 14 types in five themes
that describe the landscape, built features, named places, or transport networks.

| Theme | Type | What the source contains |
| --- | --- | --- |
| `base` | `bathymetry` | Underwater areas at depth thresholds. |
| `base` | `infrastructure` | Features such as bridges, towers, runways, and power lines. |
| `base` | `land` | Land polygons bounded by coastlines. |
| `base` | `land_cover` | Surface cover such as forest, grass, and bare ground. |
| `base` | `land_use` | Areas by use, such as parks and residential areas. |
| `base` | `water` | Ocean and inland water, waterways, and named water features. |
| `buildings` | `building` | Building footprints. |
| `buildings` | `building_part` | Footprints of parts of buildings. |
| `divisions` | `division` | Point records for named divisions, including settlements. |
| `divisions` | `division_area` | Division polygons. |
| `divisions` | `division_boundary` | Division boundary lines. |
| `places` | `place` | Points of interest, including landmarks and facilities. |
| `transportation` | `connector` | Points that connect segments in the transport network. |
| `transportation` | `segment` | Transport lines with subtypes `road`, `rail`, and `water`. |

The sixth theme, `addresses`, publishes `address` points for street addresses.
The release catalog has no feature type for land elevation contours.

Sources:

- [Published theme and type paths](https://docs.overturemaps.org/getting-data/cloud-sources/#theme-and-type-mapping)
- [Base feature types](https://docs.overturemaps.org/guides/base/)
- [Theme definitions](https://docs.overturemaps.org/theme-definitions-table.html)
- [Transport segments and connectors](https://docs.overturemaps.org/guides/transportation/segments-and-connectors/)
