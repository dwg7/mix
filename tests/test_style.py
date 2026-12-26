import json
import pathlib
import subprocess
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
NAMES = ("nightsky", "starlight")


def layers(path):
    return [layer["id"] for layer in json.loads(path.read_text(encoding="utf-8"))["layers"]]


class LabelSymbolStyle(unittest.TestCase):
    def test_symbol_is_drawn_below_the_text_layers_in_both_styles(self):
        for name in NAMES:
            ids = layers(ROOT / "styles" / f"yozora-{name}.json")
            self.assertIn("9-label-symbol", ids)
            for text in ("9-label-symbol-text", "9-label-text", "9-label-road-number"):
                self.assertLess(ids.index("9-label-symbol"), ids.index(text), name)

    def test_symbol_layer_filters_label_symbol_points(self):
        for name in NAMES:
            style = json.loads((ROOT / "styles" / f"yozora-{name}.json").read_text(encoding="utf-8"))
            layer = next(l for l in style["layers"] if l["id"] == "9-label-symbol")
            self.assertEqual(layer["type"], "circle")
            text = json.dumps(layer["filter"])
            self.assertIn('"label"', text)
            self.assertIn('"symbol"', text)
            self.assertNotIn("symbol-text", text)

    def test_committed_styles_equal_the_generator_output(self):
        with tempfile.TemporaryDirectory() as out:
            subprocess.run([sys.executable, str(ROOT / "tools" / "make_style.py"), out], check=True)
            for name in NAMES:
                generated = (pathlib.Path(out) / f"yozora-{name}.json").read_text(encoding="utf-8")
                self.assertEqual(generated, (ROOT / "styles" / f"yozora-{name}.json").read_text(encoding="utf-8"), name)
                self.assertEqual(generated, (ROOT / "docs" / "styles" / f"yozora-{name}.json").read_text(encoding="utf-8"), name)


class BuildingStyle(unittest.TestCase):
    def test_buildings_are_fill_only_at_all_levels(self):
        for name in NAMES:
            style = json.loads((ROOT / "styles" / f"yozora-{name}.json").read_text(encoding="utf-8"))
            buildings = [layer for layer in style["layers"]
                         if ["==", ["get", "plane"], "building"] in layer.get("filter", [])]
            self.assertEqual([(layer["id"], layer["type"]) for layer in buildings],
                             [(f"6-building-fill-L{level}", "fill") for level in range(3)], name)
            for layer in buildings:
                self.assertNotIn("fill-outline-color", layer["paint"], name)


def evaluate(expr, props, geometry):
    """The small subset of MapLibre expressions used by the tested filters."""
    if not isinstance(expr, list):
        return expr
    op, args = expr[0], expr[1:]
    if op == "get":
        return props.get(args[0])
    if op == "geometry-type":
        return geometry
    if op == "coalesce":
        return next((v for v in (evaluate(a, props, geometry) for a in args) if v is not None), None)
    if op == "all":
        return all(evaluate(a, props, geometry) for a in args)
    left, right = (evaluate(a, props, geometry) for a in args)
    if op == "==":
        return left == right
    if op == "!=":
        return left != right
    if left is None or right is None:  # MapLibre reports an error and the filter is false
        return False
    return {">=": left >= right, "<": left < right}[op]


class RoadComponentStyle(unittest.TestCase):
    def test_only_etak_road_component_outlines_are_excluded(self):
        props = {"plane": "transport", "class": "road-component"}
        cases = [({}, True), ({"src_dataset": None}, True), ({"src_dataset": "etak"}, False),
                 ({"src_dataset": "bvmap"}, True), ({"src_dataset": "overture"}, True),
                 ({"src_dataset": "finland-mtk"}, True)]
        for name in NAMES:
            style = json.loads((ROOT / "styles" / f"yozora-{name}.json").read_text(encoding="utf-8"))
            layer = next(l for l in style["layers"] if l["id"] == "5-road-component")
            self.assertEqual(layer["minzoom"], 17, name)
            for source, expected in cases:
                self.assertEqual(evaluate(layer["filter"], props | source, "Polygon"), expected, (name, source))


class LabelTextStyle(unittest.TestCase):
    def test_point_names_are_drawn_with_or_without_rank(self):
        cases = [({}, ["9-label-text"]), ({"rank": 0.5}, ["9-label-text"]), ({"rank": 0.05}, ["9-label-address"])]
        for name in NAMES:
            style = json.loads((ROOT / "styles" / f"yozora-{name}.json").read_text(encoding="utf-8"))
            text = [l for l in style["layers"] if l["id"] in ("9-label-text", "9-label-address")]
            for extra, expected in cases:
                props = {"plane": "label", "class": "text", "name": "x", **extra}
                matched = [l["id"] for l in text if evaluate(l["filter"], props, "Point")]
                self.assertEqual(matched, expected, (name, extra))


if __name__ == "__main__":
    unittest.main()
