# Sapporo v3 publication

Issue #45. Source Cooperative serves
[`bvmap-sapporo-3`](https://data.source.coop/smartmaps/foil4gr1/mix/bvmap-sapporo-3/index.json).
The site change points Sapporo at that version and enables
`stitchFeatures` for that place. Tallinn retains its existing setting.

## Rebuild and public checks

The rebuild used mix `dede7be8e58aea01b9b2e242746b7803e1fa2e05`,
the 16 original z16 tiles used for v2, and bvmapet baker
`a8d47b71b8b4b9d154395d689752805f6a41c119`. The join audit reproduced
178 pairs. The bake has 8,415 mapped records and 155 cells. It passed
the baker verifier and matched the pilot's PMTiles archive byte for byte.
See the [pilot commands](bvmap-sapporo-building-seams.md#reproduce).

The three files downloaded from Source Cooperative matched the local
files. The 715,548-byte `face1.pmtiles` has SHA-256
`7eb835cdba316ae042bbab4bffb1b0d4bb887497eb06aa6a0f2156b62064faa5`.
With the Pages origin, its first 128 bytes came back with HTTP 206
and `Access-Control-Allow-Origin: *` and matched the local archive.

## Browser comparison

The browser used the real Pages origin and public PMTiles URLs with
the candidate HTML and place settings supplied locally. At zoom 19,
centered on `141.3557751,43.0632571`, the starlight views showed:

| Bundle and reader setting | Visible lines inside the example building |
| --- | --- |
| v2, stitching off | Vertical source Z/X/Y cuts and diagonal EqualTiles cuts |
| v3, stitching off | Diagonal EqualTiles cuts |
| v3, stitching on | Both sets of internal lines removed |

v3 also drew in nightsky at zoom 19 and in starlight at the default
zoom 16. Tallinn ETAK drew with its existing configuration. Archive
requests in all six browser runs returned HTTP 206. The
[pilot screenshots](bvmap-sapporo-building-seams.md#source-geometry-alone)
show the same example. The normal Pages route switches versions when
this PR is merged and deployed.

## Overlap with bvmapet

bvmapet already implements the two-stage split. Its
[MLT baker](https://github.com/hfu/bvmapet/blob/a8d47b71b8b4b9d154395d689752805f6a41c119/tools/README.md#how-the-bake-works)
clips each copy to the source tile core, then cancels reversed
polygon edges on the core boundary for matching layer and attributes.
It also joins line endpoints and deduplicates points. The
[MapLibre setup](https://github.com/hfu/bvmapet/blob/a8d47b71b8b4b9d154395d689752805f6a41c119/src/libre/equaltiles.js#L6-L18)
already enables `stitchFeatures` in the same reader library.

mix already calls bvmapet's
[GeoJSON baker](https://github.com/hfu/bvmapet/blob/a8d47b71b8b4b9d154395d689752805f6a41c119/tools/bake-geojson.mjs#L8-L18).
That entry point expects whole features and has no source-tile
stitching step. mix reads bvmap MVT and maps it into yozora. Its
separate building experiment checks overlap in the source buffers
before taking the union. This overlaps with the goal of the MLT
baker while using a different test for which pieces to join. The
178 count is from the mix run and cannot be compared directly with
bvmapet's multiscale jobs, which read source zoom `order + 2`.

Before adding more geometry types to the mix stitcher, compare the
bvmapet core-clipping approach on the same z16 inputs. Its one-tile
fetch ring and counts for uncancelled internal and coverage edges
are worth carrying over. Keep source mapping to yozora in mix, and
use the reader for EqualTiles cell boundaries.
