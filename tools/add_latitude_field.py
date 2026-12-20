#!/usr/bin/env python3
"""Copy an EqualTiles bundle and write the latitude cut into its index.json.

Usage: add_latitude_field.py SRC_DIR DST_DIR [--lat geodetic|authalic] [--ellipsoid WGS84|GRS80]

Tiles are copied byte for byte. Only index.json changes: it gains `lat`
(EqualTiles SPEC section 7), `geodetic` (EqualTiles G) or `authalic`
(EqualTiles A), and for authalic also `ellipsoid`. Our earlier field name
`latitude` is removed. The PMTiles metadata is not touched (the baker is
outside this repository).
"""
import argparse, filecmp, json, os, shutil, sys

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("src"); p.add_argument("dst")
    p.add_argument("--lat", default="geodetic", choices=["geodetic", "authalic"])
    p.add_argument("--ellipsoid", default="WGS84", choices=["WGS84", "GRS80"])
    a = p.parse_args()
    if os.path.exists(a.dst):
        sys.exit(f"{a.dst} exists; will not overwrite")
    index = json.load(open(os.path.join(a.src, "index.json"), encoding="utf-8"))
    for name in ("lat", "latitude"):
        if index.get(name, a.lat) != a.lat:
            sys.exit(f"index.json already says {name}={index[name]}")
    if a.lat == "authalic" and index.get("ellipsoid", a.ellipsoid) != a.ellipsoid:
        sys.exit(f"index.json already says ellipsoid={index['ellipsoid']}")
    shutil.copytree(a.src, a.dst)
    index.pop("latitude", None)
    index["lat"] = a.lat
    if a.lat == "authalic":
        index["ellipsoid"] = a.ellipsoid
    json.dump(index, open(os.path.join(a.dst, "index.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for name in sorted(os.listdir(a.src)):
        if name.endswith(".pmtiles") and not filecmp.cmp(os.path.join(a.src, name), os.path.join(a.dst, name), shallow=False):
            sys.exit(f"{name} differs after copy")
    print(f"{a.dst}: lat={a.lat}; tiles identical")

if __name__ == "__main__":
    main()
