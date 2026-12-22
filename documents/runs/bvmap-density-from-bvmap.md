# koicha density from bvmap: baking .equat straight from bvmap

Date: 2026-12-23. Question (hfu): can a `.equat` be baked from bvmap with the same
density as from bvmap-koicha, so that a GSI update of bvmap needs no koicha step?
Answer: yes. Nothing was published; all runs wrote to scratch files.

## What koicha is, measured

Tiles of `stars.optgeo.org/bvmap` (MVT, z4 to z16) and `stars.optgeo.org/bvmap-koicha`
(MLT) at Tokyo station, Sapporo station and Wakkanai.

- Both end at z16. z17 is 404 on both and on the GSI original
  (`cyberjapandata.gsi.go.jp/xyz/optimal_bvmap-v1`).
- At z16 the koicha tile has the same features as the bvmap tile (BldA and RdEdg counts
  equal at the three places) in about half the bytes (Tokyo 13 610 B MVT, 6 713 B MLT).
- Below z16, **koicha zoom N holds the bvmap zoom N+1 content**: the layer names and the
  attribute keys are the same, and the feature counts per layer are the bvmap
  children's counts with the pieces cut at the child edges merged (Tokyo z13, BldA 528
  against 583 in the four z14 children; RdCL 10 359 against 10 920).
- bvmap z13 has no building at the three places; koicha z13 has 528 (Tokyo), 310
  (Sapporo) and 36 (Wakkanai).

So koicha is bvmap read one zoom deeper. In EqualTiles this is a choice of
source zoom per order, which the baker can make.

## Rule: source zoom = min(order + 3, 16)

`equat bake` reads source zoom = order + `--z-offset`. A cap on the source zoom is
needed for the finest orders (z17 does not exist). A small patch adds `--max-z`
(shown below, tested in a scratch clone of equat at `c2d9147`; not sent to hfu/equat).

Sapporo box (141.3388,43.0596 to 141.3628,43.0776), orders 11 to 14, one run each,
`--lat authalic --ellipsoid GRS80 --whole-layers BldA`:

| Order | bvmap, `--z-offset 3 --max-z 16`: z, cells, buildings, max raw, max gzip | koicha, `--z-offset 2`: same |
|---|---|---|
| 11 | z14, 4, 743, 262 259, 48 045 | z13, 4, 743, 262 312, 48 284 |
| 12 | z15, 6, 1 081, 95 548, 29 327 | z14, 6, 1 081, 95 564, 29 347 |
| 13 | z16, 14, 10 911, 69 709, 39 915 | z15, 14, 10 911, 68 072, 39 282 |
| 14 | z16, 42, 7 543, 20 921, 12 449 | z16, 42, 7 543, 15 915, 11 570 |

The building counts are equal at every order. Sizes are equal to within 0.1 % at
orders 11 and 12, 2.4 % at 13, and 31 % larger raw at order 14 (MVT geometry against the
koicha MLT of the same features). The whole files are 1 064 291 B (bvmap) and
1 016 813 B (koicha), 4.7 % apart.

Same comparison with one run per order at Tokyo and Wakkanai (matrix of 17 runs per
place, orders 10 to 14): the building counts also match (Tokyo 1 013 / 1 350 /
12 430 or 12 431 at orders 11 / 12 / 13; Wakkanai 96 / 137 / 2 307).

## Size limit (512 KiB raw)

Reading deeper than the rule makes tiles too big at low orders. Largest raw tile in the
2 km box:

| Source for order 11 | Tokyo | Sapporo | Wakkanai |
|---|---|---|---|
| z13 (offset 2) | 92 KB, no buildings | 64 KB, none | 24 KB, none |
| z14 (offset 3, the rule) | 465 KB | 262 KB | 147 KB |
| z16 | 1.63 MB (3 tiles over) | 1.14 MB (4 over) | 559 KB (1 over) |

Order 12 from z16 stays under the limit (Tokyo 399 KB), with a small margin. Tokyo order 11
under the rule is at 89 % of the limit: a denser place (Shinjuku, Shibuya) may pass it.
That was not measured.

## Orders below 10

Buildings are absent below z14 in bvmap and the same holds under the rule, so these
orders read z(order + 3) of bvmap (down to z4, so order 1) with no building at all.
Whether the other layers match koicha there was not checked.

## Following GSI updates

With bvmap as input there is no koicha step. The GSI original returns `Last-Modified`
and `ETag` for each tile (Tokyo z16: 2026-01-03 08:49:40 GMT); `stars` returns `ETag`
only. Reading from GSI directly would need about 1.5 to 1.9 million z16 tiles for Japan
(land area divided by the z16 tile area; an estimate). Speed from stars: 189 tiles in
6.9 s at concurrency 3 (measured), so about 20 hours for z16 alone from stars. Reading
speed from GSI was not measured.

