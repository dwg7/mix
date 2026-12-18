# Muroran 2023 urban planning base map

Muroran City publishes the 2023 edition as a public
[ArcGIS feature service](https://www.arcgis.com/sharing/rest/content/items/36b69285608a40d7a83da8c919b57c8d?f=pjson).
The [data catalog](https://www.harp.lg.jp/opendata/dataset/2039.html)
and service item give the
[Public Data License 1.0](https://www.digital.go.jp/resources/open_data/public_data_license_v1.0).

Layer 0 (`都市計画現況図R05`) is a polyline layer in EPSG:3857.
It has a nullable integer classification field `コード` without a coded
value domain. `Layer` gives the CAD layer. Other drawing fields include
`Level_`, `Color`, `Linetype`, and `LineWt`.
The service can return GeoJSON in EPSG:4326 and limits feature responses
to 2,000 records.

## Road and water codes

The labels below come from the
[national DM code list](https://www.mlit.go.jp/plateaudocument01-01/Contents/%E3%82%B3%E3%83%BC%E3%83%89%E3%83%AA%E3%82%B9%E3%83%88/Common_dmCode.html)
and the GSI standards for [road edges](https://www.gsi.go.jp/common/000268589.pdf#page=38)
and [water edges and structures](https://www.gsi.go.jp/common/000259076.pdf#page=157).
Counts and CAD layers come from the Muroran service.

| Code | Meaning | All records | Study box |
| --- | --- | ---: | ---: |
| 2101 | Road edge (street block line) | 8,554 | 650 |
| 2103 | Footpath | 20,508 | 1,614 |
| 2106 | Garden path | 80,229 | 6,059 |
| 2109 | Road under construction | 20 | 20 |
| 2203 | Road bridge | 2,062 | 111 |
| 2213 | Sidewalk | 111,233 | 9,915 |
| 5101 | Water edge | 686 | 28 |
| 5102 | Single-line river | 9,563 | 103 |
| 5105 | Lake or pond (DM label) | 412 | 20 |
| 5106 | Coastline in the large-scale DM code list | 0 | 0 |
| 5202 | Steel or concrete pier | 202 | 85 |
| 5203 | Wood pier | 36 | 1 |

In the study box, 646 records of code `2101` use `画層3` and four use
`画層62`. All `5101` records there use `画層28`, which also holds
the other water codes `5102` and `5105`. The DM definition of
`5101` includes sea, river and lake margins at 1:2,500 and 1:5,000.
The code and CAD layer alone do not distinguish those margins in this sample.

See the [same-area line comparison](../documents/runs/muroran-2023-bvmap.md).

## Full code counts

Queried on 2026-12-19 JST. The study box is
`140.958,42.309,140.988,42.327` (west, south, east, north in EPSG:4326).
For each extent, the service grouped by `コード` and counted `OBJECTID`.
The total also matched a separate count request. A box count includes
any feature that intersects the box, before clipping its lines.

The whole service has 125 numeric codes and 1,974,982 records.
The study box has 88 numeric codes and 145,975 records.
Both totals include records with a null code.

| Code | All records | Study box |
| --- | ---: | ---: |
| Null | 87,140 | 6,245 |
| 1103 | 3,940 | 0 |
| 1106 | 13,902 | 1,499 |
| 2101 | 8,554 | 650 |
| 2103 | 20,508 | 1,614 |
| 2106 | 80,229 | 6,059 |
| 2109 | 20 | 20 |
| 2203 | 2,062 | 111 |
| 2205 | 42 | 0 |
| 2211 | 23 | 13 |
| 2213 | 111,233 | 9,915 |
| 2214 | 15,424 | 2,006 |
| 2215 | 53 | 0 |
| 2219 | 40 | 2 |
| 2226 | 292 | 28 |
| 2228 | 92 | 0 |
| 2238 | 14,625 | 1,326 |
| 2401 | 36 | 0 |
| 2411 | 4 | 0 |
| 2419 | 13 | 0 |
| 2424 | 20 | 1 |
| 3401 | 63 | 0 |
| 3402 | 50 | 28 |
| 3509 | 10 | 0 |
| 3515 | 56 | 8 |
| 3516 | 54 | 12 |
| 3521 | 112 | 32 |
| 3522 | 8 | 0 |
| 3523 | 48 | 16 |
| 3525 | 28 | 0 |
| 3526 | 48 | 32 |
| 3530 | 120 | 80 |
| 3532 | 220 | 20 |
| 3534 | 32 | 6 |
| 3545 | 528 | 64 |
| 3548 | 900 | 60 |
| 3550 | 30 | 0 |
| 3556 | 260 | 40 |
| 3560 | 220 | 30 |
| 4201 | 1,824 | 144 |
| 4202 | 352 | 92 |
| 4203 | 44 | 4 |
| 4204 | 164 | 20 |
| 4205 | 1,010 | 120 |
| 4207 | 586 | 120 |
| 4219 | 531 | 43 |
| 4222 | 18 | 0 |
| 4228 | 474 | 28 |
| 4231 | 692 | 12 |
| 4234 | 1,181 | 52 |
| 4235 | 1,464 | 69 |
| 4236 | 432 | 56 |
| 4241 | 44 | 0 |
| 4243 | 392 | 210 |
| 4261 | 72 | 0 |
| 4262 | 56,460 | 695 |
| 4265 | 4,174 | 76 |
| 5101 | 686 | 28 |
| 5102 | 9,563 | 103 |
| 5105 | 412 | 20 |
| 5202 | 202 | 85 |
| 5203 | 36 | 1 |
| 5222 | 21 | 0 |
| 5226 | 3 | 0 |
| 5227 | 528 | 4 |
| 5228 | 75 | 0 |
| 5232 | 15,354 | 829 |
| 5235 | 90 | 0 |
| 5237 | 34 | 0 |
| 5239 | 50 | 15 |
| 5241 | 3,382 | 76 |
| 6101 | 264,947 | 20,577 |
| 6110 | 342,163 | 33,522 |
| 6130 | 109,477 | 7,858 |
| 6140 | 7,823 | 217 |
| 6201 | 12,379 | 1,262 |
| 6212 | 2,562 | 684 |
| 6214 | 340 | 50 |
| 6216 | 4,970 | 502 |
| 6217 | 3,150 | 90 |
| 6301 | 249,791 | 7,918 |
| 6302 | 985 | 4 |
| 6311 | 344 | 0 |
| 6313 | 2,266 | 60 |
| 6319 | 44 | 0 |
| 6321 | 118 | 0 |
| 6322 | 4,950 | 0 |
| 6323 | 5,064 | 474 |
| 6331 | 56,416 | 3,172 |
| 6332 | 7,562 | 48 |
| 6333 | 72 | 0 |
| 6334 | 37,722 | 2,082 |
| 6336 | 14,454 | 144 |
| 6340 | 450 | 24 |
| 7101 | 16,981 | 1,248 |
| 7102 | 44,293 | 4,517 |
| 7103 | 4,440 | 208 |
| 7105 | 25 | 0 |
| 7106 | 1,298 | 5 |
| 7107 | 21 | 0 |
| 7201 | 20,435 | 3,374 |
| 7211 | 126,567 | 7,813 |
| 7212 | 21,681 | 1,025 |
| 7213 | 356 | 0 |
| 7301 | 434 | 25 |
| 7302 | 98 | 0 |
| 7308 | 14 | 0 |
| 7311 | 209 | 36 |
| 7312 | 45,970 | 3,098 |
| 8110 | 621 | 0 |
| 8111 | 45 | 0 |
| 8115 | 13,420 | 1,580 |
| 8121 | 8,413 | 979 |
| 8122 | 141 | 0 |
| 8123 | 1,320 | 88 |
| 8124 | 614 | 0 |
| 8125 | 4,477 | 150 |
| 8126 | 161 | 0 |
| 8131 | 50,422 | 8,127 |
| 8142 | 577 | 0 |
| 8151 | 4,488 | 159 |
| 8152 | 1,868 | 257 |
| 8162 | 13,342 | 1,501 |
| 8171 | 180 | 0 |
| 8181 | 1,797 | 150 |
| 8199 | 836 | 128 |
