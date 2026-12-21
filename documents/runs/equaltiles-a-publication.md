# First mix EqualTiles A publication

Date: 2026-12-21. [Issue #97](https://github.com/dwg7/mix/issues/97).

The four bakes reuse the G runs' uncut GeoJSON bake inputs and
geodetic bounds. For each coordinate and both bounding latitudes,
apply the WGS84 authalic latitude conversion from
[the input tool](../../tools/authalic_bake_input.py). Keep longitude,
feature properties, and any `_orders` unchanged. Then bake to new
cells with [bvmapet at `7d6fc54`](https://github.com/hfu/bvmapet/tree/7d6fc54afac25b29e22bc87d92acc13b92b5af94).
This baker includes the split-polygon fix used for the Snelli Pond
regression. Run its verifier with the converted bounds. Set
`lat: "authalic"` and `ellipsoid: "WGS84"` on the verified bundle's
catalog before packing. Pack with [equat at `c2d9147`](https://github.com/hfu/equat/tree/c2d91473ab4d782f3709385330dd1c043c7de04c)
and check each file with `equat verify --against`.

| Source | G bake input | Geodetic bounds (W,S,E,N) | Orders | G cells | A cells by order | Largest A raw tile |
| --- | --- | --- | --- | ---: | --- | ---: |
| bvmap | [Sapporo v4 bake](bvmap-sapporo-v4-publication.md) | 141.3445,43.0527,141.3667,43.0690 | 13–15 | 155 | 13, 33, 106 | 80,913 B |
| ETAK | [Tallinn WFS bake](etak-tallinn-equaltiles.md) | 24.735,59.432,24.757,59.447 | 12–14 | 39 | 4, 10, 28 | 339,015 B |
| Overture | [Tallinn order-14 release](overture-tallinn-order-14-release.md) | 24.735,59.432,24.757,59.447 | 14–16 | 364 | 28, 80, 260 | 460,097 B |
| MTK | [Helsinki v1 bake](mtk-helsinki-1.md) | 24.933,60.155,24.967,60.172 | 14–15 | 158 | 38, 122 | 23,926 B |

## Public files

All 722 tiles passed the baker and pack checks. The four full public
downloads match the files that were packed locally. Each request for
bytes 0–127 from the GitHub Pages origin returned HTTP 206 and
`Access-Control-Allow-Origin: *`. Uploads used new keys and a
no-overwrite condition.

| File | Bytes | Public SHA-256 |
| --- | ---: | --- |
| [bvmap-sapporo-6.equat](https://data.source.coop/smartmaps/foil4gr1/mix/bvmap-sapporo-6.equat) | 826,787 | `facc7ef518150d5dc8ff1265802fb245ab689231f0f4f4425372136edf2cac54` |
| [etak-tallinn-3.equat](https://data.source.coop/smartmaps/foil4gr1/mix/etak-tallinn-3.equat) | 1,040,566 | `63beff7f8b9fd8bf995c9de08abcb6fb9a4f58d41a0d8d794396572b632549f3` |
| [overture-tallinn-4.equat](https://data.source.coop/smartmaps/foil4gr1/mix/overture-tallinn-4.equat) | 7,376,782 | `504080d614d94f462eb99d843f14b57bf1b31df84a49b452a5879c1977f69ac4` |
| [mtk-helsinki-2.equat](https://data.source.coop/smartmaps/foil4gr1/mix/mtk-helsinki-2.equat) | 506,197 | `21c0b1e9f89ebf25ac03a0e2b153a80ce7dcf4f84931b30e5569c4adfd2842bd` |

## Drawing comparison

Open separate maps in the [Phase 1 reader](https://github.com/dwg7/mix/pull/99).
Use nightsky, a 900 × 640 view, `base=0` and the normal map center.
For A use `lat=authalic&equat=1` and override `bundle` with the
corresponding public URL minus its `.equat` suffix. For G use the
place's existing bundle directory. Count all rendered mix results
after each zoom's idle event, including tile parts.

| Place | G draws at zooms 16 / 17 / 18 | A draws at zooms 16 / 17 / 18 | G–A building overlap at zoom 17 |
| --- | --- | --- | ---: |
| Sapporo, bvmap | 1,008 / 418 / 169 | 1,015 / 418 / 170 | 99.45% |
| Tallinn, ETAK | 930 / 298 / 113 | 936 / 300 / 121 | 99.57% |
| Tallinn, Overture | 1,539 / 559 / 274 | 1,565 / 564 / 279 | 99.70% |
| Helsinki, MTK | 277 / 123 / 71 | 279 / 120 / 79 | 99.81% |

For the building comparison, clip the rendered footprints to a 280 × 200 m
rectangle at each center and divide the intersection of the two footprint
unions by their union. Median centroid distances for matching source IDs
were 0.03 m for 115 ETAK buildings, 0.02 m for 196 Overture buildings,
and 0.01 m for seven MTK buildings. The bvmap features in the sample
have no stable building ID.
