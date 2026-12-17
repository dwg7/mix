# Run record: transcoding Overture to yozora (Sapporo and Tallinn)

2026-12-18. Issue #14. Source: Overture release 2026-12-16.0, schema v2.1.0.
Mapping: `mappings/overture.csv` (explained in `mappings/overture.md`).

## Areas

| Area | Bounding box (W,S,E,N) | Source features |
|---|---|---|
| Sapporo Station | 141.3446, 43.0528, 141.3666, 43.0689 | 32309 |
| Tallinn Old Town | 24.735, 59.432, 24.757, 59.447 | 20849 |

## How to reproduce

```
python3 tools/overture_extract.py 141.3446 43.0528 141.3666 43.0689 out/ov-sapporo
cat out/ov-sapporo/*.geojsonl > out/overture-sapporo/src.geojsonl
python3 tools/transcode.py out/overture-sapporo/src.geojsonl mappings/overture.csv out/overture-sapporo overture
```

The same for Tallinn. Needs the `duckdb` command and network. Overture
changes by release; the counts below are for 2026-12-16.0.

## The table was written twice

The first table was written from the Sapporo sample only. It was then run
on Tallinn **before** any change, to see how much of an unseen area it
covers. Then rows were added for codes first seen in Tallinn, and both
areas were run again.

| | Sapporo, pass 1 | Tallinn, pass 1 | Sapporo, pass 2 | Tallinn, pass 2 |
|---|---:|---:|---:|---:|
| Features in | 32309 | 20849 | 32309 | 20849 |
| Out | 27601 | 14419 | 27906 | 15321 |
| Unmapped | 4708 | 6430 | 4403 | 5528 |
| Codes not mapped | 18 | 57 | 17 | 20 |
| Mapped by explicit codes | 12599 | 10693 | 12904 | 11595 |
| Mapped by pattern rows | 15002 | 3726 | 15002 | 3726 |

In = out + unmapped in every column.

Pass 1 on Sapporo is "explicit 100%" outside `place` by construction: the
rows list the codes seen there. The honest number is Tallinn pass 1:
**57 codes (6430 features, 31%) were not in the table.** The Overture
vocabulary of `subtype/class` is wide, and a table written from one
city does not cover the next. This is the expected cost of explicit
rows. The unmapped output shows exactly what is missing.

## What stays unmapped in pass 2, and why

| Layer | Sapporo | Tallinn | Reason |
|---|---:|---:|---|
| `connector` | 4142 | 3694 | Nodes of the road graph, not map features. No row on purpose. |
| `division_area` | 222 | 40 | Areas, not lines or points. Open question, see `mappings/overture.md`. |
| `infrastructure` | 39 | 1783 | Individual parking spaces (1736 in Tallinn); toilets, benches, charging stations and bicycle parking that arrive as areas or lines instead of points. No plane holds them without a geometry change. |
| other | 0 | 11 | `segment` subtype `water` (ferry lines, 7), `bathymetry` (3), one `land` line. |

Outside the first two lines (which are decisions), the unmapped share is
39 of 32309 in Sapporo and 1794 of 20849 in Tallinn.

## Output by plane (pass 2)

| Plane | Sapporo | Tallinn |
|---|---:|---:|
| zone | 559 | 1148 |
| contour | 0 | 4 |
| stream | 15 | 1 |
| transport | 2717 | 2301 |
| building | 3073 | 2457 |
| works | 242 | 1120 |
| label | 21300 | 8290 |

Label is mostly `place` (15002, 3375), single trees and street furniture.

## Hypotheses of issue #14

1. **Point features have no plane.** Held. 6298 points in Sapporo (4267
   infrastructure, 2031 trees) go to `label` / `symbol` with a rank tier.
   No new plane was needed. The style draws no `symbol` today, so they
   are carried and not drawn.
2. **Place is a function of importance and order.** Held in one sense:
   15002 places make the map unreadable; keeping `rank` >= 0.5 leaves 382
   in Sapporo and 217 in Tallinn and the map reads well (drawing record).
   Not decided: the threshold per order, and whether `rank` (category
   weight x confidence) is the right importance. It is a bake or display
   step, not part of the table.
3. **Level differs per source.** Held, in part. Of 2717 Sapporo segments,
   193 have `level_rules`; in 93 the rule covers the whole line and gives
   `level` 1 (Tallinn: 34 of 97). The other 100 have rules on parts of the
   line, and 77 Sapporo segments have a bridge or tunnel flag on part of
   the line. These stay level 0 and state `surface`, because transcoding
   does not split geometry. So grade separation is visible only where
   Overture marks the whole line. Bridges that Overture gives as
   `infrastructure` (202 in Sapporo) carry `level` and become `works` with
   state `bridge`.
4. **Contour stays empty.** Held for Sapporo (0). Tallinn has 4 contour
   features, all cliffs mapped as `landform-line`. The style works without
   contours.
5. **Pattern rows hide meaning.** Not the way expected. Overture has few
   named codes and the table is mostly explicit rows (pass 1: 46% of the
   mapped features in Sapporo, 74% in Tallinn; most of the rest is `place`,
   which has no code). The risk is the opposite one: new areas bring unseen codes.
   This is why the unmapped report matters.

## Checks run

- `python3 -m unittest tests/test_transcode.py` (11 tests, OK), including
  an Overture rule test and the no-mixed-rows test for both tables.
- bvmap Sapporo is unchanged: 8593 in, 8593 out, the same output file
  (md5 compared before and after the change to `tools/transcode.py`).

## Not done here

- No ETAK. Tallinn is Overture only; the side-by-side with ETAK comes
  after the ETAK mapping.
- No `division` type (named points), no `address`.
- Attribution and licence per feature are kept in `src_sources` but not
  yet reported.
