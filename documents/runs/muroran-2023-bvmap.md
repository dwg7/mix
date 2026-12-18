# Muroran 2023 and bvmap line comparison

Muroran code `2101` is a good candidate for a mix road-edge pilot. In
central Muroran, 98.7% of the ordinary bvmap road-edge length falls
within 5 m of it. Muroran also supplies extra road-edge linework, which
needs review before combining the two sources.

Muroran code `5101` supplies water edges. It covers 40.7% of the bvmap
coastline within 5 m. Many gaps are along port structures. Adding the
two pier codes only raises coverage to 41.8%. A coastline input needs
a source or method that identifies the marine boundary and fills the
port gaps.

![Two overlays of central Muroran at the same scale, showing close road-edge alignment and gaps along the port coastline.](img/muroran-2023-bvmap.png)

Line sources are Muroran City, 2023 Urban Planning Base Map
([catalog](https://www.harp.lg.jp/opendata/dataset/2039.html),
[PDL 1.0](https://www.digital.go.jp/resources/open_data/public_data_license_v1.0)),
and the Geospatial Information Authority of Japan (国土地理院最適化ベクトルタイル)
([GSI data and terms](https://github.com/gsi-cyberjapan/optimal_bvmap),
[mix tile endpoint](https://stars.optgeo.org/bvmap)).

## Sample and measure

The common rectangle covers central Muroran and part of the harbor.
Its bounds are `140.958,42.309,140.988,42.327` in EPSG:4326.
Both sources were fetched on 2026-12-19 JST. The bvmap sample uses 42
tiles at zoom 16. The dates are the city map edition and the access
date for the live bvmap service. They describe different snapshots.

- Roads pair city `2101` (road edges) with bvmap `RdEdg:2201` (ordinary
  road edges). The trial uses these two codes. The data also contains
  bridges, paths and other separately coded linework.
- Water pairs city `5101` (water edges) with bvmap `Cstline:5101`
  (ordinary coastline) and `Cstline:5103` (coast at structures).
  The pier trial adds city `5202` and `5203`.
  See the [city inventory](../../mappings/muroran-inventory.md) and
  [GSI vector tile code list](https://maps.gsi.go.jp/help/pdf/vector/optbv_featurecodes.pdf).

The script clipped bvmap features to their own tile bounds to remove
the tile buffers, then clipped both sources to the common rectangle.
It projected the remaining linework to WGS 84 / UTM zone 54N
(EPSG:32654) and dissolved coincident lines within each set. For each
direction it measured the percentage of the first set's line length
inside the stated distance of the second set. The two directions show
different coverage when one source has extra lines or gaps.

| Comparison | City / bvmap length | Within 2 m | Within 5 m | Within 10 m |
| --- | ---: | ---: | ---: | ---: |
| Road edges | 119.529 / 107.598 km | 88.4% / 97.6% | 89.9% / 98.7% | 91.1% / 99.2% |
| Water edges vs. all coastline | 2.691 / 5.562 km | 79.7% / 39.0% | 81.6% / 40.7% | 82.8% / 42.8% |
| Water edges vs. ordinary coastline | 2.691 / 0.990 km | 26.5% / 73.3% | 28.7% / 81.2% | 30.4% / 90.7% |
| Water edges and piers vs. all coastline | 2.896 / 5.562 km | 74.7% / 39.5% | 78.4% / 41.8% | 81.8% / 44.9% |

Each percentage cell gives city-to-bvmap first, then bvmap-to-city.
The primary road pair uses 650 city records and 1,879 tile records.
The primary water pair uses 28 city records and 61 tile records
(26 ordinary, 35 at structures). Tile records can split a single line
across tile boundaries. The percentages measure agreement in this
sample. Their interpretation depends on edition, feature definitions,
and clipping at the study bounds.

## Reproduce

Use the [comparison script](../../tools/muroran_compare.py). The city
request fetches two code inventories and retrieves selected features
by object ID in batches of 500. It checks totals and returned IDs.
Expect 125 numeric codes plus a null group, 1,974,982 records across
the service, 145,975 in the study box, and 8,691 selected records.

The [extractor at the run base](https://github.com/dwg7/mix/blob/60aa64eb5023bb311dd864816bf498f5a8270fc9/tools/bvmap_extract.py)
uses a south-origin Y in its lon/lat formula. With `y_coord_down=True`,
the decoder returns the vector tile's north-origin Y directly and the
result is reflected north to south inside each tile. The commands set
`y_coord_down=False` in a temporary copy, so the decoder supplies the
Y convention expected by the formula.

```sh
python3 -m venv /tmp/muroran-study-venv
. /tmp/muroran-study-venv/bin/activate
python -m pip install mapbox-vector-tile==2.2.0 shapely==2.0.7 pyproj==3.6.1 matplotlib==3.9.4
data=$(mktemp -d)
python tools/muroran_compare.py "$data" --fetch-muroran
git show 60aa64eb5023bb311dd864816bf498f5a8270fc9:tools/bvmap_extract.py \
  | sed 's/"y_coord_down": True/"y_coord_down": False/' > "$data/bvmap_extract.py"
python "$data/bvmap_extract.py" 16 58428 24247 58434 24252 "$data/bvmap.geojsonl"
MPLBACKEND=Agg python tools/muroran_compare.py "$data" --plot "$data/overlay.png"
```

Live inputs can change. The downloaded city code totals matched a
second query, and the corrected bvmap extraction decoded 19,667
records across all layers before clipping.
