import json
import pathlib
import subprocess
import sys
import tempfile
import unittest

TOOL = pathlib.Path(__file__).resolve().parent.parent / "tools" / "add_latitude_field.py"


def run(*args):
    return subprocess.run([sys.executable, str(TOOL), *args], capture_output=True, text=True)


class AddLatitudeField(unittest.TestCase):
    def make(self, root, index):
        src = pathlib.Path(root) / "src"
        src.mkdir()
        (src / "index.json").write_text(json.dumps(index))
        (src / "face0.pmtiles").write_bytes(b"tiles")
        return src

    def copy(self, root, index, *args):
        src = self.make(root, index)
        dst = pathlib.Path(root) / "dst"
        result = run(str(src), str(dst), *args)
        return src, dst, result

    def test_writes_lat_and_keeps_tiles(self):
        with tempfile.TemporaryDirectory() as root:
            src, dst, result = self.copy(root, {"minOrder": 12})
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(json.loads((dst / "index.json").read_text()), {"minOrder": 12, "lat": "geodetic"})
            self.assertEqual((dst / "face0.pmtiles").read_bytes(), b"tiles")
            self.assertEqual(json.loads((src / "index.json").read_text()), {"minOrder": 12})

    def test_undeclared_bundle_cannot_be_labeled_authalic(self):
        with tempfile.TemporaryDirectory() as root:
            index = {"minOrder": 12}
            src, dst, result = self.copy(root, index, "--lat", "authalic")
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("geodetic", result.stderr)
            self.assertFalse(dst.exists())
            self.assertEqual(json.loads((src / "index.json").read_text()), index)
            self.assertEqual((src / "face0.pmtiles").read_bytes(), b"tiles")

    def test_explicit_authalic_bundle_names_the_ellipsoid(self):
        for field in ("lat", "latitude"):
            with self.subTest(field=field), tempfile.TemporaryDirectory() as root:
                _, dst, result = self.copy(root, {field: "authalic"}, "--lat", "authalic")
                self.assertEqual(result.returncode, 0, result.stderr)
                self.assertEqual(json.loads((dst / "index.json").read_text()),
                                 {"lat": "authalic", "ellipsoid": "WGS84"})
                self.assertEqual((dst / "face0.pmtiles").read_bytes(), b"tiles")

    def test_replaces_the_earlier_name(self):
        with tempfile.TemporaryDirectory() as root:
            _, dst, result = self.copy(root, {"latitude": "geodetic"})
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(json.loads((dst / "index.json").read_text()), {"lat": "geodetic"})

    def test_refuses_to_relabel_and_to_overwrite(self):
        for index in ({"lat": "authalic"}, {"latitude": "authalic"}):
            with tempfile.TemporaryDirectory() as root:
                src, dst, result = self.copy(root, index)
                self.assertNotEqual(result.returncode, 0)
                self.assertFalse(dst.exists())  # nothing half-made is left behind
                dst.mkdir()
                self.assertNotEqual(run(str(src), str(dst), "--lat", "authalic").returncode, 0)


if __name__ == "__main__":
    unittest.main()
