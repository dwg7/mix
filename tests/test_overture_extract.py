import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from tools import overture_extract


class OvertureExtractTest(unittest.TestCase):
    def test_item_lookup_error_is_not_treated_as_absent_coverage(self):
        collection = {"links": [{"rel": "item", "href": "https://example.invalid/item"}]}
        with patch.object(overture_extract, "get", side_effect=[collection, OSError("unavailable")]):
            with self.assertRaisesRegex(OSError, "unavailable"):
                overture_extract.files("base", "water", 24, 59, 25, 60)

    def test_failed_export_keeps_previous_file_and_reports_failure(self):
        failed = subprocess.CalledProcessError(1, ["duckdb"])
        with tempfile.TemporaryDirectory() as directory:
            previous = Path(directory) / "water.geojsonl"
            previous.write_text("previous run\n", encoding="utf-8")
            with patch.object(overture_extract, "TYPES", {"base": ["water"]}), \
                    patch.object(overture_extract, "files", return_value=["https://example.invalid/water.parquet"]), \
                    patch.object(overture_extract.subprocess, "run", side_effect=failed) as run:
                with self.assertRaises(subprocess.CalledProcessError):
                    overture_extract.main(24, 59, 25, 60, directory)
            self.assertTrue(run.call_args.kwargs["check"])
            self.assertEqual(previous.read_text(encoding="utf-8"), "previous run\n")
