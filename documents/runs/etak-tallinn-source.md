# Tallinn ETAK source check

On 2026-12-18, WFS 2.0.0 returned the counts below for a small box in
central Tallinn. The box is `24.735,59.431,24.755,59.446` in longitude,
latitude order. Counts come from `numberMatched` in the live service.

| WFS feature type | Matches | Geometry in one GeoJSON sample |
| --- | ---: | --- |
| `etak:e_401_hoone_ka` | 1232 | `Polygon` |
| `etak:e_501_tee_j` | 994 | `LineString` |
| `ms:ehak_piir` | 1 | `LineString` |

All three samples returned longitude and latitude in that order. Each
sample's geometry bounds overlapped the query box. The boundary is from
the separate Administrative and Settlement Division WFS. See the
[ETAK inventory](../../mappings/etak-inventory.md).

## Repeat the check

Run in a shell with `curl`. The first three requests return count
responses as XML. The last three save one matching feature each.

```sh
etak='https://gsavalik.envir.ee/geoserver/etak/ows'
boundaries='https://teenus-ogc-ms.geoportaal.ee/ows/ajakohane-haldusjaotus'
bbox='24.735,59.431,24.755,59.446,urn:ogc:def:crs:OGC:1.3:CRS84'

get_feature() {
    endpoint=$1
    layer=$2
    shift 2
    curl -fsS --get "$endpoint" \
        --data-urlencode service=WFS \
        --data-urlencode version=2.0.0 \
        --data-urlencode request=GetFeature \
        --data-urlencode "typeNames=$layer" \
        --data-urlencode "bbox=$bbox" "$@"
}

get_feature "$etak" etak:e_401_hoone_ka --data-urlencode resultType=hits
get_feature "$etak" etak:e_501_tee_j --data-urlencode resultType=hits
get_feature "$boundaries" ms:ehak_piir --data-urlencode resultType=hits

sample() {
    get_feature "$1" "$2" --data-urlencode count=1 \
        --data-urlencode srsName=EPSG:4326 \
        --data-urlencode outputFormat=application/json
}

sample "$etak" etak:e_401_hoone_ka > building.geojson
sample "$etak" etak:e_501_tee_j > road.geojson
sample "$boundaries" ms:ehak_piir > boundary.geojson
```

The input box uses CRS84. Request EPSG:4326 for the output. The boundary
service accepted CRS84 for the input box and returned HTTP 400 when
CRS84 was requested as the output CRS.

Both ETAK layers reported 5000 matches for the larger box
`24.70,59.40,24.85,59.47`. The provider documents a 5000-feature limit
per query. Treat a count at that limit as a reason to check a smaller
box. See the [official WFS service notes](https://geoportaal.maaruum.ee/eng/services/public-wms-wfs-p346.html).
