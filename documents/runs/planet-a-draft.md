# planet.pmtiles to an EqualTiles A-draft base map, Tallinn

Date: 2026-12-20. Issue: dwg7/mix#70. Run on `slate` (not `aalto`).
Nothing was published.

## Input

`https://tile.openstreetmap.jp/static/planet.pmtiles` (OpenMapTiles schema,
MVT, zoom 0-14, OSM data of 2026-12-14). A box of Tallinn was taken by Range:

```sh
pmtiles extract https://tile.openstreetmap.jp/static/planet.pmtiles tallinn.pmtiles \
  --bbox=24.55,59.35,24.95,59.50 --maxzoom=14   # 387 tiles, 10 MB, 5 s
```

## Steps

1. `tools/omt_extract.py`: decode zoom 10-14, clip each tile to its own
   frame (no repeated features from the buffer), unproject to lon/lat.
   `park` polygons are written as outline lines without the frame edges.
2. `tools/transcode.py ... openmaptiles` with `mappings/openmaptiles.csv`.
   Source zoom z goes to HEALPix order z-2 (orders 8-12).
3. `tools/authalic_bake_input.py`: latitude to authalic latitude (WGS84).
   The baker cuts by `sin(lat)`, so this cuts by authalic latitude. The
   baker was not changed (bvmapet `tools/bake-geojson.mjs`).
4. `tools/add_latitude_field.py --latitude authalic` (the option is `--lat`, and the
   field is `lat` as in the SPEC, after dwg7/mix#88).
5. `tools/make_adraft_reader.py`: a copy of the vendored reader that reads A,
   in `out/`. `tools/viewer_adraft.html` shows it.

Steps 1-3 and the bake took 31 s on `slate` for the 384 tiles used.

## Results

| Order | Source zoom | Tiles | Largest raw | Largest gzip |
|---|---|---|---|---|
| 8 | 10 | 4 | 128 KB | 62 KB |
| 9 | 11 | 7 | 104 KB | 46 KB |
| 10 | 12 | 19 | 135 KB | 47 KB |
| 11 | 13 | 54 | 178 KB | 73 KB |
| 12 | 14 | 191 | 494 KB | 191 KB |

All under 512 KB; order 12 has little margin. `verify.mjs` passes. 6.5 MB.

- **Position.** Order-12 road vertices against the source zoom-14 roads:
  read as A, median 0.1 m, 95 % within 0.2 m. Read as G, median 2.4 km
  (the real shift is 12.4 km; other roads are nearer by chance).
  In the browser with the A reader: median 0.0 m, 95 % within 0.3 m,
  25 371 features drawn at zoom 14.
- **Reader change.** Changing the two latitude functions is not enough: the
  reader also projects to Web Mercator straight from z, which is only right
  when z = sin(geodetic latitude). With only the latitude functions changed
  it draws nothing, with no error. The patch changes both sites, in the
  main thread and the worker.
- **Tile cuts.** The source cuts polygons at its tile edges. Outline layers
  draw the cut: first a long line across the map (the `park` outline), fixed
  in step 1. **Buildings are still cut** and their outline shows short lines
  inside buildings at source tile edges. Fill areas look right.

## Not done

- Buildings across source tiles (join by geometry, or draw no outline).
- Orders below 8 and anything outside Tallinn: polar cells, the 12 face
  seams, the antimeridian. No size or time estimate for the planet.
- Names: the source has many `name:xx` attributes; they are kept as `src_*`.
- `poi`, `transportation_name`, `water_name`, `housenumber`, `aeroway`,
  `mountain_peak`: only `poi` is mapped; the rest stay in the unmapped file.
- The mapping is provisional and was not reviewed.
- Before any publication: `AGENTS.md` (A is not published as A), bulk reading
  from the community server needs its operator's agreement, nothing goes to
  the EqualTiles maintainer without hfu's go.
