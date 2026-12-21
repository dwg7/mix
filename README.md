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

Three sources are transcoded so far: Japan (bvmap, the reference
the schema was drawn from), Overture, and Estonia (ETAK).

See the maps: <https://dwg7.unopengis.org/mix/>

## Status

Early experiment, review and iterate. The three sources are baked
as EqualTiles and published on Source Cooperative; the site draws
them over a small-scale base map. The schema is a draft for review.
Names and files may change.

Design notes use the name **yozora**.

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

CC0-1.0. See [LICENSE](LICENSE).
