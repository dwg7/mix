# Run record: bvmap, central Sapporo, transcoded to yozora

2026-12-18. Evidence for the transcoder (`tools/transcode.py`).

## Input

- Source: bvmap vector tiles, `https://stars.optgeo.org/bvmap/{z}/{x}/{y}`.
- Area: 16 tiles at z16, x 58499–58502, y 24064–24067.
  About 141.345–141.367 E, 43.053–43.069 N (Sapporo Station area).
- Tiles are tile-clipped. A feature cut by a tile edge is counted once
  per tile.
- The local file `~/4145/bvmap_4_14_5.pmtiles` could not be used. It is
  sparse: 2.5 GB nominal, 142 MB on disk, and the tiles read for this
  area were all zero bytes.

## Commands

```
pip install -r tools/requirements.txt
python3 tools/bvmap_extract.py 16 58499 24064 58502 24067 out/bvmap-sapporo/src.geojsonl
python3 tools/transcode.py out/bvmap-sapporo/src.geojsonl mappings/bvmap.csv out/bvmap-sapporo
python3 -m unittest tests/test_transcode.py
```

## Counts

| | |
|---|---|
| Features in | 8593 |
| Features out (mapped) | 8593 |
| Features unmapped | 0 |
| Codes not mapped | 0 |
| Features whose `rank` or `state` could not be read | 0 |

Features in = out + unmapped (checked in the code).

By plane:

| Plane | Features |
|---|---|
| zone | 50 |
| boundary | 20 |
| transport | 3751 |
| building | 4121 |
| works | 12 |
| zone-outline | 1 |
| contour | 225 |
| stream | 55 |
| label | 358 |

`level`: transport 3721 at 0, 25 at 1, 5 at 2. Building 4019 at 0,
76 at 1, 26 at 4. `state` of transport: surface 1704, bridge 183,
tunnel 83, underground 44, none 1737 (road edges and components carry
no state).

## Second area, as a check

A larger, rural block: z16, x 58434–58441, y 24033–24040 (Otaru coast
and hills). 64 tiles. In 28028, out 28028, unmapped 0, codes not
mapped 0.

## What the zeros mean

Zero unmapped is partly by design. Rows with a code prefix or `*`
(for example `RdCL,27*`, `WA,*`) take every code under that layer. A
new code under such a row is mapped by the layer, not reported. This
is a choice of the table, and it is listed in `mappings/bvmap.md`
(Open). The unmapped path itself is tested in
`tests/test_transcode.py` with codes that are not in the table.

## Limits

- Only two small areas. Codes that occur elsewhere in Japan (islands,
  ports, ski lifts) are not seen.
- Code meanings with status `style` or `provisional` are not checked
  against the GSI feature code table.
- Zoom range is not transcoded. Source tiles at z16 are used; lower-zoom
  generalization is not covered.

## Update: explicit and pattern counts

Added after review of the "zeros" above. See
`documents/success-criteria.md`. The transcoder now separates features
mapped by rows that name their codes from features taken by pattern
rows (`*`, `27*`).

| | Sapporo (16 tiles) | Otaru (64 tiles) |
|---|---|---|
| Features in = out | 8593 | 28028 |
| Unmapped | 0 | 0 |
| Mapped explicit (features) | 429 (5%) | 1585 (6%) |
| Mapped by pattern (features) | 8164 (95%) | 26443 (94%) |
| Codes mapped explicit | 42 | 54 |
| Codes absorbed by pattern | 34 | 33 |

So "unmapped 0" says little here. The pattern rows carry the weight.
The full list is `absorbed_detail` in `report.json`.

Codes absorbed by **provisional** rows (meaning not checked against the
GSI table), the ones to look at first:

- Sapporo: `AdmArea` 1104, `SpcfArea` 6101, `TpgphLine` 7501 and 7502,
  `WStrL` 5514.
- Otaru: `AdmArea` 1103, `SpcfArea` 6101, `WStrL` 5514,
  `WRltLine` 5901 and 5902.

Rows with status `style` also absorb many codes (for example `RdEdg` 22*,
`RdCompt` 24*, `WL` 5201). Their meaning is read from the nightsky
style, not checked against the GSI table, so they deserve the same
look; `provisional` rows are only the weakest.

Decision needed: make these explicit rows once their meaning is
checked, or accept them as layer-level mappings. Not decided here.
