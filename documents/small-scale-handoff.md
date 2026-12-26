# Small scales: hand-over from osm-world-base-mlt to mix

Status: **the scope below was replaced on 2026-12-27.** Small scales are part of mix
now: the world map is a product of mix ([tile-production.md](tile-production.md)).
This note is the record of the decision of 2026-12-20 (issue dwg7/mix#52). It still
explains the map page of the site, which draws a base map by Kenji Yoshida and
starts the mix layers at zoom 15. Two parts are out of date: the site now uses only
authalic (A) bundles, so the rule "refuse a base map that is not G" is reversed,
and its base map is `equaltiles-osm-mlt` ([site.md](site.md)). Measurements:
`documents/runs/base-map-latitude-and-seam.md`.

## Scope (2026-12-20, replaced)

mix covers large scales only. For small scales it uses the public
`osm-world-base-mlt` bundle of EqualTiles (equaltiles.org) as a guideline. Making
small-scale tiles for each country, for example Estonia, is a different problem
and is not part of mix.

The base map is not transcoded to yozora. It has its own five layers (`earth`,
`landuse`, `water`, `roads`, `places`) and needs its own small style that looks like
nightsky and starlight. The yozora planes begin where the mix bundles begin.

## Proposal: the seam is order 12 | 13

| Orders | Mercator zoom | Served by |
|---|---|---|
| 12 and below | 14 and below | `osm-world-base-mlt` |
| 13 and above | 15 and above | the mix bundle of that country |

Why 12 | 13:

1. The base map ends at order 12. That is a fixed limit; ours can start anywhere,
   because the baker does not generalize (every feature is in every order).
2. Both are G, so a base order-12 tile is the parent of four of our order-13
   tiles. The seam sits on the cell grid and needs no reprojection.
3. From zoom 15 up a viewer wants buildings, which the base map does not have.

## Rules that follow

1. **First baked order is 13 for every source.** This keeps a country-wide view at
   zoom 15 to a few thousand tiles. A dense source is thinned with `_orders` (by
   rank) to stay under the 512 KB cap. Of the three sources so far, ETAK (starts at
   12) and bvmap (13) already fit. Overture does not: it is 2.0 MB at order 13 and
   613 KB at order 14 without thinning. Whether thinning gets it under the cap
   is **not measured**.
2. **Exception, per source and written down:** a source that cannot be thinned
   under the cap at order 13 may start at 14 or 15. Then the base map is drawn
   enlarged over the gap, and the seam for that source is at that order.
3. **Refuse a base map that is not G.** Its `index.json` `made` is 2026-12-05 (G). If
   it is baked again as A, a G reader would draw it about 12 km off. The page reads
   the cut from the catalog (`lat`, or the older `latitude`; no field means geodetic) and refuses
   anything but geodetic. See `documents/equaltiles-g-and-a.md`.
4. **Credit.** The attribution string in the base map's `index.json` (OpenStreetMap,
   ODbL) is shown wherever the base map is shown.
5. **Ask the maintainer.** A public page would read a 33 GB bundle from the
   maintainer's host. hfu asks before the site does so.

## Seam test (2026-12-20)

`documents/runs/base-map-seam-test.md`. The two bundles draw in one map with two
`Protocol` instances (the second with its own `scheme`). The switch at zoom 15 works,
with no empty tiles. One finding changes the rules:

6. **Keep the base map underneath above zoom 15.** A mix bundle covers a small area;
   outside it a plain switch at zoom 15 draws nothing. The base map stays on
   (enlarged from order 12) and the mix layers draw over it. Muting the base map
   above zoom 15 is not tested.

## Decided and built (2026-12-20)

- **Look.** The base map has no style of its own. Its five layers use colours read
  from the yozora style, and its roads take the colour of the mix road casing, so
  they sit unseen under the mix roads. No muting and no cross-fade: the base roads
  coincide with the mix roads (median 0.1 m), so there is nothing to mute, and the
  mix layers appear at zoom 15 as the new information (buildings, zones, labels).
- **Seam.** The mix layers start at zoom 15 (order 13); the base map stays on at
  every zoom, enlarged from order 12 beyond zoom 14. Layers that start later keep
  their own start.
- **Guard.** Rule 3 is carried out by the cut, not by `made`: a bundle whose
  catalog says `authalic` is refused; a catalog without the field is G. The base
  map's `made` (2026-12-05) is recorded here only.
- **Credit.** The base map's own attribution and the place's, on the map and in the
  footer of the top page.
- **Where.** `docs/map.html`, `docs/places.json` (`base`), `docs/index.html`,
  `documents/site.md`.

## Left open

- Overture from order 13 with thinning (2.0 MB at order 13, 613 KB at 14 without it;
  not measured thinned). Overture's first order is 15 and the page works with it.
- Moving to A: the SPEC defines it now (`documents/equaltiles-g-and-a.md`);
  reader, bundles and base map change in one step.
- A cross-fade, if the jump at zoom 15 turns out to matter to viewers.
