# Tile production: mix bakes, ecu reads

2026-12-27 (JST). hfu's decision of that day: tile production belongs to mix.
[ecu](https://github.com/dwg7/ecu) is a viewer and only reads what mix
publishes. This note hands over what the ecu side did here (PRs #135 to #140)
and the order of the next work. Facts were measured on 2026-12-26 and 27.
Check the real state before you use them.

## Order of work

1. **The world at order 10.** hfu asked for all of the world.
2. **Sapporo, Tallinn, Helsinki.** Later bakes of these towns are made by mix.
3. **Only if mix needs them:** Hokkaido, Estonia, and one day Finland.

Items 1 and 2 are hfu's requests. For item 3 mix judges the need.

## What a file must be for ecu

- One `.equat`, MLT, authalic. WGS84 and GRS80 both open. gzip, not brotli or zstd.
- Layers with the names of the yozora planes.
- The six attributes `plane`, `class`, `rank`, `level`, `state`, `name`. More
  attributes only cost bytes.
- `attribution` and the real bounds in the file.
- **A file that lies on another one:** `zone/land`, `zone/water` and
  `zone/landcover` together fill each cell, to its edge. Then ecu does not read
  the file below. ecu tests 16 × 16 points in each cell.
- **The world file:** it needs a sea (`zone/water`). ecu's ground has the colour of
  land, so without a sea there is no coast.
- Names are points in `label` with a `rank` from 0 to 1. The higher rank wins.
- **Orders may have gaps, and so may cells.** Where a cell is missing, ecu draws the
  next coarser one of the same file. ecu has no limit on the size of a tile;
  its largest so far is 846 KB raw.

## Now public

| File | Orders | How it was made |
|---|---|---|
| `osm-world-1` | 0, 2, 4, 6, 8 | [runs/osm-world-1.md](runs/osm-world-1.md) |
| `bvmap-sapporo-7` | 13–15 | [runs/town-bundles-mlt.md](runs/town-bundles-mlt.md) |
| `etak-tallinn-4` | 12–14 | same |
| `mtk-helsinki-5` | 14–15 | same |
| `overture-tallinn-5` | 14–16 | same |

All of them open in ecu: <https://dwg7.github.io/ecu/stack.html>.

## 1. The world at order 10

### Two world maps

[#70](https://github.com/dwg7/mix/issues/70) bakes `world.equat` from
`planet.pmtiles`. Its first run (zooms 2–7, orders 0–5) covers what `osm-world-1`
already has.

| | `osm-world-1` | `world.equat` (#70, not published) |
|---|---|---|
| Source | [equaltiles-osm-mlt](https://huggingface.co/datasets/KenjiYoshida/equaltiles-osm-mlt) | `planet.pmtiles`, OSM 2026-12-21 |
| Cells | EqualTiles already: no cutting | cut from Mercator tiles |
| Poles | whole globe | to 85.05 degrees |
| Boundaries | none in the source | in the source |
| To read for order 10 | 5.95 GB | zoom 12; not measured |
| Land at order 10 | none: taken from order 8 | the source has water at each zoom |
| Largest tile, raw | 846 KB (order 6) | about 1.18 MB (order 3) |

**Proposal, not a decision:** keep `osm-world-1` for orders 0–8 and make order 10 by
the same way, as `osm-world-2`. Keep `world.equat` as an unpublished trial. It is the
better way later if boundaries, newer data or a finer coast matter most. One
world file should be public, not two. The owner of #70 and hfu choose.

### If it is `equaltiles-osm-mlt`

Read at revision `6dd79ecd106544de7f2e83ba10875e76981760e2`. Order 10 has 2,510,015 tiles,
4.90 GB. The tiles of a face lie in the order of their level, so read the first
part of each face:

| Face | Bytes from the start | Face | Bytes from the start |
|---|---:|---|---:|
| 0 | 2,063,981,197 | 6 | 18,616,633 |
| 1 | 553,476,364 | 7 | 364,316,827 |
| 2 | 837,546,498 | 8 | 84,811,204 |
| 3 | 914,678,060 | 9 | 146,595,231 |
| 4 | 321,364,865 | 10 | 1,217,859 |
| 5 | 314,455,111 | 11 | 329,747,543 |

These are the exact ends of the last order-10 tile. The files of `places/` are read
whole. Few large requests: many small ones get HTTP 429.

[tools/world_bake.mjs](../tools/world_bake.mjs) does orders 0–8. For order 10 it must change:

1. **Land.** Order 10 has no `earth` (none in 124 sample tiles). Today the tool would
   then make every such cell sea. Take the land of the order-8 cell, cut it into its
   16 children, and make the sea from that. The coast stays as coarse as order 8,
   so roads may run over water near it. Look at that before the full bake.
2. **Do not write empty cells.** The tool now gives every cell a tile. At order 10
   that is 12.6 million cells, though the source has 2.5 million. Leave out the others: ecu draws
   order 8 there. Then the list of tiles in memory stays small too.
3. **Kinds.** Three kinds have no row in
   [equaltiles-osm.csv](../mappings/equaltiles-osm.csv), and a kind without a row stops the
   bake: `water/stream` (line), `landuse/cemetery`, `roads/tertiary_link`. They come from
   the 124 samples, so there can be more.
4. **Names.** `NAMES_ORDER` is 6. For the cells of order 10 read order 10 of `places/`: it has every
   city, town, village and suburb of order 6 (1,810,966, the same counts), and new kinds without
   a row: 1,710,850 hamlets, 460,856 neighbourhoods, 154,430 quarters and 96,016 stations.
   Orders 0–8 can stay as they are.
5. **59 cells** of order 10 have no parent at order 8. Count them as sea with their
   own features on top, or leave them out. Write down which.

Try one area first: `--parent face/order/ix/iy` bakes only the cells of that cell.
Choose one with a coast and a city. Then bake the world. The memory
and time of the tool at order 10 are not measured.

## 2. The towns

The commands of [runs/town-bundles-mlt.md](runs/town-bundles-mlt.md) make all four files again
from public sources. No new bake is needed now. Reasons for one: new source data, a larger
box, or a decision on the points below.

- **Helsinki.** MTK 40200 (built-up area) becomes `zone/settlement` and hides the parks.
  The published bake leaves it out. A wider bake needs hfu's decision.
- **The step from the world to a town.** Between order 8 and order 12 to 14 the world is
  only enlarged. Order 10 makes this step smaller.

## 3. Larger areas

| Area | State |
|---|---|
| Hokkaido | `bvmap-japan-1` is public ([#115](https://github.com/dwg7/mix/issues/115)), but with the layers of bvmap, not yozora. ecu refuses it. It would need transcoding. |
| Estonia | A local national file exists ([#123](https://github.com/dwg7/mix/issues/123)). Not published. Check it against the list above. |
| Finland | Not started. |

## Checks before a file is public

1. `equat verify` passes. `equat check` passes, or each failure is explained with counts.
   `osm-world-1` fails `cuts` (8.9%, 5% is allowed). The source has the same misses.
2. The land share is the same at each order (29.0–29.1% for the world). A jump means
   lost land.
3. Few or no cells with a gap in the 16 × 16 test.
4. ecu opens it, alone and with the towns on top. Look at a coast, a
   large city, a pole and the 180-degree line.
5. Publish as in [publishing.md](publishing.md), under a new number.

Then tell ecu the new name in an issue there, or let hfu pass it on. ecu changes its own pages.
