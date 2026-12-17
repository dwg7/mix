# AGENTS.md

This file is for coding agents working in this repository.

## What mix is

mix is the Map Interoperability eXperiment.
It maps official topographic data from many countries to one small
core schema, then draws every country with one display style.

Design notes use the name yozora. The core schema is the yozora
schema.

## Work plan

1. Fix a first version of the yozora schema.
2. Transcode bvmap to the yozora schema. Define what transcoding
   means. Draw the result in nightsky and starlight styles.
3. Transcode Overture to the yozora schema. Draw the result in
   nightsky and starlight styles.
4. Transcode Estonia ETAK to the yozora schema. Draw the result
   in nightsky and starlight styles.
5. Review at scale. Iterate.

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
- Merges are made by hfu. Agents do not merge.
- Commit author email: 18297+hfu@users.noreply.github.com

## Layout

- `schema/` — the yozora core schema
- `mappings/` — per-source mapping tables (bvmap, overture, etak)
- `documents/` — design notes and decisions
- `docs/` — GitHub Pages site

## Agents

Multiple agents work in this repository. Work is split by issue.
Each agent works on a branch and opens a pull request.
