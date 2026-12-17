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
import concurrent.futures as cf, json, os, subprocess, sys, urllib.request

REL = "2026-12-16.0"
TYPES = {"base": ["infrastructure", "land", "land_cover", "land_use", "water", "bathymetry"],
         "buildings": ["building", "building_part"],
         "divisions": ["division_area", "division_boundary"],
         "places": ["place"],
         "transportation": ["segment", "connector"]}

def get(u):
    return json.load(urllib.request.urlopen(u, timeout=60))

def files(theme, typ, W, S, E, N):
    col = get(f"https://stac.overturemaps.org/{REL}/{theme}/{typ}/collection.json")
    items = [l["href"] for l in col["links"] if l["rel"] == "item"]
    def one(u):
        try: d = get(u)
        except Exception: return None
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
            lst = ",".join(f"'{f}'" for f in fs)
            out = f"{out_dir}/{typ}.geojsonl"
            sql = f"""INSTALL httpfs; LOAD httpfs; INSTALL spatial; LOAD spatial;
COPY (SELECT json_object('type','Feature','id',id,'theme','{theme}','otype','{typ}',
  'geometry',ST_AsGeoJSON(geometry)::JSON,'properties',to_json(t)) AS j
 FROM (SELECT * EXCLUDE (geometry,bbox), geometry FROM read_parquet([{lst}], union_by_name=true)
  WHERE bbox.xmin<={E} AND bbox.xmax>={W} AND bbox.ymin<={N} AND bbox.ymax>={S}) t)
 TO '{out}' (FORMAT csv, HEADER false, QUOTE '', ESCAPE '', DELIMITER '\x01');"""
            subprocess.run(["duckdb", "-c", sql], capture_output=True, text=True, timeout=900)
            n = sum(1 for _ in open(out)) if os.path.exists(out) else -1
            print(theme, typ, len(fs), "files", n, "features", flush=True)

if __name__ == "__main__":
    W, S, E, N = map(float, sys.argv[1:5])
    main(W, S, E, N, sys.argv[5])
