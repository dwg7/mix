"""Keep the draft class list aligned with the mapping tables and styles."""
import csv
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def schema_classes():
    text = (ROOT / "schema/yozora.md").read_text()
    section = text.split("## Classes in v1\n", 1)[1].split("\n## ", 1)[0]
    active, unused = [], []
    for plane, used_cell, unused_cell in re.findall(r"^\| `([\w-]+)` \|([^|]*)\|([^|]*)\|$", section, re.M):
        active.extend((plane, cls) for cls in re.findall(r"`([\w-]+)`", used_cell))
        unused.extend((plane, cls) for cls in re.findall(r"`([\w-]+)`", unused_cell))
    return active, unused


def mapping_classes():
    result = set()
    for path in sorted((ROOT / "mappings").glob("*.csv")):
        with path.open(newline="", encoding="utf-8") as source:
            result.update((row["plane"], row["class"]) for row in csv.DictReader(source))
    return result


def reads_class(expr):
    if not isinstance(expr, list):
        return False
    return expr == ["get", "class"] or any(reads_class(part) for part in expr)


def style_classes(style, mapped):
    """Read the selectors used by the yozora layers in the map page."""
    drawn = set()
    for layer in style["layers"]:
        if layer.get("source") != "yozora":
            continue
        root, plane_filter, *filters = layer["filter"]
        op, prop, plane = plane_filter
        if root != "all" or op != "==" or prop != ["get", "plane"] or not isinstance(plane, str):
            raise ValueError(f"{layer['id']}: expected a plane selector")
        # A filter with no class selector draws every mapped class on its plane.
        targets = [f for f in filters if reads_class(f)]
        if not targets:
            matches = {pair for pair in mapped if pair[0] == plane}
            if not matches:
                raise ValueError(f"{layer['id']}: unmapped plane {plane}")
            drawn.update(matches)
            continue
        if len(targets) != 1:
            raise ValueError(f"{layer['id']}: expected one class selector")
        op, prop, value = targets[0]
        if op != "==" or prop != ["get", "class"] or not isinstance(value, str):
            raise ValueError(f"{layer['id']}: expected a class equality selector")
        drawn.add((plane, value))
    return drawn


class ClassConsistencyTest(unittest.TestCase):
    def test_mapping_and_style_classes_match_the_draft_schema(self):
        active, unused = schema_classes()
        self.assertEqual(len(active + unused), len(set(active + unused)),
                         "a plane/class pair appears more than once in the schema")
        mapped = mapping_classes()
        self.assertSetEqual(mapped, set(active),
                            "every mapped class belongs in the active schema list")
        self.assertTrue(mapped)
        for path in sorted((ROOT / "styles").glob("yozora-*.json")):
            with self.subTest(style=path.name):
                drawn = style_classes(json.loads(path.read_text()), mapped)
                self.assertSetEqual(drawn, mapped,
                                    "every mapped class needs a style selector")
