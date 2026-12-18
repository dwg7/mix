#!/usr/bin/env python3
"""Reproduce the Muroran 2023 and bvmap line comparison."""

import argparse
from collections import Counter, defaultdict
from functools import lru_cache
import json
from math import atan, degrees, pi, sinh
from pathlib import Path
from urllib.parse import quote, urlencode
from urllib.request import urlopen

from pyproj import Transformer
from shapely.geometry import box, shape
from shapely.ops import transform, unary_union
from shapely.strtree import STRtree


BOUNDS = (140.958, 42.309, 140.988, 42.327)
STUDY_BOX = box(*BOUNDS)
PROJECT = Transformer.from_crs(4326, 32654, always_xy=True).transform
SERVICE = (
    "https://services.arcgis.com/Jv1EECU3IM4ZRUev/arcgis/rest/services/"
    + quote("都市計画現況図R05（全体）")
    + "/FeatureServer/0/query"
)
MURORAN_CODES = (2101, 2103, 2106, 2109, 2203, 5101, 5102, 5105, 5202, 5203)
BVMAP_LAYERS = {"RdEdg", "Cstline"}


def query(params, *, post=False):
    encoded = urlencode(params)
    url, body = (SERVICE, encoded.encode()) if post else (f"{SERVICE}?{encoded}", None)
    with urlopen(url, data=body, timeout=60) as response:
        result = json.load(response)
    if "error" in result:
        raise RuntimeError(result["error"])
    return result


def fetch_muroran(directory):
    """Write code counts and the selected line classes used in this study."""
    directory.mkdir(parents=True, exist_ok=True)
    envelope = {
        "geometry": ",".join(map(str, BOUNDS)),
        "geometryType": "esriGeometryEnvelope",
        "inSR": 4326,
        "spatialRel": "esriSpatialRelIntersects",
    }
    statistic = {"statisticType": "count", "onStatisticField": "OBJECTID",
                 "outStatisticFieldName": "records"}
    for name, extent in (("all", {}), ("box", envelope)):
        params = {"f": "json", "where": "1=1", **extent}
        groups = query({**params, "groupByFieldsForStatistics": "コード",
                        "outStatistics": json.dumps([statistic]), "orderByFields": "コード"})
        counts = [[row["attributes"]["コード"], row["attributes"]["records"]]
                  for row in groups["features"]]
        count = query({**params, "returnCountOnly": "true"})["count"]
        if groups.get("exceededTransferLimit") or sum(n for _, n in counts) != count:
            raise ValueError(f"Incomplete code counts for {name}")
        (directory / f"{name}-codes.json").write_text(json.dumps(counts) + "\n")

    selection = {
        "f": "json",
        "where": "コード IN (" + ",".join(map(str, MURORAN_CODES)) + ")",
        **envelope,
    }
    ids = sorted(query({**selection, "returnIdsOnly": "true"})["objectIds"])
    count = query({**selection, "returnCountOnly": "true"})["count"]
    if len(ids) != count or len(set(ids)) != count:
        raise ValueError("Incomplete municipal object IDs")

    features = []
    for offset in range(0, len(ids), 500):
        batch = ids[offset:offset + 500]
        page = query({"f": "geojson", "objectIds": ",".join(map(str, batch)),
                      "outFields": "OBJECTID,コード,Layer,Level_", "outSR": 4326},
                     post=True)["features"]
        if sorted(row["properties"]["OBJECTID"] for row in page) != batch:
            raise ValueError(f"Incomplete municipal features at offset {offset}")
        features.extend(page)

    output = directory / "muroran.geojson"
    output.write_text(json.dumps({"type": "FeatureCollection", "features": features},
                                 ensure_ascii=False) + "\n")


def line_parts(geometry):
    if geometry.is_empty:
        return
    if geometry.geom_type == "LineString":
        yield geometry
    elif geometry.geom_type in ("MultiLineString", "GeometryCollection"):
        for part in geometry.geoms:
            yield from line_parts(part)


@lru_cache
def tile_clip(tile):
    z, x, y = map(int, tile.split("/"))
    size = 2 ** z
    west = x / size * 360 - 180
    east = (x + 1) / size * 360 - 180
    south = degrees(atan(sinh(pi * (1 - 2 * (y + 1) / size))))
    north = degrees(atan(sinh(pi * (1 - 2 * y / size))))
    return STUDY_BOX.intersection(box(west, south, east, north))


