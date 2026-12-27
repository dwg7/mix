"""The mapping rules of tools/world_bake.mjs and the vertex steps of tools/mlt_delta.mjs, run in Node."""
import json
import pathlib
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent


def node(expression):
    code = (f"import {{ readTable, toYozora, placeRank, seaOf }} from {json.dumps((ROOT / 'tools/world_bake.mjs').as_uri())};"
            "import { readFileSync } from 'node:fs';"
            f"const table = readTable(readFileSync({json.dumps(str(ROOT / 'mappings/equaltiles-osm.csv'))}, 'utf8'));"
            f"console.log(JSON.stringify({expression}));")
    return json.loads(subprocess.run(["node", "--input-type=module", "-e", code], check=True, capture_output=True, text=True).stdout)


class WorldBake(unittest.TestCase):
    def test_roads_take_rank_level_and_state_from_the_table(self):
        out = node("[toYozora(table, 'roads', 'line', { kind: 'highway', kind_detail: 'trunk', layer: 2, is_bridge: true }),"
                   " toYozora(table, 'roads', 'line', { kind: 'rail', kind_detail: 'rail', layer: -1, is_tunnel: true, tun: 'x' })]")
        self.assertEqual(out, [
            {"plane": "transport", "class": "road", "rank": 0.9, "level": 2, "state": "bridge"},
            {"plane": "transport", "class": "rail", "rank": 0.67, "level": 0, "state": "tunnel"}])

    def test_water_is_an_area_or_a_line(self):
        out = node("['polygon', 'line'].map((k) => toYozora(table, 'water', k, { kind: k === 'line' ? 'river' : 'water' }).plane)")
        self.assertEqual(out, ["zone", "stream"])

    def test_a_kind_without_a_row_is_not_guessed(self):
        self.assertEqual(node("[toYozora(table, 'roads', 'line', { kind: 'ferry' }), toYozora(table, 'landuse', 'polygon', { kind: 'zoo' })]"), [None, None])

    def test_names_rank_by_population(self):
        out = node("[{ kind: 'city', population: 37e6 }, { kind: 'city', population: 2e6 }, { kind: 'city' },"
                   " { kind: 'suburb', population: 2e6 }, { kind: 'town' }, { kind: 'village' }].map(placeRank)")
        self.assertEqual(out[0], 1)
        self.assertEqual(out[1:], sorted(out[1:], reverse=True))
        self.assertEqual(out[-1], 0.2)

    def test_a_wrong_population_does_not_make_a_town_a_capital(self):
        town, village, city = node("[{ kind: 'town', population: 2911330000 }, { kind: 'village', population: 46005374 }, { kind: 'city', population: 1e6 }].map(placeRank)")
        self.assertLess(town, city)
        self.assertLess(village, town)

    def test_a_cell_without_land_is_all_sea(self):
        self.assertEqual(node("seaOf(null, [])"), [[[[0, 0], [4096, 0], [4096, 4096], [0, 4096]]]])


class DeltaVertices(unittest.TestCase):
    # one layer "a" with a line (5,6) (9,4000) (1,2), as encodeTile of @maplibre/mlt 1.6.1 writes it
    TILE = "1d 01 01 61 80 20 01 04 03 30 02 01 01 01 32 02 01 01 03 13 02 06 07 0a 0c 12 c0 3e 02 04"

    def delta(self, tile):
        code = (f"import {{ deltaVertices }} from {json.dumps((ROOT / 'tools/mlt_delta.mjs').as_uri())};"
                f"console.log(deltaVertices(Buffer.from({json.dumps(tile.replace(' ', ''))}, 'hex')).toString('hex'));")
        return subprocess.run(["node", "--input-type=module", "-e", code], capture_output=True, text=True)

    def test_vertices_become_steps(self):
        out = self.delta(self.TILE).stdout.strip()
        # the steps are (5,6) (4,3994) (-8,-3998)
        self.assertEqual(out, "1e 01 01 61 80 20 01 04 03 30 02 01 01 01 32 02 01 01 03 13 42 06 08 0a 0c 08 b4 3e 0f bb 3e".replace(" ", ""))

    def test_other_tiles_are_refused(self):
        self.assertNotEqual(self.delta("02 05 00").returncode, 0)


if __name__ == "__main__":
    unittest.main()
