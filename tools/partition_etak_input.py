#!/usr/bin/env python3
"""Route authalic ETAK features to parent envelopes without cutting at those envelopes."""

import argparse
import contextlib
import json
from pathlib import Path

from shapely.geometry import shape

if __package__:
    from .authalic_bake_input import convert
    from .bake_prep import prepare
else:
    from authalic_bake_input import convert
    from bake_prep import prepare


def intersects(a, b):
    return a[0] <= b[2] and a[2] >= b[0] and a[1] <= b[3] and a[3] >= b[1]


def route(plan, source, output):
    jobs = {str(job["id"]): job["envelope"] for job in plan["jobs"]}
    output.mkdir(parents=True, exist_ok=True)
    counts = dict.fromkeys(["control", *jobs], 0)
    with contextlib.ExitStack() as stack:
        files = {key: stack.enter_context((output / f"{key}.geojson").open("w", encoding="utf-8"))
                 for key in counts}
        for file in files.values():
            file.write('{"type":"FeatureCollection","features":[')
        for line in source:
            feature = prepare(json.loads(line))
            geometry = feature["geometry"]
            geometry["coordinates"] = convert(geometry["coordinates"])
            bounds = shape(geometry).bounds
            payload = json.dumps(feature, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
            selected = [key for key, envelope in jobs.items() if intersects(bounds, envelope)]
            for key in ["control", *selected]:
                files[key].write(("," if counts[key] else "") + payload)
                counts[key] += 1
        for file in files.values():
            file.write("]}\n")
    return counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plan", type=argparse.FileType("r", encoding="utf-8"))
    parser.add_argument("source", type=argparse.FileType("r", encoding="utf-8"))
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    print(json.dumps(route(json.load(args.plan), args.source, args.output)))


if __name__ == "__main__":
    main()
