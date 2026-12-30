"""Optional local map outlines from the 16 December 2026 Geofabrik Cambridgeshire extract.

Run npm run districts before and after this command. © OpenStreetMap contributors, ODbL 1.0.
"""
import argparse
import json
from collections import defaultdict
from pathlib import Path

import osmium

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / 'test-results/districts'
PROJECTION = json.loads((ROOT / 'client/src/geo/city.json').read_text(encoding='utf8'))['projection']


def ring(nodes):
    # CamWalk rings omit the repeated closing point. Positive Z points south.
    p = PROJECTION
    return [(round((n.lon - p['lon']) * p['east'], 2),
             round((p['lat'] - n.lat) * p['north'], 2)) for n in nodes][:-1]


def extract(path, bounds):
    requested = defaultdict(list)
    for uid in bounds:
        requested[uid.split('.')[0]].append(uid)

    # Osmium area IDs encode ways as 2 * ID and relations as 2 * ID + 1.
    area_ids = {2 * int(key[1:]) + (key[0] == 'r') for key in requested}
    areas = (osmium.FileProcessor(path).with_locations().with_areas()
             .with_filter(osmium.filter.EntityFilter(osmium.osm.AREA))
             .with_filter(osmium.filter.IdFilter(area_ids)))
    result = {}
    for area in areas:
        key = ('w' if area.from_way() else 'r') + str(area.orig_id())
        if not area.tags.get('building'):
            raise ValueError(f'{key} is no longer a building')
        tags = {k: area.tags[k] for k in ('building', 'name', 'addr:housenumber', 'addr:street')
                if k in area.tags}
        parts = []
        for outer in area.outer_rings():
            part = {'points': ring(outer), 'tags': tags}
            holes = [ring(hole) for hole in area.inner_rings(outer)]
            if holes:
                part['holes'] = holes
            parts.append(part)
        # Roman Courts (r1735863 and r1735863.2) is numbered west to east.
        # Do not depend on the order in which the PBF yields the outer rings.
        parts.sort(key=lambda part: min(part['points']))
        ids = sorted(requested[key], key=lambda uid: int(uid.partition('.')[2] or 1))
        if len(parts) != len(ids):
            raise ValueError(f'{key} has {len(parts)} parts, expected {len(ids)}')
        for uid, part in zip(ids, parts):
            left, top, right, bottom = bounds[uid]
            if any(not (left - .01 <= x <= right + .01 and top - .01 <= z <= bottom + .01)
                   for x, z in part['points']):
                raise ValueError(f'{uid} extends past its block bounds')
            result[uid] = {'id': uid, **part}
    missing = bounds.keys() - result.keys()
    if missing:
        raise ValueError(f'Missing {len(missing)} survey outlines including {min(missing)}')
    return [result[uid] for uid in sorted(result)]


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pbf', type=Path, help='Local Cambridgeshire .osm.pbf file')
    args = parser.parse_args()
    manifest = OUTPUT / 'survey-ids.json'
    if not manifest.is_file():
        parser.error('Run npm run districts to generate survey-ids.json first')
    try:
        outlines = extract(args.pbf, json.loads(manifest.read_text(encoding='utf8')))
    except (OSError, RuntimeError, ValueError) as error:
        parser.error(f'{error}. Check the local extract against the catalogue snapshot.')
    (OUTPUT / 'survey.json').write_text(
        json.dumps(outlines, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
    print(f'Imported {len(outlines)} survey outlines. Run npm run districts to update the map.')
