"""Assemble a compact rendering and collision layer on top of the surveyed centre."""
import argparse
import json
from collections import Counter
import sys
from pathlib import Path

import shapely as s

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'terrain'))
from hydro import points

geo = Path('client/src/geo')
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('raw', type=Path)
parser.add_argument('--stage', type=Path, help='Read a proposed boundary and write both map layers here')
args = parser.parse_args()
destination = args.stage or geo
load = lambda path: json.loads(Path(path).read_text(encoding='utf8'))
centre = load(geo / 'city.json') | load(geo / 'landscape.json')
boundary = s.Polygon(load((args.stage or Path('shared')) / 'boundary.json'))
assert boundary.is_valid
# Carry streets and buildings past the playable edge into the distance fog.
extent = boundary.buffer(320, quad_segs=4)
s.prepare(extent)
# Map-only continuation beyond the scenery. Detail falls away with distance.
surround = boundary.buffer(2100)
detail = boundary.buffer(800)
for area in (surround, detail):
    s.prepare(area)
backdrop = {k: [] for k in ('fields', 'water', 'buildings', 'major', 'streets', 'lanes', 'walks', 'railways')}
core = s.box(*centre['bounds'][0], *centre['bounds'][1])
layers = ['buildings', 'roads', 'grass', 'water', 'railways', 'railReserves']
existing = {k: {f['id'] for f in centre.get(k, [])} for k in layers}
alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
tags = {}
rows = {name: [] for name in layers}
parts = {name: Counter() for name in layers}
trees = []
solids = []
paths = []
tracks = []
crossings = []
level_crossings = []
places = {}
# Names and IDs selected from this extract. Include one destination per
# landmark, even where several stops and buildings carry the same name.
targets = set("""
n314662327 n612997462 n847881111 n5073034382 n12058104321
w3218253 w3987091 w3997938 w3998381 w3998385 w4235901 w23793778 w26199288
w39640956 w82608357 w112682562 w115606610 w143760224 w143760226
w147488008 w166274631 w166274632 w172147515 w225277280 w269589749
w501347128 w576816647 w1064052676 n573566827
n3415747518 n12673949098 w28629451 w135859534 w143755559
w674380818 w860708398 w626624817 w132852503
n23721489 n3357906643 n18352150 n21139880 n1993437425 n21139878 n21449692
w1112317383 w1320049449
""".split())
# Keep arrival and sightline separate. A footprint centroid can be in a
# courtyard or behind the entrance. The Bridge of Sighs is viewed from
# the crossing to its south.
approaches = {
    'n573566827': ([1334, 1076], [1359, 1087]),
    'n847881111': ([584, 608], [600, 618]),
    # Hills Road pavement opposite Blinco Grove, facing the Mary Allan entrance.
    'w4235901': ([1420.3, 2073.1], [1371.2, 2087.1]),
    'w1064052676': ([-1888, -675], [-1886, -690]),
    'w115606610': ([1778, -953], [1764, -967]),
    'w166274631': ([-593, -108], [-616, -113]),
    'w166274632': ([164.08, 400.99], [152, 410.5]),
    'w576816647': ([-126.65, -450.8], [-114.45, -488.9]),
    'w674380818': ([2369, 801], [2377, 770]),
    # D03/F020 Coton Countryside Reserve. Follow the grass path w27812050
    # east of the motorway towards the junction with w1215537394.
    'w1112317383': ([-2713.5, 144.3], [-2674.3, 164.4]),
    # High Street east pavement, looking towards the Green Man junction.
    'n23721489': ([-1531.6, 2731], [-1541, 2680]),
    # D05/B812 Trumpington. West pavement of High Street w45132758 facing Whitlocks.
    'n3357906643': ([-332.5, 3340.5], [-382.5, 3318.3]),
    # D06/B784-01 The Perse Sports Centre. Use the public Long Road path
    # w215386040 outside the school. See https://sportscentre.perse.co.uk/contact-us/
    'w1320049449': ([1347, 2758.6], [1315.5, 2696.9]),
    # D08/B237 Fen Ditton. Look along High Street from footway w98957831
    # inside the crossroads. The opposite pavement is beyond the boundary.
    'n18352150': ([3811.4, -1823.2], [3778.3, -1831.3]),
    # D08/B335 Barnwell. Howard Road footway w3875358 by the Baptist church.
    'n21139880': ([3113.4, -1380.4], [3106, -1359]),
    # D09/B067-U10 Cambridge North. Stay on the station forecourt w556972942.
    # The railway marker itself is beside the platforms.
    'n1993437425': ([2716.5, -2226], [2737.6, -2218.3]),
    # D10/B225 Chesterton. Green End Road pavement w49061987 by the Methodist church.
    'n21139878': ([1952.3, -1847.5], [1928, -1847.6]),
    # D11/B018 Orchard Park. Paved section of Chariot Way w26115693 at the Circus.
    'n21449692': ([34.5, -3261.9], [35.5, -3220]),
}

