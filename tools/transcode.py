#!/usr/bin/env python3
"""Transcode bvmap source features (GeoJSON Lines) to yozora features.

Reads the mapping table (mappings/bvmap.csv). Geometry is carried over
as is. Nothing is dropped: a feature with no row in the table goes to
the unmapped output with all its attributes.

Usage: transcode.py SRC.geojsonl MAPPING.csv OUT_DIR
Writes OUT_DIR/yozora.geojsonl, OUT_DIR/unmapped.geojsonl, OUT_DIR/report.json
"""
import collections, csv, json, os, sys

DATASET = "bvmap"

def code_match(pattern, code):
    for p in pattern.split():
        if p == "*": return True
        if p.endswith("*") and str(code).startswith(p[:-1]): return True
        if p == str(code): return True
    return False

def is_pattern(codes):
    """A row is a pattern row if any code token is `*` or ends with `*`."""
    return any(t.endswith("*") for t in codes.split())

def geom_match(want, gtype):
    return want == "any" or gtype.replace("Multi", "") == want

RDCTG_MOTORWAY = "高速自動車国道等"
ROAD_WIDTH_RANK = {"3m未満": 0.1, "3m-5.5m未満": 0.3, "5.5m-13m未満": 0.5,
                   "13m-19.5m未満": 0.7, "19.5m以上": 0.9}
RAIL_RANK = {"JR": 1.0, "地下鉄": 0.83, "路面": 0.67, "索道": 0.67,
             "特殊鉄道": 0.5, "側線": 0.5}
RAIL_STATE = {"通常部": "surface", "橋・高架": "bridge", "トンネル": "tunnel",
              "雪覆い": "tunnel", "地下": "underground"}
ROAD_CODE_STATE = {1: "surface", 2: "tunnel", 3: "bridge", 4: "tunnel"}
TRACK_CODE_STATE = {1: "surface", 2: "tunnel", 3: "bridge", 4: "tunnel", 6: "surface"}

def rank_of(rule, p):
    if rule == "none": return None
    if rule.startswith("const:"): return float(rule[6:])
    if rule == "road":
        if p.get("vt_rdctg") == RDCTG_MOTORWAY: return 1.0
        return ROAD_WIDTH_RANK.get(p.get("vt_rnkwidth"))
    if rule == "rail": return RAIL_RANK.get(p.get("vt_rtcode"))
    raise ValueError(rule)

def state_of(rule, p):
    if rule == "none": return None
    if rule == "surface": return "surface"
    if rule == "road-code": return ROAD_CODE_STATE.get(p["vt_code"] % 10)
    if rule == "railtrack-code": return TRACK_CODE_STATE.get(p["vt_code"] % 10)
    if rule == "rail-state": return RAIL_STATE.get(p.get("vt_railstate"))
    raise ValueError(rule)

def level_of(rule, p):
    if rule == "0": return 0
    return int(p.get(rule, 0))

def main(src, table, out):
    rows = list(csv.DictReader(open(table, encoding="utf-8")))
    os.makedirs(out, exist_ok=True)
    n_in = n_out = n_un = 0
    by_plane = collections.Counter(); by_row = collections.Counter()
    unmapped = collections.Counter(); unresolved = collections.Counter()
    explicit = collections.Counter(); absorbed = collections.Counter()  # (layer, code) -> features
    absorbed_row = {}
    with open(src, encoding="utf-8") as fi, \
         open(f"{out}/yozora.geojsonl", "w", encoding="utf-8") as fo, \
         open(f"{out}/unmapped.geojsonl", "w", encoding="utf-8") as fu:
        for line in fi:
            ft = json.loads(line); n_in += 1
            p = ft["properties"]; layer = p["_layer"]; code = p.get("vt_code")
            row = next((r for r in rows if r["layer"] == layer
                        and geom_match(r["geometry"], ft["geometry"]["type"])
                        and code_match(r["codes"], code)), None)
            if row is None:
                n_un += 1; unmapped[(layer, code)] += 1
                fu.write(json.dumps(ft, ensure_ascii=False) + "\n")
                continue
            q = {"plane": row["plane"], "class": row["class"]}
            rk = rank_of(row["rank"], p)
            if rk is not None: q["rank"] = rk
            elif row["rank"] != "none": unresolved[(layer, "rank")] += 1
            q["level"] = level_of(row["level"], p)
            st = state_of(row["state"], p)
            if st is not None: q["state"] = st
            elif row["state"] != "none": unresolved[(layer, "state")] += 1
            if layer == "Anno" and p.get("vt_text"): q["name"] = p["vt_text"]
            q["src_dataset"] = DATASET; q["src_layer"] = layer; q["src_code"] = code
            for k, v in p.items():
                if k in ("_layer", "vt_code"): continue
                q["src_" + ("tile" if k == "_tile" else k)] = v
            fo.write(json.dumps({"type": "Feature", "properties": q, "geometry": ft["geometry"]}, ensure_ascii=False) + "\n")
            if is_pattern(row["codes"]):
                absorbed[(layer, code)] += 1; absorbed_row[(layer, code)] = (row["codes"], row["status"])
            else:
                explicit[(layer, code)] += 1
            n_out += 1; by_plane[row["plane"]] += 1; by_row[(row["layer"], row["codes"][:30], row["class"])] += 1
    assert n_in == n_out + n_un, "features lost"
    rep = {"features_in": n_in, "features_out": n_out, "features_unmapped": n_un,
           "codes_not_mapped": len(unmapped),
           "features_mapped_explicit": sum(explicit.values()),
           "features_mapped_by_pattern": sum(absorbed.values()),
           "codes_mapped_explicit": len(explicit),
           "codes_absorbed_by_pattern": len(absorbed),
           "absorbed_detail": [{"layer": l, "code": c, "features": n, "row_codes": absorbed_row[(l, c)][0], "row_status": absorbed_row[(l, c)][1]}
                               for (l, c), n in sorted(absorbed.items(), key=lambda kv: (kv[0][0], str(kv[0][1])))],
           "unmapped_detail": [{"layer": l, "code": c, "features": n} for (l, c), n in sorted(unmapped.items(), key=lambda kv: (kv[0][0], str(kv[0][1])))],
           "by_plane": dict(by_plane),
           "rank_or_state_not_resolved": [{"layer": l, "property": k, "features": n} for (l, k), n in sorted(unresolved.items())]}
    json.dump(rep, open(f"{out}/report.json", "w"), ensure_ascii=False, indent=1)
    print(json.dumps({k: v for k, v in rep.items() if k not in ("unmapped_detail", "absorbed_detail")}, ensure_ascii=False, indent=1))
    for d in rep["unmapped_detail"]: print("unmapped:", d)

if __name__ == "__main__":
    main(*sys.argv[1:4])
