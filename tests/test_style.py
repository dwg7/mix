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


if __name__ == "__main__":
    unittest.main()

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