# Estimated full widths, metres. Culverts stay covered.
channels = {
    # Vicar's Brook, Hobson's Brook and their open links.
    'w503089919': 2.4, 'w784275647': 2.4, 'w1029356423': 2.4, 'w1029356424': 2.4,
    # D04. Drains beneath mapped footbridges and the two Mill Way races.
    'w875453633': 2.2, 'w519411703': 1.6, 'w384209892': 1.6, 'w1255256567': 1.6,
    'w236045185': 2.3, 'w236045186': 2.3,
}

# Open ends that meet mapped river or mill pond polygons.
mouths = {
    'w875453633': ('w100538566',), 'w519411703': ('w100538566',), 'w384209892': ('w100538566',),
    'w1255256567': ('w1255256564',),
    'w236045185': ('w5235326', 'w165198943'), 'w236045186': ('w5235326', 'w165198943'),
}


def encode(points):
    """Polyline deltas in decimetres. Six bits per character including continuation."""
    prev = [0, 0]
    out = []
    for point in points:
        for i in (0, 1):
            value = round(point[i] * 10)
            delta = value - prev[i]
            prev[i] = value
            n = 2 * delta if delta >= 0 else -2 * delta - 1
            while n >= 32:
                out.append(alphabet[32 + (n & 31)])
                n >>= 5
            out.append(alphabet[n])
    return ''.join(out)


def polygon(shape):
    return '.'.join(encode(r.coords[:-1]) for r in [shape.exterior, *shape.interiors])


def context(layer, t, shape):
    if not surround.intersects(shape):
        return
    near = detail.intersects(shape)
    if layer == 'grass':
        layer = 'fields'
    elif layer == 'roads':
        road = t['highway'].removesuffix('_link')
        if road in ('motorway', 'trunk', 'primary', 'secondary', 'tertiary'):
            layer = 'major'
        elif road in ('residential', 'living_street', 'pedestrian', 'unclassified'):
            layer = 'streets'
        elif road in ('service', 'cycleway'):
            layer = 'lanes'
        else:
            layer = 'walks'
    if not near and layer in ('walks', 'lanes', 'buildings'):
        return
    if shape.geom_type == 'Polygon':
        if shape.area < (8 if near else 100):
            return
        simplified = shape.simplify(.45 if near else 3)
        if not simplified.is_empty and simplified.geom_type == 'Polygon':
            rings = [simplified.exterior, *simplified.interiors]
            backdrop[layer].append('.'.join(encode(r.coords[:-1]) for r in rings))
    else:
        for part in s.get_parts(shape):
            if part.geom_type == 'LineString' and part.length > .5:
                backdrop[layer].append(encode(part.simplify(.6 if near else 2).coords))


def collect(layer, uid, t, shape, keys):
    # The main layer retains complete polygons but clips lines to extent.
    # Keep only the complementary geometry so roads meet without doubling.
    if not extent.intersects(shape):
        context(layer, t, shape)
        return
    if layer in ('roads', 'railways') and not extent.covers(shape):
        context(layer, t, shape.difference(extent))
    add(layer, uid, t, shape, keys)


# The mapped Riverside axis leaves just 2.17 m to the water on a 5.1 m
# road. The 1 m EA terrain also drops to water here (TL4555). Estimate
# a dry alignment for both 1.48 m pavements and carry Saxon Road to
# the same junction. Keep the extra bend on the long River Lane chord.
def riverside(uid, shape):
    path = list(shape.coords)
    join = (1540.3, -793.3)
    at = path.index((1540, -794.6))
    path[at] = join
    if uid == 'w3875326':
        if path[at+1:at+3] != [(1564.9, -804.5), (1609.8, -826.8)]:
            raise ValueError('Check Riverside against the new bank and road alignment')
        path[at+1:at+2] = [(1565.4, -803.2), (1592.3, -815.5)]
    return s.LineString(path)


