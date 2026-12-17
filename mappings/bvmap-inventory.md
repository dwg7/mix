# bvmap source inventory

Source [`bvmap-nightsky.json`](https://github.com/hfu/stars/blob/f8412337d9f6d0b8a7e7b99540d111fc7c8c6a76/styles/bvmap-nightsky.json), with vector source `bvmap`.

The style has 123 layers. 122 use the `bvmap` source and one is the background.
It references 24 source layers and 285 distinct source-layer/code pairs
(282 distinct numeric codes across all source layers).

The code lists count distinct integer literals tested by `==` or `in`,
or used as input labels in `match`, on `vt_code` in filter, paint,
and layout expressions. The filter column counts style layers whose
filter tests `vt_code`. A dash means the style names no code for that
source layer. These counts describe the style. Tile features were not sampled.

| Source layer | Style layers | `vt_code` filters | Codes | `vt_code` values |
| --- | ---: | ---: | ---: | --- |
| `AdmArea` | 1 | 0 | 0 | — |
| `AdmBdry` | 5 | 5 | 3 | 1211, 1212, 1221 |
| `Anno` | 9 | 9 | 202 | [See list](#anno-codes) |
| `BldA` | 10 | 0 | 5 | 3101, 3102, 3103, 3111, 3112 |
| `Cntr` | 2 | 1 | 2 | 7352, 7353 |
| `Cstline` | 2 | 2 | 2 | 5101, 5103 |
| `Isbt` | 2 | 1 | 1 | 7372 |
| `PwrTrnsmL` | 2 | 0 | 0 | — |
| `RailCL` | 43 | 0 | 0 | — |
| `RailTrCL` | 2 | 2 | 23 | 2801, 2802, 2803, 2804, 2806, 2811, 2812, 2813, 2814, 2816, 2821, 2823, 2826, 2831, 2832, 2833, 2834, 2836, 2841, 2843, 2846, 2888, 2899 |
| `RdCL` | 24 | 22 | 14 | 2703, 2704, 2711, 2712, 2713, 2714, 2721, 2722, 2723, 2724, 2731, 2732, 2733, 2734 |
| `RdCompt` | 2 | 2 | 2 | 2401, 2411 |
| `RdEdg` | 1 | 0 | 2 | 2203, 2243 |
| `RvrCL` | 3 | 3 | 3 | 5302, 5321, 5322 |
| `SpcfArea` | 1 | 0 | 0 | — |
| `StrctArea` | 2 | 0 | 2 | 4301, 4302 |
| `StrctLine` | 1 | 0 | 2 | 4201, 4202 |
| `TpgphArea` | 1 | 0 | 3 | 7401, 7402, 7403 |
| `TpgphLine` | 1 | 0 | 3 | 7509, 7571, 7572 |
| `WA` | 1 | 0 | 6 | 5201, 5202, 5203, 5211, 5212, 5290 |
| `WL` | 2 | 1 | 2 | 5203, 5233 |
| `WRltLine` | 3 | 0 | 0 | — |
| `WStrA` | 1 | 0 | 2 | 5401, 5411 |
| `WStrL` | 1 | 0 | 6 | 5501, 5511, 5514, 5515, 5521, 5532 |
| **Total** | **122** | **48** | **285** | |

## Anno codes

```text
110, 120, 130, 140, 150, 210, 212, 220, 311, 312, 313, 314, 315, 316, 321, 322,
323, 331, 332, 333, 334, 341, 342, 343, 344, 345, 346, 347, 348, 351, 352, 353,
361, 411, 412, 413, 421, 422, 423, 431, 432, 441, 511, 521, 522, 523, 531, 532,
533, 534, 611, 612, 613, 614, 615, 621, 623, 631, 632, 633, 634, 641, 642, 651,
652, 653, 654, 661, 662, 671, 672, 673, 681, 710, 720, 730, 800, 810, 820, 822,
830, 831, 832, 833, 840, 841, 842, 843, 850, 860, 870, 880, 881, 882, 883, 884,
885, 886, 887, 888, 889, 890, 899, 999, 1301, 1302, 1303, 1401, 1402, 1403,
2901, 2902, 2903, 2904, 2941, 2942, 2943, 2944, 2945, 3200, 3201, 3202, 3203,
3204, 3205, 3206, 3211, 3212, 3213, 3214, 3215, 3216, 3217, 3218, 3221, 3231,
3232, 3241, 3242, 3243, 3244, 3261, 4101, 4102, 4103, 4104, 4105, 5801, 6301,
6311, 6312, 6313, 6314, 6321, 6322, 6323, 6324, 6325, 6326, 6327, 6331, 6332,
6341, 6342, 6351, 6361, 6362, 6367, 6368, 6371, 6373, 6375, 6376, 6381, 7101,
7102, 7103, 7104, 7105, 7106, 7107, 7108, 7111, 7121, 7122, 7131, 7188, 7201,
7202, 7211, 7212, 7221, 7288, 7299, 7352, 7372, 7601, 7621, 7701, 7711, 8103,
8105
```

## Koicha variant

The design notes cite [`bvmap-koicha-nightsky.json`](https://github.com/hfu/stars/blob/425c356112a26d479be569055286b37a1f0e4624/styles/bvmap-koicha-nightsky.json).
It has 125 style layers and references the same 24 source layers.

- `Cntr` uses 3 style layers in Koicha and 2 in nightsky.
- `RdCL` uses 25 style layers in Koicha and 24 in nightsky.

Both styles name the same 285 source-layer/code pairs.
