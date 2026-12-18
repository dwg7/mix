#!/usr/bin/env python3
"""Pilot: join z16 Sapporo bvmap building fragments across tile cuts."""

import argparse
from collections import Counter, defaultdict
from itertools import combinations
import json
from math import asinh, atan, degrees, pi, radians, sinh, tan
from pathlib import Path

from shapely.geometry import box, mapping, shape
from shapely.ops import transform
from shapely.strtree import STRtree


EXTENT = 4096
BUFFER = 80
WORLD = 2**16 * EXTENT


def to_grid(geometry, step):
    """Use the same z16 Web Mercator grid for both bvmap zooms."""
    def project(lon, lat):
        x = [(v / 360 + 0.5) * WORLD for v in lon]
        y = [(1 - asinh(tan(radians(v))) / pi) * WORLD / 2 for v in lat]
        if step is None:
            return x, y
        return [round(v / step) * step for v in x], [round(v / step) * step for v in y]

    return transform(project, geometry)


def to_lonlat(geometry):
    def unproject(x, y):
        return ([v / WORLD * 360 - 180 for v in x],
                [degrees(atan(sinh(pi * (1 - 2 * v / WORLD)))) for v in y])

    return transform(unproject, geometry)


def tile_bounds(tile, buffer=0):
    z, x, y = tile
    size = EXTENT * 2**(16 - z)
    return box(x * size - buffer, y * size - buffer,
               (x + 1) * size + buffer, (y + 1) * size + buffer)


def read_buildings(features, zoom):
    rows = defaultdict(dict)
    for index, feature in enumerate(features):
        props = feature["properties"]
        if props["_layer"] != "BldA":
            continue
        tile = tuple(map(int, props["_tile"].split("/")))
        if tile[0] != zoom:
            raise ValueError(f"Expected z{zoom} tiles, got {tile}")
        geometry = to_grid(shape(feature["geometry"]), 2**(16 - zoom))
        if geometry.is_valid and geometry.area > 0:
            rows[tile][index] = geometry
    return rows


def jaccard(left, right):
    common = left.intersection(right).area
    total = left.area + right.area - common
    return common / total if total else 0


def join_pair(left, right, strip):
    """Require positive-area agreement in the shared tile buffer."""
    if left.geom_type != "Polygon" or right.geom_type != "Polygon" or left.equals(right):
        return None
    if jaccard(left.intersection(strip), right.intersection(strip)) < 0.995:
        return None
    joined = left.union(right)
    if joined.geom_type == "Polygon" and joined.is_valid:
        return joined
    return None


def overlapping_pairs(tiles):
    """Find all touching pairs in adjacent tiles, including corner neighbors."""
    for first, second in combinations(sorted(tiles), 2):
        _, x, y = first
        _, u, v = second
        if max(abs(x - u), abs(y - v)) != 1:
            continue
        ids = list(tiles[second])
        tree = STRtree(list(tiles[second].values()))
        for i, left in tiles[first].items():
            for j in tree.query(left, predicate="intersects"):
                yield i, ids[j], first, second, left, tree.geometries[j]


def one_reference(joined, left, right, footprints, building_ids):
    """Require one close PLATEAU building and reject competing footprints."""
    matches = []
    for index in footprints.query(joined, predicate="intersects"):
        footprint = footprints.geometries[index]
        common = footprint.intersection(joined).area
        if common < 0.05 * min(joined.area, footprint.area):
            continue
        if (jaccard(footprint, joined) < 0.95
            or footprint.intersection(left).area < 0.98 * left.area
            or footprint.intersection(right).area < 0.98 * right.area):
            return None
        matches.append(building_ids[index])
    return matches[0] if len(matches) == 1 else None


