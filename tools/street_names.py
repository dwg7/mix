#!/usr/bin/env python3
"""Add one name point for each ETAK street to yozora features.

ETAK has street names on its roads only, cut into many pieces. This takes
the name of the address register (`src_ads_nimetus`), joins the pieces, and
puts one `label/text` point in the middle of the longest line. Names that
are only for the road office, such as `Kesklinn - Tee 1`, are not in the
register. The point is made here, so its `src_layer` is `mix-street-name`.

Usage: street_names.py IN.geojsonl W,S,E,N > OUT.geojsonl
"""
import collections
import json
import math
import sys

from shapely.geometry import box, mapping, shape
from shapely.ops import linemerge, unary_union
from shapely.affinity import scale


def middle(lines, area):
    """The middle of the longest line, inside the box. Lengths are on the ground, not in degrees."""
    west = math.cos(math.radians(area.centroid.y))
    ground = scale(unary_union(lines).intersection(area), west, 1, origin=(0, 0))
    parts = [part for part in getattr(ground, "geoms", [ground]) if part.length]
    if not parts:
        return None
    joined = linemerge(parts) if len(parts) > 1 else parts[0]
    longest = max(getattr(joined, "geoms", [joined]), key=lambda part: part.length)
    return scale(longest.interpolate(0.5, normalized=True), 1 / west, 1, origin=(0, 0))


def name_rank(road_rank):
    """0.24 to 0.56: a main street before a monument (0.3), a side street after it. A judgment."""
    return round(0.2 + 0.4 * road_rank, 2)


def main(path, bounds):
    area = box(*map(float, bounds.split(",")))
    streets = collections.defaultdict(lambda: ([], []))
    with open(path, encoding="utf-8") as source:
        for line in source:
            sys.stdout.write(line)
            feature = json.loads(line)
            p = feature["properties"]
            if p["class"] == "road" and p.get("src_ads_nimetus"):
                lines, ranks = streets[p["src_ads_nimetus"]]
                lines.append(shape(feature["geometry"]))
                ranks.append(p.get("rank", 0.1))
    n = 0
    for name, (lines, ranks) in sorted(streets.items()):
        point = middle(lines, area)
        if point is None:
            continue
        n += 1
        properties = {"plane": "label", "class": "text", "rank": name_rank(max(ranks)), "level": 0, "name": name,
                      "src_dataset": "etak", "src_layer": "mix-street-name"}
        print(json.dumps({"type": "Feature", "properties": properties, "geometry": mapping(point)}, ensure_ascii=False))
    print(f"street names: {n}", file=sys.stderr)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(*sys.argv[1:])
