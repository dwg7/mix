#!/usr/bin/env python3
"""Check mapped source features that have measurable geometry on both sides of a job seam."""

import argparse
from collections import Counter
from itertools import combinations
import json
import math

from shapely.geometry import Polygon, shape
from shapely.ops import transform
from shapely.prepared import prep

if __package__:
    from .authalic_bake_input import convert
else:
    from authalic_bake_input import convert


LAYERS = {
    "e_401_hoone_ka": "buildings",
    "e_501_tee_j": "roads",
    "e_204_kaldajoon_j": "coastline",
}


def audit(plan, source, archive_ids):
    jobs = plan["jobs"]
    neighbors = [
        (str(a["id"]), str(b["id"])) for a, b in combinations(jobs, 2)
        if abs(a["ix"] - b["ix"]) + abs(a["iy"] - b["iy"]) == 1
    ]
    polygons = {str(job["id"]): Polygon(job["outline"]) for job in jobs}
    prepared = {key: prep(polygon) for key, polygon in polygons.items()}
    archive_ids = {key: set(ids) for key, ids in archive_ids.items()}
    latitude = (plan["bounds"][1] + plan["bounds"][3]) / 2
    mx = 111320 * math.cos(math.radians(latitude))
    my = 111132

    def metres(x, y):
        return x * mx, y * my

    counts = Counter()
    missing = []
    for line in source:
        feature = json.loads(line)
        p = feature["properties"]
        layer = p["src_layer"]
        if layer not in LAYERS:
            continue
        category = LAYERS[layer]
        stable_id = p.get("src_etak_id")
        if stable_id is None:
            stable_id = p["src_fid"]
        key = f"{layer}/{stable_id}"
        g = feature["geometry"]
        g["coordinates"] = convert(g["coordinates"])
        geometry = shape(g)
        hits = {
            job for job, polygon in prepared.items()
            if polygon.intersects(geometry)
        }
        for a, b in neighbors:
            if a not in hits or b not in hits:
                continue
            sides = [transform(metres, geometry.intersection(polygons[job])) for job in (a, b)]
            # Exclude tangencies and fragments below the size that this audit measures.
            if not all(part.area >= 4 if category == "buildings" else part.length >= 2 for part in sides):
                continue
            counts[category] += 1
            for job in (a, b):
                if key not in archive_ids[job]:
                    missing.append({"feature": key, "parent": job})
    return {"crossings": {name: counts[name] for name in LAYERS.values()}, "missing": missing}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plan", type=argparse.FileType("r", encoding="utf-8"))
    parser.add_argument("source", type=argparse.FileType("r", encoding="utf-8"))
    parser.add_argument("tile_audit", type=argparse.FileType("r", encoding="utf-8"))
    args = parser.parse_args()
    result = audit(json.load(args.plan), args.source, json.load(args.tile_audit)["sourceIds"])
    print(json.dumps(result))
    return bool(result["missing"])


if __name__ == "__main__":
    raise SystemExit(main())
