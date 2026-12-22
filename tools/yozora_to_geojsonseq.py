"""Write a yozora transcode output as GeoJSONSeq for cosmotiler.

cosmotiler reads the properties `layer`, `kind`, `kind_detail`, `class`,
`name`, `ref`, `min_order` and `max_order`. This copies the yozora plane
into `layer` and the yozora class into `kind` and `class`, and keeps every
other property as it is. Usage:
    yozora_to_geojsonseq.py IN.geojsonl OUT.geojsonl [--no-attributes]
With --no-attributes only plane, class, rank, level, state and name are kept.
With --builtin-layers `layer` is one of the five names of the cosmotiler
`equaltiles` schema (earth, landuse, water, roads, places) and the yozora plane
goes to `kind_detail`. cosmotiler ignores a `layer` it does not know.
"""
import json
import sys

KEEP = ("plane", "class", "rank", "level", "state", "name")


BUILTIN = {"transport": "roads", "works": "roads", "label": "places", "stream": "water",
           "building": "landuse", "contour": "earth", "boundary": "earth", "zone-outline": "landuse"}


def builtin_layer(properties):
    plane, cls = properties["plane"], properties["class"]
    if plane == "zone":
        return {"water": "water", "land": "earth"}.get(cls, "landuse")
    return BUILTIN[plane]


def convert(properties, keep_all=True, builtin=False):
    p = dict(properties) if keep_all else {k: properties[k] for k in KEEP if k in properties}
    p["kind"] = properties["class"]
    if builtin:
        p["layer"] = builtin_layer(properties)
        p["kind_detail"] = properties["plane"]
    else:
        p["layer"] = properties["plane"]
    return p


def main(argv):
    keep_all = "--no-attributes" not in argv
    args = [a for a in argv if not a.startswith("--")]
    n = 0
    with open(args[0], encoding="utf-8") as src, open(args[1], "w", encoding="utf-8") as out:
        for line in src:
            f = json.loads(line)
            f["properties"] = convert(f["properties"], keep_all, "--builtin-layers" in argv)
            out.write(json.dumps(f, ensure_ascii=False) + "\n")
            n += 1
    print(n, "features")


if __name__ == "__main__":
    main(sys.argv[1:])
