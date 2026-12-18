# bvmap tile orientation in EqualTiles

2026-12-19. Issue #37. The bvmap decoder keeps vector tile Y measured
down from the north edge. The old conversion used `1 - py / extent`,
which reflected each source tile's geometry north to south. The fix uses
`py / extent`. The EqualTiles baker and reader use their own coordinate
conventions and run with the same settings on both sides.

## Sapporo before and after

Both runs used the same 16 source tiles and the same settings as the
[previous Sapporo EqualTiles run](equaltiles-overture-bvmap.md).
The old run reproduced the previous local `face1.pmtiles` byte for byte.
All 8,593 source geometries changed. Feature properties, mapping counts
and the number of features after clipping matched between runs.

| Measure | Before | After |
| --- | ---: | ---: |
| Extracted / mapped / clipped features | 8,593 / 8,593 / 8,593 | 8,593 / 8,593 / 8,593 |
| EqualTiles cells at orders 13 / 14 / 15 | 12 / 35 / 108 | 12 / 35 / 108 |
| PMTiles archive size | 734,106 B | 723,336 B |
| Rendered features at zoom 15, nightsky | 9,177 | 9,670 |
| Rendered features at zoom 16, both styles | 2,707 | 2,393 |
| Rendered features at zoom 17, nightsky | 1,015 | 1,009 |

Both archives passed `verify.mjs`. The browser rendered both archives
in the site and in the prototype viewer at zoom 16 in nightsky and
starlight. The site also drew both at zoom 15 and 17 in nightsky. Tile
requests returned HTTP 206. The viewport counts depend on geometry,
tile clipping and style. Both runs used 960 × 700 px and centered on
`141.3556,43.0608`.

| Before | After |
| --- | --- |
| ![Roads break across the middle of the map and the labels south of Odori appear out of order.](img/bvmap-tile-orientation-before.jpg) | ![Roads connect across the source tile seam and Odori Park is visible.](img/bvmap-tile-orientation-after.jpg) |

In the old view, roads break at the horizontal source tile seam.
In the fixed view, the roads connect across it, and Odori Park and
the TV Tower are visible in the same viewport. Source: Geospatial
Information Authority of Japan, optimal vector tiles (bvmap).

## Reproduce

Use the baker pinned in the [Tallinn run](etak-tallinn-equaltiles.md)
and `mapbox-vector-tile==2.2.0`. The regression test encodes an MVT
line running to the southeast. It fails with the old extractor.

```sh
python3 -m unittest discover -s tests -p test_bvmap_extract.py
b=path/to/bvmapet
run=$(mktemp -d)
bbox=141.3445,43.0527,141.3667,43.0690
mkdir -p "$run/before" "$run/after"
git show b005001:tools/bvmap_extract.py > "$run/before.py"
python3 "$run/before.py" 16 58499 24064 58502 24067 "$run/before/src.geojsonl"
ln -s "$run/before/src.geojsonl.tiles" "$run/after/src.geojsonl.tiles"
python3 tools/bvmap_extract.py 16 58499 24064 58502 24067 "$run/after/src.geojsonl"
for v in before after; do
  d="$run/$v"
  python3 tools/transcode.py "$d/src.geojsonl" mappings/bvmap.csv "$d"
  python3 tools/bake_prep.py "$d/yozora.geojsonl" --clip "$bbox" > "$d/yozora-bake.geojson"
  node "$b/tools/bake-geojson.mjs" --input "$d/yozora-bake.geojson" \
    --bbox "$bbox" --orders 13,14,15 --out "$d/equaltiles" \
    --name 'Sapporo bvmap' --source-desc 'GSI optimal vector tiles bvmap' \
    --attribution 'Geospatial Information Authority of Japan'
  node "$b/tools/verify.mjs" --dir "$d/equaltiles" --bbox "$bbox"
done
```

Serve the site and both bundles with a server that supports HTTP Range.
Use `map.html?place=sapporo-bvmap&style=nightsky&bundle=<bundle URL>`.

## Effect on publication

Existing bvmap archives contain the old output until they are rebuilt
from extraction onward. Overture and ETAK use different extractors.
The [publishing plan](../publishing.md) gives each bake its own URL.

The public [Sapporo `-1` archive](https://data.source.coop/smartmaps/foil4gr1/mix/bvmap-sapporo-1/index.json)
has the same tile data section as the old local archive (SHA-256
`538cb7767a5f46cb4a70f68bc4e2ecfb624a08de33f345a1ced7626509d4b7af`).
Its PMTiles Range request from the Pages origin returned HTTP 206 and
`Access-Control-Allow-Origin: *`. With the public URL supplied as the
bundle override, the Pages map drew the same view as the old local
archive. A corrected publication would bake and verify a new
`bvmap-sapporo-2` bundle, then set the site to its URL.
