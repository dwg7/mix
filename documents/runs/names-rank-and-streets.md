# Names with a rank, and the streets of Tallinn

2026-12-26. [Issue #132](https://github.com/dwg7/mix/issues/132). Builds on
the [light town bundles](town-bundles-mlt.md), with the same source data and
tools. Nothing is uploaded yet.

## bvmap: rank and heights

No bvmap name had a `rank`, so a viewer could not tell a station from a post
office. The `Anno` rows of [bvmap.csv](../../mappings/bvmap.csv) are now split
by the [GSI annotation code table](https://maps.gsi.go.jp/help/pdf/vector/optbv_featurecodes.pdf):

| Codes | Kind | Rank |
|---|---|---:|
| 110 to 140 | municipalities, districts, prefectures | 1.0 |
| 422 | railway stations | 0.8 |
| 210, 220, 800 | settlements, town blocks | 0.5 |
| the rest | | 0.3 |

The table says that 7201 is a spot height. The Sapporo data has 35 of them,
all numbers. They move from `label/symbol-text` to `contour/elevation-value`.
7221, 7701 and 7711 move too: they are the height of a volcano, the height of
a water surface and a water depth. 7701 was a road number by mistake. The
Sapporo data has none of these three. No code was lost or doubled.

## ETAK: one point for each street

`tools/street_names.py` joins the pieces of a street and puts one `label/text`
point in the middle of its longest line. It made 398 points.

- The name is `ads_nimetus`, from the address register. Names for the road
  office only (`Kesklinn - Tee 1`, `Endla tn MS Tehnikasse`) have none, so no
  list of exceptions is needed. A few real streets with no register name are
  left out, for example `Vile tänav`.
- `rank` is 0.2 + 0.4 × the rank of the road, 0.24 to 0.56. A main street
  comes before a monument (0.3), a side street after it. A judgment.
- `src_layer` is `mix-street-name`, because no source holds the point.
- A long street has one name in the whole town. At close range it can be
  outside the view.
- Names of city districts are not in ETAK. They need the place name register.

## Pictures

Before on the left, after on the right. First the site map (`base=0`, zoom
16), then ecu (Sapporo at 1:10,000, Tallinn at 1:5,000). In ecu, 札幌駅
appears in place of a town block. The site map does not use `rank` to choose
names, so Sapporo looks the same there.

![Site map before and after](img/names-site.jpg)

![ecu before and after](img/names-ecu.jpg)

Data: Geospatial Information Authority of Japan; Republic of Estonia Land
and Spatial Development Board (ETAK, 2026-12-26).

## Files

| Town | Tiles | Bytes | SHA-256 |
|---|---:|---:|---|
| Sapporo, bvmap | 273 | 1,459,189 | `c7e339dd413847bf75d02a0b9ef3f4ecc54cbf1607ebb571aba8a8754dbf4715` |
| Tallinn, ETAK | 84 | 1,541,084 | `db221ada6da55f32d87b97d80edc16fde59e781096b5ba34044c1f47a7897546` |

`equat verify --against` and `equat check` pass for both. The commands are
those of the [town run](town-bundles-mlt.md#reproduce), with one more step for
ETAK after `add_land.py`:

```sh
python3 tools/street_names.py $run/land.geojsonl $all > $run/names.geojsonl
```
