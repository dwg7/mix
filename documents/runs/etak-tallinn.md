# Run record: transcoding and drawing ETAK (Tallinn Old Town)

2026-12-18. Issue #19. Mapping: `mappings/etak.csv`, `mappings/etak.md`.
Stacked on #18 (the transcoder with a dataset argument).

```
python3 tools/etak_extract.py 24.735 59.432 24.757 59.447 out/etak-tallinn/src.geojsonl
python3 tools/transcode.py out/etak-tallinn/src.geojsonl mappings/etak.csv out/etak-tallinn etak
```

Source: public WFS, 26 of 39 layers non-empty, 3561 features. Drawn as in
`documents/runs/overture-drawing.md` (GeoJSON, MapLibre, not EqualTiles, z16,
center 24.746, 59.4395). No style change was needed.

## Counts

| | |
|---|---:|
| Features in | 3561 |
| Out | 3561 |
| Unmapped | 0 |
| Mapped by explicit codes | 2329 (65%) |
| Mapped by pattern rows | 1232 (35%) |

Planes: building 1297, transport 1138, zone 508, works 431, label 136,
contour 44, stream 7.

"Unmapped 0" is weak evidence. ETAK layers are one theme each, so a row
of layer plus `*` is natural, and 35% of the features pass through such
rows. Rows for the 13 empty layers are untested. The Overture run on the
same area found 57 unseen codes at first; ETAK's vocabulary is smaller
and fixed by the layer list, which is why it did not.

## Drawing

| nightsky | starlight |
|---|---|
| ![nightsky](img/etak-tallinn-nightsky-z16.jpg) | ![starlight](img/etak-tallinn-starlight-z16.jpg) |

Overture, same area, same style:
[nightsky](img/overture-tallinn-nightsky-z16-thin.jpg).

## Hypotheses of issue #19

1. **No new plane.** Held. Fences and walls go to `works`, slopes to
   `contour`.
2. **Level from `a_tasand` and `l_tasand`.** Not tested on real data in
   a useful way. Of 1015 roads, 1008 are 0/0, 4 are -1/-1 (tunnel), 3 are
   -1/0 (left as surface). The Old Town is flat and the sample has no
   bridge. The bridge path is covered by a unit test only.
3. **No names, so the label plane is empty.** Half wrong. Roads have
   names (477 of 1015); buildings have none, only addresses. The names sit
   on `transport` features, and the styles draw text only from the `label`
   plane, so the ETAK drawing has **no text at all**. The 136 `label`
   features are symbols, which no style draws.

## What the comparison with Overture shows

- ETAK is complete as geometry: building plots touch, road areas and
  squares are polygons, the town wall and towers are there. Overture has
  more points and more footways (transport 2301 against 1138) and
  place names, but fewer polygons for the street space.
- Same style, no change, two very different sources. Neither draws
  without the other's strength: ETAK has no text, Overture has labels but
  no road names on the label plane either. Road names exist in both
  sources (ETAK 477 of 1015 roads, Overture 381 of 2265) and neither reaches the label plane. This is evidence for the
  open question on labels: road names are a candidate for the common part
  of the label plane, taken from line attributes; that needs a rule that
  places text along a line, and is a display step.
- Light patches inside blocks are `works` structures (roof shelters,
  103 of them, and "other"). The structure fill is lighter than the
  building fill, so small sheds stand out. A style choice, not changed.
- ETAK has 501 low-rank ways (tracks and light-traffic ways, rank 0.1).
  They draw as double lines like Overture's footways, as in the park at
  the top left. The footway question of #18 applies to ETAK too.

## Checks

`python3 -m unittest tests/test_transcode.py`: 12 tests, OK (an ETAK rule
test was added; all three tables are checked for mixed rows and planes).
