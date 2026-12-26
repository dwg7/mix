import csv
import io
import json
from pathlib import Path
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout

from tools.transcode import code_match, rank_of

try:
    import shapely
except ImportError:
    shapely = None

if shapely:
    from tools import street_names

ROOT = Path(__file__).resolve().parent.parent


class AnnoTest(unittest.TestCase):
    def test_kinds_of_names(self):
        rows = [r for r in csv.DictReader((ROOT / "mappings/bvmap.csv").open(encoding="utf-8")) if r["layer"] == "Anno"]
        for code, plane, cls, rank in ((110, "label", "text", 1.0), (422, "label", "text", 0.8), (800, "label", "text", 0.5),
                                       (887, "label", "text", 0.3), (2901, "label", "road-number", 0.3),
                                       (7201, "contour", "elevation-value", None), (7701, "contour", "elevation-value", None)):
            found = [r for r in rows if code_match(r["codes"], code)]
            self.assertEqual(len(found), 1, code)
            self.assertEqual((found[0]["plane"], found[0]["class"], rank_of(found[0]["rank"], {})), (plane, cls, rank))


@unittest.skipUnless(shapely, "Shapely is needed for the street names")
class StreetNamesTest(unittest.TestCase):
    def run_main(self, *roads):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory, "in.geojsonl")
            path.write_text("".join(json.dumps({
                "type": "Feature", "geometry": {"type": "LineString", "coordinates": line},
                "properties": {"plane": "transport", "class": "road", "rank": rank, "name": "x", "src_ads_nimetus": name}
            }) + "\n" for name, rank, line in roads))
            out = io.StringIO()
            with redirect_stdout(out), redirect_stderr(io.StringIO()):
                street_names.main(path, "0,0,10,1")
        return [json.loads(line) for line in out.getvalue().splitlines()][len(roads):]

    def test_pieces_become_one_point_in_the_middle(self):
        out = self.run_main(("Viru tänav", 0.4, [[0, 0.5], [2, 0.5]]), ("Viru tänav", 0.9, [[2, 0.5], [6, 0.5]]),
                            (None, 0.4, [[0, 0], [1, 1]]))
        self.assertEqual(len(out), 1)
        self.assertAlmostEqual(out[0]["geometry"]["coordinates"][0], 3)
        self.assertEqual((out[0]["properties"]["name"], out[0]["properties"]["rank"]), ("Viru tänav", 0.56))

    def test_only_the_part_inside_the_box_counts(self):
        out = self.run_main(("Narva maantee", 0.9, [[8, 0.5], [20, 0.5]]), ("Far tee", 0.9, [[30, 0.5], [40, 0.5]]))
        self.assertEqual(len(out), 1)
        self.assertAlmostEqual(out[0]["geometry"]["coordinates"][0], 9)


if __name__ == "__main__":
    unittest.main()