# Whittle Laboratory, opened July 2026. The source still shows the
# demolished offices and a drive through the new west wing. Keep both
# test halls. The service court now opens east towards Clerk Maxwell Road.
# Fit the new walls and paths to the surviving hall corners and the cycle
# track in Grimshaw's aerial. See tools/buildings/sites/r2192012.json.
def whittle(uid, shape):
    if uid == 'r2192012':
        ring = list(shape.exterior.coords[:-1])
        if len(ring) != 20 or ring[0] != (-1648.6, -861.9) or len(shape.interiors) != 2:
            raise ValueError('Recheck the new Whittle Laboratory against the survey')
        return s.Polygon([
            (-1695.2, -866.2), *ring[17:19], (-1725, -910), (-1715.5, -909),
            *ring[7:13], *ring[4:7], (-1752.4, -933.5), (-1758.7, -872.5), ring[19]
        ])
    path = list(shape.coords)
    if uid == 'w129857427' and path[0] == (-1747.3, -861.8):
        return s.LineString([(-1632.3, -882.5), (-1646.8, -883.9), (-1653, -886.7),
                             (-1675.5, -889.8), (-1681.2, -891.9), (-1693.2, -895.6)])
    if uid == 'w129857440' and path[-1] == (-1740, -904):
        return s.LineString([*path[:-1], (-1718.5, -899.6)])
    if uid == 'w164348396' and path[0] == (-1741.1, -893.3):
        return s.LineString([(-1757.4, -900.7), *path[2:]])
    raise ValueError('Recheck the Whittle approach ' + uid)


