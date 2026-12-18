# Source Cooperative: Range and CORS check

2026-12-19. Issue #32. Question: does Source Cooperative serve a PMTiles
archive so that a browser on another site can read it with HTTP Range
(what the EqualTiles reader needs)?

Object tested: a public PMTiles archive of another publisher
(`https://data.source.coop/protomaps/openstreetmap/tiles/v3.pmtiles`,
123 GB). Our own objects were **not** tested: no account, nothing uploaded.
Only HEAD, OPTIONS and a 16 KB Range GET were sent; the origin header
was the Pages host of the org.

```sh
u=https://data.source.coop/protomaps/openstreetmap/tiles/v3.pmtiles
curl -s -D - -o /dev/null -X OPTIONS -H "Origin: https://dwg7.unopengis.org" \
  -H "Access-Control-Request-Method: GET" -H "Access-Control-Request-Headers: range" $u
curl -s -D - -o /dev/null -H "Origin: https://dwg7.unopengis.org" -H "Range: bytes=0-16383" $u
curl -sI $u
```

| Request | Result |
| --- | --- |
| Preflight with `Range` header | 204; allow-origin `*`, allow-headers `*`, allow-methods GET/HEAD/..., max-age 7200 |
| Range GET, bytes 0-16383 | 206; `content-range: bytes 0-16383/123545745644`; `accept-ranges: bytes`; allow-origin `*`; expose-headers `*`; ETag present |
| HEAD | 200 with `content-length` |

Reading: a public object is served with Range and open CORS, which is what
the reader needs. This does not show that an object we upload is public
by default, what the path will be, or what the rate and size limits are.
The map page of the site was checked only against a local server that
answers Range (see `documents/site.md`).
