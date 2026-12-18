# First upload to Source Cooperative

2026-12-19. Issue #32. Plan: [publishing.md](../publishing.md). hfu ran
`source-coop login`; the upload used the temporary credentials the CLI
cached (not shown here, not stored).

## What was uploaded

Prefix `smartmaps/foil4gr1/mix/` was empty before (listing, 0 keys).

```sh
eval "$(source-coop creds --format env)"
aws s3 cp --recursive --endpoint-url https://data.source.coop \
  out/<name>/equaltiles s3://smartmaps/foil4gr1/mix/<name>-1/
```

The method in publishing.md was right as written: `aws s3` with the CLI's
credentials and the endpoint `https://data.source.coop` worked on the first
try (bvmap first, then the other two).

Before the upload, ETAK and bvmap were baked again, only to put the same
credit line into the PMTiles metadata as on the site (the data is the same;
`verify.mjs`: all checks passed). Credit in the metadata of each file:
ETAK "Map data: Republic of Estonia Land and Spatial Development Board
(ETAK, 2026-12-18)"; Overture "Overture Maps Foundation, OpenStreetMap
contributors (ODbL), others"; bvmap "Geospatial Information Authority of
Japan, optimal vector tiles (bvmap)". They equal `docs/places.json`.

| Directory | Files | face file size | ETag of the face file = MD5 of the local file |
| --- | --- | --- | --- |
| `etak-tallinn-1` | `face0.pmtiles`, `index.json`, `stats.json` | 1047235 | yes (149bf2d6...) |
| `overture-tallinn-1` | `face0.pmtiles`, `index.json`, `stats.json` | 5534514 | yes (8673e7ce...) |
| `bvmap-sapporo-1` | `face1.pmtiles`, `index.json`, `stats.json` | 734136 | yes (5e76ad07...) |

All files were under the 8 MiB multipart size, so the ETag is a plain MD5.
The listing shows the same sizes as the local files for all nine files.

## Checks

- Range GET `bytes=0-15` with `Origin: https://dwg7.unopengis.org` on each
  face file: 206, `content-range` with the full size, `access-control-allow-origin: *`.
- Each `index.json` opens; its `faces[].file` names the uploaded face file;
  tiles 39 (ETAK), 338 (Overture), 155 (bvmap).
- The map page (`docs/map.html`, local server) with `places.json` pointing
  at the Source Cooperative addresses drew all three places and read the
  tiles from `data.source.coop`: rendered features 1648 (ETAK, nightsky),
  3266 (Overture, starlight), 3302 (bvmap, nightsky), the same counts as with local
  files. The first load of the 5.5 MB Overture archive took several seconds
  (not timed).
- Not yet checked: the live site on `dwg7.unopengis.org/mix/` after the
  change of `places.json` is merged and built.

Public addresses:
`https://data.source.coop/smartmaps/foil4gr1/mix/{etak-tallinn-1,overture-tallinn-1,bvmap-sapporo-1}/index.json`
