import io
import json
from contextlib import redirect_stderr
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

import mapbox_vector_tile

from tools.bvmap_extract import main


class BvmapExtractTest(unittest.TestCase):
    def test_tile_y_increases_south(self):
        tile = mapbox_vector_tile.encode(
            {
                "name": "RdEdg",
                "features": [{
                    "geometry": {
                        "type": "LineString",
                        "coordinates": [[1024, 1024], [3072, 3072]],
                    },
                    "properties": {"vt_code": 2201},
                }],
            },
            default_options={"y_coord_down": True},
        )

        with TemporaryDirectory() as directory:
            output = Path(directory) / "source.geojsonl"
            cached = Path(f"{output}.tiles") / "2/2/1.pbf"
            cached.parent.mkdir(parents=True)
            cached.write_bytes(tile)
            with redirect_stderr(io.StringIO()):
                main(2, 2, 1, 2, 1, output)
            feature = json.loads(output.read_text())

        self.assertEqual(feature["geometry"], {
            "type": "LineString",
            "coordinates": [[22.5, 55.776573], [67.5, 21.9430455]],
        })
        self.assertEqual(feature["properties"], {
            "vt_code": 2201, "_layer": "RdEdg", "_tile": "2/2/1",
        })
