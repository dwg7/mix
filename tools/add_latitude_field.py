#!/usr/bin/env python3
"""Copy an EqualTiles bundle and write the latitude cut into its index.json.

Usage: add_latitude_field.py SRC_DIR DST_DIR [--lat geodetic|authalic] [--ellipsoid WGS84|GRS80]

Bundles without a latitude declaration are geodetic. The copy must use
the source bundle's latitude mode. Only index.json changes: it gains `lat`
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
    declarations = {name: index[name] for name in ("lat", "latitude") if name in index}
    if not declarations and a.lat != "geodetic":
        sys.exit("index.json has no latitude declaration; the source bundle is geodetic")
    for name, source_lat in declarations.items():
        if source_lat != a.lat:
            sys.exit(f"index.json already says {name}={source_lat}")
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
