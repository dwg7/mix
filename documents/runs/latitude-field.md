# Latitude cut field in the three bundles

Date: 2026-12-20. Issue: dwg7/mix#59.

## Decision (hfu, 2026-12-20)

Field name: `latitude` (dorayaki's name). Values: `geodetic` (EqualTiles G),
`authalic` (EqualTiles A). Absent means `geodetic`.

The three bundles are cut by geodetic latitude, so they say
`latitude: "geodetic"`. They are not rebaked as A: the base map
osm-world-base-mlt is G (measured, `documents/runs/base-map-latitude-and-seam.md`),
`AGENTS.md` forbids mixing G and A in one map, and neither the baker nor
the vendored reader can cut by authalic latitude yet. An A bundle will say
`latitude: "authalic"` and be named `A-draft` until the EqualTiles spec
adopts A.

## What was done

`tools/add_latitude_field.py SRC DST` copies a bundle and adds `latitude`
to `index.json`. Tiles are copied byte for byte.

| Bundle | SHA-256 of the PMTiles (first 12), old = new | Field |
|---|---|---|
| etak-tallinn → `-2` | `bf46c6b370ab` | `latitude: geodetic` |
| overture-tallinn → `-2` | `01061e051273` | `latitude: geodetic` |
| bvmap-sapporo → `-2` | `0c65bcf854a1` | `latitude: geodetic` |

Because the tiles are identical, cell borders cannot have moved.
Nothing was spot checked beyond the hash.

## Site guard (local, real tiles)

| Bundle | Result |
|---|---|
| ETAK `-2`, `latitude: geodetic` | draws, 1030 mix features in view at zoom 16.5, no note |
| ETAK copy with `latitude: authalic` | refused: "The bundle of Tallinn Old Town, ETAK is cut by authalic latitude; this page reads geodetic (EqualTiles G) only." |

## Not done

- Upload of the `-2` directories to Source Cooperative: needs hfu's
  `source-coop login` (not logged in at the time of writing) and the
  switch of the three bundle URLs in `docs/places.json`.
- The field is not in the PMTiles metadata. That needs the baker (outside
  this repository).
- Old directories are kept. They are deleted only with hfu's go.
