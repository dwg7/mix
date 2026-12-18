"""Checks for the static site in docs/ (no browser, no network)."""
import json
import re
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

    def test_vendored_reader_has_its_licence(self):
        self.assertTrue((DOCS / "vendor/equaltiles/index.js").is_file())
        self.assertIn("MIT", (DOCS / "vendor/equaltiles/LICENSE").read_text()[:20])


if __name__ == "__main__":
    unittest.main()
