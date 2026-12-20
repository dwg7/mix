# Helsinki MTK input check

2026-12-20. [Issue #76](https://github.com/dwg7/mix/issues/76).
Source: National Land Survey of Finland, Topographic Database,
March 2025 (CC BY 4.0). The [inventory](../../mappings/finland-inventory.md)
records the products, layer counts, and code definitions.

## Sample

South Harbour and adjoining neighbourhoods, W,S,E,N
`24.933,60.155,24.967,60.172` (about 3.1 km²). Input was the
[L4133L SHP ZIP](https://www.nic.funet.fi/index/geodata/mml/maastotietokanta/2025/shp/L4/L41/L4133L.shp.zip)
from the 2025 MTK archive. The archive listing and DBF metadata
date this map sheet to 2025-03-21. ZIP SHA-256:

```text
00dfe53d7954260b8436c2374a77a3e96c06c91fa4591c860dcd36fb25ec25dd
```

All 34 layers have identical projection definitions for ETRS-TM35FIN.
GDAL 3.13.1 read them as EPSG:3067 after an explicit source CRS
assignment and wrote longitude/latitude GeoJSON. All 3,997 source
geometries selected for the cut were valid, and clipping kept their
geometry families. Contours have `KORARV` values from 2.5 to 30 m;
`KORKEUS` is zero on these contour records.

## Local transcode and bake

A local adapter read each layer name and its `LUOKKA` code. It passed
the cut through the shared mix transcoder with these temporary rules.
The remaining 1,964 records went to the unmapped output.

| Source layer | Selected codes | Drawn as | Features |
|---|---|---|---:|
| `r_L4133L_p` | 42211 42212 42221 42222 42241 42242 42251 42252 42260 42261 42262 42270 | `building/building` | 668 |
| `l_L4133L_v` | 12121 12122 12131 12132 12141 12313 12314 | `transport/road` | 1,037 |
| `l_L4133L_v` | 14111 14131 14141 14142 | `transport/rail` | 217 |
| `m_L4133L_p` | 36211 | `zone/water` | 1 |
| `m_L4133L_p` | 32900 33100 | `zone/landcover` | 40 |
| `k_L4133L_v` | 52100 | `contour/contour` | 60 |
| `m_L4133L_t` | 32401 35040 35070 | `label/text` | 10 |

The test set level to zero and state to surface and used fixed road
and rail ranks. It kept the original attributes, including road
`VERSUH`, contour `KORARV` and label `TEKSTI`, as `src_*`.
The label adapter also copied `TEKSTI` to `name`.

| EqualTiles G order | Cells verified | Largest raw MVT |
|---|---:|---:|
| 14 | 37/37 | 25,536 B |
| 15 | 121/121 | 12,244 B |

All 158 cells passed `verify.mjs`. The face 0 PMTiles archive was
485,737 bytes. In local MapLibre at zoom 16, nightsky and starlight
both drew buildings, roads, rails, water, parks, contours and a
name, `Tähtitorninmäki`. The map drew directly from the archive
using HTTP 206, with NLS attribution visible.

## Input decision

The archived MTK file is suitable for a Helsinki mix prototype.
The test does not establish production mapping rules. Check road
grade separation, shoreline selection, and Finnish and Swedish
name choices before making the full mapping. The sample has one
municipal area but no administrative line in the cut. All
`PYSYVAID` values are zero, so plan cross-sheet matching separately.
The current MTK download and the future KMTK data need their own tests.

## Repeat

Extract the map sheet ZIP into `L4133L/`. Export each layer as below
and add its layer name as `properties._layer`. Intersect each
reprojected geometry with the stated box. The spatial filter alone
retains the full geometry of any overlapping record.

```sh
ogr2ogr -f GeoJSONSeq /vsistdout/ L4133L r_L4133L_p \
  -s_srs EPSG:3067 -spat 24.933 60.155 24.967 60.172 \
  -spat_srs OGC:CRS84 -t_srs OGC:CRS84 \
  -lco COORDINATE_PRECISION=9 -lco RS=NO
```

For the test only, register a `finland-mtk` source key in
`tools/transcode.py` as `(p["_layer"], p["LUOKKA"])` and use the
table above as a local mapping CSV. The road rank was `const:0.4`
and the rail rank was `const:0.5`. Other ranks were `none`.
Set `name` from `src_TEKSTI` for label records. Bake with bvmapet
at commit `7d6fc54`:

```sh
b=path/to/bvmapet
box=24.933,60.155,24.967,60.172
python3 tools/bake_prep.py pilot/yozora.geojsonl > pilot.geojson
node "$b/tools/bake-geojson.mjs" --input pilot.geojson --bbox "$box" \
  --orders 14,15 --out equaltiles \
  --attribution 'National Land Survey of Finland, Topographic Database, March 2025 (CC BY 4.0)'
node "$b/tools/verify.mjs" --dir equaltiles --bbox "$box"
```
