# Plan

## Goal

Bring official topographic data from many countries into one map,
with one core schema and one display style.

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

5. **Review and iterate** — current step
   Review at scale. Fix the schema where the sources
   do not fit. Repeat. Next sources are chosen from
   [roadmap.md](roadmap.md); Finland is first and may start
   with a claim issue.

## Decided (hfu, 2026-12-18)

- Nine planes: zone, contour, stream, boundary, transport,
  building, works, zone-outline, label.
- Plane name `zone`; plane name `works` (structure, then utility).
- `building` is above `transport`. Exceptions are per-feature
  `level`.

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
