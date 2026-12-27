# mix

**Map Interoperability eXperiment — official topographic data from many
countries, in one map, from the world to a town.**

An experiment, not a standard.

Each country publishes official topographic data in its own schema.
mix maps each schema to one small core schema, **yozora**, and bakes the
result as map tiles that one display style can draw. A world map from
OpenStreetMap, in the same schema, lies below them.

See the maps: <https://dwg7.unopengis.org/mix/>, and
[towns over the world](https://dwg7.github.io/ecu/stack.html) in ecu.

## How it works

1. **One schema.** [yozora](schema/yozora.md) is a stack of nine planes, from the
   ground to labels. Drawing order is the schema.
2. **A table for each source.** Each country keeps its own codes; the
   [mapping table](mappings/README.md) says where each code goes. In
   [transcoding](documents/transcoding.md), what does not fit is kept as an
   attribute, not dropped. The published tiles are light: they hold only what
   the styles read.
3. **Equal-area tiles.** Tiles are
   [EqualTiles](https://github.com/kenjiyoshidahome2026-bit/equaltiles):
   HEALPix cells of equal area. Scale, density, transfer size, and
   the unit of production stay the same at all latitudes. Each map is one
   [`.equat`](https://github.com/hfu/equat) file, read over HTTP Range.
4. **One contract, any renderer.** Because land, water and roads mean the same in every
   file, a town can lie on the world. The site draws the town files with the nightsky
   and starlight styles, over a base map by Kenji Yoshida. [ecu](https://github.com/dwg7/ecu) is a separate, small viewer
   for the same files. mix makes the tiles; ecu reads them.

## Maps

Public on Source Cooperative, at
`https://data.source.coop/smartmaps/foil4gr1/mix/<file>.equat`:

| File | Area | Source | Orders |
|---|---|---|---|
| `osm-world-1` | World | OpenStreetMap, from Kenji Yoshida's `equaltiles-osm-mlt` | 0–8, even |
| `bvmap-sapporo-7` | Sapporo | bvmap, Geospatial Information Authority of Japan | 13–15 |
| `etak-tallinn-4` | Tallinn | ETAK, Estonia | 12–14 |
| `overture-tallinn-5` | Tallinn | Overture Maps | 14–16 |
| `mtk-helsinki-5` | Helsinki | Topographic Database, National Land Survey of Finland | 14–15 |

`bvmap-japan-1` (all of Japan) is also public, but it keeps the layers of bvmap. It is
not yozora. A higher order means smaller cells and more detail.

## Status

Early experiment. The schema is a draft for review. Names and files may change;
a published file is never overwritten.

- **In progress:** a new world map up to order 10, made straight from the official
  OpenStreetMap planet with [cosmotiler](https://github.com/yuiseki/cosmotiler).
  It is not published yet.
- **Then:** Sapporo, Tallinn and Helsinki again; larger areas if they are needed.
- **Later:** Overture merged into the world map.

## Documents

| Read | For |
|---|---|
| [What mix became](documents/what-mix-became.md) | How the project changed, and why |
| [Plan](documents/plan.md) | Steps and decisions |
| [Tile production](documents/tile-production.md) | What is baked next, and what a file must be |
| [Publishing](documents/publishing.md) | How a file gets public, and its credit |
| [The site](documents/site.md) | The pages in `docs/` |
| [Roadmap](documents/roadmap.md) | Candidate countries and their open data |
| `documents/runs/` | Evidence: a record for each run |

Agents start with [AGENTS.md](AGENTS.md).

## Tests

Use Python 3.12 and Node.js 22, as in CI. From the repository root,
install the shared dependencies and run the suite.

```sh
python -m pip install -r tools/requirements.txt
python -m unittest discover -s tests -v
```

This uv command runs both Python steps in an isolated environment.

```sh
uv run --python 3.12 --with-requirements tools/requirements.txt python -m unittest discover -s tests -v
```

## Markdown links

Run `uv run scripts/check_links.py` from the repository root.
It checks local paths in links and images in tracked Markdown files.

## License

The code and documents are CC0-1.0. See [LICENSE](LICENSE).
Map data keeps the terms and credit of its source
([list](documents/publishing.md#terms-and-credit)). Files made from
OpenStreetMap are under the ODbL.
