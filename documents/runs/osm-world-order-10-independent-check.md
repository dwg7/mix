# Independent check of the order-10 world trial

[Issue #148](https://github.com/dwg7/mix/issues/148) ·
[Bake owner: issue #147](https://github.com/dwg7/mix/issues/147)

The new archive is pending. The validation is separate from the bake
record. Start only when the latest chain status is
`CHAIN DONE exit=0`. Any other exit leaves the validation waiting.
After copying the trial, record its file size and SHA-256 before
testing any tiles. Include both values with the results.

## Ground and land share

Use ecu's actual decoder and its 16 × 16 ground coverage test. Check
every cell at orders 0, 2, 4, and 6. For each of orders 8 and 10, use a
deterministic sample of one child per order-4 cell (3,072 total).
Keep a separate targeted sample for both poles, both sides of the
antimeridian, all twelve face boundaries, and coastal sites.

Count missing addresses separately from gaps in stored cells. For
missing addresses, test the next available coarser tile on the exact
child footprint. Report land share by order from the polygon area
in equal-area grid coordinates. At the two high orders, use the
equal-weight stratified sample for the land estimate and keep the
targeted results separate. Report the stored-tile share and the
share with fallback, and flag land coverage above one.

As a control, the checker read all twelve order-0 cells of the
[published first world archive](osm-world-1.md). There were no
missing cells or ground gaps. Land share was 29.0086%. A separate
smoke sample at order 2 read 117 cells with no ground gaps, and
was not used for the land estimate.

## Archive and overlays

Use `equat verify` and `equat check`. Record the check sample size
and any failing checks. Scan the directory entries for overlap,
unexpected orders, and the count, compressed payload bytes, and
largest raw tile by order. Report absent addresses against the full
grid. The direct writer has no intermediate parts to compare.
Report physical archive size independently of the compressed bytes
summed across addresses, since addresses can share payloads.

In ecu put each of the four published town files over the trial,
using the same views for their centers and rims. Record the views
and visible ground gaps or scale steps. Keep the trial local.
