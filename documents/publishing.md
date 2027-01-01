# Publishing tiles on Source Cooperative

2026-12-19. Issue #32. How the EqualTiles bundles of the mix site get to
Source Cooperative. Rewritten 2026-12-27 from the uploads of that day. Modelled on
dorayaki, which publishes the same way (`documents/world.md` and
`documents/japan.md` there).

## Where

- Account `smartmaps`, product `foil4gr1` (shared with dorayaki). hfu
  chose this and the directory `mix/` on 2026-12-19.
- Bucket `smartmaps`, key prefix `foil4gr1/mix/`. Public address:
  `https://data.source.coop/smartmaps/foil4gr1/mix/<name>.equat`.
- Before the first upload the prefix `foil4gr1/mix/` was empty (listing
  checked 2026-12-19).
- One `.equat` file per bake, named `<source>-<place>-<n>.equat`. A new bake
  goes to a new name (`-2`), and `docs/places.json` is changed to point to
  it. Nothing is replaced under a reader; going back is the old address.
  Old files are deleted only with hfu's go. (Until 2026-12 a bundle was a
  directory of 12 `.pmtiles` files.)

## Who does what

- hfu logs in. Credentials stay with hfu: `source-coop login` (browser,
  OIDC). An agent never holds or types a password or a key.
- An agent uploads with the temporary credentials that the CLI caches, and
  only the files that hfu agreed to. Every new upload list needs hfu's go.

## How (as run on 2026-12-26 and 27)

Use the [official CLI](https://github.com/source-cooperative/source-coop-cli).
The package `source-coop` on PyPI is another program and asks for a password:
do not use it.

```sh
source-coop login                       # hfu, once; temporary S3 credentials
eval "$(source-coop creds --format env)"
N=NAME-1.equat; K=foil4gr1/mix/$N; E=https://data.source.coop
curl -sI $E/smartmaps/$K | head -1      # must be 404: the name is free
# small files: the server refuses the upload if the name is taken
aws s3api put-object --endpoint-url $E --bucket smartmaps --key $K --body $N --if-none-match '*'
# large files (1 GB went well)
aws s3 cp --endpoint-url $E $N s3://smartmaps/$K
```

For 29 GB, `aws s3 cp` in one stream failed twice with HTTP 520. A multipart
upload in parts of 64 MiB worked
([#115](https://github.com/dwg7/mix/issues/115)).

## Check after each upload

1. The size, and the SHA-256 of the whole public file, are those of the local
   file. For a very large file, compare the ETag of each part and sample tiles.
2. `curl -sD - -o /dev/null -H "Range: bytes=0-15" -H "Origin: https://dwg7.unopengis.org" <URL>`
   answers 206 with `access-control-allow-origin`.
3. [ecu](https://github.com/dwg7/ecu) opens it from the public address. If it is in
   `docs/places.json`, the map page draws it too.
4. Write the address, size and SHA-256 in `documents/runs/`.

## Who reads what

One line for each file: the readers that we have seen open it. More readers, and
readers that are not our own, show that yozora works as a contract. Add a reader only
after a check, with the date.

| File | Readers | Seen |
| --- | --- | --- |
| `osm-world-1` | ecu | 2026-12-27, [record](runs/osm-world-1.md) |
| `bvmap-sapporo-7`, `etak-tallinn-4`, `mtk-helsinki-5`, `overture-tallinn-5` | ecu; the map page of the site (maplibre-gl-equaltiles with a [patch](../docs/vendor/equaltiles/README.md)) | ecu: 2026-12-27, [record](tile-production.md#now-public). Site: 2026-12-27, the four maps of the public map page drew |
| `bvmap-hokkaido-1` | ecu; the map page (served locally) | 2027-01-01, [record](runs/bvmap-hokkaido-publication.md) |
| `bvmap-japan-1` | none known. ecu refuses it: its layers are not yozora | 2026-12-27 |

No reader from outside our own projects is known yet.

## Terms and credit

hfu's decision, 2026-12-19: publish the first three, with the source named.
The credit goes in places that must agree: the `attribution` in the
metadata of the `.equat` and
`attribution` in `docs/places.json` (and the card on the top page).

| Bundle | Credit |
| --- | --- |
| ETAK Tallinn | Map data: Republic of Estonia Land and Spatial Development Board (ETAK, 2026-12-18) |
| Overture Tallinn | Overture Maps Foundation, OpenStreetMap contributors (ODbL), others |
| MTK Helsinki | National Land Survey of Finland, Topographic Database, March 2025 (CC BY 4.0) |
| World (OpenStreetMap) | © OpenStreetMap contributors (ODbL). `osm-world-1` also comes from the tiles of Kenji Yoshida |
| bvmap Sapporo | Geospatial Information Authority of Japan, optimal vector tiles (bvmap) |

The licence texts were not re-read for this note. Overture is mostly
OpenStreetMap data (ODbL: credit, and share derived databases under the
same terms).
