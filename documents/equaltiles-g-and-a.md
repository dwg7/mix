# EqualTiles G and A

Names set by hfu, 2026-12-19. They replace the earlier names S (sphere)
and E (ellipsoid), which are not used.

- **EqualTiles G** cuts the tiles by **geodetic** latitude: z = sin(latitude)
  with the WGS84 latitude as it is.
- **EqualTiles A** cuts the tiles by **authalic** (equal-area) latitude: the
  WGS84 latitude is converted first, then z = sin(authalic latitude).
- In both, the payload (the coordinates inside tiles and in the data) is
  geodetic latitude and longitude. Only the cut differs.

## Transition decision (2026-12-21)

[Issue #97](https://github.com/dwg7/mix/issues/97) records hfu's decision:
move mix to EqualTiles A and use one `.equat` file per bundle by default.
Use Yoshida's A base map and place names. This replaces the previous
decision to stay on G while the background map was G. Yoshida's
[data catalog](https://github.com/kenjiyoshidahome2026-bit/equaltiles/blob/main/DATA.md)
says the current releases use A on WGS84 and the older G releases
were withdrawn.

Until 2026-12-25 four G bundles (`bvmap-sapporo-5`, `etak-tallinn-2`,
`overture-tallinn-3`, and `mtk-helsinki-1`, in both directory and `.equat`
form) were frozen as the comparison baseline. That rule is lifted: hfu
decided that G bundles are deleted once nothing public reads them, with a
private copy kept. See [the G bundle inventory](runs/g-bundle-inventory.md).
Give A bundles new versioned names. Each map uses only one cut for all its
sources.

The [EqualTiles SPEC](https://github.com/kenjiyoshidahome2026-bit/equaltiles/blob/main/SPEC.md)
names the cut with `lat` in the catalog. Missing `lat` means G.
New A bundles declare `lat: "authalic"` and their ellipsoid
(WGS84 by default, or GRS80).

Verify the reader against real A data before publishing A rebakes.
After rebaking the four bundles and verifying the A base map, switch
the default to A `.equat`. Keep the G directory route for comparison.

## Historical state (2026-12-19)

| Layer | Cut | Basis |
|---|---|---|
| EqualTiles SPEC v0.1, written | G | SPEC §2: "Latitude is geodetic latitude on WGS84", z = sin(latitude). `main` and the branch `lod2-spec-data` say the same; the last spec commit is 2026-12-08 |
| Maintainer's direction, not written | A | hfu, 2026-12-19. Not in the public spec, branches, commits or issues |
| dorayaki, Nagasaki prefecture bake, in progress and not published (started 2026-12-17) | A | reported by the dorayaki orchestration session and by hfu in UNopenGIS/7#1043 on 2026-12-19, from `src/equaltiles/geo.ts` on its unpushed branch `claude/dorayaki-equaltiles-sasebo`; mix has not read that file. Its earlier trials (Sasebo, NYC Midtown) are G |
| Public base map `osm-world-base-mlt` (made 2026-12-05) | G | measured, see below |
| mix: baker, reader, the three bundles | G | `healpix.js` `lonLatToXYF` uses `sin(lat)` on the input; no authalic code exists |

The spec is behind the direction. mix follows the written spec. An A
implementation exists (dorayaki's), so A is not only a direction; it is not
specified in public yet.

### The dorayaki A, as reported (not verified by mix)

- Standard authalic latitude in closed form on WGS84: f = 1/298.257223563,
  e² = f(2 − f), q(s) = (1 − e²)(s/(1 − e²s²) − ln((1 − es)/(1 + es))/(2e)) with
  s = sin(geodetic latitude), QP = q(1), authalic β = asin(q(sin φ)/QP); the poles
  are returned as they are. This is the same closed form that mix used in its
  check script.
- Inverse (authalic to geodetic): a series start (terms in sin 2β, 4β, 6β, to e⁶),
  then up to 4 Newton steps on q. mix's check script uses bisection instead; the
  two should agree to rounding, which has not been compared.
- The upstream HEALPix code is untouched: latitude is converted before and after, and
  authalic latitude is used only to draw tile edges. Positions inside tiles stay
  geodetic.
- The catalog `index.json` gets `latitude: "authalic"`, and the archive metadata gets
  the same value. A catalog without it is read as geodetic.

## Evidence that the base map is G

`documents/runs/base-map-latitude-and-seam.md`, script
`tools/check_base_map_latitude.mjs` (removed on 2026-12-27). Road vertices of one order-12 base tile over
Tallinn, decoded as G, lie within 15 m of our Overture roads for 95% of the
vertices (median 0.1 m). Decoded as A, the median is 11.7 km.

## Why the choice matters

- A cell cut by G and the same cell cut by A are about 12 km apart at
  60°N (about 0.11° of latitude). A G reader on an A bundle, or the reverse, draws
  features about 12 km off. The shift is largest near 45°N: 0.128° (about 14 km).
  Nagasaki (32.7°N) 0.117°, Sapporo (43.1°N) 0.128°, Tallinn (59.4°N) 0.112°.
  Nothing in the data says which one a bundle is.
- G is exactly equal-area on a sphere only. On WGS84, cell area per equal step of z
  changes with latitude: −0.45% (equator) to +0.90% (pole) of the mean, pole to
  equator 1.0135; Tallinn +0.55%, Sapporo +0.18%. This is our calculation from the
  ellipsoid area element, (1−e²)/(1−e²z²)², and is not checked against another
  source. A removes the spread. The name "equal-area" in the README and on the site
  is the EqualTiles name; this note is where the exact statement lives.

## Open: which ellipsoid constants

The spec and the dorayaki A use WGS84 (f = 1/298.257223563). hfu has asked in
UNopenGIS/7#1043 whether to take GRS80 (f = 1/298.257222101), the Japanese survey
law ellipsoid, for A. The effect is below the data: the polar radius differs by
0.105 mm and the authalic latitude, which draws the tile edges, by at most
6.3×10⁻¹⁰ degrees (0.07 mm); both recomputed by mix. It is a choice to be made
once, in the spec, and written into the metadata. G does not depend on it.

## The field that says the cut

Decided by the SPEC on 2026-12-20: `lat` and `ellipsoid` (above). Our copies
made earlier that day say `latitude: "geodetic"`
(`etak-tallinn-2`, `overture-tallinn-3`, `bvmap-sapporo-5` and `mtk-helsinki-1`). A reader of the
SPEC ignores that name and reads them as geodetic, which is right. A bundle
with `latitude: "authalic"` only would be read as G, about 12 km off, so never
write that; `tools/add_latitude_field.py` writes `lat`.

## 2026-12-25: the site shows A only

EqualTiles SPEC [e67760c](https://github.com/kenjiyoshidahome2026-bit/equaltiles/commit/e67760cc306ae1c80fb1521f84cfbff95370380e)
says `lat` is always `"authalic"`, and tiles without it are not EqualTiles.
The mix site no longer links to G bundles or calls them EqualTiles:

- `docs/map.html` has no cut button. An old `lat=geodetic` link opens the authalic map at the same place and view.
- `docs/compare.html` shows the two authalic Tallinn bundles (ETAK orders 12–14, Overture orders 14–16).
- `docs/places.json` has no `geodeticBundle` and no geodetic base map.

Deleting published G bundles is a separate step, after the site change is public.
