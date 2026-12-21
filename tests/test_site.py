"""Checks for the static site in docs/ (no browser, no network)."""
import json
import re
import subprocess
import shutil
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"


class SiteTest(unittest.TestCase):
    def test_styles_are_copies_of_the_committed_styles(self):
        for name in ("yozora-nightsky.json", "yozora-starlight.json"):
            self.assertEqual((DOCS / "styles" / name).read_bytes(),
                             (ROOT / "styles" / name).read_bytes(), name)

    def test_places_are_complete(self):
        places = json.loads((DOCS / "places.json").read_text())["places"]
        ids = [p["id"] for p in places]
        self.assertEqual(len(ids), len(set(ids)))
        for p in places:
            for key in ("id", "name", "bundle", "geodeticBundle", "center", "zoom", "attribution"):
                self.assertTrue(p.get(key), (p.get("id"), key))
            self.assertEqual(len(p["center"]), 2)
            self.assertTrue(p["bundle"].endswith(".equat"))
            self.assertFalse(p["geodeticBundle"].endswith(".equat"))

    def test_top_page_links_to_known_places_and_images(self):
        html = (DOCS / "index.html").read_text()
        ids = {p["id"] for p in json.loads((DOCS / "places.json").read_text())["places"]}
        linked = set(re.findall(r'map\.html\?place=([a-z0-9-]+)', html))
        self.assertTrue(linked)
        self.assertLessEqual(linked, ids)
        self.assertEqual(ids, linked)  # every place has a card
        for src in re.findall(r'<img src="([^"]+)"', html):
            self.assertTrue((DOCS / src).is_file(), src)

    def test_base_map_is_configured_with_its_credit(self):
        base = json.loads((DOCS / "places.json").read_text())["base"]
        for key in ("name", "bundle", "seamZoom", "credit", "attribution"):
            self.assertTrue(base.get(key), key)
        self.assertTrue(base["bundle"].startswith("https://"))
        authalic_base = json.loads((DOCS / "places.json").read_text())["authalicBase"]
        self.assertIn(authalic_base["name"], (DOCS / "index.html").read_text())

    def test_tallinn_comparison_keeps_geodetic_order_15(self):
        html = (DOCS / "compare.html").read_text()
        self.assertIn("lat: 'geodetic'", html)
        self.assertIn("'-tallinn-compare-1/order15'", html)

    def test_authalic_base_has_a_separate_places_source(self):
        config = json.loads((DOCS / "places.json").read_text())
        base = config["authalicBase"]
        self.assertEqual(base["places"], base["bundle"] + "/places")
        self.assertEqual(base["seamZoom"], config["base"]["seamZoom"])
        self.assertEqual(base["earthMaxOrder"], 8)
        self.assertIn("OpenStreetMap contributors", base["attribution"])
        self.assertIn("opendatacommons.org/licenses/odbl", base["attribution"])

    def test_map_page_keeps_later_minzoom_and_refuses_other_cuts(self):
        html = (DOCS / "map.html").read_text()
        # Layers that start later than the seam (rail track, road edge) keep their own minzoom.
        self.assertIn("Math.max(layer.minzoom ?? 0, seam)", html)
        self.assertIn("assertCut(catalog, expectedCut,", html)
        self.assertIn("assertCut(catalog, expectedCut, label)", html)

    @unittest.skipUnless(shutil.which("node"), "node is needed to run the guard")
    def test_guard_requires_one_latitude_cut(self):
        html = (DOCS / "map.html").read_text()
        guard = re.search(r"    function assertCut\(.*?\n    }\n", html, re.S).group(0)
        cases = [
            ({}, True, False),
            ({"lat": "geodetic"}, True, False),
            ({"latitude": "geodetic"}, True, False),
            ({"lat": "authalic"}, False, True),
            ({"lat": "authalic", "healpix": {"cut": "authalic"}}, False, True),
            ({"latitude": "authalic"}, False, False),
            ({"lat": "geodetic", "latitude": "authalic"}, False, False),
            ({"lat": "authalic", "healpix": {"lat": "geodetic"}}, False, False),
            ({"lat": None}, False, False),
            ({"lat": "something-new"}, False, False),
            ({"lat": "authalic", "ellipsoid": "something-new"}, False, False),
        ]
        vendor = (DOCS / "vendor/equaltiles/index.js").as_uri()
        script = f"import {{latitudeOf}} from {json.dumps(vendor)};\n" + guard + """
const catalogs = JSON.parse(process.argv[1]);
const ok = (c, cut) => { try { assertCut(c, cut, 'x'); return true; } catch { return false; } };
console.log(JSON.stringify(catalogs.map(c => ['geodetic', 'authalic'].map(cut => ok(c, cut)))));"""
        out = subprocess.run(["node", "--input-type=module", "-e", script, json.dumps([c for c, *_ in cases])],
                             capture_output=True, text=True, check=True).stdout
        self.assertEqual(json.loads(out), [list(expected) for _, *expected in cases])

    @unittest.skipUnless(shutil.which("node"), "node is needed to run the tile planner")
    def test_reader_selects_only_published_orders(self):
        vendor = (DOCS / "vendor/equaltiles/index.js").as_uri()
        script = f"import {{EqualTilesArchive}} from {json.dumps(vendor)};\n" + """
const orders = async (minOrder, maxOrder, step) => {
  const a = new EqualTilesArchive('https://example.invalid', {
    index: {minOrder, maxOrder, levels: {step}, faces: [], lat: 'authalic'}
  });
  return Promise.all([12, 13, 14, 15, 16].map(async z => {
    const {order} = await a.plan(z, 2 ** (z - 1), 2 ** (z - 1));
    return order;
  }));
};
console.log(JSON.stringify([await orders(4, 12, 2), await orders(2, 10, 4), await orders(4, 12)]));"""
        out = subprocess.run(["node", "--input-type=module", "-e", script],
                             capture_output=True, text=True, check=True).stdout
        self.assertEqual(json.loads(out), [[8, 10, 10, 12, 12], [6, 10, 10, 10, 10], [9, 10, 11, 12, 12]])

    def test_style_layers_used_for_base_colours_exist(self):
        ids = {l["id"] for l in json.loads((DOCS / "styles/yozora-nightsky.json").read_text())["layers"]}
        html = (DOCS / "map.html").read_text()
        for layer_id in re.findall(r"paint\('([0-9a-z-]+)'", html):
            self.assertIn(layer_id, ids, layer_id)

    def test_vendored_reader_has_its_licence(self):
        self.assertTrue((DOCS / "vendor/equaltiles/index.js").is_file())
        self.assertIn("MIT", (DOCS / "vendor/equaltiles/LICENSE").read_text()[:20])


if __name__ == "__main__":
    unittest.main()
