#!/usr/bin/env python3
"""Add ground to yozora features: one `zone/land` area, the box less the sea.

Some sources (ETAK, MTK) have areas for the sea but none for the land. The
new area is made here, not by the source, so its `src_layer` is `mix-land`.

Usage: add_land.py IN.geojsonl SRC_LAYER[=SRC_CODE] W,S,E,N > OUT.geojsonl
SRC_LAYER, and SRC_CODE if given, name the sea in the source.
"""
import json
import sys

from shapely import make_valid
from shapely.geometry import box, mapping, shape
from shapely.ops import unary_union

MARGIN = 0.002  # degrees around the box, as bake_prep.py --clip


def is_sea(properties, layer, code):
    return properties["src_layer"] == layer and (not code or str(properties["src_code"]) == code)


def land(sea, bounds):
    w, s, e, n = bounds
    ground = box(w - MARGIN, s - MARGIN, e + MARGIN, n + MARGIN)
    return ground.difference(unary_union([make_valid(shape(g)).intersection(ground) for g in sea]))


def main(path, selector, bounds):
    layer, _, code = selector.partition("=")
    sea, dataset = [], None
    with open(path, encoding="utf-8") as source:
        for line in source:
            sys.stdout.write(line)
            feature = json.loads(line)
            dataset = feature["properties"]["src_dataset"]
            if is_sea(feature["properties"], layer, code):
                sea.append(feature["geometry"])
    ground = land(sea, [float(v) for v in bounds.split(",")])
    print(f"sea areas: {len(sea)}, land: {ground.geom_type}", file=sys.stderr)
    if ground.is_empty:
        return
    properties = {"plane": "zone", "class": "land", "level": 0, "state": "surface",
                  "src_dataset": dataset, "src_layer": "mix-land"}
    print(json.dumps({"type": "Feature", "properties": properties, "geometry": mapping(ground)}))


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    main(*sys.argv[1:])
