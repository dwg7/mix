# EqualTiles A default check

Date: 2026-12-21. [Issue #97](https://github.com/dwg7/mix/issues/97).

Serve `docs/` and open each normal map link with no cut or bundle
override. In Chromium at 900 × 640, inspect Network and query the
rendered sources after each zoom's idle event. The city file must
return HTTP 206 on its `.equat` URL. Base geometry and city tiles
must use A on that page.

| Place | Default file | Mix results at zoom 16 | Mix results at zoom 17 |
| --- | --- | ---: | ---: |
| Sapporo, bvmap | `bvmap-sapporo-6.equat` | 1,015 | 418 |
| Tallinn, ETAK | `etak-tallinn-3.equat` | 936 | 300 |
| Tallinn, Overture | `overture-tallinn-4.equat` | 1,565 | 564 |
| Helsinki, MTK | `mtk-helsinki-2.equat` | 279 | 120 |

Both the roads and the land mask drew at zooms 14.9 and 15.1 in all
four maps. Mix layers and the place labels changed at the handoff.

| Place | A base road draws at 14.9 / 15.1 | A land draws at 14.9 / 15.1 | Mix draws at 14.9 / 15.1 |
| --- | --- | --- | --- |
| Sapporo, bvmap | 125 / 314 | 2 / 6 | 0 / 3,424 |
| Tallinn, ETAK | 250 / 251 | 2 / 6 | 0 / 2,431 |
| Tallinn, Overture | 250 / 251 | 2 / 6 | 0 / 4,822 |
| Helsinki, MTK | 276 / 223 | 4 / 6 | 0 / 669 |

The EqualTiles button switched all four views to their original G
directories at zoom 15.1. Each fetched its catalog (200) and a face
range (206). Switching back fetched the A file (206) and kept the
camera. G remained the cut of both embedded maps in the Tallinn
order-15 comparison.
Both comparison styles loaded at the same center and zoom 17.
Panning the ETAK frame moved Overture to the same center and zoom 17.3.
