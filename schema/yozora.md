# yozora core schema, v1 (first version)

Status: draft for hfu to review. 2026-12-18.
Source of the order: `documents/yozora/planes-v1-proposal.md`.
Anything not decided by hfu is marked **Open**. Names marked
"provisional" are proposals.

## Idea

The schema is a stack of planes, from the ground to labels.
Drawing order is the schema. A plane says what kind of thing it holds
and where it sits. Colors, widths and density are not in the schema;
they belong to styles.

Coarse in the planes, fine in the attributes. Nothing is dropped
(`documents/transcoding.md`).

## Planes, bottom to top

| # | Plane | Holds |
|---|---|---|
| 1 | `zone` | The ground and its institutional division. Areas. |
| 2 | `contour` | Contour lines, landform lines, depth lines, elevation values, survey points. |
| 3 | `stream` | Rivers, waterlines, coastlines. Lines. |
| 4 | `boundary` | Administrative boundaries. |
| 5 | `transport` | Roads and railways. |
| 6 | `building` | Buildings, including their 3D forms. |
| 7 | `works` | Linear works: bridges, embankments, power lines. |
| 8 | `zone-outline` | Outlines of regulated areas. |
| 9 | `label` | Names, text, symbols. |

Nine planes. The names `zone` and `works` are decided (below).

### Internal order

Each plane may have an internal order, bottom to top.

| Plane | Internal order |
|---|---|
| `zone` | `land` → `water` → `landcover` → `settlement` → `regulated` |
| `contour` | lines → elevation labels and survey points. Labels may mask lines. |
| `transport` | by `level`, then `rail` and `road`. The rail/road order is a **display parameter** (**Open**: default). |
| `building` | by `level`. 2D footprint, then height, then 3D forms. |
| `works` | `structure` (bridge, embankment) → `utility` (power line). Structures are near transport, so low. Power lines are in the air, so high. |
| `label` | `symbol` → address and facility name → place name → administrative name. Text wins over a symbol where they overlap. |

`level` is grade separation. Plane order is fixed: `building` is
above `transport` (decided). A feature that breaks this, such as a
station building over tracks or a bridge over a building, is handled
by its `level`, not by changing the plane order.

Drawing rule used by the prototype styles: features of level 0 follow
the plane order. Features of `transport` and `building` with level
1 or more are drawn after all level 0 features of both planes,
level by level, `transport` then `building` inside one level. This
is the rule bvmap shows. It is a prototype rule, not yet a fixed part
of the schema (**Open**: whether it applies to other planes).

### Exceptions

- Survey-point symbols and elevation values live in `contour`, not
  in `label`. The rule "symbols are `label`" has this one exception:
  it is decided by what the symbol is for, not by what it looks like.
- The same real object can be on two planes: a regulated area is a thin
  surface in `zone` (regulated) and a strong outline in `zone-outline`.

## Feature properties

Every yozora feature has these properties. Geometry is carried over.

| Property | Type | Rule |
|---|---|---|
| `plane` | string | One of the nine plane names. Required. |
| `class` | string | Small vocabulary inside the plane. Required. |
| `rank` | number 0..1 | Importance. Optional. Styles map it to width and brightness. |
| `level` | integer | Grade separation. Default 0. |
| `state` | string | `surface`, `bridge`, `tunnel`, `underground`. Optional. |
| `name` | string | Text of a label. Optional. |
| `src_dataset` | string | Required. |
| `src_layer` | string | Required. |
| `src_code` | any | Required if the source has one. |
| `src_<attr>` | any | Every other source attribute, kept as is. |

## Classes in v1

The draft list follows the bvmap, ETAK, and Overture mappings and
both styles. Plane-wide layers also draw the mapped classes on that
plane, for example `building/building-part`.

| Plane | Mapped classes | Unused classes |
|---|---|---|
| `zone` | `water`, `land`, `landcover`, `settlement` | `regulated` |
| `contour` | `contour`, `depth-contour`, `landform-line`, `elevation-value` | |
| `stream` | `coastline`, `river-centerline`, `waterline`, `water-line-annotation` | |
| `boundary` | `admin-boundary` | |
| `transport` | `road`, `road-edge`, `road-component`, `rail`, `rail-track`, `ferry` | |
| `building` | `building`, `building-part` | |
| `works` | `structure`, `power-line` | |
| `zone-outline` | `special-district-line` | |
| `label` | `symbol`, `text`, `symbol-text`, `road-number` | |

A `label` feature may be a point or a line. A line label (a road name) is
text set along the line; its `name` is the text.

`transport/road-component` draws line features as lines. Polygon
outlines are omitted because they include tile cuts.

`transport/ferry` is a ferry route (a line over water). It is drawn
dashed and does not count as a road.

Reserve `zone/regulated` for a light fill on regulated areas, below
their `zone-outline` line. Add the fill when a source maps regulated
area polygons. No current mapping or style uses this class.

## What is not in the schema

- Colors, line widths, opacity, density. (Styles.)
- Zoom ranges. (Display or bake choice.)
- Tile layout. (EqualTiles baking.)
- Country grades and codes. (Mapping tables, plus `src_*`.)

## Decided (hfu, 2026-12-18)

1. Plane name `zone`. Internal order: land, water, landcover,
   settlement, regulated. (Water above land: hfu, 2026-12-26, as
   nightsky draws it.)
2. Plane name `works`. Internal order: structure, then utility.
3. `building` is above `transport`. Exceptions are per-feature `level`.

## Open

Waiting for prototype evidence (do not settle yet):

1. **Rail above road, or road above rail**, inside `transport`.
   Proposal: a display parameter. bvmap/nightsky draws rail above road
   at the same level; the 2012 GSI display standard puts road above
   rail for displacement priority, which does not decide drawing order.
2. **Boundary position and the national border.** `boundary` now sits
   above `stream` and below `transport`. The national border may be an
   exception: strong, and raised to just below `label`.
3. **How much of `label` is common.** Proposal: share the brightness
   hierarchy and the internal order only. Language, script and
   placement stay with each country's data.

Other open points of the first version:

4. **The `level` drawing rule** above, and how far it reaches.
5. **`rank` normalization.** Country road grades and widths do not
   have the same number of steps. v1 only fixes the range, 0 to 1.
6. **`class` vocabulary.** Review the draft list as more sources are
   mapped.
7. **The name `yozora`** itself is not yet confirmed.
