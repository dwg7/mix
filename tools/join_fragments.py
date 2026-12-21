"""Join polygon fragments that a source tile edge cut apart.

A tiled source cuts a polygon at every tile edge. The EqualTiles SPEC says a
building is never cut: it belongs whole to one tile. So the pieces must be
joined before baking. Pieces are joined when they come from different tiles,
carry equal attributes and share an edge of positive length (not just a
corner). Coordinates are in one common plane (the source world grid), where
a cut edge has the same coordinates in both tiles.
"""
from shapely.geometry import MultiPolygon
from shapely.ops import unary_union
from shapely.strtree import STRtree

# World grid units are source tile pixels; this is far below one pixel.
PRECISION = 0.001


def shares_an_edge(a, b):
    shared = a.intersection(b)
    return any(part.length > 0 for part in getattr(shared, "geoms", [shared]) if part.geom_type.endswith("LineString"))


def join_fragments(fragments):
    """fragments: list of (tile, key, polygon). Returns a list of
    (key, polygon, pieces) where pieces is the number of fragments joined.
    `key` is any hashable value; only fragments with equal keys are joined."""
    parent = list(range(len(fragments)))

    def find(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i

    tree = STRtree([f[2] for f in fragments])
    for i, (tile, key, geometry) in enumerate(fragments):
        for j in tree.query(geometry):
            j = int(j)
            if j <= i or fragments[j][0] == tile or fragments[j][1] != key:
                continue
            if shares_an_edge(geometry, fragments[j][2]):
                parent[find(j)] = find(i)
    groups = {}
    for i in range(len(fragments)):
        groups.setdefault(find(i), []).append(i)
    out = []
    for members in groups.values():
        key = fragments[members[0]][1]
        if len(members) == 1:
            out.append((key, fragments[members[0]][2], 1))
            continue
        joined = unary_union([fragments[i][2] for i in members])
        if joined.geom_type == "GeometryCollection":
            joined = MultiPolygon([g for g in joined.geoms if g.geom_type in ("Polygon", "MultiPolygon")])
        out.append((key, joined, len(members)))
    return out
