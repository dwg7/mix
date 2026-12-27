#!/usr/bin/env python3
"""Prepare a light national ETAK bake with the official landward county polygons.

The mapped input is geodetic, and the county GeoJSON is in EPSG:3301.
Use the counties without the maritime border. The national clipping
mask also includes some land outside Estonia.
Write GeoJSON Lines for cosmotiler, which applies the authalic cut.
"""
import argparse
from collections import Counter
import json
import math
from pathlib import Path
import sys

from pyproj import Transformer
from shapely import make_valid, prepare
from shapely.geometry import box, mapping, shape
from shapely.ops import transform, unary_union
from shapely.strtree import STRtree


TILE_FIELDS = ("plane", "class", "rank", "level", "state", "name")
MASK_BLOCK = 20_000


def polygons(geometry):
    if geometry.is_empty:
        return
    if geometry.geom_type == "Polygon":
        yield geometry
    elif hasattr(geometry, "geoms"):
        for part in geometry.geoms:
            yield from polygons(part)


def land_pieces(mask, size=MASK_BLOCK):
    """Split large land shapes before projecting them, without filling the border."""
    east0, north0, east1, north1 = mask.bounds
    parts = list(polygons(mask))
    tree = STRtree(parts)
    for part in parts:
        prepare(part)
    for west in range(math.floor(east0 / size) * size, math.ceil(east1), size):
        for south in range(math.floor(north0 / size) * size, math.ceil(north1), size):
            window = box(west, south, west + size, south + size)
            for index in tree.query(window):
                part = parts[index]
                if part.covers(window):
                    yield window
                elif part.intersects(window):
                    yield from polygons(part.intersection(window))


def write_feature(out, geometry, properties):
    feature = {"type": "Feature", "geometry": geometry, "properties": properties}
    out.write(json.dumps(feature, ensure_ascii=False, separators=(",", ":")) + "\n")


def main(source, mask_path, out):
    data = json.loads(Path(mask_path).read_text())
    crs = data.get("crs", {}).get("properties", {}).get("name", "")
    if not crs.endswith(":3301"):
        raise ValueError(f"official mask must be in EPSG:3301, got {crs!r}")
    mask = unary_union([make_valid(shape(feature["geometry"])) for feature in data["features"]])
    if mask.is_empty or mask.area == 0:
        raise ValueError("empty land mask")
    to_wgs84 = Transformer.from_crs(3301, 4326, always_xy=True).transform
    pieces, total_area = 0, 0.0
    for piece in land_pieces(mask):
        write_feature(out, mapping(transform(to_wgs84, piece)),
                      {"plane": "zone", "layer": "zone", "class": "land", "level": 0})
        pieces += 1
        total_area += piece.area
    if not math.isclose(total_area, mask.area, rel_tol=1e-10):
        raise ValueError(f"land area changed: {mask.area} -> {total_area}")

    counts = Counter()
    with open(source, encoding="utf-8") as lines:
        for line in lines:
            feature = json.loads(line)
            props = feature["properties"]
            props = {key: props[key] for key in TILE_FIELDS if props.get(key) is not None}
            props["layer"] = props["plane"]
            write_feature(out, feature["geometry"], props)
            counts[props["plane"]] += 1
    return {"mask_parts": pieces, "mask_area_m2": mask.area, "features_by_plane": counts}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mapped_geojsonl")
    parser.add_argument("mask_geojson")
    args = parser.parse_args()
    print(json.dumps(main(args.mapped_geojsonl, args.mask_geojson, sys.stdout)), file=sys.stderr)
