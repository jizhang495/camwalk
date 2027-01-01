"""Preview or open connected catalogue districts and rebuild the shared game layers."""

import argparse
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

import shapely as s

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/catalogue'))
from geometry import polygons

BOUNDARY = ROOT / 'shared/boundary.json'
CATALOGUE = ROOT / 'tools/catalogue'
GEO = ROOT / 'client/src/geo'


def load(path):
    return json.loads(path.read_text(encoding='utf8'))


def perimeter(current, districts, selected):
    """Return a single clockwise ring in east/south metres, without the closing point."""
    unknown = selected - districts.keys()
    if unknown:
        raise ValueError('Unknown district: ' + ', '.join(sorted(unknown)))
    # Keep the older hand-drawn streets until the complete approved perimeter
    # replaces them. Dissolve internal edges before rounding to centimetres.
    added = s.set_precision(s.union_all([districts[k] for k in sorted(selected)]), .01)
    area = added if selected == districts.keys() else s.union(s.set_precision(current, .01), added)
    if area.geom_type != 'Polygon' or area.interiors:
        raise ValueError('Open an adjoining district first. Travel needs one connected area without holes.')
    # Snapping near-coincident joins can leave a rail only a few centimetres
    # long. Omit these redundant vertices but preserve hand-drawn street bends.
    area = s.remove_repeated_points(area, tolerance=.5)
    if not area.is_valid or area.is_empty:
        raise ValueError('Invalid travel perimeter: ' + s.is_valid_reason(area))
    ring = list(s.orient_polygons(area).exterior.coords)[:-1]
    start = min(range(len(ring)), key=lambda i: (ring[i][1], ring[i][0]))
    return ring[start:] + ring[:start]


def block_ids(districts):
    ids = set()
    for district in districts:
        for block in load(CATALOGUE / 'blocks' / f'{district}.geojson')['features']:
            ids.update(block['properties']['buildings'])
    return ids


def missing(ids, directory=GEO):
    core = {b['id'] for b in load(GEO / 'city.json')['buildings']}
    region = {row.split(' ', 1)[0] for row in load(directory / 'region.json')['buildings']}
    return ids - core - region


def rebuild(raw, ids, ring):
    def run(script, *args):
        subprocess.run([sys.executable, '-B', script, *args], cwd=ROOT, check=True)

    # A stale or partial OSM cache must not replace the working map. Stage on
    # the same volume so the checked files can be installed by rename.
    with TemporaryDirectory(dir=ROOT / 'test-results') as temp:
        stage = Path(temp)
        rows = [f'  [{x:g}, {z:g}]' for x, z in ring]
        (stage / BOUNDARY.name).write_text('[\n' + ',\n'.join(rows) + '\n]\n', encoding='utf8', newline='\n')
        run('tools/region/build.py', raw, '--stage', stage)
        absent = missing(ids, stage)
        if absent:
            raise ValueError(f'Missing {len(absent)} selected footprints, including {min(absent)}. Check the extract.')
        for path in (GEO / 'region.json', GEO / 'mapContext.json', BOUNDARY):
            (stage / path.name).replace(path)
    # One process at a time so the large survey mosaics are released between steps.
    run('tools/terrain/generate.py')
    run('tools/terrain/shore.py')
    run('tools/heights/regional.py')
    subprocess.run(['node', '--import', 'tsx', 'tools/terrain/footway-gaps.ts'], cwd=ROOT, check=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('districts', nargs='*', help='District IDs to add, for example D04')
    parser.add_argument('--all', action='store_true', help='Use the complete catalogue perimeter')
    parser.add_argument('--rebuild', type=Path, metavar='RAW', help='Write the boundary and rebuild from read.py output')
    args = parser.parse_args()
    if bool(args.districts) == args.all:
        parser.error('Choose one or more district IDs or --all')
    if args.rebuild and not args.rebuild.is_file():
        parser.error('Missing regional extract. Run tools/region/read.py first.')
    projection = load(GEO / 'city.json')['projection']
    districts = {key: area for key, area, _ in polygons(CATALOGUE / 'districts.geojson', projection)}
    selection = set(districts) if args.all else set(args.districts)
    current = s.Polygon(load(BOUNDARY))
    try:
        ring = perimeter(current, districts, selection)
    except ValueError as e:
        parser.error(str(e))
    ids = block_ids(selection)
    print(f'{current.area/1e6:.3f} -> {s.Polygon(ring).area/1e6:.3f} km², {len(ring)} vertices, '
          f'{len(missing(ids))} of {len(ids)} selected footprints to import', flush=True)
    if args.rebuild:
        rebuild(args.rebuild.resolve(), ids, ring)
