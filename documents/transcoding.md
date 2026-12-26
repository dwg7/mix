# Transcoding

Status: first version, 2026-12-18. Open points are marked **Open**.

## Definition

Transcoding is the step that turns one source dataset into features of
the yozora core schema. It changes the schema and the codes. It does
not change the place on Earth where a feature is.

```
source dataset ──(mapping table)──▶ yozora features
 own layers,                         planes, classes, rank,
 own codes                           level, state, name
```

## Input

A source dataset with its own schema and its own codes.

- Source layers (bvmap: `RdCL`, `BldA`, `Anno`, ...).
- Source codes (bvmap: `vt_code`, `vt_rdctg`, `vt_lvorder`, ...).
- Source geometry, as delivered.

A country may need more than one dataset. The mapping table names
the source dataset of each row (ETAK has no boundaries; they come
from another dataset).

## Output

Features in the yozora core schema (`schema/yozora.md`). Each output
feature has:

| Property | Meaning |
|---|---|
| `plane` | One of the planes. Drawing order is the schema. |
| `class` | A small common vocabulary inside the plane. |
| `rank` | Importance, 0 to 1, or absent. Not a country grade. |
| `level` | Grade separation. 0 is the ground. |
| `state` | `surface`, `bridge`, `tunnel`, `underground`, or absent. |
| `name` | Text of a label, or absent. |
| `src_*` | Every source attribute, kept as is. |
| `src_dataset`, `src_layer`, `src_code` | Where the feature came from. |

The geometry is carried over from the source.

## The mapping table

One table per source, in `mappings/`. One row maps one source
(layer, code) to one (plane, class). A row may also say how `rank`,
`level` and `state` are read from source attributes.

- The table is the only place where country knowledge lives.
- A code that is not in the table is **not mapped**. It is counted
  and reported. It is never dropped silently (next section).
- A row may be marked `provisional`: a judgment, not yet verified
  against the source's own specification.

## What does not fit is kept

Rule: coarse in yozora, fine in the attributes.

1. A source attribute with no yozora property is kept as `src_<name>`.
   If that name is taken by `src_dataset`, `src_layer` or `src_code`
   (OpenMapTiles has an attribute `layer`), it is kept as
   `src_attr_<name>`.
2. A source code with no row in the table: the feature is written to
   a separate unmapped output with all attributes. It is counted.
3. A source layer that has no plane: the table says so, with a reason.
   Features are still kept as in rule 2.
4. Nothing is dropped to make a style look clean. Hiding is done in the
   style, not in transcoding.

## What is not transcoding

These are separate steps, with their own tools and records.

| Step | Question it answers |
|---|---|
| Geometry | Clip, simplify, or snap? Transcoding does not. Tile-clipped input stays tile-clipped. |
| Zoom range | At which zoom does a feature appear? Not decided here. `minzoom` is a display or bake choice. |
| Tile baking | Which tiles hold which features? EqualTiles are baked after transcoding. |
| Display | Colors, widths, density. A style reads `plane`, `class`, `rank`, `level`. |

### Light tiles and the world map

A published tile file holds less than the transcoded features. This is a choice of
the bake, not of transcoding, and each choice is written down.

- **Town files** keep the properties that the styles read. All `src_*` stay in the
  transcoded features ([record](runs/town-bundles-mlt.md)).
- **The world map** also leaves out features: small roads at low orders, boundaries at
  sea, and for now the green ([list](tile-production.md#what-the-file-holds)).
  In the version now in progress, the baker reads OpenStreetMap tags and writes
  yozora in one step. There is no file of transcoded features, so the counts of the
  next section do not exist for it yet. The table is
  [osm.csv](../mappings/osm.csv); the count of tags without a row is made from the source.

The bake order of EqualTiles is not the reading order and not the
display order. Transcoding fixes neither.

## Checks

Every run reports three counts:

- features in
- features out (mapped), and features unmapped
- codes not mapped (distinct source layer and code pairs)

Features in = features out + features unmapped. If not, it is a bug.

## Open

- **Open**: how `rank` is normalized across countries. bvmap gives
  width classes; other countries give grades.
- **Open**: whether `class` needs its own vocabulary list in
  `schema/yozora.md`, or stays free text per plane.
- **Open**: how to carry the source zoom range. It is dropped here
  because it is not transcoding. It may need a `src_` record.
