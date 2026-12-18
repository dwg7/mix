# Tallinn ETAK in EqualTiles

2026-12-18. Issue #24. Same WFS box and mapping as the
[GeoJSON run](etak-tallinn.md). 3561 features in, 3561 mapped, 0 unmapped.

[The bvmapet baker](https://github.com/hfu/bvmapet/blob/a8d47b71b8b4b9d154395d689752805f6a41c119/tools/bake-geojson.mjs)
wrote 39 HEALPix cells into `face0.pmtiles` (1047188 bytes). Each cell
has an MVT payload. The bundle uses face coordinates with Y up and an
extent of 4096.

| Bake order | Cells | Largest raw tile (bytes) | Distinct ETAK features |
| ---: | ---: | ---: | ---: |
| 12 | 4 | 241637 | 3561 |
| 13 | 9 | 185395 | 3561 |
| 14 | 26 | 84163 | 3561 |

The verifier decoded all 39 tiles. An extra check matched the decoded
`(src_layer, src_etak_id)` pairs against the input at each order. Tile
fragments can share a source ID when a feature crosses a cell edge.

The [EqualTiles reader](https://github.com/yuiseki/maplibre-gl-equaltiles/tree/24e2fccb6f0f3487d88d5a7127e3e9b80143a2fb)
read the bundle over HTTP Range. Its protocol projects the HEALPix
cells into Mercator vector tiles for MapLibre. The viewer uses the
existing nightsky style and selects the source layers present in the
bundle. The browser rendered the map at zooms 15 and 16 with no
console errors. The screenshot is at MapLibre zoom 16.

![Tallinn ETAK at zoom 16 in nightsky, read from EqualTiles](img/etak-tallinn-equaltiles-nightsky.jpg)

## Repeat the run

Run from the repository root with Python 3 and Node.js 22.19 or newer.
Downloads and generated files go under `out/`.

```sh
mkdir -p out/etak-tallinn out/equaltiles-deps
deps=out/equaltiles-deps
run=out/etak-tallinn
bbox=24.735,59.432,24.757,59.447

git clone https://github.com/hfu/bvmapet.git "$deps/baker"
git -C "$deps/baker" checkout --detach a8d47b71b8b4b9d154395d689752805f6a41c119
npm install --prefix "$deps/bake-deps" --save-exact polygon-clipping@0.15.7 pmtiles@4.5.0
ln -s ../bake-deps/node_modules "$deps/baker/node_modules"

git clone https://github.com/yuiseki/maplibre-gl-equaltiles.git "$deps/reader"
git -C "$deps/reader" checkout --detach 24e2fccb6f0f3487d88d5a7127e3e9b80143a2fb
npm --prefix "$deps/reader" ci
npm --prefix "$deps/reader" run build

python3 tools/etak_extract.py 24.735 59.432 24.757 59.447 "$run/src.geojsonl"
python3 tools/transcode.py "$run/src.geojsonl" mappings/etak.csv "$run" etak
python3 tools/bake_prep.py "$run/yozora.geojsonl" > "$run/yozora-bake.geojson"
node "$deps/baker/tools/bake-geojson.mjs" --input "$run/yozora-bake.geojson" \
  --bbox "$bbox" --orders 12,13,14 --out "$run/equaltiles" \
  --name 'Tallinn Old Town ETAK' --source-desc 'Estonian Topographic Database WFS' \
  --attribution 'Maa- ja Ruumiamet, ETAK (2026-12-18)'
node "$deps/baker/tools/verify.mjs" --dir "$run/equaltiles" --bbox "$bbox"

npx --yes http-server@14.1.1 . -a 127.0.0.1 -p 8794 -c-1
```

Open [the Tallinn viewer](http://127.0.0.1:8794/tools/viewer_equaltiles.html?attribution=Maa-%20ja%20Ruumiamet%2C%20ETAK%20%282026-12-18%29).
Use `bundle` to point to a different bundle directory, `c` for the
longitude and latitude of the center, `z` for the MapLibre zoom, and
`style` for nightsky or starlight. Set `attribution` for the new source.

The [prep step](../../tools/bake_prep.py) copies each plane to the
baker's `layer` field. It omits null MVT values and writes array and
object properties as JSON text. The original values stay in the
yozora GeoJSON Lines file. An optional `_orders` array passes through
to the baker. This run used every feature at each bake order.
