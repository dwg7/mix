import unittest

from shapely.geometry import box, mapping, shape

from tools.bvmap_building_seams import EXTENT, merge_buildings, tile_bounds, to_grid, to_lonlat


def feature(geometry, **properties):
    return {"type": "Feature", "geometry": mapping(to_lonlat(geometry)),
            "properties": properties}


class BuildingSeamsTest(unittest.TestCase):
    def setUp(self):
        self.north = (16, 58500, 24066)
        self.south = (16, 58500, 24067)
        x = self.north[1] * EXTENT + 100
        y = self.south[2] * EXTENT
        self.full = box(x, y - 120, x + 80, y + 120)
        self.upper = box(x, y - 120, x + 80, y)
        self.lower = box(x, y, x + 80, y + 120)
        self.parents = [self.building(self.full, (15, 29250, 12033))]

    def building(self, geometry, tile):
        return feature(geometry, _layer="BldA", _tile="/".join(map(str, tile)),
                       vt_code=3101, vt_lvorder=0)

    def clipped_pair(self):
        return [
            self.building(self.full.intersection(tile_bounds(tile, 80)), tile)
            for tile in (self.north, self.south)
        ]

    def test_join_one_corroborated_building(self):
        output, evidence = merge_buildings(
            self.clipped_pair(), self.parents, [feature(self.full, gml_id="one")]
        )
        self.assertEqual(len(output), 1)
        self.assertTrue(to_grid(shape(output[0]["geometry"]), 1).equals(self.full))
        self.assertEqual(evidence["pairs"][0]["plateau_id"], "one")
        self.assertGreater(evidence["pairs"][0]["interior_boundary_grid_units"], 0)

    def test_join_with_source_geometry_alone(self):
        output, evidence = merge_buildings(self.clipped_pair())
        self.assertEqual(len(output), 1)
        self.assertTrue(to_grid(shape(output[0]["geometry"]), 1).equals(self.full))
        self.assertIsNone(evidence["pairs"][0]["plateau_id"])

    def test_touching_buildings_with_same_code_stay_separate(self):
        source = [self.building(self.upper, self.north), self.building(self.lower, self.south)]
        output, evidence = merge_buildings(
            source, self.parents, [feature(self.upper, gml_id="one"),
                                   feature(self.lower, gml_id="two")]
        )
        self.assertEqual(output, source)
        self.assertEqual(evidence["counts"]["touch_only"], 1)
        self.assertEqual(evidence["pairs"], [])
        output, evidence = merge_buildings(source)
        self.assertEqual(output, source)
        self.assertEqual(evidence["counts"]["touch_only"], 1)

    def test_separate_reference_buildings_veto_a_join(self):
        source = self.clipped_pair()
        output, evidence = merge_buildings(
            source, self.parents, [feature(self.upper, gml_id="one"),
                                   feature(self.lower, gml_id="two")]
        )
        self.assertEqual(output, source)
        self.assertEqual(evidence["counts"]["no_unique_plateau_match"], 1)
        self.assertEqual(evidence["pairs"], [])
