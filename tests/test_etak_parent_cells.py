import io
import json
from pathlib import Path
import tempfile
import unittest

try:
    import shapely
except ImportError:
    shapely = None

if shapely:
    from tools.check_parent_crossings import audit
    from tools.partition_etak_input import route


def input_road():
    feature = {
        "type": "Feature",
        "properties": {"plane": "transport", "src_layer": "e_501_tee_j", "src_etak_id": 41},
        "geometry": {"type": "LineString", "coordinates": [[0.9, 0.5], [1.1, 0.5]]},
    }
    return io.StringIO(json.dumps(feature) + "\n")


@unittest.skipUnless(shapely, "Shapely is needed for ETAK geometry")
class ParentCellsTest(unittest.TestCase):
    def setUp(self):
        self.plan = {
            "bounds": [0, 0, 2, 1],
            "jobs": [
                {"id": 1, "ix": 0, "iy": 0, "envelope": [0, 0, 1, 1],
                 "outline": [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]},
                {"id": 2, "ix": 1, "iy": 0, "envelope": [1, 0, 2, 1],
                 "outline": [[1, 0], [2, 0], [2, 1], [1, 1], [1, 0]]},
            ],
        }

    def test_a_crossing_feature_reaches_both_jobs_whole(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory)
            self.assertEqual(route(self.plan, input_road(), output), {"control": 1, "1": 1, "2": 1})
            control = (output / "control.geojson").read_text()
            self.assertEqual((output / "1.geojson").read_text(), control)
            self.assertEqual((output / "2.geojson").read_text(), control)
            coords = json.loads(control)["features"][0]["geometry"]["coordinates"]
            self.assertEqual([point[0] for point in coords], [0.9, 1.1])

    def test_the_audit_detects_a_missing_side(self):
        result = audit(self.plan, input_road(), {"1": ["e_501_tee_j/41"], "2": []})
        self.assertEqual(result["crossings"]["roads"], 1)
        self.assertEqual(result["missing"], [{"feature": "e_501_tee_j/41", "parent": "2"}])
