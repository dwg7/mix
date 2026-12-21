#!/usr/bin/env python3
"""Fetch Overture features for a bounding box as GeoJSON Lines.

Reading all parquet files of a type is too slow. This script reads the STAC
item bboxes of each type, picks the few parquet files that touch the box,
then lets the duckdb CLI read only those files and filter by bbox.

Usage: overture_extract.py W S E N OUT_DIR
Writes OUT_DIR/<type>.geojsonl for 13 types. Then join them for the
transcoder:  cat OUT_DIR/*.geojsonl > src.geojsonl
Needs the `duckdb` command (httpfs and spatial extensions) and network.
Each line is a Feature. Source attributes are in `properties` as they are
in the parquet file (`type`, `subtype`, `class`, `names`, ...).
"""
import concurrent.futures as cf
import json
import os
import subprocess
import sys
import time
import urllib.request

REL = "2026-12-16.0"
TYPES = {"base": ["infrastructure", "land", "land_cover", "land_use", "water", "bathymetry"],
         "buildings": ["building", "building_part"],
         "divisions": ["division_area", "division_boundary"],
         "places": ["place"],
         "transportation": ["segment", "connector"]}

def get(u):
    for attempt in range(3):
        try:
            with urllib.request.urlopen(u, timeout=60) as response:
                return json.load(response)
        except OSError:
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)

def files(theme, typ, W, S, E, N):
    col = get(f"https://stac.overturemaps.org/{REL}/{theme}/{typ}/collection.json")
    items = [l["href"] for l in col["links"] if l["rel"] == "item"]
    def one(u):
        d = get(u)
        b = d["bbox"]
        if b[0] <= E and b[2] >= W and b[1] <= N and b[3] >= S:
            return list(d["assets"].values())[0]["href"]
    with cf.ThreadPoolExecutor(24) as ex:
        return [h for h in ex.map(one, items) if h]

def main(W, S, E, N, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    for theme, types in TYPES.items():
        for typ in types:
            fs = [f.replace("s3://overturemaps-us-west-2", "https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com")
                  for f in files(theme, typ, W, S, E, N)]
            out = f"{out_dir}/{typ}.geojsonl"
            partial = out + ".partial"
            if not fs:
                with open(partial, "w", encoding="utf-8"):
                    pass
                os.replace(partial, out)
                print(theme, typ, 0, "files", 0, "features", flush=True)
                continue
            lst = ",".join(f"'{f}'" for f in fs)
            sql = f"""INSTALL httpfs; LOAD httpfs; INSTALL spatial; LOAD spatial;
COPY (SELECT json_object('type','Feature','id',id,'theme','{theme}','otype','{typ}',
  'geometry',ST_AsGeoJSON(geometry)::JSON,'properties',to_json(t)) AS j
 FROM (SELECT * EXCLUDE (geometry,bbox), geometry FROM read_parquet([{lst}], union_by_name=true)
  WHERE bbox.xmin<={E} AND bbox.xmax>={W} AND bbox.ymin<={N} AND bbox.ymax>={S}) t)
 TO '{partial}' (FORMAT csv, HEADER false, QUOTE '', ESCAPE '', DELIMITER '\x01');"""
            subprocess.run(["duckdb", "-c", sql], check=True, timeout=900)
            os.replace(partial, out)
            with open(out, encoding="utf-8") as records:
                n = sum(1 for _ in records)
            print(theme, typ, len(fs), "files", n, "features", flush=True)

if __name__ == "__main__":
    W, S, E, N = map(float, sys.argv[1:5])
    main(W, S, E, N, sys.argv[5])
