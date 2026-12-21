# EqualTiles A reader check

Date: 2026-12-21. [Issue #97](https://github.com/dwg7/mix/issues/97).

## Inputs and method

- A: [Yoshida's OpenStreetMap base](https://huggingface.co/datasets/KenjiYoshida/equaltiles-osm-mlt),
  catalog from `resolve/main/index.json`, marked `lat: "authalic"`.
  Orders 4, 6, 8, 10 and 12. PMTiles were read with HTTP Range.
- G: [the current site's OpenStreetMap base catalog](https://tiles.equaltiles.org/osm-world-base-mlt/index.json).
  Orders 4 through 12. This legacy catalog has no `lat`.
- Serve `docs/` with `python3 -m http.server 8197 --directory docs`.
  Use Chromium at 900 × 640 with the site's default nightsky style.
  Open `map.html?place=sapporo-bvmap&z=12` for G. For the independent A
  page, add `lat=authalic` and set both `bundle` and `basebundle` to
  `https://huggingface.co/datasets/KenjiYoshida/equaltiles-osm-mlt/resolve/main`.
  Repeat with `place=tallinn-etak`. Increase each map's zoom by one
  after the `idle` event, keeping the same center.
- Count the results of `mixMap.queryRenderedFeatures()` whose source
  is `base`, source layer is `roads`, and style layer type is `line`.
  Counts include tile parts and style layers such as casings.
- For each distinct named A road geometry, measure the midpoint of
  each line part against the nearest G line of the same name. Deduplicate
  by geometry. Use a local metre scale at the map center and skip
  midpoints farther from it than `36000 / 2**(zoom - 10)` metres.
  As a control, convert each A midpoint's geodetic latitude back to
  WGS84 authalic latitude and treat that number as geodetic. This
  simulates the projection error of a G-only renderer.

## Results

| Zoom | Sapporo G road draws | Sapporo A road draws | Tallinn G road draws | Tallinn A road draws |
| ---: | ---: | ---: | ---: | ---: |
| 12 | 797 | 194 | 1,224 | 531 |
| 13 | 594 | 514 | 972 | 305 |
| 14 | 550 | 359 | 644 | 673 |
| 15 | 289 | 331 | 303 | 282 |
| 16 | 122 | 159 | 95 | 86 |

All 20 views loaded their visible tiles. The road counts vary with
the orders, filters and source snapshots. The two sources were drawn
on separate maps.

| City | Zoom | Named A road parts sampled | Median distance to G (m) | Wrong-cut control (m) |
| --- | ---: | ---: | ---: | ---: |
| Sapporo | 13 | 431 | 0.8 | 13,477 |
| Sapporo | 14 | 258 | 0.8 | 13,981 |
| Sapporo | 15 | 172 | 0.2 | 14,021 |
| Sapporo | 16 | 78 | 0.2 | 14,107 |
| Tallinn | 13 | 223 | 1.4 | 12,302 |
| Tallinn | 14 | 455 | 0.3 | 12,423 |
| Tallinn | 15 | 189 | 0.3 | 12,443 |
| Tallinn | 16 | 64 | 0.2 | 12,447 |

At zoom 12, the Sapporo A order has no rendered road names. A separate
check at that zoom uses all rendered roads. It compares line-part
midpoints within 3.5 km of the map center to the closest G line.
The median distances were 1.7 m across 554 Sapporo parts and 1.1 m
across 780 Tallinn parts. The wrong-cut control gave 7.5 km and
9.1 km. Without names, its nearest road can be a different road.

The old reader requested empty center tiles at three zooms. The patched
reader uses the next available coarser order and returns tile bytes.

| City | Zoom | Old order | Old bytes | Patched order | Patched bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sapporo | 12 | 9 | 0 | 8 | 8,888 |
| Sapporo | 14 | 11 | 0 | 10 | 7,116 |
| Tallinn | 13 | 11 | 0 | 10 | 26,403 |

The browser refused the primary bundle with the wrong cut in both
directions and dropped the base with the wrong cut in both directions.
The published Sapporo G `.equat` still drew with the grid on
(1,689 rendered results).
