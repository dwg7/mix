# Buildings are not cut: joining source tile pieces, Tallinn

Date: 2026-12-21. Issue: dwg7/mix#70. Run on `slate`. Nothing was published.

Rule (EqualTiles SPEC, section 4; hfu, 2026-12-21): a building is never cut.
It belongs whole to the one tile that holds its representative point.
EqualTiles cells are rhombi, so their edges are long for their area and a
cut is more likely than with a square tile; the border rule matters.

## Two kinds of cut

1. **Source tile edges** (Web Mercator, buffer 64 of 4096). `omt_extract.py`
   clips every tile to its frame, so a building on an edge became two
   pieces. Fixed here.
2. **EqualTiles cell edges.** The baker (bvmapet `tools/cellassign.mjs`)
   clips polygons at each cell. Not fixed here; the baker is another
   repository.

## Change

`tools/join_fragments.py` joins pieces of the `building` layer that come
from different tiles, have equal attributes and share an edge of positive
length (not a corner). `tools/omt_extract.py` collects only the parts that
touch the tile frame and joins them after reading. A first version marked
every part of a merged multi-polygon as cut (89 % of buildings); the test is
now per part. Tests: `tests/test_join_fragments.py`.

## Result (Tallinn, `slate`, `work2`)

| Source zoom | Buildings before | After | Joined away | Area change |
|---|---|---|---|---|
| 13 | 11 149 | 10 697 | 452 | -1e-8 |
| 14 | 82 600 | 80 237 | 2 363 | +2e-9 |

- 4 779 pieces at zoom 14 touched a tile edge; 2 416 buildings came out of
  them. Total area is kept.
- Bake and `verify.mjs` pass. Order 12 largest raw tile 503 455 B (limit
  512 KiB = 524 288 B), before 494 KB: little margin.

## Cut at cell edges: the baker, now with a whole mode

Order 12, 80 237 buildings: 1 909 (2.4 %) have vertices in more than one
cell. The baker clipped them into 3 839 pieces.

The baker is `hfu/bvmapet`. Pull request hfu/bvmapet#2 (branch `claude/whole-buildings`, commit e84cdbc,
from its `origin/main` 7d6fc54) adds
`bake-geojson.mjs --whole-layers building [--whole-point vertex-mean|centroid]`:
each building goes whole into the cell of its representative point (mean of
vertices, the SPEC rule for OpenStreetMap data) and may reach past the cell
edge. Other layers are cut as before.

Same input (`work2/bake.geojson`), orders 8-12, counted in the baked
order-12 tiles with `tools/count_buildings.mjs`:

| Bake | Building features | Touch a cell edge (cut) | Past the edge (whole) |
|---|---|---|---|
| cut (before) | 81 642 | 3 840 | 0 |
| `--whole-layers building` | 79 742 | 69 | 1 871 |

- The 3 840 cut pieces match the 3 839 predicted. The whole bake has 1 900
  features fewer: each straddling building is one feature again.
- 69 still touch an edge exactly; they only lie on it.
- `verify.mjs` passes; largest order-12 tile 500 151 B (503 455 B before).
- bvmapet tests: `node --test tools/test/cellassign.test.mjs`, 5 pass (2 new).
- Not done: no picture was made. Not checked: how the reader draws a building
  whose tile is not loaded while its neighbour is (the part past the edge
  is missing until that tile loads).
