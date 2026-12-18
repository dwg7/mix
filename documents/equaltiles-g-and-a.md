# EqualTiles G and A

Names set by hfu, 2026-12-19. They replace the earlier names S (sphere)
and E (ellipsoid), which are not used.

- **EqualTiles G** cuts the tiles by **geodetic** latitude: z = sin(latitude)
  with the WGS84 latitude as it is.
- **EqualTiles A** cuts the tiles by **authalic** (equal-area) latitude: the
  WGS84 latitude is converted first, then z = sin(authalic latitude).
- In both, the payload (the coordinates inside tiles and in the data) is
  geodetic latitude and longitude. Only the cut differs.

## Where things stand (checked 2026-12-19)

| Layer | Cut | Basis |
|---|---|---|
| EqualTiles SPEC v0.1, written | G | SPEC §2: "Latitude is geodetic latitude on WGS84", z = sin(latitude). `main` and the branch `lod2-spec-data` say the same; the last spec commit is 2026-12-08 |
| Maintainer's direction, not written | A | hfu, 2026-12-19. Not in the public spec, branches, commits or issues |
| Public base map `osm-world-base-mlt` (made 2026-12-05) | G | measured, see below |
| mix: baker, reader, the three bundles | G | `healpix.js` `lonLatToXYF` uses `sin(lat)` on the input; no authalic code exists |

The spec is behind the direction. mix follows the written spec.

## Evidence that the base map is G

`documents/runs/base-map-latitude-and-seam.md`, script
`tools/check_base_map_latitude.mjs`. Road vertices of one order-12 base tile over
Tallinn, decoded as G, lie within 15 m of our Overture roads for 95% of the
vertices (median 0.1 m). Decoded as A, the median is 11.7 km.

## Why the choice matters

- A cell cut by G and the same cell cut by A are about 12 km apart at
  60°N (about 0.11° of latitude). A G reader on an A bundle, or the reverse, draws
  features about 12 km off. Nothing in the data says which one a bundle is.
- G is exactly equal-area on a sphere only. On WGS84, cell area per equal step of z
  changes with latitude: −0.45% (equator) to +0.90% (pole) of the mean, pole to
  equator 1.0135; Tallinn +0.55%, Sapporo +0.18%. This is our calculation from the
  ellipsoid area element, (1−e²)/(1−e²z²)², and is not checked against another
  source. A removes the spread. The name "equal-area" in the README and on the site
  is the EqualTiles name; this note is where the exact statement lives.

## Rules for mix

1. Use G everywhere until the EqualTiles spec defines A.
2. Do not mix G and A in one map.
3. An A experiment is allowed. It is kept under `documents/runs/`, states its
   formula, and is called `A-draft`. It is not published as A until the
   maintainer's spec exists, because small differences (constants, how the
   inverse is computed) would make a second, different "A".
4. Catch up when A is specified. Do not get ahead of it.

## Proposal: say which cut a bundle has (not done yet)

Add `"cut": "geodetic"` or `"cut": "authalic"` to `healpix` in the bundle
`index.json`, and let the reader refuse a bundle whose cut it does not support.
The three published bundles (`etak-tallinn-1`, `overture-tallinn-1`,
`bvmap-sapporo-1`) have no such field; they are G. Change the baker after
the spec says what the field is called, so mix does not invent its own.

## What catching up on A would take

- Baker: `toFaceXY` in `cellassign.mjs`, `lonLatToXYF` and `xyfToLonLat` in
  `healpix.js`.
- Reader: `lonLatToPlane` and `planeToLonLat`.
- Bake the three bundles again from the same inputs (they are reproducible),
  and publish them under new directory names (`-2`); the old ones are deleted
  only with hfu's go (`documents/publishing.md`).
