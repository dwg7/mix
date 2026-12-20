#!/usr/bin/env python3
"""Make baker input for an EqualTiles A-draft bundle from yozora features.

Usage: authalic_bake_input.py OUT.geojson ORDER=YOZORA.geojsonl ...

The baker cuts by sin(latitude) of what it is given. Giving it authalic
latitude (WGS84) instead of geodetic latitude makes it cut by authalic
latitude, which is EqualTiles A. Longitude is unchanged. Each feature is
put only in its ORDER (`_orders`); `layer` is its plane. The result must
be published as A-draft only (AGENTS.md).
"""
import json, math, sys

E2 = 0.00669437999014  # WGS84
E = math.sqrt(E2)


def q(s):
    return (1 - E2) * (s / (1 - E2 * s * s) - math.log((1 - E * s) / (1 + E * s)) / (2 * E))


QP = q(1.0)


def authalic(lat):
    """Authalic latitude in degrees from geodetic latitude in degrees."""
    return math.degrees(math.asin(max(-1.0, min(1.0, q(math.sin(math.radians(lat))) / QP))))


def convert(coords):
    if isinstance(coords[0], (int, float)):
        return [coords[0], authalic(coords[1])]
    return [convert(c) for c in coords]


def main():
    out_path, pairs = sys.argv[1], sys.argv[2:]
    n = 0
    with open(out_path, "w", encoding="utf-8") as out:
        out.write('{"type":"FeatureCollection","features":[')
        for pair in pairs:
            order, path = pair.split("=", 1)
            with open(path, encoding="utf-8") as source:
                for line in source:
                    f = json.loads(line)
                    p = dict(f["properties"])
                    p["layer"] = p["plane"]
                    p["_orders"] = [int(order)]
                    g = f["geometry"]
                    out.write(("," if n else "") + json.dumps(
                        {"type": "Feature", "properties": p,
                         "geometry": {"type": g["type"], "coordinates": convert(g["coordinates"])}},
                        ensure_ascii=False, separators=(",", ":")))
                    n += 1
        out.write("]}")
    print(f"{n} features")


if __name__ == "__main__":
    main()
