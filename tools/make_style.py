#!/usr/bin/env python3
"""Write the yozora nightsky and starlight styles (MapLibre style JSON).

A style reads only plane, class, rank, level, state. It knows no country
codes. Layer order = plane order (schema/yozora.md). Palettes are taken
from the bvmap nightsky and starlight styles (same grays, same roles).

Usage: make_style.py OUT_DIR [--rail-over-road|--road-over-rail]
Data source name is "yozora"; the viewer supplies its GeoJSON.
"""
import json, os, sys

P = {
 "nightsky": dict(bg="rgb(47,58,48)", water="rgb(30,40,43)", coast="rgb(161,167,161)", river="rgb(81,90,82)",
   waterline="rgb(169,175,170)", boundary="rgb(203,208,203)", contour="rgb(110,118,110)", landform="rgb(116,124,117)",
   road_casing="rgb(161,167,161)", road_fill="rgb(47,58,48)", road_hidden="rgba(161,167,161,0.5)",
   rail="rgb(161,167,161)", bld_fill="rgb(61,72,62)",
   struct="rgb(116,124,116)", power="rgb(150,157,151)", outline="rgb(117,125,118)", cover="rgb(54,67,55)", settle="rgb(56,63,58)",
   text="rgb(234,237,234)", halo="rgb(38,48,39)", elev="rgb(110,118,110)", edge="rgb(150,157,151)", sym="rgb(150,157,151)"),
 "starlight": dict(bg="rgb(255,255,255)", water="rgb(212,213,215)", coast="rgb(100,100,100)", river="rgb(209,209,209)",
   waterline="rgb(88,88,88)", boundary="rgb(40,42,44)", contour="rgb(168,169,172)", landform="rgb(161,161,161)",
   road_casing="rgb(100,100,100)", road_fill="rgb(255,255,255)", road_hidden="rgba(100,100,100,0.5)",
   rail="rgb(100,100,100)", bld_fill="rgb(234,235,237)",
   struct="rgb(160,161,163)", power="rgb(113,114,116)", outline="rgb(158,159,162)", cover="rgb(244,245,244)", settle="rgb(241,241,243)",
   text="rgb(0,0,0)", halo="rgb(255,255,255)", elev="rgb(168,169,172)", edge="rgb(113,114,116)", sym="rgb(113,114,116)"),
}
GLYPHS = "https://stars.optgeo.org/font/{fontstack}/{range}"
FONT = ["Noto Sans JP Regular"]

def zoom_w(scale, add=0):
    # width in px from rank (0..1) and zoom; rank-less features count as 0.3
    w = ["interpolate", ["linear"], ["coalesce", ["get", "rank"], 0.3], 0.1, 1.0, 0.5, 3.0, 0.9, 6.0, 1.0, 7.0]
    return ["interpolate", ["exponential", 1.6], ["zoom"], 12, ["+", ["*", w, 0.35 * scale], add], 16, ["+", ["*", w, scale], add], 20, ["+", ["*", w, 8 * scale], add]]

def zoom_r(scale=1.0):
    # radius in px of a point symbol from rank (0..1) and zoom, in the family of zoom_w:
    # rank weights the size, zoom scales it (exponential). Like every other size in the
    # styles it follows the Mercator zoom; there is no extra concentration or latitude term.
    r = ["interpolate", ["linear"], ["coalesce", ["get", "rank"], 0.3], 0.1, 2.0, 0.6, 3.4, 1.0, 4.0]
    return ["interpolate", ["exponential", 1.6], ["zoom"], 15, ["*", r, 0.6 * scale], 16, ["*", r, scale], 20, ["*", r, 3 * scale]]

