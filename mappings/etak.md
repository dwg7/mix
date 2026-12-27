# ETAK to yozora mapping

Status: first version, 2026-12-18. `mappings/etak.csv` is the table the
transcoder reads (`transcode.py ... etak`). What each layer contains:
`mappings/etak-inventory.md`.

- Source dataset: ETAK, Estonian Topographic Database, public WFS of
  Maa- ja Ruumiamet. Attribution: "Map data: Republic of Estonia Land and
  Spatial Development Board <year>".
- Layer = WFS feature type (`e_501_tee_j`). Code = `tyyp`, `-` if empty.
  Most layers are one theme, so most rows are a layer plus `*`.
- Evidence: one sample, Tallinn Old Town (bbox 24.735,59.432,24.757,59.447),
  26 of 39 layers non-empty. Layers empty there have rows too, written
  from the inventory only; they are `provisional` and untested.

## Decisions

| Source | Goes to | Note |
|---|---|---|
| water areas | `zone` / `water` | |
| green, yards, fields, forest | `zone` / `landcover`, `settlement` | By use. Judgment. |
| rows of trees, forest cutlines | `zone` / `landcover` (lines) | Not drawn. |
| slopes, cliffs, ditches | `contour` / `landform-line` | |
| rivers, shorelines, culverts | `stream` | Culvert has state `tunnel`. |
| roads `e_501_tee_j` | `transport` / `road` | Rank, state, level below. |
| road areas, squares | `transport` / `road-component` | As bvmap `RdCompt`. |
| railways | `transport` / `rail` | Broad gauge 1.0, tram 0.67. |
| buildings | `building` | Foundations and ruins too; `tyyp` stays in `src_code`. |
| underground buildings | `building`, state `underground` | |
| fences and walls | `works` / `structure` | No bvmap layer. |
| shelters, greenhouses, jetties, pipelines | `works` / `structure` | Judgment. |
| bridges | `works` / `structure`, state `bridge`, level 1 | Level is a judgment. No bridge in the sample. |
| tunnels | `works` / `structure`, state `tunnel` | |
| power lines | `works` / `power-line` | |
| point layers | `label` / `symbol` | Points are symbols (hfu). Rank is an importance tier. |

## Rank, state, level

- `etak-road`: rank from `tahtsus` (importance: 10 main 0.9, 20 0.6,
  30 0.4, 40 0.3). `tahtsus` is empty ("not filled", 997) on 70% of the
  sample roads, so `tyyp` backs it up: main road 0.9, street 0.4,
  track and light-traffic way 0.1.
- `etak-level`: `a_tasand` and `l_tasand` are the level at the start and
  the end. If both are the same and above 0: `bridge`, level that number.
  Both the same and below 0: `tunnel`. Different at the two ends: `surface`
  (the geometry is not split).
- Names: `nimetus`, else `ads_nimetus`, else `karto_nimi`, goes to `name`.
- Streets: `tools/street_names.py` adds one `label/text` point for each
  `ads_nimetus`, at bake time (`documents/runs/names-rank-and-streets.md`).

## Open

- Which layers are really `landcover` and which `settlement` is a
  judgment from the layer description only.
- ETAK has no administrative boundaries and no place names. They come
  from other datasets (see the inventory).
