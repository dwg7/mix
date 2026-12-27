# LINZ mapping pilot

[Issue #156](https://github.com/dwg7/mix/issues/156) tests a small area
of Wellington / Te Whanganui-a-Tara. [linz.csv](linz.csv) uses the
existing yozora classes. The rows describe this pilot.

| Input | Use in the pilot |
| --- | --- |
| [NZ Building Outlines](https://data.linz.govt.nz/layer/101290-nz-building-outlines/) | Use footprint polygons. Keep the LINZ building ID in the source record. |
| [NZ Addresses: Roads](https://data.linz.govt.nz/layer/123110-nz-addresses-roads/) | Use named road geometry and keep its road ID and full name. The source is for addressing. Rank 0.4, level 0 and surface are trial drawing defaults. |
| [NZ Coastlines and Islands Polygons](https://data.linz.govt.nz/layer/51153-nz-coastlines-and-islands-polygons-topo-150k/) | Use the land polygon at mean high water. Derive sea as the local window less land, and draw the original boundary as coastline. |
| [NZ Place Names](https://data.linz.govt.nz/layer/51681-nz-place-names-nzgb/) | Use current named points from the Gazetteer, including recorded unofficial names. Keep the spelling, macrons, source ID and status. Rank 0.4 is a trial value. |

The address-road source can repeat geometry where roads have more than
one name. It does not describe the physical formation or vertical
separation. [Topo50 road centrelines](https://data.linz.govt.nz/layer/50329-nz-road-centrelines-topo-150k/)
are a distinct candidate for a later transport check. Gazetteer points
represent names even when the named feature is an area or a line.
The pilot uses the Gazetteer's point and does not create new label
anchors from other geometries.

Source credit is Toitū Te Whenua Land Information New Zealand, with the
New Zealand Geographic Board for the Gazetteer. See the individual
dataset pages for the CC BY 4.0 terms.
