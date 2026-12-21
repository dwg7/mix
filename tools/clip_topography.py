#!/usr/bin/env python3
"""Clip source GeoJSON Lines to one boundary, keeping each feature's dimension."""

import argparse
import collections
import json
import sys

from shapely import make_valid
from shapely.geometry import MultiLineString, MultiPoint, MultiPolygon, mapping, shape
from shapely.prepared import prep


MULTI_TYPES = {
    "Point": MultiPoint,
    "LineString": MultiLineString,
    "Polygon": MultiPolygon,
}


def parts(geometry, primitive):
    if geometry.is_empty:
        return
    if geometry.geom_type == primitive:
        yield geometry
    elif hasattr(geometry, "geoms"):
        for part in geometry.geoms:
            yield from parts(part, primitive)


def clip(geometry, boundary, prepared):
    primitive = geometry.geom_type.removeprefix("Multi")
    if primitive not in MULTI_TYPES:
        raise ValueError(f"Unsupported source geometry {geometry.geom_type}")
    if geometry.is_empty or not prepared.intersects(geometry):
        return None, False, False
    repaired = not geometry.is_valid
    if repaired:
        geometry = make_valid(geometry)
    clipped = not prepared.covers(geometry)
    if not repaired and not clipped:
        return geometry, False, False
    if clipped:
        geometry = geometry.intersection(boundary)
    retained = list(parts(geometry, primitive))
    result = retained[0] if len(retained) == 1 else MULTI_TYPES[primitive](retained)
    return (None if result.is_empty else result), repaired, clipped


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("boundary", type=argparse.FileType("r", encoding="utf-8"))
    parser.add_argument("source", type=argparse.FileType("r", encoding="utf-8"), nargs="+")
    args = parser.parse_args()
    feature = json.load(args.boundary)
    boundary = shape(feature["geometry"])
    if boundary.geom_type not in ("Polygon", "MultiPolygon") or not boundary.is_valid or boundary.is_empty:
        parser.error("the boundary must be a valid nonempty polygon or multipolygon")
    prepared = prep(boundary)
    counts = collections.defaultdict(collections.Counter)
    for stream in args.source:
        for line in stream:
            feature = json.loads(line)
            properties = feature["properties"]
            layer = properties.get("_layer") or properties.get("type")
            stats = counts[layer]
            stats["read"] += 1
            if feature["geometry"] is None:
                stats["null"] += 1
                continue
            geometry, repaired, clipped = clip(shape(feature["geometry"]), boundary, prepared)
            if geometry is None:
                stats["outside_or_touch_only"] += 1
                continue
            stats["kept"] += 1
            stats["repaired"] += repaired
            stats["clipped"] += clipped
            feature["geometry"] = mapping(geometry)
            print(json.dumps(feature, ensure_ascii=False, separators=(",", ":")))
    print(json.dumps(counts, sort_keys=True), file=sys.stderr)


if __name__ == "__main__":
    main()
