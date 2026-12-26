# Plan

## Goal

Bring official topographic data from many countries into one map,
with one core schema and one display style, from the world to a town.
The tiles are a product: other viewers read them. How the goal grew:
[what-mix-became.md](what-mix-became.md).

## Steps

1. **Yozora schema, first version** — done
   Fix the planes and their order. Keep it small.
   The schema is a draft for review (`schema/yozora.md`).

2. **bvmap** — done
   Define transcoding. Transcode bvmap to the yozora schema.
   Draw the result in nightsky and starlight styles.
   bvmap is the reference the schema was drawn from.

3. **Overture** — done
   Transcode Overture to the yozora schema.
   Draw the result in nightsky and starlight styles.

4. **Estonia ETAK** — done
   Transcode ETAK to the yozora schema.
   Draw the result in nightsky and starlight styles.

   The three sources are baked as EqualTiles, published on
   Source Cooperative, and drawn on the site
   (<https://dwg7.unopengis.org/mix/>) over a small-scale base map.

5. **Review and iterate** — goes on
   Review at scale. Fix the schema where the sources
   do not fit. Repeat. Next sources are chosen from
   [roadmap.md](roadmap.md). Finland was the first: MTK is
   transcoded, published and on the site.

6. **Make the tiles for the world and the towns** — current step
   First a world map up to order 10. Then Sapporo, Tallinn and
   Helsinki. Larger areas only if they are needed.
   See [tile-production.md](tile-production.md).

7. **Try one more country with each world bake** — not started
   Each time the world map is baked again, map one small area of a
   new country to yozora. Production alone would fit the schema to the
   sources we already know. New Zealand is first, France next.
   This is a small, separate piece of work with its own issue. The
   world map does not wait for it. hfu says when it starts.

8. **Merge Overture into the world map** — later
   The wish for the next generation of the world map.

## Decided (hfu, 2026-12-18)

- Nine planes: zone, contour, stream, boundary, transport,
  building, works, zone-outline, label.
- Plane name `zone`; plane name `works` (structure, then utility).
- `building` is above `transport`. Exceptions are per-feature
  `level`.

## Decided (hfu, 2026-12-27)

- Tile production belongs to mix. ecu reads what mix publishes.
- There is one world map. Its next version is made from the official
  OpenStreetMap planet, baked with cosmotiler, in yozora. It is a
  first-class product of mix, not an aid. This ends the rule of
  2026-12-20 that small scales are not part of mix.
- `osm-world-1` stays in use until the new version is public.

## Provisionally settled (hfu, 2026-12-20)

The three questions that waited for prototype evidence are
settled for now, as the current schema, styles and mappings
already behave. Revisit when new evidence arrives; see
issue #29 for the conditions.

- Transport internal order: rail above road at the same `level`,
  as a display parameter with that default. Road edge and
  component detail is drawn after rail.
- Boundary stays above stream and below transport, one
  `admin-boundary` class. No national border exception yet.
- Label: the internal order and the brightness hierarchy are
  common. Language, script and placement stay with each
  country's data.
