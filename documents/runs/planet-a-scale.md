# What a planet run costs: Estonia and Harju

Date: 2026-12-21. Issue: dwg7/mix#70. Run on `slate` (10 cores, 16 GB).
Pipeline: `omt_extract.py`, `transcode.py` with `mappings/openmaptiles.csv`,
`authalic_bake_input.py`, `bake-geojson.mjs` (hfu/bvmapet#2). Nothing published.

## Reading the source

`pmtiles extract` of Estonia (21.7,57.5,28.3,59.8, zoom 0-14) from
`planet.pmtiles`: 131 requests, 191 MB, **661 s**, 0.29 MB/s. The source
archive is 85.2 GB: at that rate, about 3.4 days for the planet. A cache in
front of the origin (the stars study) or a local copy would change this.

## Converting (Estonia, zoom 6-14, 4.6 M source features)

| Step | Time | Output |
|---|---|---|
| decode and join building pieces | 223 s | 4.3 GB GeoJSON lines |
| transcode to yozora | 67 s | 1.6 GB at zoom 14 |
| authalic latitude, bake input | 155 s | 5.9 GB (orders 13 and 14 included) |

All of it ran on one core. The bake input is far larger than the source
(the zoom-14 file is 1.3 GB of GeoJSON for what is a 120 MB PMTiles
archive).

## Baking: a limit found

`bake-geojson.mjs` read its input as one string: 512 MB at most. Harju
(24.0-25.7 E, 59.0-59.7 N, with Tallinn) is 686 MB and failed. hfu/bvmapet#2
now reads a `.geojsonl` input by line and `authalic_bake_input.py` writes one
(`--bbox W,S,E,N,MARGIN` keeps a part of a region). The bake still holds all
features in memory, so a region of the size of Estonia needs sharding: one
bake per box. A planet run is a set of such bakes.

## Harju, orders 8-12 (about 75 by 78 km, including Tallinn)

| Order | Tiles | Largest raw tile |
|---|---|---|
| 8 | 25 | 138 691 B |
| 9 | 71 | 112 822 B |
| 10 | 230 | 139 548 B |
| 11 | 836 | 186 266 B |
| 12 | 3 132 | 508 061 B (limit 524 288) |

23.2 MB, 4 294 tiles, bake 16 s, `verify.mjs` passes. The densest tile is
again at order 12, 97 % of the limit, as in the Tallinn box.

## What this says about the planet

- Download from the origin is the longest step (days), then the conversion
  (hours per 1 000 km2 of dense land on one core, to be run on several cores).
- Output: 23 MB for a box that holds a capital city; rural land is far
  lighter. A planet total cannot be read from one city box. It needs one
  rural and one mountain sample before an estimate.
- The order-12 limit is touched in Tallinn; large cities (Tokyo, Cairo) will
  exceed it. A rule is needed for what moves out of a full tile.

## Not done

Estonia as a whole was not baked (memory). Orders below 8, polar cells, the
antimeridian and face seams were not looked at. No picture of Harju.
