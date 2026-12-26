# bvmap to yozora mapping

Status: first version, 2026-12-18. `mappings/bvmap.csv` is the
machine-readable table the transcoder reads. The table below mirrors it.

- Source dataset: bvmap, the GSI optimal vector tile (`stars.optgeo.org/bvmap`).
- 24 source layers. Codes are `vt_code`; some layers also carry
  `vt_lvorder`, `vt_railstate`, `vt_rtcode`, `vt_rnkwidth`, `vt_rdctg`.
- Evidence: the layer order and filters of the nightsky style
  (`bvmap-nightsky.json`, 123 layers). Meanings of codes come from
  the bvmap repository notes (ADR 0008, 0010, 0025), which quote the
  GSI feature code table. The GSI table itself was not re-read for this
  mapping.

## Status values

| Status | Meaning |
|---|---|
| `source-spec` | Code meaning is written in the bvmap notes, quoting the GSI code table. |
| `style` | The decision is read from how nightsky draws it. The code meaning is not verified. |
| `provisional` | A judgment. Needs a check against the GSI code table. |

## How nightsky draws bvmap today

Order in the nightsky style, bottom to top. This is what the yozora
planes were drawn from.

1. `AdmArea` (base fill), `WA` (water), `TpgphArea`
2. `Cstline`, `RvrCL`, `WL`, `WRltLine`, `TpgphLine`
3. `AdmBdry`
4. `WStrA`, `WStrL`, `Cntr`, `Isbt`
5. Then, **per `vt_lvorder` 0, 1, 2, 3, 4+**: road casing, road fill,
   rail, rail bridge, `BldA` fill, `BldA` outline.
6. Rail tunnels, `RdEdg`, `RdCompt`, `RailTrCL`
7. `SpcfArea`, `StrctArea`, `StrctLine`, `PwrTrnsmL`
8. Symbols: water-line points, contour and depth values, `Anno`

What this says for yozora:

- Plane order 1 to 4 and 7 to 9 match the proposal.
- `AdmBdry` is under roads and above water, as in the proposal.
- Rail is drawn **above** road inside one level.
- Buildings are drawn **above** roads and rails of the same level. A
  road or rail with a higher `vt_lvorder` is drawn above a building of
  a lower one. So the building/transport order is a per-`level`
  question in bvmap, not a per-plane one.
- Tunnels (rail) and road edges are drawn above buildings.
- `SpcfArea` sits next to structures, not near `AdmBdry`.

## Mapping table

| Source layer | Codes | Geometry | Plane | Class | rank | level | state | Status |
|---|---|---|---|---|---|---|---|---|
| `AdmArea` | * | any | `zone` | `land` | none | 0 | surface | provisional |
| `WA` | * | any | `zone` | `water` | none | 0 | surface | source-spec |
| `TpgphArea` | * | any | `zone` | `landcover` | none | 0 | surface | provisional |
| `Cstline` | 5101 5103 | any | `stream` | `coastline` | none | 0 | surface | style |
| `RvrCL` | * | any | `stream` | `river-centerline` | none | 0 | surface | style |
| `WL` | * | any | `stream` | `waterline` | none | 0 | surface | style |
| `WRltLine` | * | Point | `label` | `symbol-text` | none | 0 | none | provisional |
| `WRltLine` | * | any | `stream` | `water-line-annotation` | none | 0 | surface | provisional |
| `AdmBdry` | 1211 | any | `boundary` | `admin-boundary` | const:0.9 | 0 | surface | style |
| `AdmBdry` | 1212 | any | `boundary` | `admin-boundary` | const:0.6 | 0 | surface | style |
| `AdmBdry` | 1221 | any | `boundary` | `admin-boundary` | const:0.4 | 0 | surface | style |
| `Cntr` | 7351 7353 | any | `contour` | `contour` | none | 0 | surface | style |
| `Cntr` | 7352 | any | `contour` | `elevation-value` | none | 0 | none | style |
| `Isbt` | 7372 | any | `contour` | `elevation-value` | none | 0 | none | style |
| `Isbt` | * | any | `contour` | `depth-contour` | none | 0 | surface | style |
| `TpgphLine` | * | any | `contour` | `landform-line` | none | 0 | surface | provisional |
| `RdCL` | 27* | any | `transport` | `road` | road | vt_lvorder | road-code | source-spec |
| `RdEdg` | 22* | any | `transport` | `road-edge` | none | 0 | none | style |
| `RdCompt` | 24* | any | `transport` | `road-component` | none | 0 | none | style |
| `RailCL` | 82* | any | `transport` | `rail` | rail | vt_lvorder | rail-state | source-spec |
| `RailTrCL` | 28* | any | `transport` | `rail-track` | rail | 0 | railtrack-code | source-spec |
| `BldA` | 31* | any | `building` | `building` | none | vt_lvorder | surface | source-spec |
| `StrctArea` | 43* | any | `works` | `structure` | none | 0 | surface | style |
| `StrctLine` | 42* | any | `works` | `structure` | none | 0 | surface | style |
| `WStrA` | * | any | `works` | `structure` | none | 0 | surface | provisional |
| `WStrL` | * | any | `works` | `structure` | none | 0 | surface | provisional |
| `PwrTrnsmL` | * | any | `works` | `power-line` | none | 0 | surface | style |
| `SpcfArea` | * | any | `zone-outline` | `special-district-line` | none | 0 | surface | provisional |
| `Anno` | 7101 7102 7103 7104 7201 7221 7701 7711 | any | `contour` | `elevation-value` | none | 0 | none | source-spec |
| `Anno` | 2901 2903 2904 | any | `label` | `road-number` | const:0.3 | 0 | none | source-spec |
| `Anno` | 621 631 632 633 653 … (74 codes) | any | `label` | `symbol-text` | const:0.3 | 0 | none | style |
| `Anno` | 110 120 130 140 | any | `label` | `text` | const:1.0 | 0 | none | source-spec |
| `Anno` | 422 | any | `label` | `text` | const:0.8 | 0 | none | source-spec |
| `Anno` | 210 220 800 | any | `label` | `text` | const:0.5 | 0 | none | source-spec |
| `Anno` | 311 312 313 314 315 … (78 codes) | any | `label` | `text` | const:0.3 | 0 | none | style |

