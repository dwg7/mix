# equaltiles-osm-mlt to yozora

[equaltiles-osm.csv](equaltiles-osm.csv) maps Yoshida's
[equaltiles-osm-mlt](https://huggingface.co/datasets/KenjiYoshida/equaltiles-osm-mlt)
(OpenStreetMap, ODbL) at orders 0-8. The source is authalic MLT already, so
[tools/world_bake.mjs](../tools/world_bake.mjs) keeps its cells and coordinates
and reads each cell through the table. The code is `kind_detail` for roads and
`kind` for the rest. A kind without a row stops the bake.

## The sea

The source has land (`earth`) and no sea. In nightsky the ground and
`zone/land` have one colour, so without a sea there is no coast. The sea is
made for each cell: the square less `earth`, as `zone/water`. It has no source
feature. A cell that the source does not have is one square of sea, so every
cell of every baked order has a tile without gaps. All open-sea cells
share one stored tile.

In a few cells rings of the land overlap. They are joined there, because a
reader that counts crossings would see a hole.

## Names

Names come from order 6 of the `places` bundle, which has the city, town,
village and suburb points. Order 2 holds a part of them on a coarser grid.
Order 10 adds hamlets and stations; it waits for a decision on order 10.

`rank` is on a log scale of `population`: 0.2 for 1,000 people and less, 1 for
30 million. Without a population the kind stands in: city 100,000, town 10,000,
suburb 3,000, others 500. A suburb gets 0.7 of its rank, so that
a part of a city does not push out the city. Some populations are wrong (Široki
Brijeg has 2.9 billion), so a town counts as 500,000 at most and a village as
20,000. These numbers are judgments.

The highest ranks go into each cell: 48 at order 0, 64 at orders 2 and 4, 128 at
order 6. Order 8 has all.

## Left out

- Only `plane`, `class`, `rank`, `level`, `state` and `name` are written.
  `population`, `wikidata`, `name:en`, `tun` and the exact kinds stay in the source.
- Roads: residential streets and paths are not in the source below order 12.
- Boundaries are not in the source. Orders 0 and 2 have only land, water and names.
