#!/usr/bin/env python3
"""Compare building coverage and outlines on the bvmapet-selected MVTs."""

import argparse
from collections import defaultdict
import gzip
from hashlib import sha256
import json
from math import cos, radians
from pathlib import Path

from shapely import make_valid
from shapely.geometry import MultiPolygon, Polygon, box, mapping, shape
from shapely.ops import unary_union

from tools.bvmap_building_seams import WORLD, merge_buildings, to_grid
from tools.bvmap_extract import conv, lonlat, mvt


BOUNDS = (141.3445, 43.0527, 141.3667, 43.0690)
STUDY = to_grid(box(*BOUNDS), None)
NO_AREA = 1e-13  # square degrees; the smallest triangle on the z16 grid has about 1e-12
METERS_PER_UNIT = 40075016.686 * cos(radians((BOUNDS[1] + BOUNDS[3]) / 2)) / WORLD


def source_buildings(run):
    selected = json.loads((run / "source-tiles.json").read_text())
    features = []
    hashes = {}
    zoom = selected["zoom"]
    for key in sorted(selected["fetched"], key=lambda k: tuple(map(int, k.split("/")))):
        x, y = map(int, key.split("/"))
        tile = f"{zoom}/{x}/{y}"
        raw = (run / "source-cache" / f"{zoom}-{x}-{y}.mlt").read_bytes()
        hashes[tile] = sha256(raw).hexdigest()
        if raw.startswith(b"\x1f\x8b"):
            raw = gzip.decompress(raw)
        layer = mvt.decode(raw, default_options={"y_coord_down": True}).get("BldA")
        if layer is None:
            continue
        for feature in layer["features"]:
            geometry = conv(feature["geometry"], lambda p: lonlat(zoom, x, y, *p, layer["extent"]))
            properties = {**feature["properties"], "_layer": "BldA", "_tile": tile}
            features.append({"type": "Feature", "geometry": geometry, "properties": properties})
    return features, hashes


def attribute_key(properties):
    return json.dumps({k: v for k, v in properties.items() if k != "_tile" and k != "_layer"},
                      sort_keys=True)


def polygon_parts(geometry):
    if geometry.geom_type == "Polygon" and geometry.area > 0:
        yield geometry
    elif geometry.geom_type in ("MultiPolygon", "GeometryCollection"):
        for part in geometry.geoms:
            yield from polygon_parts(part)


def polygon_geometry(parts):
    # The baker orients outer rings CCW and holes CW in lon/lat.
    rings = [ring for ring in map(Polygon, parts) if ring.area > NO_AREA]
    if not rings:
        return None
    shells = [ring for ring in rings if ring.exterior.is_ccw]
    holes = [ring for ring in rings if not ring.exterior.is_ccw]
    assigned = defaultdict(list)
    for hole in holes:
        owners = [i for i, shell in enumerate(shells) if shell.covers(hole.representative_point())]
        if not owners:
            raise ValueError("Orphan hole in bvmapet polygon export")
        assigned[min(owners, key=lambda i: shells[i].area)].append(hole.exterior.coords)
    polygons = [Polygon(shell.exterior.coords, assigned[i]) for i, shell in enumerate(shells)]
    if not polygons:
        raise ValueError("No exterior ring in bvmapet polygon export")
    return mapping(polygons[0] if len(polygons) == 1 else MultiPolygon(polygons))


def source_feature(layer, feature):
    geometry = feature["geom"]
    kind, parts = geometry["type"], geometry["coords"]
    if kind == "polygon":
        output_geometry = polygon_geometry(parts)
        if output_geometry is None:  # a ring that runs back over itself along a tile edge
            return None
    elif kind == "line":
        output_geometry = {"type": "LineString", "coordinates": parts[0]}
    elif kind == "point":
        points = [point for part in parts for point in part]
        output_geometry = ({"type": "Point", "coordinates": points[0]} if len(points) == 1
                           else {"type": "MultiPoint", "coordinates": points})
    else:
        raise ValueError(f"Unsupported bvmapet geometry type: {kind}")

    properties = {**feature["props"], "_layer": layer}
    if "id" in feature:
        properties["id"] = feature["id"]
    return {"type": "Feature", "geometry": output_geometry, "properties": properties}


