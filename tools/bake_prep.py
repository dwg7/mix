#!/usr/bin/env python3
"""Write a bvmapet bake-geojson FeatureCollection from yozora GeoJSON Lines.

Options (both are display or bake steps; the yozora file is not changed):
  --clip W,S,E,N   cut geometry to this box plus a small margin. Needs
                   shapely. A source that returns whole features (Overture)
                   can hold polygons of megabytes; baking them is very slow.
  --authalic     convert WGS84 geodetic coordinates to the authalic cut
  --thin PLANE/CLASS=ORDER:MINRANK,...   put a feature in the listed bake
                   orders only if its rank is at least MINRANK (writes the
                   `_orders` property). Example: label/symbol-text=15:0.5,16:0
"""

import argparse
import json

if __package__:
    from .authalic_bake_input import convert
else:
    from authalic_bake_input import convert

GEOMETRIES = {"Point", "MultiPoint", "LineString", "MultiLineString", "Polygon", "MultiPolygon"}
MAX_SAFE_INTEGER = 2**53 - 1


def prepare(feature):
    if feature["type"] != "Feature" or feature["geometry"]["type"] not in GEOMETRIES:
        raise ValueError("expected a feature with a supported geometry")

    properties = feature["properties"]
    plane = properties["plane"]
    if not isinstance(plane, str) or not plane:
        raise ValueError("expected a non-empty plane")

    encoded = {}
    for key, value in properties.items():
        if value is None:
            continue
        if key == "_orders":
            if not isinstance(value, list) or any(type(order) is not int for order in value):
                raise ValueError("_orders must be a list of integer HEALPix orders")
        elif isinstance(value, (dict, list)):
            value = json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
        elif type(value) is int and abs(value) > MAX_SAFE_INTEGER:
            value = str(value)
        encoded[key] = value
    encoded["layer"] = plane
    return {**feature, "properties": encoded}


def parse_thin(specs):
    """['label/symbol-text=15:0.5,16:0'] -> {('label', 'symbol-text'): [(15, 0.5), (16, 0.0)]}"""
    rules = {}
    for spec in specs:
        target, _, steps = spec.partition("=")
        plane, _, cls = target.partition("/")
        rules[(plane, cls)] = [(int(o), float(r)) for o, r in (x.split(":") for x in steps.split(","))]
    return rules


def thin(feature, rules):
    p = feature["properties"]
    steps = rules.get((p["plane"], p.get("class")))
    if steps is not None and "_orders" not in p:
        rank = p.get("rank") or 0
        p["_orders"] = [order for order, minimum in steps if rank >= minimum]
    return feature


def clip(feature, box):
    from shapely.geometry import mapping, shape
    geometry = shape(feature["geometry"])
    if geometry.within(box):
        return feature
    geometry = geometry.intersection(box)
    if geometry.is_empty:
        return None
    return {**feature, "geometry": mapping(geometry)}


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("input", type=argparse.FileType("r", encoding="utf-8"))
    parser.add_argument("--clip", help="W,S,E,N")
    parser.add_argument("--margin", type=float, default=0.002, help="degrees added to the clip box")
    parser.add_argument("--authalic", action="store_true")
    parser.add_argument("--thin", action="append", default=[], metavar="PLANE/CLASS=ORDER:MINRANK,...")
    args = parser.parse_args()
    rules = parse_thin(args.thin)
    box = None
    if args.clip:
        from shapely.geometry import box as make_box
        w, s, e, n = map(float, args.clip.split(","))
        box = make_box(w - args.margin, s - args.margin, e + args.margin, n + args.margin)

    features = []
    with args.input as source:
        for line_number, line in enumerate(source, 1):
            if line.strip():
                try:
                    feature = prepare(thin(json.loads(line), rules)) if rules else prepare(json.loads(line))
                    if box is not None:
                        feature = clip(feature, box)
                    if feature is not None:
                        if args.authalic:
                            feature["geometry"]["coordinates"] = convert(feature["geometry"]["coordinates"])
                        features.append(feature)
                except (KeyError, TypeError, ValueError) as error:
                    parser.error(f"line {line_number}: {error}")
    print(json.dumps({"type": "FeatureCollection", "features": features},
                     ensure_ascii=False, separators=(",", ":"), allow_nan=False))


if __name__ == "__main__":
    main()
