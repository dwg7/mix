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
| `docs/places.json` | Per place: id, name, `bundle` (path or full URL), centre, zoom, attribution string for the map. |
| `docs/styles/` | Copies of `styles/yozora-*.json`. `tests/test_site.py` fails if they differ. |
| `docs/vendor/equaltiles/` | The EqualTiles reader build (MIT), with its licence and its provenance. |
| `docs/img/` | Card pictures, copied from `documents/runs/img/`. |

URL parameters of the map page: `place`, `style`, `c=lon,lat`, `z`, and
`bundle` (overrides `places.json`). If the bundle cannot be read, the page
says so on the map.

## Where the tiles are

**Since 2026-12-19 the three bundles are on Source Cooperative** (see
[publishing.md](publishing.md) and the [upload record](runs/source-cooperative-upload.md));
`places.json` holds the full URLs. The text below says how the choice was
made and how to work locally.

The bundles (`face*.pmtiles` and `index.json`) are not in git. They are
7 MB for the three places of this version. `bundle` in `places.json` is
relative to `docs/` (`data/<name>`), so the site works in two ways without
a code change:

1. Put the bundles in `docs/data/` (Pages serves Range requests). Simple;
   it grows git history by the size of each rebake.
2. Put them on Source Cooperative and set `bundle` to the full URL. Large
   archives belong there (the Pages limit is about 1 GB). Range and CORS
   for a public object: [check](runs/source-cooperative-range-cors.md).

Local check: link `out/<name>/equaltiles` to `docs/data/<name>` and serve
`docs/` with a server that answers Range. The links are not committed.

## Before the tiles are public

Nothing below is decided; hfu decides.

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
