#!/usr/bin/env python3
"""Read ETAK topographic layers from a GeoPackage as mix source GeoJSON Lines."""

import argparse
import json
import re
import sqlite3
import subprocess
import sys
from pathlib import Path


def layers(path):
    with sqlite3.connect(f"{path.resolve().as_uri()}?mode=ro", uri=True) as db:
        records = db.execute(
            "SELECT table_name FROM gpkg_contents WHERE data_type='features' ORDER BY table_name"
        )
        return [name for name, in records if re.fullmatch(r"e_[0-9]+_[a-z0-9_]+", name.lower())]


def extract(path, bounds):
    names = layers(path)
    if not names:
        raise ValueError("No ETAK topographic layers found")
    for name in names:
        command = [
            "ogr2ogr", "-f", "GeoJSONSeq", "-spat", *map(str, bounds),
            "-spat_srs", "EPSG:4326", "-t_srs", "EPSG:4326", "-preserve_fid",
            "/vsistdout/", str(path), name,
        ]
        with subprocess.Popen(command, stdout=subprocess.PIPE, text=True, encoding="utf-8") as process:
            count = 0
            for line in process.stdout:
                feature = json.loads(line)
                properties = {key.lower(): value for key, value in feature["properties"].items()}
                properties["_layer"] = name.lower()
                if feature.get("id") is not None:
                    properties.setdefault("fid", feature["id"])
                feature["properties"] = properties
                print(json.dumps(feature, ensure_ascii=False, separators=(",", ":")))
                count += 1
            if process.wait():
                raise subprocess.CalledProcessError(process.returncode, command)
        print(f"{name} {count}", file=sys.stderr)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("geopackage", type=Path)
    parser.add_argument("bounds", type=float, nargs=4, metavar="W S E N")
    args = parser.parse_args()
    extract(args.geopackage, args.bounds)


if __name__ == "__main__":
    main()
