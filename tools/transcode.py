#!/usr/bin/env python3
"""Transcode source features (GeoJSON Lines) to yozora features.

Reads a mapping table (mappings/<dataset>.csv). Geometry is carried over
as is. Nothing is dropped: a feature with no row in the table goes to
the unmapped output with all its attributes.

Datasets: bvmap (default), overture, etak, finland-mtk and openmaptiles. A dataset says how to read the
layer and the code of a feature; the rest is shared.

Usage: transcode.py SRC.geojsonl MAPPING.csv OUT_DIR [DATASET]
Writes OUT_DIR/yozora.geojsonl, OUT_DIR/unmapped.geojsonl, OUT_DIR/report.json
"""
import collections, csv, json, os, sys

def bvmap_key(p):
    return p["_layer"], p.get("vt_code")

def overture_key(p):
    """Layer is the Overture type. Code is subtype/class, `-` if empty."""
    return p["type"], "%s/%s" % (p.get("subtype") or "-", p.get("class") or "-")

def etak_key(p):
    """Layer is the WFS feature type. Code is `tyyp`, `-` if empty."""
    return p["_layer"], "-" if p.get("tyyp") is None else p["tyyp"]

def omt_key(p):
    """Layer is the OpenMapTiles layer. Code is `class`, `-` if empty."""
    return p["_layer"], p.get("class") or "-"

def mtk_key(p):
    return p["_layer"], p["LUOKKA"]

DATASETS = {"bvmap": bvmap_key, "overture": overture_key, "etak": etak_key,
            "finland-mtk": mtk_key, "openmaptiles": omt_key}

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

# Overture ranks. Judgments, marked provisional in mappings/overture.csv.
OV_ROAD_RANK = {"motorway": 1.0, "trunk": 0.9, "primary": 0.8, "secondary": 0.7,
                "tertiary": 0.6, "residential": 0.4, "unclassified": 0.4,
                "living_street": 0.3, "service": 0.2, "track": 0.1, "pedestrian": 0.1,
                "footway": 0.1, "steps": 0.1, "path": 0.1, "cycleway": 0.1, "bridleway": 0.1}
OV_RAIL_RANK = {"standard_gauge": 1.0, "subway": 0.83, "tram": 0.67}
OV_PLACE_WEIGHT = {"hospital": 1.0, "park": 1.0, "historic_site": 1.0, "train_station": 1.0,
                   "museum": 0.9, "university": 0.9, "school": 0.8, "hotel": 0.6,
                   "restaurant": 0.3, "bar": 0.3, "cafe": 0.3}

# ETAK ranks. `tahtsus` (importance) is empty on most roads, so `tyyp` backs it up.
ETAK_TAHTSUS = {10: 0.9, 20: 0.6, 30: 0.4, 40: 0.3}
ETAK_ROAD_TYYP = {10: 0.9, 50: 0.4, 70: 0.1, 80: 0.1}
ETAK_RAIL_TYYP = {10: 1.0, 40: 0.67}

# OpenMapTiles ranks. Judgments, marked provisional in mappings/openmaptiles.csv.
OMT_PLACE_RANK = {"continent": 1.0, "country": 1.0, "state": 0.9, "province": 0.9, "city": 0.8,
                  "town": 0.6, "village": 0.5, "island": 0.5, "suburb": 0.3, "quarter": 0.3,
                  "neighbourhood": 0.3, "hamlet": 0.3, "isolated_dwelling": 0.2}
OMT_BOUNDARY_RANK = {2: 1.0, 3: 0.9, 4: 0.8, 5: 0.7, 6: 0.6, 7: 0.5, 8: 0.4}

def rank_of(rule, p):
    if rule == "none": return None
    if rule.startswith("const:"): return float(rule[6:])
    if rule == "road":
        if p.get("vt_rdctg") == RDCTG_MOTORWAY: return 1.0
        return ROAD_WIDTH_RANK.get(p.get("vt_rnkwidth"))
    if rule == "rail": return RAIL_RANK.get(p.get("vt_rtcode"))
    if rule == "etak-road":
        return ETAK_TAHTSUS.get(p.get("tahtsus"), ETAK_ROAD_TYYP.get(p.get("tyyp")))
    if rule == "etak-rail": return ETAK_RAIL_TYYP.get(p.get("tyyp"))
    if rule == "omt-place": return OMT_PLACE_RANK.get(p.get("class"), 0.4)
    if rule == "omt-boundary": return OMT_BOUNDARY_RANK.get(p.get("admin_level"), 0.3)
    if rule == "ov-road": return OV_ROAD_RANK.get(p.get("class"))
    if rule == "ov-rail": return OV_RAIL_RANK.get(p.get("class"), 0.5)
    if rule == "ov-place":
        w = OV_PLACE_WEIGHT.get(p.get("basic_category"), 0.5)
        return round(w * (p.get("confidence") or 0), 3)
    raise ValueError(rule)

