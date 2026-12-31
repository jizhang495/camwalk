"""Survey broad tree crowns in reviewed catalogue blocks. No network or full raster mosaics."""
import argparse
from contextlib import ExitStack
from math import ceil, floor
from pathlib import Path
import sys

import numpy as np
import rasterio
from rasterio.merge import merge
import shapely as s

from generate import REGIONAL_TILES
from hydro import GEO, ROOT, points, regional
from west_canopy import FIRST_HASH, HALO, VEG, choose, measure, open_tile, save, survey, transforms

sys.path.insert(0, str(ROOT / 'tools/catalogue'))
from geometry import load, polygons

# Only add blocks after checking photographs and the local place plans.
# A narrow strip beyond G006 includes the opposite riverbank at FP 11.
BLOCKS = {
    'D04': ['G006', 'G035', 'B732', 'B786', 'B788', 'B789', 'B797', 'B799',
            'B800', 'B803', 'B804', 'B809', 'B810'],
    'D05': ['B808', 'B808-U3', 'B808-U5', 'B812', 'B812-U1'],
}
# At a newly reviewed approach keep the first pass within 40 m of the
# photographed way. Elsewhere in these blocks leave the existing trees alone.
APPROACHES = {
    'B732': ('w3997870',),  # Newnham, Geograph 7077336 and 6892937
    'B786': ('w4159701', 'w4159702'),  # Lacies Farm and Broadway, April–May 2026
    'B789': ('w4159701',),
    'B800': ('w4159701',),
    'B808': ('w4079964',),  # Grantchester Road, Geograph 8270657 and 6526407
    'B808-U3': ('w4079967',),  # Church Lane, The Meadow Lark
    'B808-U5': ('w4079967',),
    'B812': ('w4079896',),  # Maris Lane and the office grounds
    'B812-U1': ('w4079896',),
}
FIRST = {
    'TL4050': 'df574d536b4d139d3b49e8107d72a7053bf74ffb564d2af0435a2bfb8534d5ad',
    'TL4055': FIRST_HASH,
    'TL4060': '9b4ff889951cbb71fd8c4fb78db3a3731d4e788a636968a8dceb5f060a9ad355',
    'TL4550': '117e863ae456749ab48c31a08b71a5479cf1ce256bf12f911b0677134c094a51',
    'TL4555': '5eca72b25b510162b40313e9c9e7c0435e32455875a6026d626e5604eda0d099',
    'TL4560': 'f620cdbb4831aa522fc14b95e0fe55e5abad819c21b099c9d53a12504c37b63d',
}


def footprint(projection, roads):
    wanted = {way for group in APPROACHES.values() for way in group}
    corridors = {}
    for row in roads:
        uid, _, encoded = row.split(' ')
        if uid in wanted:
            corridors[uid] = s.LineString(points(encoded)).buffer(40)
    sites = []
    for district, ids in BLOCKS.items():
        path = ROOT / 'tools/catalogue/blocks' / f'{district}.geojson'
        areas = {uid: area for uid, area, _ in polygons(path, projection)}
        for uid in ids:
            site = areas[uid]
            if uid == 'G006':
                site = site.buffer(32)
            if uid in APPROACHES:
                site = site.intersection(s.union_all([corridors[w] for w in APPROACHES[uid]]))
            sites.append(site)
    zone = s.union_all(sites)
    boundary = s.Polygon(load(ROOT / 'shared/boundary.json'))
    if not boundary.buffer(33).covers(zone):
        raise ValueError('Open the selected districts before surveying their trees')
    return zone


def windows(area, step=512):
    """Overlap the return grids, keeping each pixel as a peak centre exactly once."""
    left, bottom, right, top = area.bounds
    for y in range(ceil(top), floor(bottom), -step):
        for x in range(floor(left), ceil(right), step):
            east, south = min(x + step, ceil(right)), max(y - step, floor(bottom))
            if area.intersects(s.box(x, south, east, y)):
                yield x - HALO, south - HALO, east + HALO, y + HALO


def crop(tiles, bounds):
    data, _ = merge(tiles, bounds=bounds, nodata=np.nan)
    if not np.isfinite(data).all():
        raise ValueError(f'Incomplete survey at {bounds}')
    return data[0]


def candidates(area, world):
    # Windows can straddle a 5 km sheet edge. Stitch only the small crop
    # needed for this set of peaks, sharing the checked archives throughout.
    hashes = survey.HASH | REGIONAL_TILES
    ground, first, last = [], [], []
    sections = list(windows(area))
    with rasterio.Env(GDAL_CACHEMAX=4*1024*1024), ExitStack() as stack:
        for key, digest in FIRST.items():
            x, y = 500000 + int(key[2:4])*1000, 200000 + int(key[4:])*1000
            bounds = (x, y, x+5000, y+5000)
            if not any(s.box(*bounds).intersects(s.box(*w)) for w in sections):
                continue
            for tiles, path in [(first, VEG / '.venv' / f'{key}.zip'),
                                (ground, survey.CACHE / f'dtm-{key}.zip'),
                                (last, survey.CACHE / f'last_return_dsm-{key}.zip')]:
                src = stack.enter_context(open_tile(path, digest if tiles is first else hashes[path.name]))
                if src.crs.to_epsg() != 27700 or src.res != (1, 1) or tuple(src.bounds) != bounds:
                    raise ValueError(f'Unaligned survey in {path}')
                tiles.append(src)
        for bounds in sections:
            returns = (crop(tiles, bounds) for tiles in (ground, first, last))
            for score, i, j, height, radius in measure(*returns):
                x, z = world(bounds[0]+j+.5, bounds[3]-i-.5)
                yield score, x, z, height, radius


