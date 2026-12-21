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


MAX_SAFE_INTEGER = 2**53 - 1


def encode_properties(properties):
    """As bake_prep.py: no nulls, lists and objects as JSON text, huge integers as text."""
    out = {}
    for key, value in properties.items():
        if value is None:
            continue
        if isinstance(value, (dict, list)) and key != "_orders":
            value = json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
        elif type(value) is int and abs(value) > MAX_SAFE_INTEGER:
            value = str(value)
        out[key] = value
    return out


def convert(coords):
    if isinstance(coords[0], (int, float)):
        return [coords[0], authalic(coords[1])]
    return [convert(c) for c in coords]


def touches(coords, box):
    """True if the bounding box of the coordinates meets box (w, s, e, n)."""
    xs, ys = [], []
    stack = [coords]
    while stack:
        c = stack.pop()
        if isinstance(c[0], (int, float)):
            xs.append(c[0]); ys.append(c[1])
        else:
            stack.extend(c)
    return min(xs) <= box[2] and max(xs) >= box[0] and min(ys) <= box[3] and max(ys) >= box[1]


def main():
    args = sys.argv[1:]
    # --layer-orders LAYER=13,14 : features of that source layer go only to those orders
    only = {}
    while "--layer-orders" in args:
        i = args.index("--layer-orders")
        layer, orders = args[i + 1].split("=")
        only[layer] = {int(o) for o in orders.split(",")}
        del args[i:i + 2]
    # --bbox W,S,E,N,MARGIN : keep only features that touch the box grown by MARGIN degrees
    # (a smaller bake of a big region; geodetic lon/lat)
    keep = None
    if "--bbox" in args:
        i = args.index("--bbox")
        w, s_, e, n, m = map(float, args[i + 1].split(","))
        keep = (w - m, s_ - m, e + m, n + m)
        del args[i:i + 2]
    out_path, pairs = args[0], args[1:]
    n = 0
    with open(out_path, "w", encoding="utf-8") as out:
        lines = out_path.endswith(".geojsonl")  # one Feature per line, for inputs over 512 MB
        if not lines:
            out.write('{"type":"FeatureCollection","features":[')
        for pair in pairs:
            order, path = pair.split("=", 1)
            with open(path, encoding="utf-8") as source:
                for line in source:
                    f = json.loads(line)
                    p = encode_properties(f["properties"])
                    if int(order) not in only.get(p.get("src_layer"), {int(order)}):
                        continue
                    p["layer"] = p["plane"]
                    p["_orders"] = [int(order)]
                    g = f["geometry"]
                    if keep and not touches(g["coordinates"], keep):
                        continue
                    out.write(("" if lines else "," if n else "") + json.dumps(
                        {"type": "Feature", "properties": p,
                         "geometry": {"type": g["type"], "coordinates": convert(g["coordinates"])}},
                        ensure_ascii=False, separators=(",", ":")) + ("\n" if lines else ""))
                    n += 1
        if not lines:
            out.write("]}")
    print(f"{n} features")


if __name__ == "__main__":
    main()
