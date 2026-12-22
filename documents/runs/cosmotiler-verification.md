# cosmotiler as a baker for yozora: verification

Date: 2026-12-22. Issue: dwg7/mix#93. Nothing was published and no site file was
changed. Only measured numbers are given; README figures are not used.

## Setup

- cosmotiler `861d625148eb7a47ae47ca096cc9d4d22c79f385` (main, 2026-12-22),
  built with rust 1.100.0 (pinned by its `rust-toolchain.toml`), release build 73 s.
- Hokkaido: Geofabrik `hokkaido-latest.osm.pbf`, 190 386 982 B, sha256
  `a410e7a2d2d97493e33aa9521d141479e2f18c5053d56773032228be7a766c0f`.
- Sapporo sample: `out/overture-sapporo/yozora.geojsonl` (Overture transcode, 27 906
  features, planes building, label, stream, transport, works, zone).
- One Mac, one run each. All runs use `--natural-earth none --landcover none
  --qrank none --water-polygons none --lake-centerlines none` (no extra downloads).
- equat at `c2d9147`.

## 1. Hokkaido OSM, A and G (`--schema equaltiles --projection healpix --min-zoom 4 --max-zoom 12`)

| | A (`--latitude authalic --ellipsoid grs80`) | G (`--latitude geodetic`) |
|---|---|---|
| `index.json` `lat` / `ellipsoid` | `authalic` / `GRS80` | both missing (SPEC: geodetic) |
| faces | 1 (`face1`) | 1 |
| tiles | 45 957 | 45 871 |
| bytes | 80 553 964 | 80 501 769 |
| features | 510 233 | 509 717 |
| wall time | 3.73 s | 3.53 s |
| peak RSS | 1 092 894 720 B | 1 160 658 944 B |
| layers | earth, landuse, water, roads, places | same |

A and G match in size and speed. Hokkaido lies inside one face, so no polygon is
cut at a face edge. mix has no Hokkaido bundle, so there is no size comparison
with a mix bundle.

## 2. yozora planes through GeoJSONSeq: the planes collapse

`tools/yozora_to_geojsonseq.py` writes the transcode output as GeoJSONSeq.
cosmotiler reads only `layer`, `kind`, `kind_detail`, `class`, `name`, `ref`,
`min_order`, `max_order` (and an integer `layer` as a level). Tiles were decoded with
`tools/inspect_bundle_layers.mjs` (49 tiles around Sapporo station, order 14).

| Export | Layers in tiles | What stays |
|---|---|---|
| `layer` = yozora plane (nine names) | **one**: `landuse` holds every feature | `kind` (the yozora class), `name` |
| `layer` = a built-in name, plane in `kind_detail` | `landuse` 1 272, `water` 21, `roads` 367, `places` 20 991 (`earth` none in this sample) | `kind` (class), `kind_detail` (plane), `name` |

- **A layer name that is not one of the five is ignored**, and the feature goes to
  `landuse`. The nine planes cannot be layers in the built-in `equaltiles` schema.
- The plane can be carried in `kind_detail`, and so recovered, but drawing order
  (which is the schema in yozora) is then up to the five layers' order.
- **Lost:** `rank`, `level`, `state` and every `src_*` attribute. In the sample 352
  features have level 1 or 2 and 360 have state `bridge` or `tunnel`; none of this
  reaches the tiles. Only `kind`, `kind_detail` and `name` do.
- Mapping used for the second export: transport, works → roads; label → places;
  stream and zone/water → water; zone/land, contour, boundary → earth; the other
  zone classes, building, zone-outline → landuse.

## 2b. A hang on a large polygon

With all 27 906 features the baker did not finish in 5 min 37 s (16 % CPU, stuck in
the GeoJSON `flush_batch`; I stopped it). Bisecting by halves found one feature: an
Overture `land_cover` forest polygon of 2 MB JSON (bbox 140.81–141.92 E, 38.23–43.45 N).
Nine features have a box wider than 0.5 degrees (land, landcover, water, rail). Without them
(27 897 features) the bake takes 0.449 s, 8 685 tiles, 3 048 472 B (A, orders 8–14).
Whether the large polygon ends in finite time was not measured.

## 3. equat pack

| Bundle | `pack` | `verify --against` |
|---|---|---|
| Hokkaido A (45 957 tiles) | 80 538 075 B | OK |
| Hokkaido G (45 871 tiles) | 80 485 905 B | OK |
| Sapporo yozora sample (8 685 tiles) | 3 045 030 B | OK |

`equat show` reads `latitude: authalic` and the ellipsoid into the metadata, so the
cosmotiler `index.json` is accepted as it is.

## 4. Seams: not tested

Hokkaido does not cross a face edge (0 polygons cut at face edges), so face-edge
seams could not be seen here. The tile edges inside a face are cut without a buffer
as in SPEC section 5, but no visual check was made: the site styles draw the yozora
layer names, not the five cosmotiler layers, and `maplibre-gl-equaltiles` reads every
bundle as geodetic. This step needs an area that crosses a face edge and a style for
the five layers.

## Verdict

**Conditionally delegable for OSM, not delegable for yozora as it stands.**
cosmotiler bakes A and G fast and equat packs both. But its `equaltiles` schema has five
layers; a yozora feature keeps only class, plane (in `kind_detail`) and name. `rank`,
`level`, `state` and `src_*` are dropped. Baking yozora with cosmotiler needs a yozora
schema upstream (a Schema implementation that keeps the nine planes and these
properties) or a pass-through of unknown properties.

## Questions for the author

1. Can GeoJSON input keep unknown properties, or the layer names it is given?
2. Is a Schema implementation with the nine yozora layers acceptable upstream?
3. Does a very large polygon in GeoJSON input have a known cost or limit?
4. Will the reader that comes with the EqualTiles SPEC read `lat` from `index.json`?
