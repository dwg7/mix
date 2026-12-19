# label/symbol in the styles

Date: 2026-12-20. Issue: dwg7/mix#68. Branch: `claude/label-symbol`.

## What was missing

The ETAK and Overture mappings write class `symbol` in the `label`
plane (ETAK 136 points at Tallinn Old Town, 17 with a name; Overture
4915). No style layer drew it. The schema table listed `text`,
`symbol-text`, `road-number` only.

## What changed

- `tools/make_style.py`: new layer `9-label-symbol`, a `circle` layer
  for `label/symbol` points. It is the first layer of the `label` plane,
  so the three text layers draw above it (schema: "Text wins over a
  symbol where they overlap").
- Colours come from the palette (`sym`: nightsky `rgb(150,157,151)`,
  starlight `rgb(113,114,116)`), halo colour as stroke.
- Size: radius from `rank` (0.1 → 2 px, 0.6 → 3.4 px, 1.0 → 4 px at
  zoom 16) and zoom (exponential 1.6, 0.6× at zoom 15, 3× at zoom 20).
  Same family as `zoom_w`. Visible from zoom 15.
- Concentration and latitude correction: the committed styles have
  neither. All sizes follow the Mercator zoom. The symbol follows the
  same rule; it adds no extra term. If a concentration shift is added
  to the styles later, `zoom_r` and `zoom_w` change together.
- `schema/yozora.md`: `symbol` added to the `label` classes. Status line
  is unchanged ("draft for hfu to review").
- Styles regenerated into `styles/` and copied to `docs/styles/`.
  `tests/test_style.py` checks order, filter and that both copies equal
  the generator output.

## Evidence (local site, real ETAK tiles)

| View | Data symbols in view | Drawn by `9-label-symbol` |
|---|---|---|
| nightsky, zoom 16.5, centre 24.7448,59.4380 | 6 (of 136) | 6 (ranks 0.1, 0.3, 0.4) |
| starlight, zoom 18, same centre | 1 | 1 |

Label layers in order: `9-label-symbol`, `9-label-symbol-text`,
`9-label-text`, `9-label-road-number`. 28 existing tests plus 3 new
tests pass.

## Not checked

Overture and bvmap pictures (bvmap writes no `symbol`; Overture was
not looked at). Collision with text. A phone-sized window.
