#!/usr/bin/env python3
"""Step 0: fetch bvmap vector tiles of one zoom for a tile block and write
the source features as GeoJSON Lines in lon/lat. No mapping happens here.

Each output line is one source feature:
  properties: _layer (source layer) plus the source attributes, as is.
  _tile: "z/x/y" of the tile it came from.
Features are tile-clipped: a feature cut by a tile edge appears once per tile.

Usage: bvmap_extract.py Z X0 Y0 X1 Y1 OUT.geojsonl [URL_TEMPLATE]
Tiles are cached next to OUT in OUT.tiles/.
"""
import gzip, json, math, os, sys, urllib.request, urllib.error
import mapbox_vector_tile as mvt

URL = "https://stars.optgeo.org/bvmap/{z}/{x}/{y}"

def lonlat(z, x, y, px, py, extent):
    n = 2 ** z
    lon = (x + px / extent) / n * 360 - 180
    # The decoder keeps MVT Y down, with zero at the north edge.
    lat = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + py / extent) / n))))
    return [round(lon, 7), round(lat, 7)]

def conv(g, f):
    t = g["type"]; c = g["coordinates"]
    if t == "Point": return {"type": t, "coordinates": f(c)}
    if t == "MultiPoint" or t == "LineString": return {"type": t, "coordinates": [f(p) for p in c]}
    if t == "MultiLineString" or t == "Polygon": return {"type": t, "coordinates": [[f(p) for p in r] for r in c]}
    if t == "MultiPolygon": return {"type": t, "coordinates": [[[f(p) for p in r] for r in poly] for poly in c]}
    raise ValueError(t)

def fetch(url, cache):
    if os.path.exists(cache):
        with open(cache, "rb") as cached:
            return cached.read() or None
    try:
        d = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "mix-transcoder"}), timeout=30).read()
    except urllib.error.HTTPError as e:
        if e.code in (204, 404): d = b""
        else: raise
    os.makedirs(os.path.dirname(cache), exist_ok=True)
    open(cache, "wb").write(d)
    return d or None

def main(z, x0, y0, x1, y1, out, url=URL):
    z, x0, y0, x1, y1 = map(int, (z, x0, y0, x1, y1))
    n = tiles = 0
    with open(out, "w") as o:
        for x in range(x0, x1 + 1):
            for y in range(y0, y1 + 1):
                d = fetch(url.format(z=z, x=x, y=y), f"{out}.tiles/{z}/{x}/{y}.pbf")
                if d is None: continue
                tiles += 1
                if d[:2] == b"\x1f\x8b": d = gzip.decompress(d)
                for lname, layer in mvt.decode(d, default_options={"y_coord_down": True}).items():
                    ext = layer.get("extent", 4096)
                    for ft in layer["features"]:
                        p = dict(ft["properties"]); p["_layer"] = lname; p["_tile"] = f"{z}/{x}/{y}"
                        g = conv(ft["geometry"], lambda c: lonlat(z, x, y, c[0], c[1], ext))
                        o.write(json.dumps({"type": "Feature", "properties": p, "geometry": g}, ensure_ascii=False) + "\n")
                        n += 1
    print(f"tiles: {tiles}  source features out: {n}", file=sys.stderr)

if __name__ == "__main__":
    main(*sys.argv[1:])
