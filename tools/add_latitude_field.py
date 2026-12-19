#!/usr/bin/env python3
"""Copy an EqualTiles bundle and write the latitude cut into its index.json.

Usage: add_latitude_field.py SRC_DIR DST_DIR [--latitude geodetic]

Tiles are copied byte for byte. Only index.json gains `latitude`. The
value says which latitude the tiles are cut by: `geodetic` (EqualTiles G)
or `authalic` (EqualTiles A). See documents/equaltiles-g-and-a.md.
The PMTiles metadata is not touched (the baker is outside this repository).
"""
import argparse, filecmp, json, os, shutil, sys

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("src"); p.add_argument("dst")
    p.add_argument("--latitude", default="geodetic", choices=["geodetic", "authalic"])
    a = p.parse_args()
    if os.path.exists(a.dst):
        sys.exit(f"{a.dst} exists; will not overwrite")
    index = json.load(open(os.path.join(a.src, "index.json"), encoding="utf-8"))
    if index.get("latitude", a.latitude) != a.latitude:
        sys.exit(f"index.json already says latitude={index['latitude']}")
    shutil.copytree(a.src, a.dst)
    index["latitude"] = a.latitude
    json.dump(index, open(os.path.join(a.dst, "index.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for name in sorted(os.listdir(a.src)):
        if name.endswith(".pmtiles") and not filecmp.cmp(os.path.join(a.src, name), os.path.join(a.dst, name), shallow=False):
            sys.exit(f"{name} differs after copy")
    print(f"{a.dst}: latitude={a.latitude}; tiles identical")

if __name__ == "__main__":
    main()
