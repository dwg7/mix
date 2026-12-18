# Publish the corrected Sapporo EqualTiles bundle

Issue #41. The [orientation fix](bvmap-tile-orientation.md) requires
rebuilding the archive from bvmap extraction. The rebuild used mix
`95f45bae2119f79ec478e4fcc00a06a0e6d5a6b9`, the same 16 source
tiles as the comparison, and baker `a8d47b71b8b4b9d154395d689752805f6a41c119`.
It mapped 8,593 features and passed `verify.mjs` for all 155 cells
at orders 13 to 15. The compressed tile payload matched the corrected
local comparison.

## Public checks

The [new version](https://data.source.coop/smartmaps/foil4gr1/mix/bvmap-sapporo-2/index.json)
on Source Cooperative has `index.json`, `face1.pmtiles`, and
`stats.json`. All three downloads matched the uploaded bytes. The
723,366-byte archive has whole-file SHA-256
`43f84df4859716c5c56bf39e1454fa7b94f17d88f88c343766935c3d0ea9e6bb`.
A request for bytes 0–127 with the Pages origin returned HTTP 206
and `Access-Control-Allow-Origin: *`. The returned bytes matched
the first 128 bytes of the local archive.

The [public Pages viewer with the corrected bundle](https://dwg7.unopengis.org/mix/map.html?place=sapporo-bvmap&grid=1&style=starlight&bundle=https%3A%2F%2Fdata.source.coop%2Fsmartmaps%2Ffoil4gr1%2Fmix%2Fbvmap-sapporo-2)
drew both nightsky and starlight at zoom 16. Both styles returned
HTTP 206 for the tile requests. The order 14 grid was on for the
before and after views. The horizontal break near Odori was visible
with version 1. With version 2, roads crossed that seam and Odori Park
and the TV Tower appeared in the same viewport.

The site PR switches only Sapporo to `bvmap-sapporo-2`. The versioned
URLs keep the old archive available for comparison.
