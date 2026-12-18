import json
import unittest

from tools.bake_prep import clip, parse_thin, prepare, thin


class BakePrepTest(unittest.TestCase):
    def test_properties_for_mvt(self):
        feature = {
            "type": "Feature",
            "geometry": {"type": "Point", "coordinates": [24.746, 59.4395]},
            "properties": {
                "plane": "label",
                "name": "Tallinn",
                "rank": None,
                "src_flags": {"open": True},
                "src_id": 2**53 + 1,
                "level": 0,
                "_orders": [13, 14],
            },
        }
        result = prepare(feature)
        self.assertEqual(result["geometry"], feature["geometry"])
        self.assertEqual(result["properties"]["layer"], "label")
        self.assertEqual(result["properties"]["plane"], "label")
        self.assertEqual(result["properties"]["_orders"], [13, 14])
        self.assertEqual(result["properties"]["level"], 0)
        self.assertEqual(result["properties"]["src_id"], str(2**53 + 1))
        self.assertEqual(json.loads(result["properties"]["src_flags"]), {"open": True})
        self.assertNotIn("rank", result["properties"])
        self.assertIn("rank", feature["properties"])

    def test_unsupported_geometry_is_an_error(self):
        with self.assertRaisesRegex(ValueError, "supported geometry"):
            prepare({
                "type": "Feature",
                "geometry": {"type": "GeometryCollection", "geometries": []},
                "properties": {"plane": "zone"},
            })