# MTK underpasses and tunnels share the existing covered-road style.
MTK_VERTICAL_STATE = {
    -11: "tunnel", -3: "tunnel", -2: "tunnel", -1: "tunnel", 0: "surface",
    1: "bridge", 2: "bridge", 3: "bridge", 4: "bridge", 5: "bridge",
}

def state_of(rule, p):
    if rule == "none": return None
    if rule in ("surface", "bridge", "tunnel", "underground"): return rule
    if rule == "omt-brunnel":
        return {"bridge": "bridge", "tunnel": "tunnel"}.get(p.get("brunnel"), "surface")
    if rule == "etak-level":
        a, l = p.get("a_tasand"), p.get("l_tasand")
        if a is not None and a == l:  # both ends on the same level
            return "bridge" if a > 0 else "tunnel" if a < 0 else "surface"
        return "surface"
    if rule in ("ov-flags", "ov-rail-flags"):
        flags = p.get("rail_flags" if rule == "ov-rail-flags" else "road_flags") or []
        for fl in flags:
            if fl.get("between") is None:  # the flag covers the whole feature
                v = fl.get("values") or []
                if "is_bridge" in v: return "bridge"
                if "is_tunnel" in v or "is_covered" in v: return "tunnel"
        return "surface"
    if rule == "mtk-vertical": return MTK_VERTICAL_STATE.get(p.get("VERSUH"))
    if rule == "road-code": return ROAD_CODE_STATE.get(p["vt_code"] % 10)
    if rule == "railtrack-code": return TRACK_CODE_STATE.get(p["vt_code"] % 10)
    if rule == "rail-state": return RAIL_STATE.get(p.get("vt_railstate"))
    raise ValueError(rule)

def level_of(rule, p):
    if rule == "0": return 0
    if rule == "omt-layer":  # OpenMapTiles `layer`: grade separation, -5..5; below ground is a state
        v = p.get("layer")
        return max(0, int(v)) if isinstance(v, (int, float)) else 0
    if rule == "etak-level":
        a, l = p.get("a_tasand"), p.get("l_tasand")
        return a if a is not None and a == l and a > 0 else 0
    if rule == "ov-level":
        v = p.get("level")
        if isinstance(v, int): return max(0, v)
        rules = p.get("level_rules") or []
        if len(rules) == 1 and rules[0].get("between") in (None, [0, 1], [0.0, 1.0]):
            return max(0, int(rules[0]["value"]))
        return 0
    if rule == "mtk-vertical":
        relation = p.get("VERSUH")
        return relation if MTK_VERTICAL_STATE.get(relation) == "bridge" else 0
    return int(p.get(rule, 0))

def main(src, table, out, dataset="bvmap"):
    key_of = DATASETS[dataset]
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
            p = ft["properties"]; layer, code = key_of(p)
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
            if dataset == "etak":
                nm = p.get("nimetus") or p.get("ads_nimetus") or p.get("karto_nimi")
                if nm: q["name"] = nm
            if dataset == "openmaptiles" and (p.get("name") or (layer == "housenumber" and p.get("housenumber"))):
                q["name"] = p.get("name") or p["housenumber"]
            if dataset == "overture" and isinstance(p.get("names"), dict) and p["names"].get("primary"):
                q["name"] = p["names"]["primary"]
            if dataset == "finland-mtk" and row["plane"] == "label" and p.get("TEKSTI"):
                q["name"] = p["TEKSTI"]
            q["src_dataset"] = dataset; q["src_layer"] = layer; q["src_code"] = code
            for k, v in p.items():
                if k in ("_layer", "vt_code", "geometry") or (dataset == "etak" and k == "tyyp"): continue
                name = "src_" + ("tile" if k == "_tile" else k)
                # never overwrite src_dataset, src_layer or src_code (OpenMapTiles has an attribute `layer`)
                q["src_attr_" + k if name in q else name] = v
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
    main(*sys.argv[1:5])
