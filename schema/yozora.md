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
| 7 | `utility-structure` | Linear works on the ground: bridges, dikes, power lines. |
| 8 | `zone-outline` | Outlines of regulated areas. |
| 9 | `label` | Names, text, symbols. |

Nine planes. Plane names `zone` and `utility-structure` are
**Open** (below).

### Internal order

Each plane may have an internal order, bottom to top.

| Plane | Internal order |
|---|---|
| `zone` | `water` → `land` → `landcover` → `settlement` → `regulation` |
| `contour` | lines → elevation labels and survey points. Labels may mask lines. |
| `transport` | by `level`, then `rail` and `road`. The rail/road order is a **display parameter** (**Open**: default). |
| `building` | by `level`. 2D footprint, then height, then 3D forms. |
| `utility-structure` | `structure` (bridge, dike) → `utility` (power line) |
| `label` | `symbol` → address and facility name → place name → administrative name. Text wins over a symbol where they overlap. |

`level` is grade separation. A feature with `level` above 0 is drawn
above level 0 of its plane. How `level` interacts with the plane order
across planes is **Open** (see the building and transport question).

### Exceptions

- Survey-point symbols and elevation values live in `contour`, not
  in `label`. The rule "symbols are `label`" has this one exception:
  it is decided by what the symbol is for, not by what it looks like.
- The same real object can be on two planes: a regulated area is a thin
  surface in `zone` (regulation) and a strong outline in `zone-outline`.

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

Free text per plane for now. These are the values the bvmap mapping
uses; other sources may add more (**Open**: fix a list at step 5).

| Plane | Classes used so far |
|---|---|
| `zone` | `water`, `land`, `landcover`, `settlement`, `regulation` |
| `contour` | `contour`, `depth-contour`, `landform-line`, `elevation-value` |
| `stream` | `coastline`, `river-centerline`, `waterline`, `water-line-annotation` |
| `boundary` | `admin-boundary` |
| `transport` | `road`, `road-edge`, `road-component`, `rail`, `rail-track` |
| `building` | `building` |
| `utility-structure` | `structure`, `power-line` |
| `zone-outline` | `special-district-line` |
| `label` | `text`, `symbol-text`, `road-number` |

## What is not in the schema

- Colors, line widths, opacity, density. (Styles.)
- Zoom ranges. (Display or bake choice.)
- Tile layout. (EqualTiles baking.)
- Country grades and codes. (Mapping tables, plus `src_*`.)

## Open

These are for hfu to decide. Proposals only.

1. **Plane names.** `zone` is narrow for "the whole ground";
   `surface` or `base` are alternatives. `utility-structure` is
   provisional; `works`, `infra`, `line-work` are alternatives.
2. **Rail above road, or road above rail.** Proposal: keep the plane
   order fixed, and make the order inside `transport` a display
   parameter. Default not set. The 2012 GSI display standard puts road
   above rail for displacement priority; this does not decide drawing
   order. bvmap/nightsky draws rail above road at the same level.
3. **Building above transport, or transport above building.**
   The order above puts `building` over `transport`. bvmap/nightsky
   draws buildings over roads and rails of the same level, but draws
   bridges of a higher level over buildings of a lower level. So in
   bvmap it is decided per `level`, not per plane. See
   `mappings/bvmap.md`.
4. **Boundary position and the national border.** Now `boundary` sits
   above `stream` and below `transport`. The national border may be an
   exception: strong, and raised to just below `label`. Not decided.
5. **How much of `label` is common.** Proposal: share the brightness
   hierarchy and the internal order only. Language, script and
   placement stay with each country's data.
6. **`rank` normalization.** Country road grades and widths do not
   have the same number of steps. v1 only fixes the range, 0 to 1.
7. **`class` vocabulary.** Free text now; fix a list after the three
   sources are mapped.
8. **The name `yozora`** itself is not yet confirmed.