def merge_buildings(features, parent_features=None, reference=None):
    if (parent_features is None) != (reference is None):
        raise ValueError("Supply both z15 and PLATEAU inputs for the corroborated run")
    corroborate = parent_features is not None
    tiles = read_buildings(features, 16)
    parents = read_buildings(parent_features, 15) if corroborate else {}
    footprint_shapes = []
    building_ids = []
    for feature in reference or []:
        identity = feature["properties"].get("gml_id")
        if identity and feature["geometry"]:
            footprint = to_grid(shape(feature["geometry"]), None)
            if footprint.is_valid and footprint.area > 0:
                footprint_shapes.append(footprint)
                building_ids.append(identity)
    footprints = STRtree(footprint_shapes)
    counts = Counter()
    neighbors = Counter()
    candidates = []
    for i, j, first, second, left, right in overlapping_pairs(tiles):
        if left.intersection(right).area == 0:
            counts["touch_only"] += 1
            continue
        neighbors.update((i, j))
        props_i, props_j = (features[k]["properties"] for k in (i, j))
        if {k: v for k, v in props_i.items() if k != "_tile"} != {
            k: v for k, v in props_j.items() if k != "_tile"
        }:
            counts["different_attributes"] += 1
            continue
        first_clip, second_clip = tile_bounds(first, BUFFER), tile_bounds(second, BUFFER)
        if (not first_clip.covers(left) or not second_clip.covers(right) or
            (left.boundary.intersection(first_clip.boundary).length == 0
             and right.boundary.intersection(second_clip.boundary).length == 0)):
            counts["no_clipped_edge"] += 1
            continue
        joined = join_pair(left, right, first_clip.intersection(second_clip))
        if joined is None:
            counts["different_shape_or_duplicate"] += 1
            continue
        candidates.append((i, j, left, right, joined))

    accepted = []
    for i, j, left, right, joined in candidates:
        if neighbors[i] != 1 or neighbors[j] != 1:
            counts["competing_z16_fragments"] += 1
            continue
        reference_id = None
        if corroborate:
            code = features[i]["properties"]["vt_code"]
            matches = [
                (tile, k) for tile, records in parents.items()
                if joined.within(tile_bounds(tile))
                for k, footprint in records.items()
                if parent_features[k]["properties"]["vt_code"] == code and jaccard(joined, footprint) >= 0.95
            ]
            if len(matches) != 1:
                counts["no_unique_z15_match"] += 1
                continue
            reference_id = one_reference(joined, left, right, footprints, building_ids)
            if reference_id is None:
                counts["no_unique_plateau_match"] += 1
                continue
        interior = joined.buffer(-1)
        seam = left.boundary.union(right.boundary).intersection(interior).length
        if seam <= 0:
            counts["no_internal_seam"] += 1
            continue
        accepted.append((i, j, joined, reference_id, seam))

    # A reference ID must be used by one pair only.
    id_counts = Counter(entry[3] for entry in accepted)
    replacements = {}
    removed = set()
    evidence = []
    for i, j, joined, reference_id, seam in accepted:
        if reference_id is not None and id_counts[reference_id] != 1:
            counts["reused_plateau_id"] += 1
            continue
        geometry = to_lonlat(joined)
        replacements[i] = {**features[i], "geometry": mapping(geometry)}
        removed.add(j)
        evidence.append({
            "lines": [i + 1, j + 1],
            "tiles": [features[k]["properties"]["_tile"] for k in (i, j)],
            "plateau_id": reference_id,
            "interior_boundary_grid_units": round(seam, 2),
            "center": list(geometry.representative_point().coords[0]),
        })
    counts["joined_pairs"] = len(evidence)
    output = [replacements.get(i, feature) for i, feature in enumerate(features) if i not in removed]
    return output, {"counts": counts, "pairs": evidence}


def read_lines(path):
    with path.open() as stream:
        return list(map(json.loads, stream))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("evidence", type=Path)
    parser.add_argument("--parents", type=Path, help="z15 bvmap GeoJSON Lines for corroboration")
    parser.add_argument("--plateau", type=Path, help="PLATEAU footprint GeoJSON for corroboration")
    args = parser.parse_args()
    if (args.parents is None) != (args.plateau is None):
        parser.error("supply both --parents and --plateau for the corroborated run")
    parents = read_lines(args.parents) if args.parents else None
    reference = json.loads(args.plateau.read_text())["features"] if args.plateau else None
    features, evidence = merge_buildings(read_lines(args.source), parents, reference)
    with args.output.open("w") as stream:
        for feature in features:
            stream.write(json.dumps(feature, ensure_ascii=False) + "\n")
    args.evidence.write_text(json.dumps(evidence, indent=2) + "\n")


if __name__ == "__main__":
    main()
