# The mix site

Design note, 2026-12-19. Issue #32. The site is the static folder `docs/`
(GitHub Pages). It follows the design of the dorayaki site: a dark page, an
amber accent, one main button, cards with a credit line under each. The
top page is plain HTML with no script.

## Layout

| Path | What |
| --- | --- |
| `docs/index.html` | Top page: what mix is, the nine planes, one card per place and source. |
| `docs/map.html` | Map page. Reads `places.json`, one EqualTiles bundle, and `styles/`. Chooses place, `nightsky` or `starlight`. |
| `docs/compare.html` | Two sources side by side in Tallinn: ETAK and Overture. |
| `docs/places.json` | The base map. Each place has its `.equat` URL, center, zoom and attribution. |
| `docs/styles/` | Copies of `styles/yozora-*.json`. `tests/test_site.py` fails if they differ. |
| `docs/vendor/equaltiles/` | The EqualTiles reader build (MIT), with its licence and its provenance. |
| `docs/img/` | Card pictures, copied from `documents/runs/img/`. |

Every map is authalic (A) `.equat`. There are no geodetic (G) maps since
2026-12-25; an old `lat=geodetic` link opens the authalic map at the same
place and view.

Other map parameters are `place`, `style`, `c=lon,lat`, `z`, `grid=1`,
`bundle`, `base=0` and `basebundle`. Supply the matching cut when
overriding a bundle URL: only authalic bundles are drawn. With `equat=1`, a URL without the `.equat`
suffix gets that suffix.

The grid (`grid=1`) shows the cells read for the tiles on screen, and the
button names their order or orders. From zoom 15 these are the town's
cells; below it, and where the town has no cells, they are the base map's,
and the button says so. Town cells that do not exist are left out. For the
base map the page knows only which cells were asked for.
[Check](runs/map-grid-loaded-cells.md)

## Small scales: the base map

The map uses Kenji Yoshida's `equaltiles-osm-mlt` and its separate
places bundle. They draw below the mix layers with colors from nightsky and
starlight. The mix layers start at zoom 15. Layers with a later start
keep it. The places layer ends at zoom 15.

The site does not use the world map of mix (`osm-world-1`) yet; ecu does.
Whether the site moves to it is not decided.

The reader checks the cut of every bundle against the map's cut. A
missing `lat` is G. If a base bundle cannot be used, the page shows a
note and can still draw the city bundle.
[Base checks](runs/equaltiles-a-base.md) · [Latitude decision](equaltiles-g-and-a.md)

## Where the tiles are

The `.equat` files are on Source Cooperative. `docs/places.json` has the
addresses in use; [the town record](runs/town-bundles-mlt.md) says how they
were made. To preview a
local bundle, pass its URL as `bundle` and serve it with HTTP Range.

## Early site design notes

These notes preceded the public site.

- Enable Pages for `docs/` of `main` (repository setting). The address is
  then expected to be under `https://dwg7.unopengis.org/mix/`, like
  dorayaki; not checked.
- A Source Cooperative account and the upload, if option 2 is chosen.
  Agents hold no credentials.
- Terms for redistributing baked tiles:
  - Overture: mostly OpenStreetMap, ODbL (share-alike on derived
    databases). The credit line is on the card and in the map.
  - ETAK: the Land and Spatial Development Board asks for the credit
    "Map data: Republic of Estonia Land and Spatial Development Board
    (year)". Not checked against the data licence text.
  - bvmap: Geospatial Information Authority of Japan; use terms not
    checked.
- The reader in `docs/vendor/` is a copy of a 0.1.0 build, not built from
  a pinned commit. Issue #26 tests the pinned build.

## Not in this version

- Sapporo from Overture (not baked yet), Muroran, and other countries.
- The pages were not tested in a phone-sized window.