def add(layer, uid, t, shape, keys):
    if uid in existing[layer] or not extent.intersects(shape):
        return
    if not shape.is_valid:
        shape = s.make_valid(shape)
    if layer in ('roads', 'railways'):
        shape = shape.intersection(extent)
    if shape.is_empty:
        return
    if shape.geom_type not in ('Polygon', 'LineString'):
        if hasattr(shape, 'geoms'):
            for part in shape.geoms:
                add(layer, uid, t, part, keys)
        return
    line = layer in ('roads', 'railways')
    if line != (shape.geom_type == 'LineString'):
        return
    if not line and shape.area < (1.5 if layer == 'buildings' else 4):
        return
    shape = s.set_precision(shape.simplify(.12 if layer == 'buildings' else .23), .1)
    if shape.is_empty:
        return
    if shape.geom_type not in ('Polygon', 'LineString'):
        for part in shape.geoms:
            add(layer, uid, t, part, keys)
        return
    if layer == 'roads' and uid in ('w3875326', 'w3875506'):
        shape = riverside(uid, shape)
    if uid == 'r2192012' and layer == 'buildings' or (
            layer == 'roads' and uid in ('w129857427', 'w129857440', 'w164348396')):
        shape = whittle(uid, shape)
    if layer == 'roads' and uid == 'w3997854':
        # Millington Road. At the mouth the TL4055 1 m DTM has gullies
        # near x=-683 and -676 at z=827 to 835. Follow the crown between
        # them back to Barton Road, keeping the next surveyed bend.
        path = list(shape.coords)
        if path[:2] != [(-672.9, 813.7), (-681.1, 879.5)]:
            raise ValueError('Recheck the Millington Road entrance')
        path[0] = (-678.8, 813.2)
        shape = s.LineString(path)
    if layer == 'roads' and uid == 'w3997807':
        # Lammas Field. Centre the drive between the corner of 22
        # Grantchester Street and the fence w209786204 opposite it.
        # Keep the junction and the footpath w209786206 fixed.
        path = list(shape.coords)
        if path[:3] != [(-496.3, 918.6), (-476, 919.7), (-469.8, 921)]:
            raise ValueError('Recheck the Lammas Field drive against the garden walls')
        path[1] = (-476, 918.9)
        shape = s.LineString(path)
    if layer == 'roads' and uid == 'w4079891':
        # Winchmore Drive turns beside the seven bays of w178831284.
        # Keep its entrances and endpoints. The simplified chord crosses
        # the corner of the building. Fit the kerbs in H. Slatter's view:
        # https://trumpingtonlocalhistorygroup.org/wp-content/uploads/WinchmoreDrive_0923.jpg
        path = list(shape.coords)
        if path[-3:] != [(-352, 3106.1), (-358.8, 3111.3), (-376.4, 3115.6)]:
            raise ValueError('Recheck the turn beside the houses on Winchmore Drive')
        path[-3:-1] = [(-350.2, 3107.2), (-355.7, 3116.5)]
        shape = s.LineString(path)
    if layer == 'roads' and uid == 'w368373412':
        # The Orchard Park branch (guide_kerb=no) runs alongside the
        # separate 2 m cycleway w42582139. The two mapped axes pass
        # within 2.02 m. Ease the estimated 6 m bus lane south on the
        # bend, retaining both ends and the cycleway as surveyed.
        path = list(shape.coords)
        if path[3:] != [(754.8, -3438.6), (746.9, -3432.4), (737.9, -3426.7),
                        (728.8, -3421.7), (718.8, -3417.5), (708.3, -3414.1),
                        (696.7, -3411), (625.3, -3397.7)]:
            raise ValueError('Recheck the Orchard Park busway beside the cycleway')
        path[4:-1] = [(746.9, -3432), (738.2, -3425.3), (729.3, -3420.5),
                      (719.2, -3416), (708.8, -3412.1), (697.1, -3408.9),
                      (679, -3405.2), (663.4, -3402.4), (643, -3399.5)]
        shape = s.LineString(path)
    if layer == 'roads' and uid == 'w3752200':
        # Gerard Close bends towards the gardens of Nos 1 and 2 at its
        # west end. Fit both kerbs in the views from Nos 3 and 7 against
        # the December 2019 EA survey. Keep the Gerard Road junction.
        if list(shape.coords) != [(2828.6, -633.5), (2768.8, -628.8)]:
            raise ValueError('Check Gerard Close against the new road survey')
        shape = s.LineString([(2828.6, -633.5), (2790.7, -630.3), (2769.1, -624.4)])
    if layer == 'roads' and uid in ('w3752192', 'w718122888', 'w718122887'):
        # Whitehill Close. Follow the raised green in the 2019 EA terrain
        # and the kerbs in the views from 6A and 8A. Keep the southern
        # entrance on w4678104 and join both walks to the corrected oval.
        loop = [(2846.8, -461.9), (2839.6, -465.6), (2836.9, -468.8), (2835.7, -473.3),
                (2835.5, -476), (2836, -482.9), (2839.7, -492.2), (2843, -496.6),
                (2846.4, -498.9), (2850.2, -499.7), (2854.1, -499), (2858.1, -497.3),
                (2860.9, -494.6), (2862.8, -491.1), (2863.4, -486.4), (2863.1, -480),
                (2861.9, -474.1), (2860.4, -470.3), (2857.6, -466.6), (2846.8, -461.9)]
        path = list(shape.coords)
        if uid == 'w3752192':
            if len(path) != len(loop) or path[0] != loop[0] or path[-1] != loop[-1]:
                raise ValueError('Recheck the oval around Whitehill Close')
            path = loop
        else:
            old, index = ((2837.1, -478.6), 4) if uid == 'w718122888' else ((2863.3, -470.3), 17)
            if path[0] != old:
                raise ValueError('Recheck the Whitehill Close footpath junctions')
            path[0] = loop[index]
        shape = s.LineString(path)
    if layer == 'roads' and uid == 'w4159734':
        # Bridle Way, Grantchester. The straight chord passes 1.02 m from
        # the corner of No 3. Follow the curve between the hedge lines
        # (EA 1 m composite TL4055 and Geograph 3424005). Keep the Coton
        # Road junction and the western approach to Nos 10 and 12.
        path = list(shape.coords)
        if path[1:4] != [(-1966.9, 2500), (-1986.6, 2508.3), (-2012.6, 2516.1)]:
            raise ValueError('Recheck the Bridle Way bend and the corner of No 3')
        path[1:4] = [(-1960.5, 2495.5), (-1965.7, 2499.8), (-1969.7, 2501.7),
                     (-1986.6, 2505.8), (-2012.6, 2514.3)]
        shape = s.LineString(path)
    if layer == 'buildings' and uid in ('w174922648', 'w175103919'):
        # Ramsey House and the east wing of Croft Lodge. The north roof
        # edges in the EA TL4055 last-return survey start at z=827 and
        # z=826. Retain the gardens visible from Barton Road (South
        # Newnham street appraisal, area B, p. 13). West wing already fits.
        front, dx, dz = (819.6, 0.3, 7.2) if uid == 'w174922648' else (818.1, 0.4, 7.6)
        if shape.bounds[1] != front:
            raise ValueError('Recheck the Barton Road frontage of ' + uid)
        shape = s.Polygon([(x + dx, z + dz) for x, z in shape.exterior.coords])
    if layer == 'buildings' and uid == 'w131219856':
        # At the service court in Chesterton (B125), nearest-decimetre
        # rounding cuts into w128399150. Round the north corner of the
        # garages inwards by one grid step to retain the surveyed gap.
        shape = s.Polygon([(x, -2706.4 if (x, z) == (2112.1, -2706.5) else z)
                           for x, z in shape.exterior.coords], shape.interiors)
    if layer == 'water' and uid == 'w5235326':
        # Continue the pond to the eastern abutment of Mill Way w4159691.
        # Estimate contact from the brick wall in Geograph 6797797.
        bank = list(shape.exterior.coords)
        i = bank.index((-1336.2, 3160.3))
        bank[i:i+1] = [(-1336.2, 3160.2), (-1331, 3162.2)]
        shape = s.set_precision(s.Polygon(bank), .1)
    if layer == 'roads' and uid == 'w1564060112':
        # Continue the west verge of Queen's Road from the shared path
        # w80993449. Join the second node of w23659370, retaining its
        # link to the road. Estimate the curve back to Madingley Road.
        path = list(shape.coords)
        if path[:4] != [(-438.4, -527.7), (-437.7, -555.8), (-438, -584.7), (-435.7, -613.2)]:
            raise ValueError("Check the Queen's Road path against the new junction")
        path[:3] = [(-443.6, -531.7), (-441.2, -561.7), (-438.3, -586.2), (-437.8, -601.2)]
        shape = s.LineString(path)
    if line:
        coords = encode(shape.coords)
        if layer == 'railways':
            if not t.get('bridge'):
                tracks.append(shape)
        elif t.get('bridge') not in (None,'no'):
            # Leave room for pavements alongside the bridge deck.
            radius = 3 if t.get('highway') in ('steps','footway','cycleway','path') else 6
            crossings.append(shape.buffer(radius))
        elif layer == 'roads' and uid == 'w58739416':
            # Fen Road public level crossing, n2187493137 and n21137493.
            # Clear the 4.43 m half-width including both pavements and
            # allow for rounding the diagonal reserve edges to decimetres.
            approach = list(shape.coords)[1:4]
            if approach != [(2654.3, -1861.2), (2689.1, -1886.5), (2724, -1908.2)]:
                raise ValueError('Check the Fen Road level crossing against the track alignment')
            level_crossings.append(s.LineString(approach).buffer(4.7))
        if (layer == 'roads' and t.get('access') != 'private' and t.get('foot') != 'no'
                and t.get('highway') not in ('motorway', 'trunk', 'primary', 'secondary', 'motorway_link')):
            paths.append(shape)
    elif layer == 'water':
        # Wait until the receiving polygons have also been read.
        coords = shape
    else:
        coords = polygon(shape)
        if layer in ('buildings', 'railReserves'):
            solids.append(shape)
    props = tuple((k,t[k]) for k in keys.split() if k in t and not (k == 'bridge' and t[k] == 'no'))
    tags.setdefault(props, None)
    parts[layer][uid] += 1
    part_id = uid if parts[layer][uid] == 1 else f'{uid}.{parts[layer][uid]}'
    rows[layer].append((part_id, props, coords))


