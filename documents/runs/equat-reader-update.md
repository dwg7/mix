# Vendored equat reader update, 2027-01-01

The reader in `docs/vendor/equat/` moved from the build of 2026-12-21 to
hfu/equat `d7b2ce6`. In Chromium browsers it now reads with
`cache: "no-store"` (commit `5c7ffdd`), so that range reads of one file run
in parallel.

## Timing

Old and new site copies, each served locally; data from Source Cooperative
and the base map from Hugging Face. Headless Chromium on an Apple M1,
900 x 650, a new browser per run, four runs each, order rotated.
Median seconds after navigation.

| place, reader | first bundle feature drawn | loading text gone |
| --- | ---: | ---: |
| `hokkaido-bvmap`, old | 3.56 | 4.85 |
| `hokkaido-bvmap`, new | 2.41 | 2.88 |
| `sapporo-bvmap`, old | 2.60 | 3.60 |
| `sapporo-bvmap`, new | 2.02 | 3.37 |

For Hokkaido the ranges do not overlap (first feature: old 3.4 to 4.1,
new 2.1 to 2.8). For Sapporo they do (old 2.1 to 3.2, new 1.6 to 2.8).

## Drawing

Screenshots with the old and new reader, software rendering:

| place | features (old / new) | different pixels |
| --- | --- | ---: |
| `hokkaido-bvmap` | 1085 / 1085 | 0 |
| `sapporo-bvmap` | 1004 / 1004 | 5 |
| `tallinn-etak` | 732 / 732 | 0 |
| `tallinn-overture` | 1596 / 1596 | 0 |
| `helsinki-mtk` | 304 / 304 | 0 |

`tests/test_site.py` and `tests/test_style.py` pass (18 tests).

## Not measured

Safari, iOS and WebKit. The change to the cache mode applies only where the
user agent names a Chromium browser, so no gain is expected there. Phones
were not measured.
