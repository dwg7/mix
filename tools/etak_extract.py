#!/usr/bin/env python3
"""Fetch ETAK features for a bounding box from the public WFS as GeoJSON Lines.

Usage: etak_extract.py W S E N OUT.geojsonl
Reads every feature type the WFS lists (about 39), asks for lon/lat
(EPSG:4326) and writes one line per feature. The feature type is kept in
properties `_layer` (for example `e_501_tee_j`). WFS 1.0.0 is used because
its bbox takes `minlon,minlat,maxlon,maxlat,EPSG:4326`.
The service cuts an answer at 5000 features. A box that holds more is asked
for in quarters; a feature that comes back twice is written once.
"""
import json, re, sys, urllib.parse, urllib.request

OWS = "https://gsavalik.envir.ee/geoserver/etak/ows"

def get(params):
    url = OWS + "?" + urllib.parse.urlencode(params)
    return urllib.request.urlopen(url, timeout=120).read()

def layers():
    xml = get({"service": "WFS", "version": "1.0.0", "request": "GetCapabilities"}).decode()
    return sorted(set(re.findall(r"<Name>etak:(e_[a-z0-9_]+)</Name>", xml)))

def features(name, W, S, E, N, fetch=get):
    """All features of one type that meet the box, by feature id."""
    data = json.loads(fetch({"service": "WFS", "version": "1.0.0", "request": "GetFeature",
                             "typeName": "etak:" + name, "outputFormat": "application/json",
                             "srsName": "EPSG:4326", "bbox": f"{W},{S},{E},{N},EPSG:4326"}))
    found = {ft["id"]: ft for ft in data["features"]}
    if len(found) >= data["totalFeatures"]:
        return found
    x, y = (W + E) / 2, (S + N) / 2
    found = {}
    for quarter in ((W, S, x, y), (x, S, E, y), (W, y, x, N), (x, y, E, N)):
        found.update(features(name, *quarter, fetch))
    return found

def main(W, S, E, N, out):
    n_all = 0
    with open(out, "w", encoding="utf-8") as fo:
        for name in layers():
            found = features(name, W, S, E, N)
            for ft in found.values():
                ft["properties"]["_layer"] = name
                fo.write(json.dumps({"type": "Feature", "properties": ft["properties"],
                                     "geometry": ft["geometry"]}, ensure_ascii=False) + "\n")
            n_all += len(found)
            print(name, len(found), flush=True)
    print("total", n_all)

if __name__ == "__main__":
    W, S, E, N = map(float, sys.argv[1:5])
    main(W, S, E, N, sys.argv[5])