for line in args.raw.open(encoding='utf8'):
    kind, uid, t, p, holes = json.loads(line)
    if kind == 'node':
        if t.get('natural') == 'tree' and s.contains_xy(extent, *p) and not s.contains_xy(core, *p):
            trees.append(p)
        if uid in targets:
            places[uid] = (s.Point(p), t)
        continue
    if kind == 'line':
        if t.get('indoor') or t.get('tunnel') == 'yes':
            continue
        # Grayling Close runs south-east in this extract. The raised walk
        # is on the house side, opposite the flush apron of the garages.
        # https://www.geograph.org.uk/photo/7391804 (January 2023)
        if uid == 'w4008121' and t.get('sidewalk') == 'left' and p[-1][1] > p[0][1]:
            t['sidewalk'] = 'right'
        if t.get('highway') and t['highway'] not in ('no','proposed','construction','corridor','platform','raceway'):
            collect('roads', uid, t, s.LineString(p),
                'name highway width bridge surface access foot sidewalk oneway junction lane_markings')
        elif t.get('railway') in ('rail','light_rail','narrow_gauge'):
            collect('railways', uid, t, s.LineString(p), 'railway bridge')
        elif uid in channels and t.get('waterway') in ('stream', 'ditch', 'drain'):
            # These channels have mapped centrelines only. Use the same
            # estimated widths for scenery, the atlas and bridge openings.
            cap = 'square' if uid in mouths else 'flat'
            channel = s.LineString(p).buffer(channels[uid]/2, quad_segs=3, cap_style=cap)
            collect('water', uid, t, channel, 'name waterway')
        continue
    if len(p) < 4:
        continue
    # East Chesterton, 5 High Street. Greater Cambridge's 2026 Development
    # Strategy, appendix 12 §2.3, records student use from 2024/25. Keep
    # the building type and drop the former operator's label (25/00417/CL2PD).
    if uid == 'w27925538' and t.get('name') == 'Apple Grove Care Home':
        del t['name']
    # Both Victoria Road shops (141 and 143) share the corner building
    # w136626214. The council's Local Centres Appendix B, p.29, shows the
    # house with a bay immediately west. See the two site records.
    if uid == 'w136626213' and t.get('name') == 'Victoria Road Tattoo' and t.get('building') == 'commercial':
        del t['name']
        t['building'] = 'house'
    poly = s.Polygon(p, holes)
    if uid in targets:
        places[uid] = (poly, t)
    if t.get('building') and t['building'] not in ('no','roof','bridge','pedestrian','carport','construction','greenhouse','shed'):
        if t.get('location') != 'underground' and t.get('layer') != '-1':
            collect('buildings', uid, t, poly, 'name building building:levels height building:material roof:shape')
    elif t.get('natural') == 'water' or t.get('waterway') == 'riverbank':
        collect('water', uid, t, poly, 'name water natural')
    elif uid == 'w235466987' and t.get('waterway') == 'weir':
        # Byron's Pool. Keep the mapped spillway in the channel so the
        # sloping concrete sill has no walkable grass or bank beneath it.
        collect('water', uid, t, poly, 'waterway')
    elif (t.get('landuse') in ('grass','meadow','farmland','forest','recreation_ground','allotments','village_green','cemetery','orchard')
          or t.get('leisure') in ('park','garden','pitch','nature_reserve','golf_course','common')
          or t.get('natural') in ('wood','grassland','scrub','heath','wetland') or t.get('amenity')=='grave_yard'):
        collect('grass', uid, t, poly, 'name landuse leisure natural')

