#!/usr/bin/env python3
"""Write a bvmapet bake-geojson FeatureCollection from yozora GeoJSON Lines."""

import argparse
import json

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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=argparse.FileType("r", encoding="utf-8"))
    args = parser.parse_args()

    features = []
    with args.input as source:
        for line_number, line in enumerate(source, 1):
            if line.strip():
                try:
                    features.append(prepare(json.loads(line)))
                except (KeyError, TypeError, ValueError) as error:
                    parser.error(f"line {line_number}: {error}")
    print(json.dumps({"type": "FeatureCollection", "features": features},
                     ensure_ascii=False, separators=(",", ":"), allow_nan=False))


if __name__ == "__main__":
    main()
