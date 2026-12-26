# The four towns as light MLT

2026-12-26. [Issue #131](https://github.com/dwg7/mix/issues/131). The four
town bundles of the site, baked again so that
[ecu](https://github.com/dwg7/ecu) opens them without any conversion and so
that they lie on a world map without gaps. Nothing is uploaded yet.

## What is new

- **MLT**, not MVT.
- **Light.** The tiles keep `plane`, `class`, `rank`, `level`, `state`,
  `name` and `src_dataset`. The styles read nothing else (a test checks it).
  `src_dataset` is there for the rule of #129 that hides the road areas of
  ETAK only; it costs about 1 %. All `src_*` stay in `yozora.geojsonl`.
- **Credit and bounds** are in the file. Before, the credit was empty and
  the bounds were the whole world.
- **Ground.** ETAK and MTK have no land areas. `tools/add_land.py` makes one:
  the box less the sea (`e_201_meri_a`; `m_p` 36211). Its `src_layer` is
  `mix-land`, because no source holds it.
- **Whole cells.** The source is read, and every order is baked, out to the
  edge of the coarsest cells that meet the old box.

## Result

| Town | Orders | Tiles, before → after | File, before → after | Same tiles only | Largest raw tile |
|---|---|---|---|---:|---:|
| Sapporo, bvmap | 13–15 | 152 → 273 | 827 → 1,453 kB | +16 % | 111 kB |
| Tallinn, ETAK | 12–14 | 42 → 84 | 1,041 → 1,526 kB | +5 % | 344 kB |
| Tallinn, Overture | 14–16 | 368 → 588 | 7,377 → 1,915 kB | −80 % | 68 kB |
| Helsinki, MTK | 14–15 | 160 → 190 | 506 → 484 kB | −14 % | 16 kB |

"Same tiles only" compares the tiles that both files have. Sapporo and ETAK
grew there too, because their tiles at the rim were partly empty before.
Every tile is under the 512 KiB limit.

| File | SHA-256 |
|---|---|
| Sapporo | `89f81e33c04f4083a1187798d3ed50105ab2f54441a0671ddf455c0636a13f96` |
| Tallinn, ETAK | `47be5f535be9224a406bdfbf4862da0d83806bb82978ce725befed284ade76af` |
| Tallinn, Overture | `a977e6f5d854f6fee58f272cd36b9cf8a62009854270e61b558d224b434378d9` |
| Helsinki | `b597f33d035b012032b265d4724272c9b790d22e5852c505ec0297811082e521` |

The hashes change with each bake, because the file holds the time it was made.

## Checks

- `equat verify --against` and `equat check` pass for all four, without notes
  on missing credit or sections.
- **No gaps.** By ecu's own rule (16 × 16 points) land, water and landcover
  cover all 1,135 tiles. An exact union leaves slivers in 4 tiles, at most 47
  of 16.8 million square grid units, from rounding along the coast.
- **ecu** (`dwg7/ecu`, main on 2026-12-26) opens all four without options.
  With ETAK over Overture at 1:5,000 it read 13 cells of ETAK and none of
  Overture.
- **Site map**, `base=0`, 900 × 640, zoom 16 and 17, nightsky and starlight,
  old file against new. Pixels that differ:

| Town | Differing pixels | Why |
|---|---|---|
| Tallinn, Overture | 0 % | |
| Tallinn, ETAK | up to 0.003 % | |
| Sapporo | 0.4–0.7 % | Dashes of the subway start elsewhere; hairlines on edges |
| Helsinki | 0.3–0.4 % | Slopes and road areas that the table did not have at the time of `mtk-helsinki-2` |

With the base map on, gaps in the ETAK and MTK areas used to show the base
map's sea colour and roads. Now they show the ground.

![The four towns in ecu at 1:8,000: Sapporo, Tallinn ETAK, Tallinn Overture, Helsinki](img/town-bundles-mlt-ecu.jpg)

Data: Geospatial Information Authority of Japan; Republic of Estonia Land
and Spatial Development Board; Overture Maps Foundation, OpenStreetMap
contributors (ODbL), others; National Land Survey of Finland (CC BY 4.0).

## Found on the way

- **The built-up area of MTK hides the parks.** `u_p` 40200 is now
  `zone/settlement`, one area over the whole harbour, and `settlement` is
  drawn above `landcover`. `mtk-helsinki-2` did not have it. This bake leaves
  it out of the tiles (`--thin zone/settlement=14:1,15:1`) and keeps the
  mapping as it is. The next wide Helsinki bake needs a decision.
- **ETAK's WFS cuts an answer at 5,000 features.** The larger box holds
  8,368 buildings. `tools/etak_extract.py` now asks for quarters of a box.
- bvmapet gave one ground area that runs back over itself and has no area.
  `tools/compare_bvmapet_buildings.py` leaves such an area out.
- Not looked at: Safari, Firefox, real devices.

## Reproduce

Source data: bvmap tiles and ETAK WFS read on 2026-12-26, Overture
2026-12-16.0, MTK sheet L4133L (SHA-256 `00dfe53d…ec25dd`, as in the
[input check](finland-helsinki-input.md)). Tools: hfu/bvmapet `21e4f54`,
hfu/equat `d6a4d40`, Node 22, Python 3.13.

```sh
# hfu/bvmapet in $B: npm ci --prefix tools && ln -s tools/node_modules node_modules
# hfu/equat in $E:   npm ci && npm run build
bake="node tools/bake_town.mjs"

# Sapporo. $run needs @mapbox/vector-tile@2.0.4 and pbf@4.0.1
box=141.3445,43.0527,141.3667,43.0690; all=$($bake plan $B $box 13)
node tools/bvmapet_mvt_audit.mjs $B $run $all
python3 -m tools.compare_bvmapet_buildings $run
python3 tools/transcode.py $run/bvmapet-source.geojsonl mappings/bvmap.csv $run
python3 tools/bake_prep.py $run/yozora.geojsonl --clip $all --authalic > $run/in.geojson
$bake bake $B $E $box 13,14,15 $run/in.geojson $run/out.equat NAME SOURCE CREDIT

# Tallinn, ETAK
box=24.735,59.432,24.757,59.447; all=$($bake plan $B $box 12)
python3 tools/etak_extract.py ${all//,/ } $run/src.geojsonl
python3 tools/transcode.py $run/src.geojsonl mappings/etak.csv $run etak
python3 tools/add_land.py $run/yozora.geojsonl e_201_meri_a $all > $run/land.geojsonl
python3 tools/bake_prep.py $run/land.geojsonl --clip $all --authalic > $run/in.geojson
$bake bake $B $E $box 12,13,14 $run/in.geojson $run/out.equat NAME SOURCE CREDIT

# Tallinn, Overture
all=$($bake plan $B $box 14)
python3 tools/overture_extract.py ${all//,/ } $run/src && cat $run/src/*.geojsonl > $run/src.geojsonl
python3 tools/transcode.py $run/src.geojsonl mappings/overture.csv $run overture
python3 tools/bake_prep.py $run/yozora.geojsonl --clip $all --authalic \
  --thin label/symbol=14:0.2,15:0,16:0 --thin label/symbol-text=14:0.5,15:0,16:0 > $run/in.geojson
$bake bake $B $E $box 14,15,16 $run/in.geojson $run/out.equat NAME SOURCE CREDIT

# Helsinki. $shp holds the unpacked sheet
box=24.933,60.155,24.967,60.172; all=$($bake plan $B $box 14)
python3 tools/mtk_extract.py $shp --bbox ${all//,/ } > $run/src.geojsonl
python3 tools/transcode.py $run/src.geojsonl mappings/finland-mtk.csv $run finland-mtk
python3 tools/add_land.py $run/yozora.geojsonl m_p=36211 $all > $run/land.geojsonl
python3 tools/bake_prep.py $run/land.geojsonl --clip $all --authalic \
  --thin zone/settlement=14:1,15:1 > $run/in.geojson
$bake bake $B $E $box 14,15 $run/in.geojson $run/out.equat NAME SOURCE CREDIT
```

CREDIT is the `attribution` of the place in [places.json](../../docs/places.json),
for ETAK with the date of the new read, 2026-12-26.
