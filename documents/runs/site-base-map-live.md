# Live site check after the base map (PR dwg7/mix#61)

Date: 2026-12-20. Site: https://dwg7.unopengis.org/mix/ . Pages built the merge
commit 532556b (status `built`); the live `map.html` contains `assertGeodetic` and
the live `places.json` contains `base`. Checked in the built-in browser pane of the
Claude desktop app, with the tiles read from Source Cooperative and
`tiles.equaltiles.org`. Counts are `queryRenderedFeatures` after the tiles settled
(about 1200 x 900 px). "Note hidden" means the page showed no base-map note.

| Page | Base map | Mix | Note |
|---|---|---|---|
| Tallinn ETAK, nightsky, z16 | 126 | 1648 | hidden |
| Tallinn ETAK, nightsky, z14 | 650 | 0 | hidden |
| Tallinn Overture, starlight, z16 | 126 | 3266 | hidden |
| Sapporo bvmap, nightsky, z16 | 123 | 2201 | hidden |
| Tallinn ETAK, starlight, z15.5 at 24.83, 59.43 (outside the bundle) | 49 | 0 | hidden |
| Sapporo bvmap, starlight, z13 | 465 | 0 | hidden |

- The mix counts equal the counts of the local test before the merge (1648, 3266, 2201).
- The map credit shows "OpenStreetMap, © OpenStreetMap contributors, ODbL" and the
  place's own credit (ETAK).
- The footer of the top page names the base map and its author and OpenStreetMap.

Not checked: a phone-sized window; the base map under other places; the guard
against an authalic base map (tested locally with a copy of the catalog, not on the
live site).
