# Success criteria for a source mapping

Status: first version, 2026-12-18. Proposal for hfu.

Why: "codes not mapped: 0" is a weak signal. A pattern row such as
`RdCL,27*` takes every code under the layer, so a new code is mapped
without anyone looking at it. bvmap, central Sapporo: 8593 features in,
0 unmapped, but only 429 features (5%) came through rows that name
their codes. The other 8164 went through pattern rows.

A mapping is judged on four numbers, not one. Each is produced by the
transcoder report (`report.json`) or by a test.

## 1. Mapped explicitly, and mapped by pattern

| Number | Meaning |
|---|---|
| `features_mapped_explicit` | Features whose code is named in the table. |
| `features_mapped_by_pattern` | Features taken by a `*` or `27*` row. |
| `codes_absorbed_by_pattern` | Distinct (layer, code) pairs taken by a pattern row. |

A row is either all explicit codes or all pattern tokens (checked by a
test). The first row that matches a feature wins, so row order matters:
put explicit rows before the pattern row of the same layer.

A pattern row is allowed. Each code it absorbs must be listed in
`absorbed_detail` with the row's status, so a reviewer can read what
the pattern took. No target is set yet: the aim is to see the ratio,
and to move the codes that carry meaning from pattern to explicit rows.

## 2. Unmapped is reported, never zero by construction

`features_in = features_mapped + features_unmapped`. This is checked in
the code. A source layer with no row at all is unmapped. It is kept in
`unmapped.geojsonl` with all attributes.

## 3. No country knowledge in a style

A style reads only `plane`, `class`, `rank`, `level`, `state`, `name`.
Target: **0** country-specific conditions. Checked by a test: every
`get` in the style files names one of those properties, and no layer
uses `source-layer`. A hard-coded code value (such as `2701`) is not
caught by this test; review must look for it.

## 4. Same area, same style, side by side

Where two sources cover one area (Overture and bvmap in Sapporo;
Overture and ETAK in Tallinn), draw both with the same style and keep
both screenshots in the run record. A difference that needs a style
change is a finding, not a fix to hide.

## What a run record must say

- The four numbers above, for every area.
- The codes absorbed by pattern rows that carry meaning (not noise),
  and a decision: make explicit, or accept.
- Any attribute that could not be read (`rank` or `state` missing).
- What was not checked.

## Open

- Whether a ratio target is useful, or the list is enough.
- Whether `level`, which each source encodes differently, needs its
  own number (share of features with a level above 0, and how it was
  derived).