## The patch (equat)

```diff
diff --git a/packages/bake/src/bake.ts b/packages/bake/src/bake.ts
index ac22c15..3b90ce5 100644
--- a/packages/bake/src/bake.ts
+++ b/packages/bake/src/bake.ts
@@ -36,6 +36,8 @@ export interface BakeOptions {
   orders: number[];
   /** source zoom = order + zOffset. Default 2 */
   zOffset?: number;
+  /** highest source zoom to read: source zoom = min(order + zOffset, maxZ). No limit by default */
+  maxZ?: number;
   /** extent of the output tiles. Default 4096 */
   extent?: number;
   lat?: LatitudeType;
@@ -108,10 +110,11 @@ export async function bake(o: BakeOptions): Promise<any> {
     const sorter = new ExternalSorter({ dir: tmp, recSize: TILE_REC, keySize: 8, memory: Math.max(1 << 20, Math.floor((o.memory ?? 64 << 20) / 2)) });
     let tileCount = 0, rawBytes = 0, faceMask = 0;
     const perFace = new Map<number, number>();
-    const minZ = Math.min(...orders) + zOff;
+    const srcZ = (order: number) => Math.min(order + zOff, o.maxZ ?? 99);
+    const minZ = srcZ(Math.min(...orders));
 
     for (const order of orders) {
-      const z = order + zOff;
+      const z = srcZ(order);
       const t0 = Date.now();
       const f0 = { ...fetcher.stats };
       const cellSet = new Set<number>();
@@ -323,7 +326,7 @@ export async function bake(o: BakeOptions): Promise<any> {
     const env: BBox = [Math.min(...o.bboxes.map((b) => b[0])), Math.min(...o.bboxes.map((b) => b[1])), Math.max(...o.bboxes.map((b) => b[2])), Math.max(...o.bboxes.map((b) => b[3]))];
     const meta = {
       name: o.name ?? "equat bake",
-      description: o.description ?? `Baked from ${o.source} at Order = source zoom - ${zOff}. Pieces cut at source tile boundaries are stitched before cells are assigned.`,
+      description: o.description ?? `Baked from ${o.source} at Order = source zoom - ${zOff}${o.maxZ !== undefined ? ` (source zoom at most ${o.maxZ})` : ""}. Pieces cut at source tile boundaries are stitched before cells are assigned.`,
       ...(o.attribution ? { attribution: o.attribution } : {}),
       made: new Date().toISOString(),
       source: `${src.describe} (${srcFormat}), orders ${orders.join("/")}, Order = Z - ${zOff}`,
diff --git a/packages/bake/src/cli.ts b/packages/bake/src/cli.ts
index 052f103..ee04a65 100644
--- a/packages/bake/src/cli.ts
+++ b/packages/bake/src/cli.ts
@@ -11,7 +11,7 @@ export const BAKE_USAGE = `  equat bake <source> -o <file.equat> --bbox w,s,e,n[
   equat bake-verify <file.equat> [--bbox ...] [--stats <stats.json>] [--require-all]
 `;
 
-const VALUE = ["o", "bbox", "orders", "z-offset", "source-format", "lat", "ellipsoid", "extent", "concurrency", "cache", "stats", "error-layer", "whole-layers", "attribution", "tmp-dir", "memory", "name"];
+const VALUE = ["o", "bbox", "orders", "z-offset", "max-z", "source-format", "lat", "ellipsoid", "extent", "concurrency", "cache", "stats", "error-layer", "whole-layers", "attribution", "tmp-dir", "memory", "name"];
 
 function parse(argv: string[]) {
   const pos: string[] = [], opt: Record<string, string | true> = {};
@@ -37,7 +37,7 @@ export async function bakeMain(cmd: string, args: string[]): Promise<number> {
     if (!pos[0] || !str("o") || !str("bbox") || !str("orders")) { console.error(BAKE_USAGE); return 2; }
     await bake({
       source: pos[0], output: str("o")!, bboxes: boxes(str("bbox")!), orders: orders(str("orders")!),
-      zOffset: str("z-offset") ? Number(str("z-offset")) : undefined,
+      zOffset: str("z-offset") ? Number(str("z-offset")) : undefined, maxZ: str("max-z") ? Number(str("max-z")) : undefined,
       sourceFormat: str("source-format") as "mvt" | "mlt" | undefined,
       lat: str("lat") as "authalic" | "geodetic" | undefined, ellipsoid: str("ellipsoid") as "WGS84" | "GRS80" | undefined,
       extent: str("extent") ? Number(str("extent")) : undefined,
```

`--max-z N` makes the source zoom min(order + offset, N). `equat bake ... --orders 11-14 --z-offset 3 --max-z 16` was tested (above). Orders 1 to 10 in the same run were not tested: only the 2 km boxes of orders 10 to 14 were run, one order at a time.
