# IGN BD TOPO mapping (Brest pilot)

[BD TOPO](https://www.data.gouv.fr/datasets/bd-topo-r) is IGN's
topographic vector database. The [Géoplateforme WFS](https://geoservices.ign.fr/services-web-experts)
serves the pilot layers under `BDTOPO_V3`. Data credit: © IGN,
BD TOPO, Licence Ouverte 2.0. See the [content specification](https://geoservices.ign.fr/sites/default/files/2025-08/DC_BDTOPO_3-5.pdf).

[ign-bdtopo.csv](ign-bdtopo.csv) is limited to the harbor pilot.
It uses existing yozora classes.

- Use the building footprint in two dimensions.
- Keep in-service, non-fictitious road segments. Use a trial rank of
  0.4 for all roads. Retain the original importance for later work.
- Read `position_par_rapport_au_sol` as an integer. Group it as
  `below`, `surface`, or `above` in the pilot input. Copy positive
  values into `pilot_level`. Use level 0 with the existing tunnel
  style for negative values. Retain the source value. A positive
  value indicates a raised segment, which can also be on an embankment.
- Use the high-water land–sea limit as the coastline. Use it to
  separate ground into land and sea, with commune polygons to identify
  the land side. Add permanent, in-service surface water.
- Keep the original IGN `cleabs` and source fields in the mapped
  intermediate. The compact town archive keeps the display fields.

The pilot does not cover road ranks, rail, names as a separate layer,
or tidal flats as a separate surface.
