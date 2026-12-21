import unittest

try:
    from shapely.geometry import box
    from shapely.prepared import prep
except ImportError:
    prep = None

if prep:
    from tools.clip_topography import clip


@unittest.skipUnless(prep, "Shapely is needed to clip geometries")
class ClipTopographyTest(unittest.TestCase):
    def test_polygon_touching_boundary_does_not_become_a_line(self):
        mask = box(0, 0, 1, 1)
        self.assertIsNone(clip(box(1, 0, 2, 1), mask, prep(mask))[0])

    def test_polygon_crossing_boundary_keeps_only_its_intersection(self):
        mask = box(0, 0, 1, 1)
        geom, repaired, clipped = clip(box(0.5, 0.5, 2, 2), mask, prep(mask))
        self.assertEqual(geom.area, 0.25)
        self.assertFalse(repaired)
        self.assertTrue(clipped)