def road_margin(tags, way=None):
    # Keep leaning trunks and root flares clear of paths, pavements and decks.
    margins = {'motorway': 12, 'trunk': 11, 'primary': 9.5, 'secondary': 9, 'tertiary': 8,
               'residential': 7, 'living_street': 7, 'unclassified': 7, 'service': 4,
               'pedestrian': 4.5, 'track': 4, 'cycleway': 3.1, 'steps': 3.1}
    width = tags.get('width', '')
    half = float(width) / 2 if width.replace('.', '', 1).isdigit() else 0
    margin = margins.get(tags.get('highway'), 3)
    # https://www.geograph.org.uk/photo/8306521, 28 April 2026. The crown
    # behind the black barn stands between Coton Road and the farm lane.
    # Allow over 1.4 m beyond the 5.9 m road and its 1.88 m pavement.
    if way == 'w4159701' and tags.get('highway') == 'tertiary':
        margin = 6.25
    if way == 'w108883396' and tags.get('highway') == 'service':
        margin = 3.6  # 1.8 m beyond the edge of the private lane
    return max(margin, half+2, 5.5 if tags.get('bridge') else 0)


def grantchester():
    # Local details beyond the mapped roads, water, roofs and tree markers.
    return [
        s.Point(-1013.2, 1755.8).buffer(11),  # FP 11 willow, w103994052
        s.Point(-1208, 2042).buffer(5.2),  # paired gates on w4159699
        s.box(-1394, 2490, -1382, 2496),  # n11669056175
        s.Point(-1412.74, 2584.99).buffer(1.5),  # bench by w497478664
        s.box(-1446, 2865, -1388, 2952),  # w82623474, tea garden plan
        s.box(-1478, 2770, -1458, 2804),  # path mouth by w1259660901
        s.box(-1550, 2656, -1531, 2675),  # n3908795056 and pub green
        s.Point(-1606.8, 2624.77).buffer(6.5),  # Old School w179316397, stem beside the gate
        s.Point(-1630.925, 2604.234).buffer(6.5),  # King's Cottage w179316414, magnolia
        s.Point(-1701.49, 2565.81).buffer(6.5),  # Grant Cottages w179316483
        s.box(-1533, 2795, -1494, 2812).buffer(2),  # w34617230 tower and porch
        s.Polygon([(-1523, 2643), (-1515, 2633), (-1482, 2636)]),  # w108883430 forecourt
    ]


def trumpington():
    # Keep planting behind Nos 2–22. Bidwells' aerial view of No 18
    # also shows two outbuildings missing from the mapped roofs.
    return [
        s.LineString([(-614, 3305), (-532, 3334)]).buffer(7),
        s.box(-596, 3298, -584, 3309),  # garage
        s.box(-583, 3286, -563, 3297),  # studio
        s.box(-483, 3272, -449, 3306),  # w150907263 terrace and cycle stands
        s.box(-387, 3453, -346, 3498),  # w150899996 glass extension and ramp
    ]


def obstacles(region, zone):
    nearby = zone.buffer(20)
    s.prepare(nearby)
    buildings = [p for p in map(regional, region['buildings']) if nearby.intersects(p)]
    forbidden = grantchester() + trumpington()
    for layer, margin in [('water', 2.5), ('railReserves', 2)]:
        forbidden.extend(p.buffer(margin) for p in map(regional, region[layer]) if nearby.intersects(p))
    for layer in ['roads', 'railways']:
        for row in region[layer]:
            uid, index, encoded = row.split(' ')
            line = s.LineString(points(encoded))
            if nearby.intersects(line):
                margin = 6 if layer == 'railways' else road_margin(region['properties'][int(index)], uid)
                forbidden.append(line.buffer(margin))
    for poi in region['pois']:
        forbidden.extend(s.Point(poi[key]).buffer(3) for key in ('point', 'view'))
    previous = list(points(region['trees']))
    previous.extend((x/10, z/10) for x, z, *_ in load(VEG / 'westCanopy.json'))
    # Existing surveyed stems in meadowLarkTerrace.ts and marisLane.ts.
    previous.extend([(-497.7, 3299.1), (-489.8, 3302.3), (-484.85, 3304.5),
                     (-376.07, 3472.34), (-446.87, 3407.83)])
    return forbidden, buildings, previous


def generate():
    city = load(GEO / 'city.json')
    origin = city['projection']
    # Leave the core and its detailed fixtures to the existing surveys.
    core = s.box(*city['bounds'][0], *city['bounds'][1]).buffer(24)
    del city
    region = load(GEO / 'region.json')
    zone = footprint(origin, region['roads']).difference(core)
    exclusions = obstacles(region, zone)
    del region
    grid, world = transforms(origin)
    samples = sorted(candidates(s.transform(zone, grid, interleaved=False), world))
    s.prepare(zone)
    ordered = ((x, z, h, r) for _, x, z, h, r in samples)
    return choose(ordered, zone.covers, *exclusions)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out', type=Path, default=VEG / 'districtCanopy.json')
    parser.add_argument('--check', action='store_true', help='compare with existing output without writing')
    args = parser.parse_args()
    save(generate(), args.out, args.check)
