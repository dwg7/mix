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

## 4. Seams

**Face edges.** Hokkaido and the Kanto region both lie inside face 1, and so does all of
Japan (checked with `lonLatToPlane`: u 2.34 to 2.63 and v -0.41 to -0.70 for 34 to 43 N,
128 to 146 E, inside u 2 to 3, v -1 to 0). No Japanese area crosses a face edge, so face
seams cannot be seen here. Kanto was not downloaded.

**Tile edges inside a face** (cut without a buffer, SPEC section 5), measured on the
Hokkaido G bundle with `tools/check_tile_edges.mjs`: 13 by 13 tiles around Sapporo
station (141.3544 E, 43.0687 N). For each tile, the line ends and ring vertices on a
right or bottom tile edge were looked up on the neighbour's facing edge.

| Order | Layer | Features | Touch a tile edge | Edge points | Same point on the neighbour | Within 1 unit | No partner |
|---|---|---|---|---|---|---|---|
| 12 | roads | 3 626 | 2 201 (61 %) | 10 205 | 10 181 | 15 | 9 |
| 12 | water | 745 | 591 (79 %) | 708 | 703 | 1 | 4 |
| 10 | roads | 3 710 | 1 552 (42 %) | 3 680 | 3 652 | 18 | 10 |
| 10 | water | 879 | 577 (66 %) | 824 | 813 | 5 | 6 |

Findings:
- The cut itself is clean. 99.5 to 99.8 % of the edge points have the same point on
  the neighbour; the rest are one unit (of 4096) apart or lie at a corner or at the
  window edge. No visible gap is expected from the geometry.
- In dense city tiles most features are pieces: 61 % of road features at order 12
  touch a tile edge. A name drawn from a piece repeats in each tile unless the style
  de-duplicates it. Water polygons are cut into closed pieces; their cut edges meet
  the neighbour's at the same points.

**Picture.** `tools/viewer_cosmotiler.html` draws the G bundle with the five layers and
the order 12 cell edges (orange), with the outline of water polygons on (white). Cell
containing Sapporo station area, 141.37 E, 43.06 N:

![Roads across a cell edge](img/cosmotiler-seam-roads.jpg)

![A river polygon across a cell edge](img/cosmotiler-seam-river.jpg)

Roads run on across the edge with no gap or step, and the road names are drawn once,
not once per cell. The river polygon continues across the edge, with no visible
fill seam. The orange edge hides any outline segment along the cut itself. The
page reads G bundles only (the reader of the page cuts by geodetic latitude).

## Verdict

**Conditionally delegable for OSM, not delegable for yozora as it stands.**
cosmotiler bakes A and G fast, equat packs both, and tile-edge cuts match. But its `equaltiles` schema has five
layers; a yozora feature keeps only class, plane (in `kind_detail`) and name. `rank`,
`level`, `state` and `src_*` are dropped. Baking yozora with cosmotiler needs a yozora
schema upstream (a Schema implementation that keeps the nine planes and these
properties) or a pass-through of unknown properties.

## Questions for the author

1. Can GeoJSON input keep unknown properties, or the layer names it is given?
2. Is a Schema implementation with the nine yozora layers acceptable upstream?
3. Does a very large polygon in GeoJSON input have a known cost or limit?
4. Will the reader that comes with the EqualTiles SPEC read `lat` from `index.json`?
