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
| `docs/places.json` | Base maps by latitude cut. Each place has its A `.equat` URL, G comparison directory, center, zoom and attribution. |
| `docs/styles/` | Copies of `styles/yozora-*.json`. `tests/test_site.py` fails if they differ. |
| `docs/vendor/equaltiles/` | The EqualTiles reader build (MIT), with its licence and its provenance. |
| `docs/img/` | Card pictures, copied from `documents/runs/img/`. |

Normal map links open the authalic (A) `.equat` map. The EqualTiles
button switches the whole map between A and the geodetic (G) comparison,
at the current center and zoom. Use `lat=geodetic` to link directly to G.
The Tallinn order-15 comparison uses the two frozen G source bundles.

Other map parameters are `place`, `style`, `c=lon,lat`, `z`, `grid=1`,
`bundle`, `base=0` and `basebundle`. Supply the matching cut when
overriding a bundle URL. With `equat=1`, a URL without the `.equat`
suffix gets that suffix.

## Small scales: the base map

The A map uses Kenji Yoshida's `equaltiles-osm-mlt` and its separate
places bundle. The G comparison uses the older `osm-world-base-mlt`
base. Both draw below the mix layers with colors from nightsky and
starlight. The mix layers start at zoom 15. Layers with a later start
keep it. The A places layer ends at zoom 15.

The reader checks the cut of every bundle against the map's cut. A
missing `lat` is G. If a base bundle cannot be used, the page shows a
note and can still draw the city bundle.
[Base checks](runs/equaltiles-a-base.md) · [Latitude decision](equaltiles-g-and-a.md)

## Where the tiles are

The four A `.equat` files and their G comparison bundles are on
Source Cooperative. The [A publication record](runs/equaltiles-a-publication.md)
lists the URLs, file checks, and the G comparisons. To preview a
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

- A side-by-side view of two sources at one place (the point of the
  project).
- Sapporo from Overture (not baked yet), Muroran, and other countries.
- The pages were not tested in a phone-sized window.