def collect(features, classify):
    counts = Counter()
    lines = defaultdict(list)
    for feature in features:
        properties = feature["properties"]
        key = classify(properties)
        if key is None or feature["geometry"] is None:
            continue
        geometry = shape(feature["geometry"])
        extent = tile_clip(properties["_tile"]) if "_tile" in properties else STUDY_BOX
        parts = list(line_parts(geometry.intersection(extent)))
        if parts:
            counts[key] += 1
            lines[key].extend(transform(PROJECT, part) for part in parts)
    return counts, {key: unary_union(items) for key, items in lines.items()}


def covered_percent(source, target, distance):
    # Use local buffers so dense road networks never form one large polygon.
    index = STRtree([line.buffer(distance) for line in line_parts(target)])
    covered = 0.0
    for line in line_parts(source):
        hits = index.query(line, predicate="intersects")
        nearby = unary_union(index.geometries.take(hits))
        covered += line.intersection(nearby).length
    return round(100 * covered / source.length, 1)


def compare(a, b):
    return {
        "length_m": [round(a.length, 1), round(b.length, 1)],
        "within_percent": {
            distance: [covered_percent(a, b, distance), covered_percent(b, a, distance)]
            for distance in (2, 5, 10)
        },
    }


def draw(pairs, output):
    import matplotlib.pyplot as plt
    from matplotlib.collections import LineCollection
    from matplotlib.lines import Line2D

    fig, axes = plt.subplots(1, 2, figsize=(11, 4.5), layout="constrained")
    bounds = transform(PROJECT, STUDY_BOX).bounds
    colors = ("#126e9b", "#c14d22")
    for ax, (title, municipal, bvmap) in zip(axes, pairs):
        ax.set(title=title, xlim=(bounds[0], bounds[2]), ylim=(bounds[1], bounds[3]),
               aspect="equal", facecolor="#f7f9fa")
        ax.set_xticks([])
        ax.set_yticks([])
        for source, color, width, style in zip(
            (municipal, bvmap), colors, (1.25, 0.7), ("solid", (0, (3, 1.4)))
        ):
            ax.add_collection(LineCollection([line.coords for line in line_parts(source)],
                                             colors=color, linewidths=width, linestyles=style))
        start, height = bounds[0] + 90, bounds[1] + 75
        ax.plot([start, start + 500], [height, height], color="white", lw=4)
        ax.plot([start, start + 500], [height, height], color="#1e2830", lw=2)
        ax.text(start + 250, height + 25, "500 m", ha="center", va="bottom", fontsize=8,
                bbox={"facecolor": "white", "edgecolor": "none", "pad": 1})
    fig.legend(handles=[
        Line2D([], [], color=colors[0], label="Muroran 2023"),
        Line2D([], [], color=colors[1], linestyle="--", label="GSI bvmap (zoom 16)"),
    ], loc="outside lower center", ncol=2, frameon=False)
    fig.savefig(output, dpi=170)
    plt.close(fig)


def bvmap_class(properties):
    layer = properties["_layer"]
    if layer in BVMAP_LAYERS:
        return f"{layer}:{properties['vt_code']}"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("data", type=Path, help="directory for the study inputs")
    parser.add_argument("--fetch-muroran", action="store_true")
    parser.add_argument("--plot", type=Path)
    args = parser.parse_args()
    if args.fetch_muroran:
        fetch_muroran(args.data)
    if args.plot is None:
        return

    municipal = json.loads((args.data / "muroran.geojson").read_text())["features"]
    municipal_counts, city = collect(municipal, lambda p: p["コード"])
    with (args.data / "bvmap.geojsonl").open() as source:
        bvmap_counts, gsi = collect(map(json.loads, source), bvmap_class)
    coast = unary_union([line for key, line in gsi.items() if key.startswith("Cstline:")])
    pairs = [
        ("Road edges", city[2101], gsi["RdEdg:2201"]),
        ("Water edges and coastline", city[5101], coast),
    ]
    results = {name: compare(a, b) for name, a, b in pairs}
    results["Ordinary coastline only"] = compare(city[5101], gsi["Cstline:5101"])
    with_piers = unary_union([city[code] for code in (5101, 5202, 5203)])
    results["Water edges with piers"] = compare(with_piers, coast)
    print(json.dumps({"line_records": [municipal_counts, bvmap_counts],
                      "comparisons": results}, indent=2))
    draw(pairs, args.plot)


if __name__ == "__main__":
    main()
