# Publishing tiles on Source Cooperative

2026-12-19. Issue #32. How the EqualTiles bundles of the mix site get to
Source Cooperative, and the plan to do it the first time. Modelled on
dorayaki, which publishes the same way (`documents/world.md` and
`documents/japan.md` there).

## Where

- Account `smartmaps`, product `foil4gr1` (shared with dorayaki). hfu
  chose this and the directory `mix/` on 2026-12-19.
- Bucket `smartmaps`, key prefix `foil4gr1/mix/`. Public address:
  `https://data.source.coop/smartmaps/foil4gr1/mix/<bundle>/index.json`.
- Before the first upload the prefix `foil4gr1/mix/` was empty (listing
  checked 2026-12-19).
- One directory per bundle and version, named `<source>-<place>-<n>`:
  `etak-tallinn-1`, `overture-tallinn-1`, `bvmap-sapporo-1`. Each holds
  `index.json` and `face*.pmtiles`, the files the baker wrote. A new bake
  goes to a new name (`-2`), and `docs/places.json` is changed to point to
  it. Nothing is replaced under a reader; going back is the old address.
  Old directories are deleted only with hfu's go.

## Who does what

- hfu logs in. Credentials stay with hfu: `source-coop login` (browser,
  OIDC). An agent never holds or types a password or a key.
- An agent uploads with the temporary credentials that the CLI caches, and
  only the files named in the plan below. Every new upload list needs hfu's
  go; the go for the first three bundles is the plan in this note.

## How (not yet run; written from the CLI help and dorayaki's records)

```sh
source-coop login                       # hfu, once; temporary S3 credentials
eval "$(source-coop creds --format env)"
for b in etak-tallinn overture-tallinn bvmap-sapporo; do
  aws s3 cp --recursive --endpoint-url https://data.source.coop \
    out/$b/equaltiles s3://smartmaps/foil4gr1/mix/$b-1/
done
```

The endpoint and the use of `aws s3` with these credentials are assumed
from the CLI's defaults (S3 proxy `https://data.source.coop`) and the
public bucket listing; the first run confirms or corrects this note.

## Check after each upload

1. Listing: `curl "https://data.source.coop/smartmaps?list-type=2&prefix=foil4gr1/mix/<name>/"`
   shows every file, with the sizes of the local files.
2. ETag: for files under the multipart size (8 MiB) it equals the MD5 of the
   local file. All three bundles are under that.
3. Range: `curl -H "Range: bytes=0-15" -H "Origin: https://dwg7.unopengis.org" <face file>`
   answers 206 with `access-control-allow-origin`.
4. `index.json` opens and its `faces[].file` names exist.
5. Then the site: open the map page and check that it draws.

## Terms and credit

hfu's decision, 2026-12-19: publish all three, with the source named.
The credit goes in places that must agree: the baker's `--attribution`
(written into the metadata of each `.pmtiles`, not into `index.json`) and
`attribution` in `docs/places.json` (and the card on the top page).

| Bundle | Credit |
| --- | --- |
| ETAK Tallinn | Map data: Republic of Estonia Land and Spatial Development Board (ETAK, 2026-12-18) |
| Overture Tallinn | Overture Maps Foundation, OpenStreetMap contributors (ODbL), others |
| bvmap Sapporo | Geospatial Information Authority of Japan, optimal vector tiles (bvmap) |

The licence texts were not re-read for this note. Overture is mostly
OpenStreetMap data (ODbL: credit, and share derived databases under the
same terms); a note on that belongs on the site when the tiles go up.

## Plan

1. hfu: `source-coop login`. (Waiting on hfu.)
2. Check the three local bundles (`verify.mjs` result, sizes: 1.0 MB, 5.3 MB,
   0.7 MB) and that `foil4gr1/mix/` is still empty.
3. Upload the three bundles as above; run the five checks; record sizes,
   ETags and the Range answers in `documents/runs/`.
4. Change `bundle` in `docs/places.json` to the three full URLs; add the
   ODbL note to the site. Pull request.
5. After the merge and the Pages build, open each map on
   `https://dwg7.unopengis.org/mix/` and check it draws (nightsky and
   starlight); record it.
6. Later: a rebake goes to `-2`; the pinned reader (#26) replaces the
   vendored copy; more places follow the same steps.
