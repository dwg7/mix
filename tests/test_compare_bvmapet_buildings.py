import unittest

from shapely.geometry import shape

from tools.compare_bvmapet_buildings import source_feature


class BvmapetSourceTest(unittest.TestCase):
    def test_polygon_shells_and_hole_survive_the_bridge(self):
        geometry = {"type": "polygon", "coords": [
            [[0, 0], [4, 0], [4, 4], [0, 4]],
            [[1, 1], [1, 3], [3, 3], [3, 1]],
            [[6, 0], [7, 0], [7, 1], [6, 1]],
        ]}
        feature = source_feature("BldA", {"geom": geometry, "id": 42,
                                         "props": {"vt_code": 3101}})
        polygon = shape(feature["geometry"])
        self.assertEqual(polygon.geom_type, "MultiPolygon")
        self.assertTrue(polygon.is_valid)
        self.assertEqual(polygon.area, 13)
        self.assertEqual(feature["properties"], {"_layer": "BldA", "vt_code": 3101, "id": 42})

    def test_line_and_point_coordinates_survive_the_bridge(self):
        cases = [
            ("line", [[[1, 2], [3, 4]]], "LineString", [[1, 2], [3, 4]]),
            ("point", [[[1, 2]]], "Point", [1, 2]),
            ("point", [[[1, 2]], [[3, 4]]], "MultiPoint", [[1, 2], [3, 4]]),
        ]
        for kind, parts, output_type, coordinates in cases:
            with self.subTest(kind=kind, output_type=output_type):
                feature = source_feature("layer", {"geom": {"type": kind, "coords": parts},
                                                   "props": {}})
                self.assertEqual(feature["geometry"], {"type": output_type, "coordinates": coordinates})
