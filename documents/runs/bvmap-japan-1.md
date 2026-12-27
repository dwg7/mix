# All of Japan from bvmap as one `.equat`

2026-12-23 to 26. [Issue #115](https://github.com/dwg7/mix/issues/115). Published
2026-12-26 (JST) on hfu's go. Written on 2026-12-27 from the reports in the issue
and the scripts of the run.

`bvmap-japan-1.equat` holds the GSI optimal vector tiles as EqualTiles A on GRS80,
orders 1–14, with the density of bvmap-koicha. **It keeps the layers of bvmap. It is
not yozora**, so [ecu](https://github.com/dwg7/ecu) does not open it.

## Source

GSI `optimal_bvmap-v1.pmtiles`, a local copy: 16,900,460,966 bytes,
Last-Modified 2026-11-26. Read locally, not tile by tile over the network.

## Bake

On a Mac with 16 GB, node 26, [equat](https://github.com/hfu/equat) `fcb22dc`:

```sh
node $E bake optimal_bvmap-v1.pmtiles -o bvmap-japan-draft-2.equat \
  --bbox 122,20,154,46 --orders 1-14 --z-offset 3 --max-z 16 \
  --chunk-tiles 2000 --chunk-bytes 32 --lat authalic --ellipsoid GRS80 \
  --source-format mvt --whole-layers BldA --error-layer BldA
```

with `--max-old-space-size=6144`, `--stats` and `--tmp-dir`. The published file was
made from this one by `equat unpack` and `pack`, to set the name and the GSI
attribution. A hash of all tile hashes was to be compared before and after; the issue
reports them the same. The name inside `equaltiles.archive.name` is still the draft name.

## Result

| | |
|---|---:|
| Time to write | 7 h 36 min (27,316 s) |
| Peak memory (RSS) | 4.25 GB |
| Tiles | 4,321,892 (3,947,738 contents) |
| Failed stitch groups, cut errors | 0, 0 |
| `BldA` vertex error, n = 22,106,777 | p50 0.018 m, p99 0.075 m, max 0.085 m |

`bake-verify` passed all checks, and `equat check` (2,000 sampled tiles) passed: of
155,055 cut points on tile edges, 74 are one unit off and 119 have no partner.

## Publication

<https://data.source.coop/smartmaps/foil4gr1/mix/bvmap-japan-1.equat>

28,899,738,194 bytes, SHA-256 of the local file
`98a28ec158aa57807c3eb50ed1eef867d8b9636c38f722934b8090fb7a1fae8d`.

Two uploads with `aws s3 cp` in one stream failed with HTTP 520. A multipart upload
in 431 parts of 64 MiB worked, about 77 minutes; each part was checked by MD5 against
its ETag. After the upload the size matched and 25 sampled tiles read over HTTP were
the same as local. **The whole public file was not downloaded again.**

## Limits

- `AdmArea` differs a little with the chunk size: equal polygons merge or not.
- One source tile (8/224/113) has a huge extent; its layers were scaled to 4096.
- The `node` process did not exit after writing. A watchdog ended it.
- No reader is known. Nothing was drawn from the public file for this record.

## What went wrong on the way

- The first Hokkaido bake ran out of memory at order 11: a whole order was held in
  memory. equat then got chunks by a budget of tiles and bytes (hfu/equat#14, #15).
- A review found polygon parts written as holes (hfu/equat#16). Later fixes: needle
  tips in water polygons (#20), one odd source tile (#23), long edges not bent
  enough (#25), shared cut points at tile edges (#27). The first national draft was
  made before the last two and was not published.
