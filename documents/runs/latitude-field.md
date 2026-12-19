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

## Published (2026-12-20, after hfu's `source-coop login` and go)

| Place | Bundle on Source Cooperative | Made from |
|---|---|---|
| Tallinn, ETAK | `etak-tallinn-2` | `etak-tallinn-1` (new directory) |
| Tallinn, Overture | `overture-tallinn-2` | `overture-tallinn-1` (new directory) |
| Sapporo, bvmap | `bvmap-sapporo-5` | `bvmap-sapporo-4` downloaded from the public URL |

`docs/places.json` points the three places at these. Public checks: each
`index.json` says `latitude: geodetic`; the PMTiles lengths are 1047235,
5534514 and 840816 bytes (equal to the sources); CORS answers `*`.
Local site with the public URLs, zoom 16, mix features in view: ETAK 1883,
Overture 3891, Sapporo 2178.

### Mistake and repair

I first made the Sapporo copy from my local `out/bvmap-sapporo`, an older
bake, named it `-2` and uploaded it. `bvmap-sapporo-2` already existed
(published 2026-12-19, the corrected bundle that
`documents/runs/bvmap-sapporo-publication.md` links) and I overwrote it
without listing the target first. The site read `-4`, so no page changed.
The original files were still in a temporary directory of the earlier
run; I copied them back. `-2` is again 723366 bytes, made
2026-12-18T20:53:30Z. Rule for next time: list the target prefix before
every upload, and take the next free number.

## Not done

- The field is not in the PMTiles metadata. That needs the baker (outside
  this repository).
- Old directories (`-1`, `-2`, `-3`, `-4` where they exist) are kept. They
  are deleted only with hfu's go.
