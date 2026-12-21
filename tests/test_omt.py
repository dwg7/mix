import math
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from authalic_bake_input import authalic, convert, encode_properties  # noqa: E402


class Authalic(unittest.TestCase):
    def test_matches_the_recorded_shift(self):
        for lat, shift in ((0, 0.0), (32.7, 0.11656), (45.1, 0.1283), (59.44, 0.11244), (90, 0.0)):
            self.assertAlmostEqual(lat - authalic(lat), shift, places=4)

    def test_keeps_longitude_and_nesting(self):
        out = convert([[[24.0, 59.0], [25.0, 60.0]]])
        self.assertEqual([p[0] for p in out[0]], [24.0, 25.0])
        self.assertLess(out[0][0][1], 59.0)


class BakeInput(unittest.TestCase):
    def test_properties_are_fit_for_the_baker(self):
        out = encode_properties({"a": None, "b": [1, 2], "c": 2**60, "d": "x", "_orders": [14]})
        self.assertEqual(out, {"b": "[1,2]", "c": str(2**60), "d": "x", "_orders": [14]})


if __name__ == "__main__":
    unittest.main()
