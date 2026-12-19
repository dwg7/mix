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

    def test_writes_the_field_and_keeps_tiles(self):
        with tempfile.TemporaryDirectory() as root:
            src = self.make(root, {"minOrder": 12})
            dst = pathlib.Path(root) / "dst"
            self.assertEqual(run(str(src), str(dst)).returncode, 0)
            index = json.loads((dst / "index.json").read_text())
            self.assertEqual(index, {"minOrder": 12, "latitude": "geodetic"})
            self.assertEqual((dst / "face0.pmtiles").read_bytes(), b"tiles")
            self.assertNotIn("latitude", json.loads((src / "index.json").read_text()))

    def test_refuses_to_overwrite_and_to_relabel(self):
        with tempfile.TemporaryDirectory() as root:
            src = self.make(root, {"latitude": "authalic"})
            dst = pathlib.Path(root) / "dst"
            self.assertNotEqual(run(str(src), str(dst)).returncode, 0)  # says authalic, asked geodetic
            self.assertFalse(dst.exists())  # nothing half-made is left behind
            dst.mkdir()
            self.assertNotEqual(run(str(src), str(dst), "--latitude", "authalic").returncode, 0)  # exists


if __name__ == "__main__":
    unittest.main()
