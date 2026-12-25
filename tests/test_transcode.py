import csv, json, os, subprocess, sys, tempfile, unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def ft(layer, code, gtype="LineString", **attrs):
    coords = [0, 0] if gtype == "Point" else [[0, 0], [1, 1]]
    return {"type": "Feature", "geometry": {"type": gtype, "coordinates": coords},
            "properties": dict(_layer=layer, _tile="16/0/0", vt_code=code, **attrs)}

def run(features):
    with tempfile.TemporaryDirectory() as d:
        src = os.path.join(d, "src.geojsonl")
        with open(src, "w", encoding="utf-8") as f:
            for x in features: f.write(json.dumps(x, ensure_ascii=False) + "\n")
        subprocess.run([sys.executable, os.path.join(ROOT, "tools/transcode.py"), src,
                        os.path.join(ROOT, "mappings/bvmap.csv"), d],
                       check=True, capture_output=True)
        rd = lambda n: [json.loads(l) for l in open(os.path.join(d, n), encoding="utf-8")]
        return rd("yozora.geojsonl"), rd("unmapped.geojsonl"), json.load(open(os.path.join(d, "report.json")))

class Transcode(unittest.TestCase):
    def test_counts_add_up_and_unmapped_is_kept(self):
        out, un, rep = run([ft("RdCL", 2701), ft("RdCL", 9999), ft("NoSuchLayer", 1, extra="x")])
        self.assertEqual((rep["features_in"], rep["features_out"], rep["features_unmapped"]), (3, 1, 2))
        self.assertEqual(rep["codes_not_mapped"], 2)
        self.assertEqual(len(un), 2)
        self.assertEqual(un[1]["properties"]["extra"], "x")  # attributes kept

    def test_road_properties(self):
        out, _, _ = run([ft("RdCL", 2713, vt_rnkwidth="19.5m以上", vt_rdctg="国道", vt_lvorder=1, vt_width=900)])
        p = out[0]["properties"]
        self.assertEqual((p["plane"], p["class"], p["rank"], p["level"], p["state"]),
                         ("transport", "road", 0.9, 1, "bridge"))
        self.assertEqual(p["src_vt_width"], 900)          # kept, not dropped
        self.assertEqual((p["src_layer"], p["src_code"]), ("RdCL", 2713))

    def test_motorway_rank(self):
        out, _, _ = run([ft("RdCL", 2701, vt_rdctg="高速自動車国道等", vt_rnkwidth="19.5m以上")])
        self.assertEqual(out[0]["properties"]["rank"], 1.0)

    def test_rail_state_and_rank(self):
        out, _, _ = run([ft("RailCL", 8201, vt_railstate="地下", vt_rtcode="地下鉄")])
        p = out[0]["properties"]
        self.assertEqual((p["state"], p["rank"]), ("underground", 0.83))

    def test_geometry_unchanged(self):
        src = ft("BldA", 3101, "Polygon", vt_lvorder=0)
        src["geometry"]["coordinates"] = [[[0, 0], [1, 0], [1, 1], [0, 0]]]
        out, _, _ = run([src])
        self.assertEqual(out[0]["geometry"], src["geometry"])

    def test_anno_elevation_goes_to_contour_and_name_kept(self):
        out, _, _ = run([ft("Anno", 7103, "Point", vt_text="17.7")])
        p = out[0]["properties"]
        self.assertEqual((p["plane"], p["class"], p["name"]), ("contour", "elevation-value", "17.7"))

    def test_pattern_and_explicit_are_counted_apart(self):
        # 2701 is taken by the pattern row RdCL,27*; 7351 is named in Cntr.
        out, _, rep = run([ft("RdCL", 2701), ft("Cntr", 7351)])
        self.assertEqual((rep["features_mapped_explicit"], rep["features_mapped_by_pattern"]), (1, 1))
        self.assertEqual(rep["codes_absorbed_by_pattern"], 1)
        self.assertEqual(rep["absorbed_detail"][0]["code"], 2701)
        self.assertEqual(rep["features_in"], rep["features_out"] + rep["features_unmapped"])

    def test_styles_use_only_allowed_feature_properties(self):
        allowed = {"plane", "class", "rank", "level", "state", "name"}
        def gets(x, found):
            if isinstance(x, list):
                if len(x) == 2 and x[0] == "get" and isinstance(x[1], str): found.add(x[1])
                for y in x: gets(y, found)
            elif isinstance(x, dict):
                for y in x.values(): gets(y, found)
            return found
        for name in ("nightsky", "starlight"):
            style = json.load(open(os.path.join(ROOT, f"styles/yozora-{name}.json"), encoding="utf-8"))
            layers = style.pop("layers")
            self.assertEqual(gets(style, set()) - allowed, set(), name)
            for layer in layers:
                layer_allowed = allowed | {"src_dataset"} if layer["id"] == "5-road-component" else allowed
                self.assertEqual(gets(layer, set()) - layer_allowed, set(), (name, layer["id"]))
                self.assertNotIn("source-layer", layer, layer["id"])

    def test_no_row_mixes_explicit_and_pattern_codes(self):
        for m in ("bvmap", "overture", "etak"):
            for r in csv.DictReader(open(os.path.join(ROOT, f"mappings/{m}.csv"), encoding="utf-8")):
                kinds = {t.endswith("*") for t in r["codes"].split()}
                self.assertEqual(len(kinds), 1, r)

    def test_every_row_names_a_known_plane(self):
        planes = {"zone", "contour", "stream", "boundary", "transport", "building",
                  "works", "zone-outline", "label"}
        for m in ("bvmap", "overture", "etak"):
            for r in csv.DictReader(open(os.path.join(ROOT, f"mappings/{m}.csv"), encoding="utf-8")):
                self.assertIn(r["plane"], planes, r)

    def test_etak_rules(self):
        line = {"type": "LineString", "coordinates": [[0, 0], [1, 1]]}
        def ft(layer, **p):
            return {"type": "Feature", "geometry": line, "properties": dict(_layer=layer, **p)}
        src = [ft("e_501_tee_j", tyyp=50, tahtsus=997, a_tasand=1, l_tasand=1, nimetus="Pikk"),
               ft("e_501_tee_j", tyyp=50, tahtsus=10, a_tasand=-1, l_tasand=0),
               ft("e_501_tee_j", tyyp=70, tahtsus=997, a_tasand=0, l_tasand=0),
               ft("e_999_new_j", tyyp=1)]
        with tempfile.TemporaryDirectory() as d:
            sp = os.path.join(d, "s.geojsonl")
            open(sp, "w").write("\n".join(json.dumps(x) for x in src) + "\n")
            subprocess.run([sys.executable, os.path.join(ROOT, "tools/transcode.py"), sp,
                            os.path.join(ROOT, "mappings/etak.csv"), d, "etak"], check=True, capture_output=True)
            out = [json.loads(l)["properties"] for l in open(os.path.join(d, "yozora.geojsonl"))]
            rep = json.load(open(os.path.join(d, "report.json")))
        self.assertEqual((out[0]["rank"], out[0]["state"], out[0]["level"], out[0]["name"]), (0.4, "bridge", 1, "Pikk"))
        self.assertEqual((out[1]["rank"], out[1]["state"]), (0.9, "surface"))  # ends on different levels
        self.assertEqual(out[2]["rank"], 0.1)
        self.assertEqual((rep["features_out"], rep["features_unmapped"]), (3, 1))

    def test_overture_rules(self):
        def ft(type_, geom, **p):
            return {"type": "Feature", "geometry": geom, "properties": dict(type=type_, **p)}
        line = {"type": "LineString", "coordinates": [[0, 0], [1, 1]]}
        pt = {"type": "Point", "coordinates": [0, 0]}
        src = [
            ft("segment", line, subtype="road", **{"class": "trunk"}, level_rules=[{"value": 1, "between": [0, 1]}],
               road_flags=[{"values": ["is_bridge"], "between": None}]),
            ft("segment", line, subtype="road", **{"class": "footway"},
               road_flags=[{"values": ["is_tunnel"], "between": [0.2, 0.4]}]),
            ft("place", pt, basic_category="hospital", confidence=0.8, names={"primary": "X"}),
            ft("connector", pt),
        ]
        with tempfile.TemporaryDirectory() as d:
            sp = os.path.join(d, "s.geojsonl")
            open(sp, "w").write("\n".join(json.dumps(x) for x in src) + "\n")
            subprocess.run([sys.executable, os.path.join(ROOT, "tools/transcode.py"), sp,
                            os.path.join(ROOT, "mappings/overture.csv"), d, "overture"],
                           check=True, capture_output=True)
            out = [json.loads(l)["properties"] for l in open(os.path.join(d, "yozora.geojsonl"))]
            rep = json.load(open(os.path.join(d, "report.json")))
        self.assertEqual((out[0]["plane"], out[0]["rank"], out[0]["state"], out[0]["level"]), ("transport", 0.9, "bridge", 1))
        self.assertEqual(out[1]["state"], "surface")  # a flag on part of a line is not read as the whole line
        self.assertEqual((out[2]["plane"], out[2]["rank"], out[2]["name"]), ("label", 0.8, "X"))
        self.assertEqual((rep["features_in"], rep["features_out"], rep["features_unmapped"]), (4, 3, 1))
    def test_source_attribute_layer_does_not_replace_the_source_layer(self):
        src = {"type": "Feature", "geometry": {"type": "LineString", "coordinates": [[0, 0], [1, 1]]},
               "properties": {"_layer": "transportation_name", "_tile": "14/0/0", "class": "primary",
                              "name": "X", "layer": 1}}
        with tempfile.TemporaryDirectory() as d:
            sp = os.path.join(d, "s.geojsonl")
            open(sp, "w").write(json.dumps(src) + "\n")
            subprocess.run([sys.executable, os.path.join(ROOT, "tools/transcode.py"), sp,
                            os.path.join(ROOT, "mappings/openmaptiles.csv"), d, "openmaptiles"],
                           check=True, capture_output=True)
            out = [json.loads(l)["properties"] for l in open(os.path.join(d, "yozora.geojsonl"))]
        self.assertEqual((out[0]["src_layer"], out[0]["src_attr_layer"]), ("transportation_name", 1))

if __name__ == "__main__":
    unittest.main()
