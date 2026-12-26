# Mappings

One table (`.csv`) for each source says where each code goes in
[yozora](../schema/yozora.md). The rules are in
[transcoding.md](../documents/transcoding.md).

| Source | Table | Notes |
|---|---|---|
| bvmap (Japan) | [bvmap.csv](bvmap.csv) | [bvmap.md](bvmap.md) |
| ETAK (Estonia) | [etak.csv](etak.csv) | [etak.md](etak.md) |
| MTK (Finland) | [finland-mtk.csv](finland-mtk.csv) | [finland-mtk.md](finland-mtk.md) |
| Overture | [overture.csv](overture.csv) | [overture.md](overture.md) |
| equaltiles-osm-mlt (for `osm-world-1`) | [equaltiles-osm.csv](equaltiles-osm.csv) | [equaltiles-osm.md](equaltiles-osm.md) |
| OpenMapTiles (trials) | [openmaptiles.csv](openmaptiles.csv) | [review](../documents/runs/openmaptiles-mapping-review.md) |

The table for plain OpenStreetMap tags, for the next world map, is not here yet. Its
rules are in a local prototype of cosmotiler. The `*-inventory.md` files list the
layers and codes of a source.
