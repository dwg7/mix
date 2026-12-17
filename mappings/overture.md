# Overture to yozora mapping

Status: first version, 2026-12-18. `mappings/overture.csv` is the
machine-readable table the transcoder reads (`transcode.py ... overture`).
The text below says what the table cannot.

- Source dataset: Overture Maps, release 2026-12-16.0, schema v2.1.0.
  What each type contains: `mappings/overture-inventory.md`.
- Layer = Overture `type` (`segment`, `building`, `place`, ...).
- Code = `subtype/class`, with `-` for an empty value. Example:
  `road/tertiary`, `commercial/office`, `-/-` (no subtype, no class).
- Rows follow the same rules as `mappings/bvmap.csv`: first matching row
  wins; a row is either explicit codes or patterns (`*`), never both.
- Evidence for the codes: one sample, Sapporo Station area
  (bbox 141.3446,43.0528,141.3666,43.0689). Every explicit code is a code
  seen there. Codes not seen are caught by a pattern row (status
  `provisional`) or reported as unmapped. See
  `documents/runs/overture-sapporo-transcoding.md`.

## Status values

| Status | Meaning |
|---|---|
| `source-spec` | The meaning of the code is in the Overture schema or inventory. |
| `provisional` | A judgment, or a code not yet seen in a sample. |

## Decisions in the table

| Source | Goes to | Why |
|---|---|---|
| `segment` `road/*` | `transport` / `road` | Rank by road class (below). |
| `segment` `rail/*` | `transport` / `rail` | Rank by rail class. |
| `water` lines | `stream` / `river-centerline` | As bvmap `RvrCL`. |
| `water` polygons | `zone` / `water` | |
| `land`, `land_cover`, `land_use` | `zone` / `land`, `landcover`, `settlement` | By the zone internal order. Linear `tree_row` is kept in `landcover` and not drawn. |
| `building` | `building` / `building` | Subtype and class stay as `src_` attributes. |
| `building_part` | `building` / `building-part` | |
| `infrastructure` bridges | `works` / `structure`, state `bridge` | |
| `infrastructure` barriers, platforms, substations, fountains | `works` / `structure` | |
| `infrastructure` points, `land` trees | `label` / `symbol` | hfu: points are symbol, label, or not drawn. `rank` is an importance tier. The style draws no `symbol` today. |
| `place` | `label` / `symbol-text` | `rank` = category weight x confidence. |
| `division_boundary` | `boundary` / `admin-boundary` | Rows exist; no data in the sample. |
| `division_area` | **no row** | Open: see below. |
| `connector` | **no row** | Nodes of the road graph, not map features. Reported as unmapped. |

## How rank, state and level are read

These are judgments. Each is a rule in `tools/transcode.py`, named in
the `rank`, `state`, `level` columns.

- `ov-road`: motorway 1.0, trunk 0.9, primary 0.8, secondary 0.7,
  tertiary 0.6, residential and unclassified 0.4, living_street 0.3,
  service 0.2, track, pedestrian, footway, steps, path, cycleway 0.1.
  `unknown` has no rank (counted as not resolved).
- `ov-rail`: standard_gauge 1.0, subway 0.83, tram 0.67, other 0.5.
  bvmap tells JR from private lines; Overture does not.
- `ov-place`: weight by `basic_category` (hospital, park, historic_site,
  train_station 1.0 ... restaurant, bar, cafe 0.3; default 0.5) times
  `confidence`.
- `ov-flags`, `ov-rail-flags`: `state` is `bridge` or `tunnel` only when
  the flag covers the **whole** feature (`between` is empty). A flag on a
  part of a line leaves the state `surface`. The geometry is not split,
  because transcoding does not change geometry.
- `ov-level`: the `level` property if the feature has one (buildings and
  infrastructure); else the single `level_rules` value if it covers the
  whole line; else 0. Negative levels are read as 0; the original stays
  in `src_level`.

## Open

- **`division_area` has no row.** In Sapporo it is 205 neighborhoods
  (the 丁目 names bvmap draws as labels), 6 macrohoods and some larger
  areas. The polygon is an area, the yozora `boundary` plane is lines.
  Taking its outline would change the geometry. Using the area as a
  label needs a point. The `division` type (named points) was not
  fetched. hfu decides.
- Which `place` categories matter, and the thinning by order, is a bake
  or display decision, not a table. See the run record for what a
  threshold does.
- Pedestrian ways (`footway`, `steps`, `path`) are 1597 of 2717 lines in
  Sapporo and bvmap has none. They are `road` with rank 0.1 and the
  style draws them like any road. See the drawing record.
- Licence: the sample mixes sources (mostly OpenStreetMap, ODbL). The
  `src_sources` attribute keeps them per feature. Attribution is not yet
  handled.
