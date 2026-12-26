# The world at orders 0-8 as one yozora file

2026-12-26 · [Issue #134](https://github.com/dwg7/mix/issues/134) · Published 2026-12-27 (JST)

`osm-world-1.equat` is a small-scale world map for [ecu](https://github.com/dwg7/ecu),
to lie below the town bundles. Yozora, MLT, authalic (WGS84), orders 0, 2, 4, 6 and 8.
Rules: [mappings/equaltiles-osm.md](../../mappings/equaltiles-osm.md).

![ecu with only this file: 1:91 million, 1:30 million, 1:2 million and 1:250,000](img/osm-world-1-ecu.jpg)

## Source

[equaltiles-osm-mlt](https://huggingface.co/datasets/KenjiYoshida/equaltiles-osm-mlt)
at revision `6dd79ecd106544de7f2e83ba10875e76981760e2` (OSM, ODbL). The tiles of
each face lie in the order of their level, so the first part of a face file has
orders 0-8. 1.2 GB of 20 GB was read, and all of `places/` (0.2 GB).

```sh
B=https://huggingface.co/datasets/KenjiYoshida/equaltiles-osm-mlt/resolve/6dd79ecd106544de7f2e83ba10875e76981760e2
mkdir -p src/places
while read -r f n; do curl -fL -r 0-$((n-1)) -o src/face$f.pmtiles $B/face$f.pmtiles; done <<EOF
0 380000000
1 140000000
2 115000000
3 135000000
4 75000000
5 80000000
6 8000000
7 90000000
8 40000000
9 40000000
10 3130785
11 80000000
EOF
for f in $(seq 0 11); do curl -fL -o src/places/face$f.pmtiles $B/places/face$f.pmtiles; done
# equat: a checkout of hfu/equat at d6a4d40, built as the head of the tool says
SOURCE_DATE_EPOCH=1798300800 node tools/world_bake.mjs equat src osm-world-1.equat
```

A cut face file that is too short stops the bake with an error.

## Result

1,065,465,276 bytes, SHA-256
`fd5cea4fb9a91aa2916f8897fbf3d896719a8d59e3c89c333e65b13c9cfedccf`.
5 min 14 s on 4 cores.

| Order | Tiles from the source | All cells | MB | Largest tile, raw | Land |
|---|---:|---:|---:|---:|---:|
| 0 | 12 | 12 | 0.06 | 14 KB | 29.01% |
| 2 | 149 | 192 | 0.5 | 23 KB | 29.10% |
| 4 | 1,480 | 3,072 | 8.8 | 423 KB | 29.12% |
| 6 | 17,555 | 49,152 | 183 | 846 KB | 29.13% |
| 8 | 246,806 | 786,432 | 878 | 680 KB | 29.13% |

- **Hypothesis 1 holds.** Cells are equal in area, so the land share is a plain
  mean over the cells. It is the same at all orders, and near the usual 29%.
- **Hypothesis 2 holds.** No cell that the source lacks lies under a parent that
  is all land (more than 99.9%).
- **No gaps found.** ecu's own test (16 × 16 points) finds land, water or green
  at every point of all 52,428 cells of orders 0-6 and of 52,430 cells of order 8 (1 in 15).
  Order 8 was not tested in full. A first bake had 4 cells with a gap
  among 72,089, where rings of the source land overlap; 6,625 cells are mended now.
- `equat verify` passes.
- **`equat check` fails one of its checks, `cuts`:** 8.9% of the cut points on tile edges have no
  exact partner in the next tile (5% is allowed). This comes from the source: counted by layer on faces 0 and 5, green
  areas and roads have exactly the same misses in the source tiles (order 8, face 0: 3,479 of
  15,612 for green). No seam was seen in the pictures.
- Tiles over 512 KB raw exist (the limit of `small-scale-handoff.md`). The same tile is
  640 KB raw in the source; 846 KB here is with vertices as steps, names and no FastPFOR.

## In ecu (commit `126fe36`)

- It opens with no `yozora` option. The coast shows, and the middle of the
  Atlantic, the Pacific and the Arctic has the colour of water. The South Pole and the
  antimeridian draw without a break.
- Under the town file `etak-tallinn-4` at 1:5,000 in Tallinn, ecu read 0 cells of the world, only its
  first 16 KB.
- A view took 45 to 685 KB; the most was Tokyo at 1:250,000.

## Publication

<https://data.source.coop/smartmaps/foil4gr1/mix/osm-world-1.equat>. The name was new.
The whole public file was read back: size and SHA-256 are those above. A Range request
answers 206 with `access-control-allow-origin: *`. ecu opens it from that address, alone and
under the public `etak-tallinn-4.equat`, with the same cells, requests and bytes as
from the local file.

## What went wrong on the way

- Clipper with `ioStrictlySimple` took minutes for one cell of the Arctic coast. Without it, 0.3 s.
- The encoder of `@maplibre/mlt` writes vertices without steps. The world came to
  over 1.6 GB. `tools/mlt_delta.mjs` rewrites them (a trial area went from 10.8 to 6.2 MB).
- Some populations in OSM are wrong. A town of "2.9 billion" was drawn in place of Wien.

## Limits

- Between order 8 and the first order of a town (12 or 13) the map is only enlarged. Order 10 is hfu's
  decision, after looking at this file.
- At 1:250,000 large cities are dense with roads. The source has them at order 8.
- A name in a cell that the source base map lacks is lost: at most 19 of 1,810,966 at order 8.
- Names are in the local language. No names of countries or seas, and no boundaries.
- The site and `docs/places.json` do not use the file.