Evidence text per row is in `mappings/bvmap.csv`.

## Rules for properties

- `rank` (road): from `vt_rnkwidth`. `3m未満` 0.1, `3m-5.5m未満` 0.3,
  `5.5m-13m未満` 0.5, `13m-19.5m未満` 0.7, `19.5m以上` 0.9. If
  `vt_rdctg` is `高速自動車国道等`, 1.0. `不明` or absent: no `rank`.
  Provisional: the five steps are spread evenly.
- `rank` (rail): the nightsky line width by `vt_rtcode`, divided by
  600. `JR` 1.0, `地下鉄` 0.83, `路面` 0.67, `索道` 0.67,
  `特殊鉄道` 0.5, `側線` 0.5. Unknown: no `rank`. For `RailTrCL` the
  kind digits give no `vt_rtcode`, so no `rank`.
- `rank` (boundary): constants in the table. Provisional.
- `rank` (`Anno`): the kind of name. Municipality 1.0, railway station
  0.8, settlement or town block 0.5, the rest 0.3. A viewer keeps the
  higher one where two names meet. The tiers are a judgment.
- The meanings of the `Anno` codes are from the
  [GSI annotation code table](https://maps.gsi.go.jp/help/pdf/vector/optbv_featurecodes.pdf),
  read on 2026-12-26. 7201 (spot height), 7221 (volcano height), 7701
  (water surface height) and 7711 (water depth) are heights, so they are
  `contour`/`elevation-value`, like the survey points.
- `level`: `vt_lvorder` where the layer has it. Otherwise 0.
- `state` (`road-code`): last digit of `vt_code`. 1 `surface`,
  2 `tunnel` (snow shelter), 3 `bridge`, 4 `tunnel`.
- `state` (`rail-state`): `vt_railstate`. `通常部` `surface`,
  `橋・高架` `bridge`, `トンネル` and `雪覆い` `tunnel`, `地下`
  `underground`.
- `state` (`railtrack-code`): last digit. 1 `surface`, 2 `tunnel`
  (shield), 3 `bridge`, 4 `tunnel`, 6 `surface` (suspended).
- `name`: `vt_text` of `Anno`.
- Everything else, including `vt_lvorder`, `vt_width`, `vt_flag17`,
  `vt_text`, `vt_alti`, is kept as `src_<name>`.

## What does not fit

- **Zoom range.** bvmap layers have source zoom ranges. They are not
  mapped; they are a display and bake matter.
- **`vt_flag17`.** A display switch at zoom 17 inside bvmap. Kept as
  `src_vt_flag17`; not interpreted.
- **Widths and drawing order inside bvmap** (`vt_drworder`,
  `vt_width`). Kept as attributes. Styles may use them.
- **Tile clipping.** bvmap features are cut at tile edges. A long road
  appears once per tile. Transcoding keeps this.
- **Label order inside `label`** (symbol, facility, place, admin).
  bvmap `Anno` codes are grouped into symbol, text and road number, and
  ranked in four tiers. The tiers are not yet the four-step order. **Open.**
- **Kept as unmapped.** A code with no row is written to the
  unmapped output and counted. See the run record in
  `documents/runs/`.

## Open

- `AdmArea` as `zone`/`land`. It is an administrative area, so it
  may also be a `boundary`-side fact. Its role as the land base is
  nightsky's, not the data's.
- `TpgphLine` and `TpgphArea` meanings (codes 74xx, 75xx).
- `WRltLine` points: `label` or `stream`?
- Whether `SpcfArea` is `zone-outline` or a `label` symbol.
- Which of rail and road is drawn higher (still open, see
  `schema/yozora.md`). bvmap draws rail above road at the same level.
- The `level` drawing rule. bvmap draws per `vt_lvorder`: road, rail,
  building. The schema keeps `building` above `transport` and uses
  `level` for exceptions; the prototype style follows bvmap's per-level
  order for level 1 and above.
