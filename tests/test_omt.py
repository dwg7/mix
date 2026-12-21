import math
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from authalic_bake_input import authalic, convert, encode_properties, touches  # noqa: E402
from transcode import level_of, rank_of  # noqa: E402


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


class OpenMapTilesRules(unittest.TestCase):
    def test_place_rank_follows_the_class(self):
        ranks = [rank_of("omt-place", {"class": c}) for c in ("country", "city", "village", "hamlet")]
        self.assertEqual(ranks, sorted(ranks, reverse=True))
        self.assertEqual(rank_of("omt-place", {"class": "unheard-of"}), 0.4)

    def test_boundary_rank_follows_admin_level(self):
        self.assertEqual(rank_of("omt-boundary", {"admin_level": 2}), 1.0)
        self.assertLess(rank_of("omt-boundary", {"admin_level": 8}), rank_of("omt-boundary", {"admin_level": 4}))
        self.assertEqual(rank_of("omt-boundary", {}), 0.3)

    def test_layer_gives_level_but_not_below_zero(self):
        self.assertEqual(level_of("omt-layer", {"layer": 2}), 2)
        self.assertEqual(level_of("omt-layer", {"layer": -1}), 0)
        self.assertEqual(level_of("omt-layer", {}), 0)


class Touches(unittest.TestCase):
    def test_box_with_margin(self):
        line = [[24.0, 59.0], [24.2, 59.1]]
        self.assertTrue(touches(line, (24.1, 59.05, 25.0, 60.0)))
        self.assertFalse(touches(line, (24.5, 59.05, 25.0, 60.0)))
        self.assertTrue(touches([[[[24.0, 59.0], [24.1, 59.0], [24.1, 59.1], [24.0, 59.0]]]], (24.05, 59.05, 25, 60)))


if __name__ == "__main__":
    unittest.main()
