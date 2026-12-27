import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
import io

from tools.etak_extract import features

try:
    import shapely
except ImportError:
    shapely = None

if shapely:
    from shapely.geometry import box, mapping, shape
    from tools import add_land

ROOT = Path(__file__).resolve().parent.parent


class EtakExtractTest(unittest.TestCase):
    def test_a_box_over_the_limit_is_asked_for_in_quarters(self):
        points = {f"e.{i}": (i / 10, i / 10) for i in range(10)}
        limit = 4
        asked = []

        def fetch(params):
            w, s, e, n = map(float, params["bbox"].split(",")[:4])
            asked.append((w, s, e, n))
            hits = [{"id": k} for k, (x, y) in points.items() if w <= x <= e and s <= y <= n]
            return json.dumps({"features": hits[:limit], "totalFeatures": len(hits)}).encode()

        found = features("e_501_tee_j", 0, 0, 1, 1, fetch)
        self.assertEqual(set(found), set(points))
        self.assertGreater(len(asked), 1)


class LightTest(unittest.TestCase):
    def test_only_what_the_styles_read_is_kept(self):
        code = ("import {light} from './tools/bake_town.mjs';"
                "console.log(JSON.stringify(light({plane: 'label', class: 'text', level: 0, name: 'Viru', src_code: 10})))")
        out = subprocess.check_output(["node", "--input-type=module", "-e", code], cwd=ROOT)
        self.assertEqual(json.loads(out), {"plane": "label", "class": "text", "level": 0, "name": "Viru"})

    def test_every_attribute_of_the_styles_is_kept(self):
        def read(node):
            if isinstance(node, list):
                if len(node) == 2 and node[0] == "get":
                    yield node[1]
                for item in node:
                    yield from read(item)
            elif isinstance(node, dict):
                for item in node.values():
                    yield from read(item)

        used = {key for path in (ROOT / "styles").glob("*.json") for key in read(json.loads(path.read_text()))}
        code = "import {KEEP} from './tools/bake_town.mjs'; console.log(JSON.stringify(KEEP))"
        kept = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", code], cwd=ROOT))
        self.assertLessEqual(used, set(kept))


@unittest.skipUnless(shapely, "Shapely is needed for the land area")
class AddLandTest(unittest.TestCase):
    def run_main(self, *areas):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory, "in.geojsonl")
            path.write_text("".join(json.dumps({
                "type": "Feature", "geometry": mapping(area),
                "properties": {"plane": "zone", "class": "water", "src_dataset": "finland-mtk", "src_layer": layer, "src_code": code}
            }) + "\n" for area, layer, code in areas))
            out = io.StringIO()
            with redirect_stdout(out), redirect_stderr(io.StringIO()):
                add_land.main(path, "m_p=36211", "0,0,1,1")
        return [json.loads(line) for line in out.getvalue().splitlines()]

    def test_land_and_sea_fill_the_box_and_lakes_stay_on_land(self):
        sea, lake = box(-1, -1, 0.5, 2), box(0.7, 0.7, 0.8, 0.8)
        out = self.run_main((sea, "m_p", 36211), (lake, "m_p", 36200))
        self.assertEqual(len(out), 3)
        ground = shape(out[-1]["geometry"])
        self.assertEqual(out[-1]["properties"]["src_layer"], "mix-land")
        self.assertEqual(ground.intersection(sea).area, 0)
        self.assertTrue(ground.covers(lake))
        self.assertTrue(ground.union(sea).buffer(1e-9).covers(box(0, 0, 1, 1)))

    def test_only_sea_adds_nothing(self):
        self.assertEqual(len(self.run_main((box(-1, -1, 2, 2), "m_p", 36211))), 1)


if __name__ == "__main__":
    unittest.main()
