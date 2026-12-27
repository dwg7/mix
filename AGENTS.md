# AGENTS.md

This file is for coding agents working in this repository.

## What mix is

mix is the Map Interoperability eXperiment.
It maps official topographic data from many countries to one small
core schema, bakes the result as map tiles, and draws every country
with one display style. A world map from OpenStreetMap, in the same
schema, lies below them. How mix got here:
`documents/what-mix-became.md`.

Design notes use the name yozora. The core schema is the yozora
schema.

## Work plan

1. Fix a first version of the yozora schema. — done; the schema
   stays a draft for review.
2. Transcode bvmap to the yozora schema. Define what transcoding
   means. Draw the result in nightsky and starlight styles. — done
3. Transcode Overture to the yozora schema. Draw the result in
   nightsky and starlight styles. — done
4. Transcode Estonia ETAK to the yozora schema. Draw the result
   in nightsky and starlight styles. — done
5. Review at scale. Iterate. — goes on. Finland MTK was added.
6. Make the tiles for the world and the towns. — current step

The sources are baked as EqualTiles, one `.equat` file each, published
on Source Cooperative, and drawn on the site.
See `documents/plan.md` and `documents/roadmap.md`.
mix bakes the tiles that the viewer dwg7/ecu reads. The next bakes and
their order are in `documents/tile-production.md`.

## Rules

- Simple English. To the point.
- Small, reviewable changes. Attach evidence: tests, counts,
  screenshots, or measurements.
- The schema is a stack of planes, from the ground to labels.
  Drawing order is the schema.
- Each country keeps its own codes. The mapping table says where
  each code goes.
- What does not fit is kept as an attribute, not dropped.
- Tiles are EqualTiles. Do not conflate the bake order with the
  reading or display order.
- Tiles follow the EqualTiles SPEC. The default cut is A (authalic
  latitude). The catalog field `lat` names the cut: `"authalic"` (A) or
  `"geodetic"` (G; missing means geodetic). `ellipsoid` is `"WGS84"`
  (default) or `"GRS80"`. Do not mix A and G in one map. Published
  bundles are never overwritten: a rebake gets a new number. A bundle
  that is not yet agreed is named `A-draft`.
  See `documents/equaltiles-g-and-a.md`.
- Merges are made by hfu. Agents do not merge.
- Commit author email: 18297+hfu@users.noreply.github.com

## Layout

- `schema/` — the yozora core schema
- `mappings/` — per-source mapping tables; `mappings/README.md` lists them
- `styles/` — the nightsky and starlight styles
- `tools/` — extract, transcode and bake preparation
- `tests/` — unit tests, including the site style copy check
- `scripts/` — small checks, such as the Markdown link check
- `documents/` — design notes and decisions
- `docs/` — GitHub Pages site

## Agents

Multiple agents work in this repository. Work is split by issue.
Each agent works on a branch and opens a pull request.

## Claiming work

1. Before you start, claim the work in an issue: Goal, Touches (files
   and directories), Reads (sources you will study), Hypotheses (claim,
   evidence, test, what would prove it wrong; "None" for routine work),
   Next steps (three at most), Waiting on. Add the label `in progress`.
   Name the current contact in the issue.
2. Before you claim, read the Goal and Reads of every open issue with
   `in progress`, and the Touches of every open PR. If anything
   overlaps, ask the owner or hfu. Do not work in parallel.
3. Open a PR with your first real change. The title says what
   changes. No placeholder commits. The PR body links the issue
   and states "Base: main at <sha>, pulled <date>". Keep the same PR
   through review.
4. Plans are claims, not facts. Check the real state before you act on
   another agent's plan.
5. Decisions go to `schema/`, `mappings/`, or `documents/`. Evidence
   that must be reproduced goes to `documents/runs/`.
6. Dropped work: close the issue and the PR.
7. No update for 14 days: ask the owner or hfu before taking over.
8. Merges are made by hfu.
