#!/usr/bin/env python3
"""Decode an OpenMapTiles PMTiles archive into GeoJSON Lines, one file per zoom.

Usage: omt_extract.py ARCHIVE.pmtiles OUT_DIR [--zooms 10,11,12,13,14]

Each tile is clipped to its own extent (the buffer is dropped), so that
neighbouring tiles do not repeat a feature. Building polygons that a tile
edge cut apart are joined again (tools/join_fragments.py), because the
EqualTiles SPEC never cuts a building. Coordinates are unprojected
from Web Mercator to longitude and geodetic latitude. Every source
attribute is kept; `_layer` names the OpenMapTiles layer.
Needs the packages pmtiles, mapbox-vector-tile and shapely.
"""
import argparse, gzip, json, math, os

from mapbox_vector_tile import decode
from pmtiles.reader import MmapSource, Reader, all_tiles
from shapely import set_precision
from shapely.affinity import translate
from shapely.geometry import box, mapping, shape
from shapely.ops import transform
from shapely.validation import make_valid

from join_fragments import PRECISION, join_fragments

DIMENSION = {"Point": 0, "LineString": 1, "Polygon": 2}
# Layers whose polygons are drawn as outlines: keep the outline, not the cut.
OUTLINE_LAYERS = {"park"}
# Layers whose polygons are never cut: pieces from different tiles are joined.
JOIN_LAYERS = {"building"}


def parts(geometry):
    """The simple parts of a geometry, collections flattened."""
    if hasattr(geometry, "geoms"):
        for g in geometry.geoms:
            yield from parts(g)
    elif not geometry.is_empty:
        yield geometry


def lonlat(z, x, y, extent):
    n = 2 ** z

    def fn(px, py, pz=None):
        lon = (x + px / extent) / n * 360 - 180
        lat = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + py / extent) / n))))
        return lon, lat

    def apply(xs, ys, zs=None):
        out = [fn(a, b) for a, b in zip(xs, ys)]
        return [o[0] for o in out], [o[1] for o in out]

    return apply


def tile_features(data, z, x, y, pending=None):
    """Yield the features of one tile. With `pending` (a list), polygons of
    JOIN_LAYERS that the tile edge cut are not yielded but added to it as
    (tile, key, polygon in the world grid, extent)."""
    layers = decode(data, default_options={"y_coord_down": True})
    for name, layer in layers.items():
        extent = layer["extent"]
        frame = box(0, 0, extent, extent)
        inner = box(PRECISION, PRECISION, extent - PRECISION, extent - PRECISION)
        for f in layer["features"]:
            g = shape(f["geometry"])
            if not g.is_valid:
                g = make_valid(g)
            want = DIMENSION[f["geometry"]["type"].replace("Multi", "")]
            kept = [p for p in parts(g.intersection(frame)) if DIMENSION[p.geom_type] == want]
            if name in OUTLINE_LAYERS and want == 2:
                # A polygon cut at the tile edge would draw the cut as part of its outline.
                # Keep the outline as lines and drop what lies on the frame.
                kept = [q for p in kept for q in parts(p.boundary.difference(frame.boundary.buffer(0.01)))
                        if q.geom_type == "LineString"]
            for p in kept:
                props = dict(f["properties"])
                props["_layer"] = name
                if pending is not None and name in JOIN_LAYERS and want == 2 and not inner.contains(p):
                    world = set_precision(translate(p, x * extent, y * extent), PRECISION)
                    pending.append(((z, x, y), json.dumps(props, sort_keys=True, ensure_ascii=False), world, extent))
                    continue
                yield {"type": "Feature", "properties": props,
                       "geometry": mapping(transform(lonlat(z, x, y, extent), p))}


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("archive")
    parser.add_argument("out")
    parser.add_argument("--zooms", default="10,11,12,13,14")
    args = parser.parse_args()
    zooms = [int(z) for z in args.zooms.split(",")]
    os.makedirs(args.out, exist_ok=True)
    out = {z: open(os.path.join(args.out, f"src-z{z}.geojsonl"), "w", encoding="utf-8") for z in zooms}
    counts = {z: [0, 0] for z in zooms}  # tiles, features
    pending = {z: [] for z in zooms}
    joined = {z: [0, 0] for z in zooms}  # fragments read, features written
    with open(args.archive, "rb") as handle:
        source = MmapSource(handle)
        for (z, x, y), data in all_tiles(source):
            if z not in out:
                continue
            if data[:2] == b"\x1f\x8b":
                data = gzip.decompress(data)
            counts[z][0] += 1
            for feature in tile_features(data, z, x, y, pending[z]):
                out[z].write(json.dumps(feature, ensure_ascii=False) + "\n")
                counts[z][1] += 1
    for z in zooms:
        pieces = pending[z]
        for key, geometry, n in join_fragments([(t, k, g) for t, k, g, _ in pieces]):
            extent = pieces[0][3]
            props = json.loads(key)
            for part in parts(geometry):
                if part.geom_type != "Polygon":
                    continue
                out[z].write(json.dumps({"type": "Feature", "properties": props,
                                         "geometry": mapping(transform(lonlat(z, 0, 0, extent), part))},
                                        ensure_ascii=False) + "\n")
                joined[z][1] += 1
        joined[z][0] = len(pieces)
        out[z].close()
        print(f"zoom {z}: {counts[z][0]} tiles, {counts[z][1]} features"
              f" + {joined[z][1]} joined from {joined[z][0]} cut pieces")


if __name__ == "__main__":
    main()
