#!/usr/bin/env python3
"""Extract an MTK Shapefile sheet to GeoJSON Lines for the mix transcoder.

Requires GDAL's ogr2ogr, pyproj and shapely. The input directory contains
the extracted NLS map sheet. The bbox uses WGS84 west, south, east, north.
"""
import argparse
import json
import subprocess
from pathlib import Path

from pyproj import Transformer
from shapely import set_precision
from shapely.geometry import box, mapping, shape
from shapely.ops import transform, unary_union

from join_fragments import PRECISION, join_fragments

BUILDING_LAYER = "r_p"  # never cut: pieces from different sheets are joined, and none is clipped to the box
SEA = 36211
COAST_EDGE_CODES = {30100, 30211, 30212}


def layer_features(path, extent):
    data = subprocess.check_output([
        "ogr2ogr", "-f", "GeoJSON", "/vsistdout/", str(path),
        "-s_srs", "EPSG:3067", "-t_srs", "EPSG:3067", "-spat", *map(str, extent),
    ])
    yield from json.loads(data)["features"]


def parts_of_type(geometry, kind):
    if geometry.is_empty:
        return []
    if geometry.geom_type == kind:
        return [geometry]
    if hasattr(geometry, "geoms"):
        return [part for child in geometry.geoms for part in parts_of_type(child, kind)]
    return []


def split_sea_edge(line, sea_boundary):
    """Keep only source linework coincident with the original sea boundary."""
    return line.intersection(sea_boundary), line.difference(sea_boundary)


def extract(directory, bounds):
    from_geographic = Transformer.from_crs("OGC:CRS84", "EPSG:3067", always_xy=True)
    to_geographic = Transformer.from_crs("EPSG:3067", "OGC:CRS84", always_xy=True)
    extent = from_geographic.transform_bounds(*bounds)
    cut = box(*bounds)
    records = []
    for path in sorted(directory.glob("*.shp")):
        group, sheet, form = path.stem.split("_")
        layer = f"{group}_{form}"
        for feature in layer_features(path, extent):
            geometry = shape(feature["geometry"])
            properties = feature["properties"]
            if not geometry.is_valid:
                raise ValueError(f"Invalid source geometry in {path.name}, code {properties['LUOKKA']}")
            records.append((layer, geometry, {
                **properties, "mtk_layer": path.stem, "mtk_sheet": sheet,
            }))

    sea = unary_union([
        geometry for layer, geometry, properties in records
        if layer == "m_p" and properties["LUOKKA"] == SEA
    ])
    pieces = []
    for layer, geometry, properties in records:
        kind = geometry.geom_type.removeprefix("Multi")
        if layer == BUILDING_LAYER and kind == "Polygon":
            key = json.dumps({k: v for k, v in properties.items() if k not in ("mtk_sheet", "mtk_layer")},
                             sort_keys=True, default=str)
            for part in parts_of_type(geometry, "Polygon"):
                pieces.append((properties["mtk_sheet"], key, set_precision(part, PRECISION), properties))
            continue
        candidates = [(layer, geometry)]
        if layer == "m_v" and properties["LUOKKA"] in COAST_EDGE_CODES and not sea.is_empty:
            shore, remainder = split_sea_edge(geometry, sea.boundary)
            candidates = [("m_sea_edge", shore), (layer, remainder)]
        for target, piece in candidates:
            # Select the shore in source metres first. Clipping a sea polygon
            # to the WGS84 bbox first would create new edges at the cut.
            source_parts = parts_of_type(piece, kind)
            if not source_parts:
                continue
            projected = transform(to_geographic.transform, unary_union(source_parts))
            clipped = parts_of_type(projected.intersection(cut), kind)
            if clipped:
                yield {
                    "type": "Feature",
                    "geometry": mapping(unary_union(clipped)),
                    "properties": {**properties, "_layer": target},
                }
    yield from joined_buildings(pieces, to_geographic, cut)


def joined_buildings(pieces, to_geographic, cut):
    """Join building pieces cut at sheet edges; keep each whole if it touches the box."""
    samples = {key: props for _, key, _, props in pieces}
    for key, geometry, _ in join_fragments([(sheet, key, geometry) for sheet, key, geometry, _ in pieces]):
        projected = transform(to_geographic.transform, geometry)
        if projected.intersects(cut):
            yield {"type": "Feature", "geometry": mapping(projected),
                   "properties": {**samples[key], "_layer": BUILDING_LAYER}}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--bbox", type=float, nargs=4, required=True, metavar=("W", "S", "E", "N"))
    args = parser.parse_args()
    w, s, e, n = args.bbox
    if not (-180 <= w < e <= 180 and -90 <= s < n <= 90):
        parser.error("bbox must be ordered west, south, east, north")
    if not args.directory.is_dir() or not any(args.directory.glob("*.shp")):
        parser.error("directory must contain the extracted MTK Shapefiles")
    for feature in extract(args.directory, args.bbox):
        print(json.dumps(feature, ensure_ascii=False, allow_nan=False))


if __name__ == "__main__":
    main()