def build(name, pal, rail_over_road=True):
    f = lambda plane, *cond: ["all", ["==", ["get", "plane"], plane], *cond]
    cls = lambda c: ["==", ["get", "class"], c]
    lvl = lambda op, n: [op, ["get", "level"], n]
    st = lambda *s: ["in", ["get", "state"], ["literal", list(s)]]
    L = [{"id": "background", "type": "background", "paint": {"background-color": pal["bg"]}}]
    def add(id, type, flt, paint, layout=None, **kw):
        d = {"id": id, "type": type, "source": "yozora", "filter": flt, "paint": paint}
        if layout: d["layout"] = layout
        d.update(kw); L.append(d)
    # 1 zone: water -> land -> landcover -> settlement -> regulated
    add("1-zone-land", "fill", f("zone", cls("land")), {"fill-color": pal["bg"]})
    add("1-zone-water", "fill", f("zone", cls("water")), {"fill-color": pal["water"]})
    add("1-zone-landcover", "fill", f("zone", cls("landcover"), ["==", ["geometry-type"], "Polygon"]), {"fill-color": pal["cover"]})
    add("1-zone-settlement", "fill", f("zone", cls("settlement"), ["==", ["geometry-type"], "Polygon"]), {"fill-color": pal["settle"]})
    # 2 contour
    add("2-contour-landform", "line", f("contour", cls("landform-line")), {"line-color": pal["landform"], "line-width": 0.8})
    add("2-contour-line", "line", f("contour", cls("contour")), {"line-color": pal["contour"], "line-width": 0.7})
    add("2-contour-depth", "line", f("contour", cls("depth-contour")), {"line-color": pal["contour"], "line-width": 0.7})
    add("2-contour-value", "symbol", f("contour", cls("elevation-value")),
        {"text-color": pal["elev"], "text-halo-color": pal["bg"], "text-halo-width": 1},
        {"text-field": ["get", "name"], "text-font": FONT, "text-size": 10})
    # 3 stream
    add("3-stream-river", "line", f("stream", cls("river-centerline")), {"line-color": pal["river"], "line-width": 1})
    add("3-stream-waterline", "line", f("stream", cls("waterline")), {"line-color": pal["waterline"], "line-width": 1})
    add("3-stream-annotation", "line", f("stream", cls("water-line-annotation")), {"line-color": pal["waterline"], "line-width": 0.8})
    add("3-stream-coast", "line", f("stream", cls("coastline")), {"line-color": pal["coast"], "line-width": 1})
    # 4 boundary
    add("4-boundary", "line", f("boundary"), {"line-color": pal["boundary"], "line-width": ["interpolate", ["linear"], ["get", "rank"], 0.4, 0.8, 0.9, 2]},
        {"line-join": "round"})
    # 5 transport and 6 building are emitted together below (level rule)
    # rail/road order is a display parameter
    def road(level_cond, tag):
        vis = st("surface", "bridge")
        hid = st("tunnel")
        add(f"5-road-tunnel-{tag}", "line", f("transport", cls("road"), lvl(*level_cond), hid),
            {"line-color": pal["road_hidden"], "line-width": zoom_w(1.0), "line-dasharray": [2, 2]})
        add(f"5-road-casing-{tag}", "line", f("transport", cls("road"), lvl(*level_cond), vis),
            {"line-color": pal["road_casing"], "line-width": zoom_w(1.0, 1.6)}, {"line-cap": "butt", "line-join": "round"})
        add(f"5-road-fill-{tag}", "line", f("transport", cls("road"), lvl(*level_cond), vis),
            {"line-color": pal["road_fill"], "line-width": zoom_w(1.0)}, {"line-cap": "butt", "line-join": "round"})
    def rail(level_cond, tag):
        add(f"5-rail-underground-{tag}", "line", f("transport", cls("rail"), lvl(*level_cond), st("underground", "tunnel")),
            {"line-color": pal["road_hidden"], "line-width": zoom_w(0.64), "line-dasharray": [3, 2]})
        add(f"5-rail-{tag}", "line", f("transport", cls("rail"), lvl(*level_cond), st("surface", "bridge")),
            {"line-color": pal["rail"], "line-width": zoom_w(0.64)})
    def transport_extras():
        add("5-rail-track", "line", f("transport", cls("rail-track")), {"line-color": pal["rail"], "line-width": 1}, minzoom=16)
        add("5-ferry", "line", f("transport", cls("ferry")),
            {"line-color": pal["waterline"], "line-width": zoom_w(0.5), "line-dasharray": [4, 3]})
        add("5-road-edge", "line", f("transport", cls("road-edge")), {"line-color": pal["edge"], "line-width": 1}, minzoom=17)
        # ETAK road areas are clipped polygons, so their outlines include tile edges.
        non_etak = ["!=", ["coalesce", ["get", "src_dataset"], ""], "etak"]
        add("5-road-component", "line", f("transport", cls("road-component"), non_etak),
            {"line-color": pal["edge"], "line-width": 0.8}, minzoom=17)
    # 6 building: above transport (decided). Per-feature level is the
    # exception (schema/yozora.md): level 0 follows plane order, then each
    # level >= 1 draws transport, then building, above all of level 0.
    def building(level_cond, tag):
        add(f"6-building-fill-{tag}", "fill", f("building", lvl(*level_cond)), {"fill-color": pal["bld_fill"]})
    for tag, cond in (("L0", ("==", 0)), ("L1", ("==", 1)), ("L2", (">=", 2))):
        for fn in ((road, rail) if rail_over_road else (rail, road)):
            fn(cond, tag)
        if tag == "L0": transport_extras()
        building(cond, tag)
    # 7 works: structure -> utility
    add("7-structure-fill", "fill", f("works", cls("structure"), ["==", ["geometry-type"], "Polygon"]), {"fill-color": pal["struct"]})
    add("7-structure-line", "line", f("works", cls("structure"), ["==", ["geometry-type"], "LineString"]), {"line-color": pal["struct"], "line-width": 1.5})
    add("7-power-line", "line", f("works", cls("power-line")), {"line-color": pal["power"], "line-width": 0.6, "line-dasharray": [4, 3]})
    # 8 zone-outline
    add("8-zone-outline", "line", f("zone-outline"), {"line-color": pal["outline"], "line-width": 0.8})
    # 9 label: symbol -> text; road number. The symbol (a point without text) is the lowest
    # of the label plane (schema/yozora.md): the text layers below are drawn above it.
    add("9-label-symbol", "circle", f("label", cls("symbol"), ["==", ["geometry-type"], "Point"]),
        {"circle-color": pal["sym"], "circle-radius": zoom_r(), "circle-stroke-color": pal["halo"], "circle-stroke-width": 0.8},
        minzoom=15)
    tp = {"text-color": pal["text"], "text-halo-color": pal["halo"], "text-halo-width": 1}
    add("9-label-symbol-text", "symbol", f("label", cls("symbol-text")), tp,
        {"text-field": ["get", "name"], "text-font": FONT, "text-size": 11, "text-anchor": "left", "text-offset": [0.6, 0]})
    # text: places and water names (points), road names (lines, set along the line),
    # address numbers (points of rank below 0.1, small, only close up)
    pt = ["==", ["geometry-type"], "Point"]
    # names from bvmap and MTK have no rank: without a fallback they match neither layer
    rank = ["coalesce", ["get", "rank"], 0.3]
    add("9-label-text", "symbol", f("label", cls("text"), pt, [">=", rank, 0.1]), tp,
        {"text-field": ["get", "name"], "text-font": FONT, "text-size": 12})
    add("9-label-text-line", "symbol", f("label", cls("text"), ["==", ["geometry-type"], "LineString"]), tp,
        {"text-field": ["get", "name"], "text-font": FONT, "text-size": 11, "symbol-placement": "line",
         "text-max-angle": 30}, minzoom=14)
    add("9-label-address", "symbol", f("label", cls("text"), pt, ["<", rank, 0.1]), tp,
        {"text-field": ["get", "name"], "text-font": FONT, "text-size": 9, "text-allow-overlap": False}, minzoom=17)
    add("9-label-road-number", "symbol", f("label", cls("road-number")), tp, {"text-field": ["get", "name"], "text-font": FONT, "text-size": 10})
    return {"version": 8, "name": f"yozora-{name}", "glyphs": GLYPHS,
            "sources": {"yozora": {"type": "geojson", "data": "data.geojson"}}, "layers": L}

def main(out, rail_over_road=True):
    os.makedirs(out, exist_ok=True)
    for name, pal in P.items():
        json.dump(build(name, pal, rail_over_road), open(f"{out}/yozora-{name}.json", "w"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    a = sys.argv[1:]
    main(a[0], "--road-over-rail" not in a)