# Cut extended channel ends on the export grid. Give both polygons the
# same edge vertices so no bank wall or overlapping surface spans a mouth.
water = {uid: shape for uid, _, shape in rows['water']}
for uid, pools in mouths.items():
    if uid not in water:
        continue
    for pool in pools:
        if pool not in water:
            continue
        stream = s.difference(water[uid], water[pool], grid_size=.1)
        if uid == 'w875453633':
            # Match the flared inlet at the FP11 timber bridge.
            stream = s.snap(stream, water[pool], 1)
        water[pool] = s.snap(water[pool], stream, .099)
        water[uid] = stream
rows['water'] = [(uid, props, polygon(water[uid])) for uid, props, _ in rows['water']]
solids.extend(water.values())

# The flat outer terrain represents bridges and level crossings as openings.
# Use the same polygons for rail fences, path finding and physical barriers.
tracks_area = s.union_all([track.buffer(2.15, quad_segs=3) for track in tracks])
reserves = tracks_area.difference(s.union_all(crossings))
# Append the smaller pieces created by level crossings so existing reserve
# IDs elsewhere on the railway remain stable.
openings = s.union_all(level_crossings)
extra = []
for reserve in s.get_parts(reserves):
    if reserve.intersects(openings):
        reserve, *pieces = sorted(s.get_parts(reserve.difference(openings)), key=lambda p: -p.area)
        extra.extend(pieces)
    add('railReserves', 'rail', {}, reserve, '')
