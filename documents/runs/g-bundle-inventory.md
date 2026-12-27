# Geodetic (G) bundles on Source Cooperative

Listed on 2026-12-25 from `s3://smartmaps/foil4gr1/` (all prefixes).
A bundle counts as G when its catalog has no `lat`. Read-only: nothing was
deleted or changed. This list is not an approval to delete anything.

## Status later on 2026-12-25

The equat session deleted, with hfu's approval as it reports, the bundles
that nothing public read: `bvmap-sapporo-1` to `-4`, `etak-tallinn-1`,
`overture-tallinn-1`, `overture-tallinn-2`, and
`dorayaki/nyc-midtown-equaltiles`. A new listing from mix confirms they are
gone. Ten G bundles remain under `mix/`; they wait for the site change.

Copies of all 18 are in `equaltiles-g-archive-2026-12-25/` in hfu's home
directory (private; 48 files, all match its `SHA256SUMS`).

No new A bundle is needed for the current places: `bvmap-sapporo-6`,
`etak-tallinn-3`, `overture-tallinn-4`, `mtk-helsinki-2` and `-4` cover them
(as equat reports the extents and orders; mix compared orders only).
`tools/viewer_seam_test.html` and `tools/check_base_map_latitude.mjs` still
point to deleted bundles and no longer run.

The tables below show the state before the deletion.

## Status on 2026-12-27

A listing of `foil4gr1/mix/` on this day shows 12 `.equat` files and no
directory bundle, so the ten G bundles named above are gone from `mix/`. Other
prefixes were not listed again. The two tools that pointed to deleted bundles
(`tools/viewer_seam_test.html`, `tools/check_base_map_latitude.mjs`) are
removed. The run records that used them keep their names; the tools are in the
history of the repository.

## Under `foil4gr1/mix/` (17)

| Bundle | Form | MB | Orders | A version of the same area | Cited by |
| --- | --- | --- | --- | --- | --- |
| `bvmap-sapporo-1` | directory | 0.7 | 13–15 | `bvmap-sapporo-6.equat` | runs: source-cooperative-upload, bvmap-tile-orientation |
| `bvmap-sapporo-2` | directory | 0.7 | 13–15 | same | runs: bvmap-sapporo-publication |
| `bvmap-sapporo-3` | directory | 0.7 | 13–15 | same | runs: bvmap-sapporo-v3-publication |
| `bvmap-sapporo-4` | directory | 0.8 | 13–15 | same | runs: bvmap-sapporo-v4-publication, latitude-field |
| `bvmap-sapporo-5` * | directory | 0.8 | 13–15 | same | site (`geodeticBundle`), equaltiles-g-and-a, latitude-field |
| `bvmap-sapporo-5.equat` * | .equat | 0.8 | 13–15 | same | equaltiles-g-and-a |
| `etak-tallinn-1` | directory | 1.1 | 12–14 | `etak-tallinn-3.equat` | `tools/viewer_seam_test.html`, runs: source-cooperative-upload, latitude-field |
| `etak-tallinn-2` * | directory | 1.1 | 12–14 | same | site, equaltiles-g-and-a, latitude-field |
| `etak-tallinn-2.equat` * | .equat | 1.0 | 12–14 | same | equaltiles-g-and-a |
| `etak-tallinn-compare-1` (with `order15/`) | directory | 0.9 | 14, 15 | order 15: none (`etak-tallinn-3` stops at 14) | `compare.html`, a site test, runs: tallinn-source-comparison, tallinn-reader-stitching |
| `mtk-helsinki-1` * | directory | 0.5 | 14–15 | `mtk-helsinki-2.equat` (also -3, -4) | site, equaltiles-g-and-a, runs: mtk-helsinki-1, mtk-helsinki-a-extension, helsinki-building-reader-seams, equaltiles-a-publication |
| `mtk-helsinki-1.equat` * | .equat | 0.5 | 14–15 | same | equaltiles-g-and-a |
| `overture-tallinn-1` | directory | 5.5 | 15–16 | `overture-tallinn-4.equat` (14–16) | `tools/check_base_map_latitude.mjs`, runs: source-cooperative-upload, latitude-field |
| `overture-tallinn-2` | directory | 5.5 | 15–16 | same | latitude-field |
| `overture-tallinn-3` * | directory | 7.4 | 14–16 | same | site, equaltiles-g-and-a, overture-tallinn-order-14-release |
| `overture-tallinn-3.equat` * | .equat | 7.4 | 14–16 | same | equaltiles-g-and-a |
| `overture-tallinn-compare-1` (with `order15/`) | directory | 4.5 | 14, 15 | order 15: inside `overture-tallinn-4.equat` | `compare.html`, a site test, runs: tallinn-source-comparison |

`*` `documents/equaltiles-g-and-a.md` froze these eight files (four bundles,
two forms each) as the comparison baseline: "Never overwrite or delete these
files." The change that adds this list lifts that rule.

"Cited by" lists direct URL or name references found with `git grep` on
`origin/main` (vendored files left out). It may miss indirect uses.

## Elsewhere under `foil4gr1/` (1; not a mix bundle)

| Bundle | MB | A version |
| --- | --- | --- |
| `dorayaki/nyc-midtown-equaltiles` (directory) | 116.6 | `dorayaki/nyc-midtown-equat-2026-12-23/nyc-midtown.equat` |

All other EqualTiles bundles found (`dorayaki`, `equat`, `waterloo`, `yotei`)
declare `lat: authalic`. Plain `.pmtiles` files were not checked: they are not
EqualTiles bundles.

## Can they be made again?

Not checked. The current `equat` refuses to bake or pack G. Whether the input
files of the old bakes are still kept was not looked up. Treat a deleted G
bundle as not recoverable unless a copy is saved first (all `mix` G files
together are about 40 MB).

Places other than Source Cooperative (local disks) were not searched.
