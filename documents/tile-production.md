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

### Decided (hfu, 2026-12-27)

There is **one world map**. Its next version is made from the **official
OpenStreetMap planet**, baked with
[cosmotiler](https://github.com/yuiseki/cosmotiler), **in yozora**.
`osm-world-1` stays public and in use until then.

Two other ways are dropped: order 10 from `equaltiles-osm-mlt` (the proposal that
stood here), and a bake from `planet.pmtiles`
([#70](https://github.com/dwg7/mix/issues/70)). Both start from tiles that
somebody else has already cut and thinned. From the planet, mix chooses what is
shown at each order. The steps for `equaltiles-osm-mlt` are in the
[history of this file](https://github.com/dwg7/mix/blob/a59262d/documents/tile-production.md).

### What the file holds

Agreed with ecu on 2026-12-27.

| | |
|---|---|
| Orders | 0, 2, 4, 6, 8, 10. ecu enlarges the coarser order between them |
| Boundaries | On land only, national and prefecture level. None at sea: they are left out in the bake, not hidden in ecu. Lines on lakes stay |
| Green | `zone/landcover` is left out for now. In the Hokkaido trial it was about half of the bytes and made little difference in ecu. Town files keep it |
| Ground | `zone/land` and `zone/water` fill each cell |
| Names | Points in `label`, with a `rank` |
| Credit | © OpenStreetMap contributors (ODbL) |

### State

In progress, not published. The planet of 2026-12-21 (96.6 GB) is being
downloaded; the bake of the world has not run yet. The yozora schema for
cosmotiler is a local patch, not in the upstream project:
[tools/cosmotiler](../tools/cosmotiler/README.md) holds it and says why.

A trial with Hokkaido made 9,933 tiles, 8.7 MB, with a largest raw tile of 42 KB.
`equat verify` and `equat check` passed. This says nothing yet about the
size, time and memory of the world.

### To do before it is public

1. Bake the world. Record time, memory, and size for each order.
2. Look at the poles, the 180-degree line and the seams of the 12 faces.
3. Look at the prefecture boundaries on land. See that Kunashiri, Shibotsu and
   Shimokita are land.
4. Count the tags of the planet that have no row in [osm.csv](../mappings/osm.csv).
   The table and its test against the baker are done ([osm.md](../mappings/osm.md)).
5. Do the [checks](#checks-before-a-file-is-public) below. Show hfu the pictures and
   numbers. Publish only on hfu's go.

### After that

hfu's wish for the next generation is to merge Overture. cosmotiler reads
OpenStreetMap or Overture in one run, not both, so this needs new work.

## 2. The towns

The commands of [runs/town-bundles-mlt.md](runs/town-bundles-mlt.md) make all four files again
from public sources. No new bake is needed now. Reasons for one: new source data, a larger
box, or a decision on the points below.

- **Helsinki.** MTK 40200 (built-up area) becomes `zone/settlement` and hides the parks.
  The published bake leaves it out. A wider bake needs hfu's decision.
- **The step from the world to a town.** Between order 8 and order 12 to 14 the world is
  only enlarged. Order 10 makes this step smaller.

### To try at the next bake of the towns

Approved by hfu on 2026-12-27. This is no reason for a new bake by itself.

- **Vertices as steps.** The four town files hold plain coordinates: no stream in
  their 1,113 tiles uses steps (counted on 2026-12-27).
  [tools/mlt_delta.mjs](../tools/mlt_delta.mjs) rewrites them. For the world a trial area went
  from 10.8 to 6.2 MB. For the towns it is not measured: compare the size after gzip,
  and check that the decoded features are the same.
- **Leave out `src_dataset`**, once [PR #130](https://github.com/dwg7/mix/pull/130) draws
  `road-component` from lines only. Then no style reads it.
- **No FastPFOR.** ecu wants to load that decoder only when it is needed. The town files
  and a Hokkaido trial of the next world map do not use it. Count again after each bake.

## 3. Larger areas

| Area | State |
|---|---|
| Hokkaido | `bvmap-japan-1` is public ([record](runs/bvmap-japan-1.md)), but with the layers of bvmap, not yozora. ecu refuses it. It would need transcoding. |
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
