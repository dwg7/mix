"""Check the Finland MTK grade and sea-edge rules."""
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from shapely.geometry import LineString, box, mapping, shape

from tools import mtk_extract, transcode


class MTKMappingTest(unittest.TestCase):
    def test_vertical_relation_and_unknown_value(self):
        cases = {
            0: (0, "surface"), 1: (1, "bridge"), 5: (5, "bridge"),
            -1: (0, "tunnel"), -3: (0, "tunnel"), -11: (0, "tunnel"),
            None: (0, None), 99: (0, None),
        }
        for relation, expected in cases.items():
            with self.subTest(relation=relation):
                props = {"VERSUH": relation}
                self.assertEqual((
                    transcode.level_of("mtk-vertical", props),
                    transcode.state_of("mtk-vertical", props),
                ), expected)

    def test_sea_edge_requires_a_shared_line(self):
        sea = box(0, 0, 10, 10)
        edge = LineString([(0, 0), (10, 0), (15, 0)])
        shore, remainder = mtk_extract.split_sea_edge(edge, sea.boundary)
        self.assertTrue(shore.equals(LineString([(0, 0), (10, 0)])))
        self.assertTrue(remainder.equals(LineString([(10, 0), (15, 0)])))

        inland = LineString([(0, 0), (-10, -10)])
        shore, remainder = mtk_extract.split_sea_edge(inland, sea.boundary)
        self.assertEqual(mtk_extract.parts_of_type(shore, "LineString"), [])
        self.assertTrue(remainder.equals(inland))

    def test_extract_keeps_inland_edges_and_skips_water_dividers(self):
        west, south = 385400, 6671900
        sea = box(west, south, west + 50, south + 50)
        line = LineString([(west, south), (west + 60, south)])
        edges = [self.feature(line, 30100), self.feature(line, 30900)]
        with tempfile.TemporaryDirectory() as temp:
            directory = Path(temp)
            (directory / "m_L4133L_p.shp").touch()
            (directory / "m_L4133L_v.shp").touch()
            with patch.object(mtk_extract, "layer_features",
                              side_effect=[[self.feature(sea, 36211)], edges]):
                features = list(mtk_extract.extract(directory, (24.93, 60.16, 24.94, 60.18)))
        by_class = {(f["properties"]["_layer"], f["properties"]["LUOKKA"]): f for f in features}
        self.assertEqual(set(by_class), {
            ("m_p", 36211), ("m_sea_edge", 30100), ("m_v", 30100), ("m_v", 30900),
        })
        coast = by_class["m_sea_edge", 30100]
        self.assertEqual(coast["properties"]["mtk_layer"], "m_L4133L_v")
        self.assertLess(shape(coast["geometry"]).length, shape(by_class["m_v", 30900]["geometry"]).length)

    @staticmethod
    def feature(geometry, code):
        return {"geometry": mapping(geometry), "properties": {"LUOKKA": code}}
