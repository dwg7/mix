# mix

**Map Interoperability eXperiment — official topographic data from many
countries, in one map.**

An experiment, not a standard.

Each country publishes official topographic data in its own schema.
mix maps each schema to one small core schema, then draws every
country with one display style.

The core schema is a stack of planes, from the ground to labels.
Drawing order is the schema. Each country keeps its own codes;
the mapping table says where each code goes. What does not fit
is kept as an attribute, not dropped.

Tiles are [EqualTiles](https://github.com/kenjiyoshidahome2026-bit/equaltiles):
equal-area HEALPix cells. Map usability — scale, density,
transfer size, and the unit of production — stays the same
at all latitudes.

We start with Estonia (ETAK). Japan (bvmap) is the reference
the schema was drawn from.

## Status

Early experiment. The schema is not stable. Names and files
may change.

Design notes use the name **yozora**.

## Markdown links

Run `uv run scripts/check_links.py` from the repository root.
It checks local paths in links and images in tracked Markdown files.

## License

CC0-1.0. See [LICENSE](LICENSE).
