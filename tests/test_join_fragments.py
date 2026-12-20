import pathlib
import sys
import unittest

from shapely.geometry import box

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from join_fragments import join_fragments  # noqa: E402

A, B = (14, 0, 0), (14, 1, 0)


class Join(unittest.TestCase):
    def test_pieces_across_a_tile_edge_become_one(self):
        out = join_fragments([(A, "h", box(90, 10, 100, 20)), (B, "h", box(100, 10, 110, 20))])
        self.assertEqual(len(out), 1)
        self.assertEqual(out[0][2], 2)
        self.assertAlmostEqual(out[0][1].area, 200)

    def test_a_chain_over_four_tiles(self):
        c, d = (14, 0, 1), (14, 1, 1)
        out = join_fragments([(A, "h", box(95, 95, 100, 100)), (B, "h", box(100, 95, 105, 100)),
                              (c, "h", box(95, 100, 100, 105)), (d, "h", box(100, 100, 105, 105))])
        self.assertEqual([o[2] for o in out], [4])
        self.assertAlmostEqual(out[0][1].area, 100)

    def test_other_attributes_stay_apart(self):
        out = join_fragments([(A, "h5", box(90, 10, 100, 20)), (B, "h9", box(100, 10, 110, 20))])
        self.assertEqual(len(out), 2)

    def test_a_shared_corner_is_not_an_edge(self):
        out = join_fragments([(A, "h", box(90, 10, 100, 20)), (B, "h", box(100, 20, 110, 30))])
        self.assertEqual(len(out), 2)

    def test_same_tile_pieces_stay_apart(self):
        out = join_fragments([(A, "h", box(10, 10, 20, 20)), (A, "h", box(20, 10, 30, 20))])
        self.assertEqual(len(out), 2)

    def test_a_far_piece_stays_alone(self):
        out = join_fragments([(A, "h", box(90, 10, 100, 20)), (B, "h", box(300, 10, 310, 20))])
        self.assertEqual(len(out), 2)


if __name__ == "__main__":
    unittest.main()
