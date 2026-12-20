# Provisional MTK mapping for Helsinki

[finland-mtk.csv](finland-mtk.csv) follows the 2025 MTK Shapefile
schema in the [Finland inventory](finland-inventory.md). The layer
key uses the group and geometry suffix, such as `l_v`, and the
class key is `LUOKKA`. The transcode output keeps the source code
and attributes, including the full Shapefile name and sheet ID.
This is a Helsinki proposal for MTK. KMTK has a separate data model.

## Roads and rail

Use the [NLS object model][model] and [feature guide][guide] to read
`VERSUH`. Use the existing nightsky covered-line style for roads
below the surface and tunnels. The raw value stays in `src_VERSUH`
to distinguish underpasses from tunnels.

| Source `VERSUH` | NLS relation | yozora `level` | yozora `state` |
|---:|---|---:|---|
| 0 | Surface | 0 | `surface` |
| 1–5 | Above the surface | 1–5 | `bridge` |
| −1 to −3 | Below the surface | 0 | `tunnel` |
| −11 | Tunnel | 0 | `tunnel` |
| Missing or unknown | Unresolved | 0 | Omitted |

For the pilot, road ranks follow the source class groups and rail
has a constant rank. All source class codes remain available.
Buildings use area features. The duplicate building line
representations stay in the unmapped output.

## Shoreline

In the original EPSG:3067 coordinates, dissolve the `36211` sea
water areas. Intersect the source `m_v` edge lines with the dissolved
water boundary. Keep the shared line portions from `30100` (artificial
shore), `30211` (clear area edge) and `30212` (indistinct area edge).
These portions enter the mapping as `m_sea_edge`. The rest stays in
`m_v` with its original code. A point contact contributes no line.

Select the linework before cutting to the map bbox. This avoids
drawing the new edges of a clipped water polygon. The rule accepts
only shared source geometry. A gap between the line and polygon
will remain a gap. Technical edges and water-to-water dividers
are outside the allowed codes.

See the [Helsinki results](../documents/runs/finland-helsinki-mapping.md).
Regional ID matching and the treatment of shoreline across map
sheets need more evidence.

[model]: https://www.nic.funet.fi/index/geodata/mml/maastotietokanta/2025/Maastotietokanta_kohdemalli_2023-01.xlsx
[guide]: https://www.nic.funet.fi/index/geodata/mml/maastotietokanta/2025/Maastotietokohteet_2023_05.pdf
