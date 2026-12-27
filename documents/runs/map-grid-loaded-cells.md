# The map grid shows the cells that are read

Date: 2026-12-27. Issue: dwg7/mix#152. Page: `docs/map.html`, `grid=1`.

## What was wrong

The grid did not show the order that was read. It made its own guess:

- It used the fractional zoom of the map and the latitude of the map
  centre. The reader uses the whole zoom and the middle latitude of each
  Web Mercator tile. In Sapporo at zoom 16.4 the reader read order 13 and
  the grid drew order 14.
- Below zoom 15 the page draws the base map, but the grid used the orders
  of the town bundle.
- It drew every cell in the view, also cells that the bundle does not have.

## What the grid shows now

- The page notes each tile that the protocol handler answers. For the
  answered tiles on screen it works out the order and the cells with the
  reader's own functions, tile by tile. Two orders in one view are both
  drawn, and the button names both.
- It follows the source that shows: the town from zoom 15, the base map
  below it and where the town has no cells. The button says `base map`.
- Town cells that the reader asked for and did not find are left out.
- The base map is read in a worker, so the page does not learn which of
  its cells are missing. There the grid means "asked for". The button's
  tooltip says so.
- The grid does not show two other reads of the base map: the land shape,
  which stops at order 8, and the place names, which have their own bundle.

It uses public MapLibre 5.19.0 API only (`Map.coveringTiles`,
`sourcedata`, `moveend`). `docs/vendor/` is not changed.

## Test

A test copy of the old and the new page had one extra line in the reader,
which logged the order, the cells and the missing cells of every tile it
built. In the copy the base map was read without a worker, so that its
reads were logged too. The tiles on screen came from MapLibre's own list
of drawn tiles. The drawn cells were worked out from the grid lines alone.

Four places, zooms 13.4, 14.6, 15.0, 16.4, 16.6 and 17.3, with the base
map and with `base=0`: 48 views for each page, 1000 × 640 pixels.

| Views out of 48 | Old | New |
| --- | --- | --- |
| Grid order differs from the order read, or nothing was read | 18 | 0 |
| Grid has cells that were not read or do not exist | 28 | 0 |
| Grid misses cells that were read | 36 | 0 |

The last row counts cells of the tiles on screen; some lie outside the
window, and the old page never tried to draw those.

Orders with the base map on (read / old grid; the new grid equals "read"):

| Place | 13.4 | 14.6 | 15.0 | 16.4 | 16.6 | 17.3 |
| --- | --- | --- | --- | --- | --- | --- |
| Tallinn, ETAK | 10 / **12** | 12 / 12 | 13 / 13 | 14 / 14 | 14 / 14 | 14 / 14 |
| Tallinn, Overture | 10 / **14** | 12 / **14** | 14 / 14 | 14 / 14 | 14 / 14 | 15 / 15 |
| Sapporo, bvmap | 10 / **13** | 10 / **13** | 13 / 13 | 13 / **14** | 13 / **14** | 14 / **15** |
| Helsinki, MTK | 10 / **14** | 12 / **14** | 14 / 14 | 14 / 14 | 14 / 14 | 15 / 15 |

Eleven more views of the new page: two orders in one view (4 and 6 at
49.3° N, zoom 8.4), the date line, 75° N, pitch 60°, the edge of the town,
outside the town, and animated moves. Nine agree cell by cell. The other
two are world views at order 0, where the test cannot name a cell from
its outline because the corners touch other faces; the order agrees and
the picture was checked by eye.

- Cost: one update took 0.8 ms (median) and 2.4 ms at most, over 14
  updates in four animated moves. The map stays still when nothing moves.
- `docs/compare.html` still loads both maps and moves them together.
- `tests/test_site.py` compares the grid's cells with the reader's plan.

## Pictures

Sapporo, zoom 16.4, before and after:

![Before: order 14](img/grid-sapporo-z164-before.jpg)
![After: order 13](img/grid-sapporo-z164-after.jpg)

Tallinn (Overture place), zoom 13.4, where the base map shows, before and after:

![Before: order 14](img/grid-overture-z134-before.jpg)
![After: base map, order 10](img/grid-overture-z134-after.jpg)

## The link on the top page

"Show the EqualTiles grid" opened zoom 14.6, where the base map's cells
show (order 12), while the picture on that page says order 13. On hfu's
word of 2026-12-27 the link now opens zoom 15: the town's cells, order 13.
