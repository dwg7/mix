# Compare ETAK and Overture in Tallinn Old Town

Issue #54. The [comparison page](../../docs/compare.html) uses the same
camera and yozora style on both maps. The view presets show Old Town,
Snelli Pond, and the harbour. The measurements cover
`24.735,59.432,24.757,59.447` in WGS 84.

## Controlled bake

| Setting | ETAK | Overture |
| --- | --- | --- |
| Source snapshot | WFS, 2026-12-18 | 2026-12-16.0 |
| Bake inputs after clipping | 3,508 | 15,304 |
| EqualTiles G order, face, cells | 15, face 0, 79 cells | 15, face 0, 79 cells |
| Largest uncompressed tile | 30,188 B | 376,557 B |
| PMTiles bytes | 519,040 | 2,478,416 |

Both use a zero clip margin and retain all features in the bake
input at order 15. The Overture trial at order 14 reached 1,185,160 B
in one tile and failed the verifier's 512 KiB check. Both order 15
bundles pass. The comparison uses zoom 17 as the opening view.

## Where the differences arise

| Records in the common box | ETAK | Overture |
| --- | ---: | ---: |
| Building footprints | 1,268 | 1,664 |
| Underground buildings (ETAK) or building parts (Overture) | 7 | 790 |
| Road centerlines | 1,005 | 2,262 |
| Road-area polygons | 101 | 0 |
| Water polygons | 2 | 9 |
| Coastline / other water lines | 6 / 0 | 0 / 1 |

The counts in the table match the selected raw source features,
their yozora mapping and the clipped bake inputs. Tile clipping can
split a feature across cells. These counts are for source records
before that split. Measurements use EPSG:32635 and dissolve overlap.

- **Buildings.** Above-ground footprint coverage is 612,028.5 m² in
  ETAK and 610,527.1 m² in Overture. Of each source's coverage, 95.6%
  and 95.8% respectively overlap the other. Overture supplies 790
  building parts separately. Mapping keeps their `building-part`
  class and the shared building style draws them too, so internal
  divisions can differ while external coverage is close.
- **Roads.** Distinct centerline length is 56.83 km in ETAK and
  128.26 km in Overture. 99.6% of ETAK and 69.5% of Overture
  centerline length are within 8 m of the other. Overture supplies
  1,082 footway and 185 steps records. ETAK supplies 101 road-area
  polygons. Its mappings put those in `road-component`, whose outline
  appears at zoom 17. The mapping also derives widths from different
  input ranks. Eleven Overture road ranks are unresolved and the
  shared style uses its normal fallback for them.
- **Water.** Water polygon union is 18,262.7 m² in ETAK and
  18,400.2 m² in Overture, with 97.4% and 96.7% of each covered by
  the other. The Overture ocean and two bay records use identical
  clipped geometry. At Snelli Pond (`24.7371,59.4381`) its
  `canal/moat` feature survives as `zone/water`. A mapped park and
  other land-cover polygons overlap the pond. The shared style draws
  the land-cover fill after the water fill. At the harbour probe
  (`24.7487,59.4462`) Overture also has land cover over water. ETAK
  has water without either overlay at both probes. The missing
  Overture fill is a drawing-order effect on overlapping source
  data. ETAK also supplies a separate mapped shoreline.

![Same camera over Old Town showing different building divisions and road detail](img/tallinn-source-comparison-old-town.jpg)

![Snelli Pond displayed in ETAK and covered by land cover in Overture](img/tallinn-source-comparison-snelli.jpg)

## Public archive and browser checks

Both [ETAK](https://data.source.coop/smartmaps/foil4gr1/mix/etak-tallinn-compare-1/order15/index.json)
and [Overture](https://data.source.coop/smartmaps/foil4gr1/mix/overture-tallinn-compare-1/order15/index.json)
returned HTTP 206 and CORS for the Pages origin. All three files per
bundle matched the local bytes and both public catalogs list only
order 15. The earlier order 14 uploads remain at the version roots.
The comparison page reads the `order15/` paths.

The browser used the Pages origin with the PR HTML and public
archives. It verified both orders and 79 cells per catalog. All 23
tile range requests returned HTTP 206. Pan, zoom and bearing stayed
in sync in both directions. The shared style switch preserved the
camera. Both panels had matching view sizes on desktop and at
390 px. At the pond probe, the rendered layer stack confirmed
ETAK water and Overture land cover above water.

## Reproduce

Use the input snapshots from the [ETAK run](etak-tallinn-equaltiles.md)
and the [Overture run](equaltiles-overture-bvmap.md). Set `run` to a
directory with `etak/src.geojsonl` and `overture/src.geojsonl`.
Use the pinned baker from those runs, and Python with Shapely 2.0.7
and pyproj 3.6.1 for the measurement.

```sh
bbox=24.735,59.432,24.757,59.447
for source in etak overture; do
  d="$run/$source"
  python3 tools/transcode.py "$d/src.geojsonl" "mappings/$source.csv" "$d" "$source"
  python3 tools/bake_prep.py "$d/yozora.geojsonl" --clip "$bbox" --margin 0 > "$d/bake.geojson"
  node "$b/tools/bake-geojson.mjs" --input "$d/bake.geojson" \
    --bbox "$bbox" --orders 15 --out "$d/equaltiles-15"
  node "$b/tools/verify.mjs" --dir "$d/equaltiles-15" --bbox "$bbox"
done
python3 tools/compare_tallinn_sources.py "$run"
```

The screenshots use the existing style and credits. The comparison
keeps the shared mapping tables and style layer order.
