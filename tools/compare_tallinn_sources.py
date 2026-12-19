#!/usr/bin/env python3
"""Trace Tallinn building, road and water differences through the comparison bake."""

import argparse
from collections import Counter, defaultdict
from itertools import combinations
import json
from pathlib import Path

from pyproj import Transformer
from shapely.geometry import box, shape
from shapely.ops import transform, unary_union
from shapely.strtree import STRtree


BOUNDS = (24.735, 59.432, 24.757, 59.447)
STUDY = box(*BOUNDS)
TO_METERS = Transformer.from_crs(4326, 32635, always_xy=True).transform
GROUPS = {
    "building": "Polygon",
    "building-other": "Polygon",
    "road": "LineString",
    "road-area": "Polygon",
    "water": "Polygon",
    "coastline": "LineString",
    "water-line": "LineString",
}
ETAK = {
    "e_401_hoone_ka": "building",
    "e_404_maaalune_hoone_ka": "building-other",
    "e_501_tee_j": "road",
    "e_501_tee_a": "road-area",
    "e_201_meri_a": "water",
    "e_202_seisuveekogu_a": "water",
    "e_203_vooluveekogu_a": "water",
    "e_204_kaldajoon_j": "coastline",
    "e_203_vooluveekogu_j": "water-line",
    "e_206_truup_j": "water-line",
}
OVERTURE = {"building": "building", "building_part": "building-other"}


def group_of(stage, source, feature):
    p = feature["properties"]
    if stage == "raw":
        if source == "etak":
            return ETAK.get(p["_layer"])
        if p["type"] == "segment" and p.get("subtype") == "road":
            return "road"
        if p["type"] == "water":
            return "water" if "Polygon" in feature["geometry"]["type"] else "water-line"
        return OVERTURE.get(p["type"])
    cls = p["class"]
    if cls == "building-part" or (cls == "building" and p.get("state") == "underground"):
        return "building-other"
    return {"road-component": "road-area", "river-centerline": "water-line"}.get(cls, cls)


def parts(geometry, kind):
    if geometry.is_empty:
        return
    if geometry.geom_type == kind:
        yield geometry
    elif geometry.geom_type in (f"Multi{kind}", "GeometryCollection"):
        for part in geometry.geoms:
            yield from parts(part, kind)


def record(stage, source, features):
    grouped = defaultdict(list)
    counts = Counter()
    for feature in features:
        group = group_of(stage, source, feature)
        if group not in GROUPS:
            continue
        geom = shape(feature["geometry"]).intersection(STUDY)
        items = list(parts(geom, GROUPS[group]))
        if not items:
            continue
        grouped[group].append((feature["properties"], transform(TO_METERS, unary_union(items))))
        counts[group] += 1
    return counts, grouped


def coverage(left, right):
    common = left.intersection(right).area
    return {"square_m": [round(left.area, 1), round(right.area, 1)],
            "overlap_percent": [round(100 * common / x.area, 1) for x in (left, right)]}


def near(source, target, radius):
    # Intersect each source line once so overlapping buffers cannot double-count it.
    index = STRtree([line.buffer(radius) for line in parts(target, "LineString")])
    length = 0
    for line in parts(source, "LineString"):
        buffers = index.geometries.take(index.query(line, predicate="intersects"))
        length += line.intersection(unary_union(buffers)).length
    return round(100 * length / source.length, 1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("run", type=Path, help="contains etak/ and overture/ bake inputs")
    args = parser.parse_args()
    result = {}
    prepared = {}
    for source in ("etak", "overture"):
        directory = args.run / source
        with (directory / "src.geojsonl").open() as stream:
            raw_counts, _ = record("raw", source, map(json.loads, stream))
        with (directory / "yozora.geojsonl").open() as stream:
            mapped_counts, _ = record("mapped", source, map(json.loads, stream))
        bake_counts, groups = record("bake", source, json.loads(
            (directory / "bake.geojson").read_text())["features"])
        prepared[source] = groups
        result[source] = {
            "same_bbox_counts": {"raw": raw_counts, "mapped": mapped_counts, "bake": bake_counts},
            "road_ranks": Counter(str(p.get("rank")) for p, _ in groups["road"]),
            "water_codes": Counter(str(p["src_code"]) for p, _ in groups["water"]),
            "identical_water_pairs": [[p["src_code"], q["src_code"]]
                                      for (p, a), (q, b) in combinations(groups["water"], 2)
                                      if a.equals(b)],
        }

    def pair(group):
        return [unary_union([g for _, g in prepared[source][group]])
                for source in ("etak", "overture")]

    result["buildings"] = coverage(*pair("building"))
    result["water"] = coverage(*pair("water"))
    left, right = pair("road")
    result["road_centerlines"] = {
        "distinct_m": [round(left.length, 1), round(right.length, 1)],
        "within_8m_percent": [near(left, right, 8), near(right, left, 8)],
    }
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
