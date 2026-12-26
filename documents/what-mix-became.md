# What mix became

2026-12-27. How the character of mix changed in its first ten days, and what
stayed. The present state is in the [README](../README.md); the next bakes are in
[tile-production.md](tile-production.md).

## In short

mix began as a **test of a schema**: can official maps of different countries
be drawn with one style? It is now also a **maker of map tiles**: one contract
(yozora), one file form (`.equat`), towns and a world map, for a viewer that is
a project of its own. It is still an experiment, not a standard.

## What changed

| | At the start (2026-12-18) | Now (2026-12-27) |
|---|---|---|
| Question | Can one small schema hold the maps of many countries? | Can one schema and one tile form carry a map from the world to a town? |
| Yozora is | a core schema to transcode to | the contract between many sources and the renderers |
| Result | mapping tables, pictures, a comparison site | also tile files that others read |
| Sources | bvmap, Overture, ETAK | also MTK (Finland) and OpenStreetMap |
| Scales | large scales; on 2026-12-20 small scales were set as "not part of mix" | small scales too: the world map is a product of mix |
| Area | the centre of a town | towns, trials of whole countries, the world |
| Tiles | EqualTiles by geodetic latitude, 12 files per bundle, MVT | authalic latitude, one `.equat` file, MLT |
| Baking | one tool of ours, all in memory | a baker is chosen for each job; large bakes run in parts |
| Drawing | our own map page | also [ecu](https://github.com/dwg7/ecu), which only reads what mix publishes |

## The turning points

1. **2026-12-18 to 20: the schema works.** Three sources, then Finland, are drawn
   with the same two styles. No style on main has a rule for one country. One
   exception is proposed, for road areas of ETAK
   ([PR #130](https://github.com/dwg7/mix/pull/130), open).
2. **2026-12-21: one cut, one file.** hfu moves mix to the authalic cut and to
   `.equat` ([equaltiles-g-and-a.md](equaltiles-g-and-a.md)).
3. **2026-12-22 to 26: from towns to countries.** All of Estonia is baked as a
   local trial ([record](runs/etak-national-a-draft.md)). All of Japan is
   published as `bvmap-japan-1`, in the layers of bvmap, not yozora
   ([#115](https://github.com/dwg7/mix/issues/115)).
4. **2026-12-26: files that lie on each other.** The towns are baked again,
   light and without gaps, and a first world map goes below them
   ([towns](runs/town-bundles-mlt.md), [world](runs/osm-world-1.md)).
5. **2026-12-27: mix makes the tiles, ecu reads them.** hfu also decides that
   the next world map is made from the official OpenStreetMap planet, with
   cosmotiler and yozora. With that the world map is no longer an aid for
   mix. It is a first-class product of mix.

## What did not change

- The nine planes and their order. Drawing order is the schema.
- Each country keeps its own codes. The mapping table says where each code goes.
- Equal-area cells, so that a map is as usable at 60°N as at the equator.
- Official data at its centre. OpenStreetMap carries the world where no
  official map of the whole world is at hand; it does not replace the towns.
- Published files are never overwritten. Evidence is kept in `documents/runs/`.

## Why yozora is still worth it for OpenStreetMap

For OpenStreetMap alone, yozora is not needed; other schemas have more styles.
It earns its place where maps meet. Land, water and names mean the same in the
world file and in a town file, so one can lie on the other, and one style
draws both.

## What the change asks of us

- **A product leaves things out.** The rule "nothing is dropped" is about
  transcoding. A light tile file, and most of all a world map, holds a
  choice. Each choice is written down ([transcoding.md](transcoding.md)).
- **Readers depend on the files.** Checks, credit, bounds and names of files matter
  as much as pictures ([publishing.md](publishing.md)).
- **Data gets old.** The schedule of updates is not decided.
- **OpenStreetMap brings the ODbL.** Its credit and share-alike terms go with
  every file made from it.

## Not decided

- When Overture is merged into the world map. It is the wish for the next
  generation, not part of this one.
- Whether large areas (Hokkaido, Estonia, Finland) become products.
- How `rank` compares between sources.
