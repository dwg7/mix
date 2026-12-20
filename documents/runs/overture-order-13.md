# Overture Tallinn from order 13, thinned

Date: 2026-12-20. Issue: dwg7/mix#58. Branch: `claude/overture-order-13`.

## Question

Can Overture start at order 13 (zoom 15) like ETAK and bvmap, so that the
mix layers take over from the base map (order 12) without a gap, and every
tile stays under 512 KB raw?

## Today

The published `overture-tallinn-1` has orders 15–16. The reader draws
nothing from a bundle below its first order. Measured on the local site with
the published bake, Tallinn Old Town, mix features in view:

| Zoom | 15 | 15.5 | 16 | 17 |
|---|---|---|---|---|
| published (orders 15–16) | 0 | 0 | 3891 | 1260 |

So at zoom 15 to 15.9 Overture draws nothing; the base map shows alone.

## Unthinned bake of orders 13–16 (clipped to the Old Town box)

| Order | Tiles | Largest raw tile | Over 512 KB |
|---|---|---|---|
| 13 | 9 | 3404 KB | 4 |
| 14 | 26 | 1157 KB | 7 |
| 15 | 79 | 367 KB | 0 |
| 16 | 259 | 148 KB | 0 |

## What makes the tiles big

Few vertices (about 20 000 in the largest order-13 tile) but many
features, each with long `src_*` attributes: `src_sources` is about
40 % of all attribute bytes (15 312 features, about 5 MB of 12 MB). Dropping
`src_*` would fit (largest order-13 tile 216–510 KB) but breaks the rule
that what does not fit is kept as an attribute. It was **not** used.

## Thinning that fits (`tools/bake_prep.py --thin`)

A rule lists the orders where a class appears. A class missing from the
list is absent from the other orders, so list every order.

```sh
bbox=24.735,59.432,24.757,59.447
python3 tools/bake_prep.py out/overture-tallinn/yozora.geojsonl --clip $bbox \
  --thin label/symbol=13:0.6,14:0.4,15:0.2,16:0 \
  --thin label/symbol-text=13:0.8,14:0.6,15:0.5,16:0 \
  --thin transport/road=13:0.4,14:0,15:0,16:0 \
  --thin building/building-part=14:0,15:0,16:0 \
  --thin works/structure=14:0,15:0,16:0 > out/overture-tallinn/yozora-bake.geojson
node $b/tools/bake-geojson.mjs --input out/overture-tallinn/yozora-bake.geojson \
  --bbox $bbox --orders 13,14,15,16 --out out/overture-tallinn/equaltiles ...
```

| Order | Tiles | Largest raw | Median raw | Largest gzip | Over 512 KB |
|---|---|---|---|---|---|
| 13 | 9 | 501 KB | 105 KB | 114 KB | 0 |
| 14 | 26 | 430 KB | – | 93 KB | 0 |
| 15 | 79 | 163 KB | – | 39 KB | 0 |
| 16 | 259 | 148 KB | – | 34 KB | 0 |

`verify.mjs` passes (decode, counts). Total about 6.5 MB (published 5.5 MB).

Steps that were needed, in order of effect:

1. Thin `label/symbol` and `label/symbol-text` by rank (3.4 MB → 1.2 MB at order 13).
2. Thin `transport/road` by rank at order 13 (rank 0.1 footpaths: 1473 of 2265 roads).
3. Start `building-part` and `works/structure` at order 14. They have no rank,
   so rank cannot thin them. Without this step order 13 stays at 698 KB.
   Dropping `building` too gives 262 KB but empties the zoom-15 picture.

The margin at order 13 is thin (501 of 512 KB). A denser area may need the
third step for `building` or a per-source start at order 14 (rule 2 of
`documents/small-scale-handoff.md`).

## Picture, local site, same view, mix features in view

| Zoom | 14 | 15 | 15.5 | 16 | 17 |
|---|---|---|---|---|---|
| published (orders 15–16) | – | 0 | 0 | 3891 | 1260 |
| thinned (orders 13–16) | 5579 | 3587 | 2441 | 3451 | 1260 |

Zoom 17 is identical to the published bundle (same order 15 content). At
zoom 15 the bundle now draws 2597 buildings, 212 roads and 47 place names
where the published one draws nothing. At zoom 16 (order 14) it draws 3451
features against 3891 (11 % fewer; buildings 1560 against 1732, roads 758
against 863). The gap is not explained feature by feature; order 14 is
the cell size of zoom 16 while the published bundle reads order 15 there.
Not looked at beside the base map at the seam.

## Not done

- No new bundle was published (new name, hfu's go, fresh `source-coop login`).
- One small area (Old Town, the densest part). Larger Tallinn, Overture in
  other places, and the base-map seam picture were not tested.
- `label/symbol` is drawn by the style only after dwg7/mix#69 is merged.
