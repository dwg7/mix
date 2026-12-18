#!/usr/bin/env python3
"""Fetch ETAK features for a bounding box from the public WFS as GeoJSON Lines.

Usage: etak_extract.py W S E N OUT.geojsonl
Reads every feature type the WFS lists (about 39), asks for lon/lat
(EPSG:4326) and writes one line per feature. The feature type is kept in
properties `_layer` (for example `e_501_tee_j`). WFS 1.0.0 is used because
its bbox takes `minlon,minlat,maxlon,maxlat,EPSG:4326`.
"""
import json, re, sys, urllib.parse, urllib.request

OWS = "https://gsavalik.envir.ee/geoserver/etak/ows"

def get(params):
    url = OWS + "?" + urllib.parse.urlencode(params)
    return urllib.request.urlopen(url, timeout=120).read()

def layers():
    xml = get({"service": "WFS", "version": "1.0.0", "request": "GetCapabilities"}).decode()
    return sorted(set(re.findall(r"<Name>etak:(e_[a-z0-9_]+)</Name>", xml)))

def main(W, S, E, N, out):
    n_all = 0
    with open(out, "w", encoding="utf-8") as fo:
        for name in layers():
            data = json.loads(get({"service": "WFS", "version": "1.0.0", "request": "GetFeature",
                                   "typeName": "etak:" + name, "outputFormat": "application/json",
                                   "srsName": "EPSG:4326", "bbox": f"{W},{S},{E},{N},EPSG:4326"}))
            for ft in data["features"]:
                ft["properties"]["_layer"] = name
                fo.write(json.dumps({"type": "Feature", "properties": ft["properties"],
                                     "geometry": ft["geometry"]}, ensure_ascii=False) + "\n")
            n_all += len(data["features"])
            print(name, len(data["features"]), flush=True)
    print("total", n_all)

if __name__ == "__main__":
    W, S, E, N = map(float, sys.argv[1:5])
    main(W, S, E, N, sys.argv[5])
