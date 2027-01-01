# Hokkaido bvmap bundle: checks and publication

2027-01-01. Issue #165. The bake is Codex's work; these are the checks before
and after the upload.

## The file

`https://data.source.coop/smartmaps/foil4gr1/mix/bvmap-hokkaido-1.equat`

6,118,179,532 bytes. SHA-256
`17558ec2da8de5094670e5be737879468810f855058dc9f7b04a8640e040f0bd`.
EqualTiles A (authalic), GRS80, MLT, face 1, orders 10–14, 1,212,977 tiles.
Made from `bvmap-japan-1`. Credit: Geospatial Information Authority of Japan,
optimal vector tiles (bvmap).

The area is a rectangle around Hokkaido. It includes the north of Honshu.

## Checks before the upload

- `equat verify` passed (after the bake).
- `equat check` passed on all tiles. Cut points: 77,541,665 of 77,609,364 have
  the same point in the neighbour, 22,306 are one unit off, 45,393 have none.
- ecu (`bf4e4a7`): the ten Otaru cells are covered; Sapporo detail draws above
  it; Asahikawa, Nemuro, Wakkanai and Hakodate draw.

### Land share and gaps (16 × 16 points)

The order-10 cells that have all 256 order-14 cells below them (3,033):

| Order | Cells | Land % | Water % | Not covered % | Cells with a gap |
|---:|---:|---:|---:|---:|---:|
| 10 | 3,033 | 0.47 | 10.51 | 89.02 | 2,966 |
| 11 | 12,132 | 89.43 | 10.57 | 0.004 | 40 |
| 12 | 48,528 | 89.43 | 10.57 | 0.004 | 51 |
| 13 | 194,112 | 89.43 | 10.57 | 0.004 | 58 |
| 14 | 776,448 | 89.43 | 10.57 | 0.004 | 129 |

Over all tiles, including the edge of the rectangle, the part not covered is
43.9% (order 10), 7.0%, 3.7%, 2.0% and 1.0% (order 14). We did not map where
these points are.

### Order 10 has no land areas

Check 2 of [tile-production.md](../tile-production.md) fails at order 10. Land
comes from `AdmArea`. One inland cell of `bvmap-japan-1` was read: order 10
has no `AdmArea`, orders 11 and 12 have it. So this is from the source.

- ecu paints a place with no area as land. At 1:65,000, eight coasts and two
  other places looked right, alone and over `osm-world-1`.
- Same points at order 10 and order 14 (895,435 points): 730 sea points show as
  land (0.40% of sea), 196 land points show as water (0.03% of land).
- Over `osm-world-1`, the shades of the world show through on land.
- Source borders cross water (Lake Saroma, a bay in Sanriku).

hfu agreed to publish with this note.

## Checks after the upload

- The size is the local size. The multipart ETag
  `a67e5e8e4043b4b9bfa2c84dbce18ca8-92` is the one computed from the local file
  with 64 MiB parts. The whole public file was not read back.
- A range request answers 206 with `access-control-allow-origin: *`.
- ecu opens the public address: Otaru (order 10), Sapporo (order 12) and
  Asahikawa (order 14).
- The map page, served locally, draws it at Asahikawa, zoom 16. The page draws
  a bundle from zoom 15, so it does not use order 10. The first view took
  more than 10 seconds.
