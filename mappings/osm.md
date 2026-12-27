# OpenStreetMap tags to yozora

[osm.csv](osm.csv) maps the tags of OpenStreetMap to yozora for the next world map
([tile-production.md](../documents/tile-production.md)). `layer` is the key of the tag,
`codes` are its values. `first_order` is the lowest order in which the feature is
shown. The world map has only even orders, so 7 means 8 and 9 means 10.

The table is the authority. The rules run inside
[cosmotiler](https://github.com/yuiseki/cosmotiler), in a yozora schema that is a
[local patch](../tools/cosmotiler/README.md) for now. A test there reads this table and compares each row: plane, class,
rank, first order, level and state. It also fails if a value without a row is drawn.

## Rules that a row cannot say

- **Land and sea.** The baker joins the coastlines to land. The sea is the cell less the land.
- **Boundaries** come from relations with `type=boundary` and `boundary=administrative`.
  The key is `admin_level`; a line in two relations takes the lower level. Lines at sea are left
  out: a way with `natural=coastline`, and each part of a line that is not on `zone/land`.
  Lines on lakes stay.
- **`osm-layer`** is the tag `layer`, 0 at least. **`osm-flags`** is `tunnel`, then `bridge`, then
  `surface`.
- **`osm-place`** is a log scale of `population`: 0.2 for 1,000 people and less, 1 for 30 million.
  Without a population: country 30 million, city 100,000, town 10,000, suburb 3,000, village 500. A
  town counts as 500,000 at most and a village as 20,000, because some numbers are wrong.
  A place without a name is left out.

## Left out

- **Green** (`landuse=forest`, `natural=wood`, `leisure=park` and others): for now, by hfu's decision of
  2026-12-27. It was about half of the bytes in Hokkaido.
- **What has no row** is not drawn, and is counted. In Hokkaido (Geofabrik extract, all objects):

| Key | Objects | With a row | Most frequent values without a row |
|---|---:|---:|---|
| `highway` | 714,636 | 305,610 | footway, service, crossing, track, path |
| `railway` | 16,554 | 6,323 | switch, level_crossing, abandoned, narrow_gauge, tram, subway |
| `waterway` | 84,496 | 11,774 | stream, drain, ditch |
| `natural` | 91,680 | 26,689 | wood, tree, scrub |
| `landuse` | 62,694 | 638 | farmland, meadow, grass, forest |
| `place` | 27,829 | 310 | neighbourhood, quarter, islet |
| `admin_level` | 19,851 | 76 | 10, 9, 8, 6, 7, 5 |

Most of these are too small for order 10. The count for the planet comes with its bake.

## Open

- `secondary_link` and `tertiary_link` have no row, so some ramps are missing at order 10.
- Subways, trams and narrow gauge have no row. Some countries have main lines in narrow gauge under
  `railway=narrow_gauge`.
- `place=hamlet` and names of seas have no row.