for reserve in extra:
    add('railReserves', 'rail', {}, reserve, '')

# Pick approaches by proximity to a named site, never the centre of a solid.
path_index, solid_index = s.STRtree(paths), s.STRtree(solids)
inset = boundary.buffer(-2)
pois = []
for uid in sorted(places):
    poly, t = places[uid]
    point = poly.centroid
    if not boundary.intersects(poly) or core.contains(point):
        continue
    near = path_index.query(point.buffer(350))
    for i in sorted(near, key=lambda i: paths[i].distance(point)):
        line = paths[i]
        dest = line.interpolate(line.project(point))
        if (inset.contains(dest) and not core.contains(dest)
                and not len(solid_index.query(dest.buffer(1),predicate='intersects'))):
            info = {k:t[k] for k in ['name','tourism','leisure','amenity','railway','place','historic'] if k in t}
            if uid == 'n573566827':
                info['name'] = 'Cambridge Railway Station'
            elif uid == 'w4235901':
                info['name'] = 'Homerton College'
            arrival, view = approaches.get(uid, ([round(n, 1) for n in dest.coords[0]],
                                                  [round(n, 1) for n in point.coords[0]]))
            pois.append(dict(id=uid, point=arrival, view=view, tags=info))
            if uid == 'w166274632':
                pois[-1]['pitch'] = .23
            print(uid, info['name'], arrival)
            break

# Keep existing tag indices stable when an extension adds new features early
# in the extract. Reuse only the checked-in order, never tags or geometry.
# Without a previous file, first appearance in the extract determines order.
output = destination / 'region.json'
if (geo / 'region.json').exists():
    previous = load(geo / 'region.json')
    # Reuse holes left by retired names and changed tags. Simply sorting
    # by the old index renumbers every later row when a business closes.
    slots = [None] * len(tags)
    for i, old in enumerate(previous['properties'][:len(tags)]):
        key = tuple(old.items())
        if key in tags:
            slots[i] = key
    kept = set(slots)
    additions = (t for t in tags if t not in kept)
    tags = [next(additions) if t is None else t for t in slots]
    # Tree IDs seed the shape and colour of each crown. Keep the old points
    # in their original slots when new districts add earlier OSM nodes.
    order = {tuple(p): i for i, p in enumerate(points(previous['trees']))}
    trees.sort(key=lambda p: order.get(tuple(round(v*10)/10 for v in p), len(order)))
indices = {t: i for i, t in enumerate(tags)}
for layer in layers:
    rows[layer] = [f'{uid} {indices[t]} {coords}' for uid, t, coords in rows[layer]]

# Keep one independently diffable record per line, in source order.
with output.open('w', encoding='utf8', newline='\n') as out:
    print('{', file=out)
    for name, values in [*rows.items(), ('properties', list(map(dict,tags))), ('pois',pois)]:
        print(name,len(values))
        print(f'"{name}":[',file=out)
        print(',\n'.join(json.dumps(v,ensure_ascii=False,separators=(',',':')) for v in values),file=out)
        print('],',file=out)
    print('"trees":"'+encode(trees)+'"\n}', file=out)
print('trees',len(trees))

# Contours let the map fade into the page even on very wide displays.
backdrop['contours'] = [encode(boundary.buffer(d, quad_segs=6).simplify(5).exterior.coords[:-1])
                        for d in range(400, 2101, 50)]
with (destination / 'mapContext.json').open('w', encoding='utf8', newline='\n') as out:
    json.dump(backdrop, out, indent=0)
    print(file=out)
print('map context', {k: len(v) for k, v in backdrop.items()})
