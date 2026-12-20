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
            for key in ("id", "name", "bundle", "center", "zoom", "attribution"):
                self.assertTrue(p.get(key), (p.get("id"), key))
            self.assertEqual(len(p["center"]), 2)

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
        self.assertIn(base["name"], (DOCS / "index.html").read_text())

    def test_map_page_keeps_later_minzoom_and_refuses_other_cuts(self):
        html = (DOCS / "map.html").read_text()
        # Layers that start later than the seam (rail track, road edge) keep their own minzoom.
        self.assertIn("Math.max(layer.minzoom ?? 0, seam)", html)
        # A bundle cut by authalic latitude (A) is refused, not drawn about 12 km off.
        self.assertIn("assertGeodetic(catalog,", html)
        self.assertIn("assertGeodetic(baseCatalog,", html)

    @unittest.skipUnless(shutil.which("node"), "node is needed to run the guard")
    def test_guard_refuses_every_name_of_an_authalic_cut(self):
        html = (DOCS / "map.html").read_text()
        guard = re.search(r"    function assertGeodetic\(.*?\n    }\n", html, re.S).group(0)
        accepted = [{}, {"lat": "geodetic"}, {"latitude": "geodetic"}, {"healpix": {"face": 0}}]
        refused = [{"lat": "authalic"}, {"latitude": "authalic"}, {"lat": "geodetic", "latitude": "authalic"},
                   {"healpix": {"lat": "authalic"}}, {"lat": "something-new"}]
        script = guard + """
const [accepted, refused] = JSON.parse(process.argv[1]);
const ok = c => { try { assertGeodetic(c, 'x'); return true; } catch { return false; } };
console.log(JSON.stringify([accepted.map(ok), refused.map(ok)]));"""
        out = subprocess.run(["node", "-e", script, json.dumps([accepted, refused])],
                             capture_output=True, text=True, check=True).stdout
        self.assertEqual(json.loads(out), [[True] * len(accepted), [False] * len(refused)])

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
