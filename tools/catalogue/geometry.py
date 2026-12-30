"""Optional offline geometry audit. Run after npm run districts with Shapely 2."""

import argparse
import json
from pathlib import Path

import shapely as sh
from shapely.geometry import shape

HERE = Path(__file__).resolve().parent
EPS = 0.001  # m², for round trips between WGS84 and local metres


def load(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def polygons(path, projection):
    origin = [projection["lon"], projection["lat"]]
    scale = [projection["east"], -projection["north"]]
    for feature in load(path)["features"]:
        key = feature["id"]
        geo = feature["geometry"]
        if geo["type"] != "Polygon" or any(r[0] != r[-1] for r in geo["coordinates"]):
            raise ValueError(f"{key} must be a single polygon with closed rings")
        raw = shape(geo)
        polygon = sh.transform(raw, lambda xy: (xy - origin) * scale)
        for g in (raw, polygon):
            if g.is_empty or not g.is_valid:
                raise ValueError(f"Invalid polygon {key} ({sh.is_valid_reason(g)})")
        yield key, polygon, feature["properties"]


def check_coverage(label, parts, boundary=None):
    # The union catches unfilled holes. Check overlap separately so it cannot
    # cancel out an equally large gap elsewhere in the same district.
    union = sh.union_all(parts)
    overlap = sum(g.area for g in parts) - union.area
    if overlap > EPS:
        raise ValueError(f"{label} has {overlap:.5f} m² of overlap")
    if boundary is not None:
        for kind, diff in (("gap", boundary - union), ("spill", union - boundary)):
            if diff.area > EPS:
                largest = max(sh.get_parts(diff), key=lambda p: p.area)
                point = largest.representative_point()
                raise ValueError(
                    f"{label} has {diff.area:.5f} m² of {kind} near X {point.x:.2f} Z {point.y:.2f}"
                )


def audit(outlines, complete):
    projection = load(HERE.parents[1] / "client/src/geo/city.json")["projection"]
    districts, blocks, owners = {}, {}, {}
    for district, area, _ in polygons(HERE / "districts.geojson", projection):
        if district in districts or area.interiors:
            raise ValueError(f"Duplicate district or district with holes {district}")
        districts[district] = area
        local = []
        for block, plot, props in polygons(HERE / "blocks" / f"{district}.geojson", projection):
            if block in blocks:
                raise ValueError(f"Duplicate block {block}")
            blocks[block] = plot
            local.append(plot)
            sh.prepare(plot)
            for uid in props["buildings"]:
                if uid in owners:
                    raise ValueError(f"{uid} belongs to both {owners[uid]} and {block}")
                owners[uid] = block
        check_coverage(district, local, area)
    if not owners:
        raise ValueError("The catalogue contains no footprint assignments")
    check_coverage("Districts", list(districts.values()))

    seen = set()
    for row in outlines:
        uid = row["id"]
        if uid in seen or uid not in owners:
            raise ValueError(f"Duplicate or unassigned outline {uid}")
        seen.add(uid)
        footprint = sh.Polygon(row["points"], row.get("holes"))
        if footprint.is_empty or not footprint.is_valid:
            raise ValueError(f"Invalid footprint {uid} ({sh.is_valid_reason(footprint)})")
        plot = blocks[owners[uid]]
        if not plot.covers(footprint) and (footprint - plot).area > EPS:
            raise ValueError(f"{uid} extends outside its block {owners[uid]}")
    missing = owners.keys() - seen
    print(f"{len(districts)} districts, {len(blocks)} blocks, {len(seen)}/{len(owners)} footprints checked")
    if missing:
        message = f"{len(missing)} missing outlines, including {min(missing)}. Import the optional OSM survey."
        if complete:
            raise ValueError(message)
        print(message)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("outlines", type=Path, help="test-results/districts/outlines.json")
    parser.add_argument("--complete", action="store_true", help="Require every catalogue outline")
    args = parser.parse_args()
    try:
        audit(load(args.outlines), args.complete)
    except ValueError as error:
        parser.error(str(error))
