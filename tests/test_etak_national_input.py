import io
import json
from pathlib import Path
import tempfile
import unittest

from shapely.geometry import MultiPolygon, box, mapping
from shapely.ops import unary_union

from tools.etak_national_input import land_pieces, main


class NationalEtakInput(unittest.TestCase):
    def test_land_pieces_keep_hole_and_island(self):
        mainland = box(0, 0, 110, 170).difference(box(32, 34, 75, 89))
        mask = MultiPolygon([mainland, box(125, 135, 150, 175)])
        pieces = list(land_pieces(mask, size=40))
        self.assertGreater(len(pieces), 2)
        self.assertTrue(unary_union(pieces).equals(mask))
        self.assertEqual(sum(piece.area for piece in pieces), mask.area)

    def test_keeps_display_fields_and_adds_land(self):
        feature = {
            "type": "Feature",
            "geometry": {"type": "Point", "coordinates": [25, 59]},
            "properties": {
                "plane": "label", "class": "text", "rank": 0.7, "name": "Pärnu",
                "src_dataset": "etak", "src_id": "42",
            },
        }
        mask = {
            "type": "FeatureCollection",
            "crs": {"properties": {"name": "urn:ogc:def:crs:EPSG::3301"}},
            "features": [{"geometry": mapping(box(500000, 6500000, 500100, 6500100))}],
        }
        with tempfile.TemporaryDirectory() as directory:
            source, boundary = Path(directory) / "source.jsonl", Path(directory) / "mask.json"
            source.write_text(json.dumps(feature) + "\n")
            boundary.write_text(json.dumps(mask))
            out = io.StringIO()
            stats = main(source, boundary, out)
        land, label = map(json.loads, out.getvalue().splitlines())
        self.assertEqual(stats["mask_parts"], 1)
        self.assertEqual(land["properties"], {"plane": "zone", "layer": "zone", "class": "land", "level": 0})
        self.assertEqual(label["geometry"], feature["geometry"])
        self.assertEqual(label["properties"], {
            "plane": "label", "layer": "label", "class": "text", "rank": 0.7, "name": "Pärnu",
        })
