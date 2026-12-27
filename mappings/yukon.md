# GeoYukon mapping (Whitehorse pilot)

[yukon.csv](yukon.csv) uses official Yukon building footprints and
City of Whitehorse NG911 data distributed by GeoYukon. Use the
[Open Government Licence – Yukon](https://yukon.ca/en/your-government/open-government/open-government-licence-yukon)
and credit the Government of Yukon and the City of Whitehorse.

- [Building footprints](https://open.yukon.ca/en/data/building-footprints)
  give the building geometry.
- [Road centre lines](https://mapservices.gov.yk.ca/arcgis/rest/services/GeoYukon/GY_EmergencyManagement/MapServer/29)
  have a `ROADCLASS`. Use it for a trial rank, and keep the original
  code. Use the street name parts for `name` where present. The pilot
  uses level 0 and surface state for every road.
- [Water polygons](https://mapservices.gov.yk.ca/arcgis/rest/services/GeoYukon/GY_EmergencyManagement/MapServer/35)
  give the Yukon River and other water areas. Form land from the
  clip window less their union.
- [Hydrology lines](https://mapservices.gov.yk.ca/arcgis/rest/services/GeoYukon/GY_EmergencyManagement/MapServer/36)
  give the river and stream network. Draw only portions outside the
  mapped water areas, where a line is needed to show a narrow stream.

The source IDs and source fields stay in the mapped intermediate.
The compact archive keeps the display fields.