def measure(features):
    by_attributes = defaultdict(list)
    repairs = 0
    count = 0
    for properties, geometry in features:
        projected = to_grid(geometry, 1)
        if not projected.intersects(STUDY):
            continue
        if not projected.is_valid:
            projected = make_valid(projected)
            repairs += 1
        parts = list(polygon_parts(projected))
        if not parts:
            continue
        by_attributes[attribute_key(properties)].extend(parts)
        count += 1

    coverage = {}
    internal_length = 0
    for key, polygons in by_attributes.items():
        merged = unary_union(polygons)
        coverage[key] = merged.intersection(STUDY)
        # Use the original outlines, so clipping to STUDY creates no new
        # measured edge. Exclude the outermost grid unit of the group.
        outlines = unary_union([polygon.boundary for polygon in polygons])
        internal_length += outlines.intersection(merged.buffer(-1)).intersection(STUDY).length
    return {
        "records_intersecting_bbox": count,
        "invalid_geometries_repaired_for_measurement": repairs,
        "internal_outline_m": round(internal_length * METERS_PER_UNIT, 2),
    }, coverage


def compare_coverage(a, b):
    # Sum per attribute group: changing a feature's class must not be hidden
    # by an identical footprint from another class.
    lost = added = 0
    for key in a.keys() | b.keys():
        if key not in b:
            lost += a[key].area
        elif key not in a:
            added += b[key].area
        else:
            lost += a[key].difference(b[key]).area
            added += b[key].difference(a[key]).area
    return {
        "lost_m2": round(lost * METERS_PER_UNIT**2, 2),
        "added_m2": round(added * METERS_PER_UNIT**2, 2),
        "before_m2": round(sum(geom.area for geom in a.values()) * METERS_PER_UNIT**2, 2),
    }


def as_shapes(features):
    return ((feature["properties"], shape(feature["geometry"])) for feature in features)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("run", type=Path)
    args = parser.parse_args()
    run = args.run
    source, hashes = source_buildings(run)
    output, audit = merge_buildings(source)
    upstream = json.loads((run / "bvmapet-bundle/stats.json").read_text())["jobs"]["14"]
    raw_measure, raw_coverage = measure(as_shapes(source))
    mix_measure, mix_coverage = measure(as_shapes(output))
    native_groups = json.loads((run / "bvmapet-features.json").read_text())
    native = [source_feature(layer, feature) for layer, features in native_groups.items()
              for feature in features]
    native = [feature for feature in native if feature is not None]
    with (run / "bvmapet-source.geojsonl").open("w") as stream:
        for feature in native:
            stream.write(json.dumps(feature, ensure_ascii=False) + "\n")
    native_measure, native_coverage = measure(as_shapes(
        feature for feature in native if feature["properties"]["_layer"] == "BldA"
    ))

    metrics = {
        "input": {"tile_count": len(hashes), "raw_building_records": len(source), "bbox": BOUNDS},
        "raw": raw_measure,
        "mix": {**mix_measure, "join_counts": audit["counts"],
                "coverage_change": compare_coverage(raw_coverage, mix_coverage)},
        "bvmapet": {**native_measure, "source_tile_selection": upstream["fetch"],
                    "building_seams": upstream["layerStats"]["BldA"],
                    "all_layer_stitch": upstream["stitch"],
                    "coverage_change": compare_coverage(raw_coverage, native_coverage)},
    }
    for name, value in (("tile-hashes.json", hashes), ("comparison.json", metrics)):
        (run / name).write_text(json.dumps(value, indent=2) + "\n")
    print(json.dumps(metrics, indent=2))


if __name__ == "__main__":
    main()
