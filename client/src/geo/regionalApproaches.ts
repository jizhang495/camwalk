import type { Vec2 } from './index'
import type { Viewpoint } from './walkingRoute'
import { region } from './region'
import { siteViews } from './glasshouseAndCintra'
import regionalBlockViews from './regionalBlockViews.json'

// The unqualified High Street retains its established Chesterton approach.
function highStreetAliases(place: string) {
  return [place + ' High Street', 'High Street, ' + place, 'High St, ' + place]
}

// Numbered public frontages from tools/buildings/sites. Use the same text
// for search and the selected pin. An unnumbered road belongs to its own
// waypoint, so keep those descriptions in mapLabels.
export const regionalAddresses: Record<string, string> = {
  'The Red Bull': '11 Barton Road, Newnham',
  'Derby Stores': '26 Derby Street, Newnham',
  'Clark & Son Butchers': '36 Grantchester Street, Newnham',
  'The Green Man': '59 High Street, Grantchester',
  'The Red Lion, Grantchester': '33 High Street, Grantchester',
  'The Blue Ball Inn, Grantchester': '57 Broadway, Grantchester',
  'The Rupert Brooke, Grantchester': '2–4 Broadway, Grantchester',
  'The Orchard Tea Garden': '47 Mill Way, Grantchester',
  'Cambridge Distillery, Grantchester': '20 High Street, Grantchester',
  'The Meadow Lark': '22 Church Lane, Trumpington',
  'Cooke Curtis & Co': '40 High Street, Trumpington',
  'Bidwells Residential': '54 High Street, Trumpington',
  'Waitrose & Partners, Cambridge': '50 Hauxton Road, Trumpington',
  'Cafe Trumpington': '77 Osprey Drive, Trumpington Meadows',
  'Kingsway Cambridge Lakes Golf Course': '19 Trumpington Road',
  'First Church of Christ, Scientist': '58 Panton Street',
  'Cambridge Central Mosque': '309–313 Mill Road',
  Soleá: '5-7 Norfolk Street',
  'Zhong Hua Snacks': '13 Norfolk Street',
  'The Blue Moon': '2 Norfolk Street',
  'All Seasons Food': '4 Norfolk Street',
  'Eko Kitchen': '8 Norfolk Street',
  Fu: '12 Norfolk Street',
  'Prime Barbers': '16 Norfolk Street',
  'Day 1': '20 Norfolk Street',
  'Huntingdon Road Surgery': '1 Huntingdon Road',
  'Norfolk Street Dental Surgery': '24 Norfolk Street',
  'Kings Head, Fen Ditton': '50 High Street, Fen Ditton',
  'Fen Ditton Village Hall': '3 Church Street, Fen Ditton',
  'Abbey Lounge': '530 Newmarket Road',
  'RSPCA Clinic': '1 Pool Way, Whitehill Road',
  'The Warehouse Indoor Skatepark': '3 Coldham’s Lane',
  'The Green Dragon': '5 Water Street, Chesterton',
  "Chesterton Working Men's Club": '172 High Street, Chesterton',
  'Bite Street India': '180 High Street, Chesterton',
  'F J & F J Farrington': '2–4 Ferry Lane, Chesterton',
  'Langdon House': '20 Union Lane, Chesterton',
  'Brown’s Field Community Centre': '31A Green End Road',
  'R.I Studio': '40B Green End Road',
  'Trinity Centre': '24 Cambridge Science Park, Milton Road',
  'Excelitas Noblelight': '161 Cambridge Science Park',
  'OMED Health Cambridge Clinic': '162 Cambridge Science Park',
  'Thomas Graham House': '290 Cambridge Science Park',
  'St Laurence’s Catholic Church': '91 Milton Road',
  'Co-op Food, Milton Road': '129 Milton Road',
  'The Golden Hind': '355 Milton Road',
  'Co-op, 414 Milton Road': '414 Milton Road',
  "Hickory's Smokehouse": '205 Milton Road',
  'Arbury Road Baptist Church': '20 Arbury Road',
  'Parish Church of the Good Shepherd': 'Mansel Way, Arbury',
  'Cambridge Gurdwara': '150 Arbury Road',
  'Leper Chapel of St Mary Magdalene': 'Newmarket Road',
  'Revolution Fitness Co.': '24 Cambridge Science Park, Milton Road',
  'Alex Wood Hall': '75 Norfolk Street',
  'Cambridge Pianoforte Centre': '10–12 Kings Hedges Road',
  'Hazelwood Stores': '1A Hazelwood Close',
  Budgens: '50 Arbury Court',
  'Roger Needham Building': '7 J J Thomson Avenue',
  'Nanoscience Centre': '11 J J Thomson Avenue',
  'William Gates Building': '15 J J Thomson Avenue',
  'Physics of Medicine': '19 J J Thomson Avenue',
}

// Address the public approach rather than e.g. a similarly named car park.
// Preview cameras are selected in previews.ts.
const regionAliases: Record<string, string[]> = {
  'Cambridge Railway Station': [
    'Cambridge Station',
    'Cambridge train station',
    'railway station',
    'train station',
    'station',
  ],
  'Cambridge North': [
    'Cambridge North station',
    'Cambridge North railway station',
    'Cambridge North train station',
  ],
  'Cambridge University Library': ['University Library', 'Cambridge UL', 'UL'],
  'Homerton College': [
    'Homerton',
    'Homerton College (University of Cambridge)',
    'Homerton College Porters’ Lodge',
    'Homerton Porters’ Lodge',
  ],
  'Cambridge University Botanic Garden': [
    'Cambridge Botanic Garden',
    'Cambridge Botanic Gardens',
    'Cambridge University Botanic Gardens',
    'Botanic Garden',
    'Botanic Gardens',
    'Botanical Garden',
    'Botanical Gardens',
  ],
  'Fitzwilliam Museum': ['Fitzwilliam', 'Fitz'],
  'Cambridge Central Mosque': ['Cambridge Mosque', 'Mill Road Mosque', 'Central Mosque'],
  'The Centre for Computing History': ['Computer museum', 'Computing museum', 'Center for Computing History'],
  'The Grafton': ['Grafton Centre', 'Grafton shopping centre'],
  'West Hub': ['West Cambridge', 'West Cambridge Hub'],
  'Coton Countryside Reserve': ['Coton Reserve', 'Coton Countryside Reserve east'],
  'The Perse Sports Centre': ['Perse Sports Centre, Long Road', 'Perse swimming pool'],
  // Wesley House moved to 24 Castle Street in August 2025. Keep searches
  // for its former Jesus Lane buildings at the Gutteridge frontage.
  'St Giles Court': ['Wesley House', 'Wesley House, St Giles Court'],
  'Gutteridge Building': ['Former Wesley House, Jesus Lane'],
  Grantchester: ['Grantchester village', ...highStreetAliases('Grantchester')],
  Trumpington: ['Trumpington village', ...highStreetAliases('Trumpington')],
  // Fen Ditton High Street is already the full road name on w3702267.
  'Fen Ditton': ['Fen Ditton village', 'High Street, Fen Ditton', 'High St, Fen Ditton'],
  Barnwell: ['Barnwell, Cambridge'],
  Chesterton: ['Chesterton, Cambridge'],
  'Orchard Park': ['Orchard Park, Cambridge'],
  'The Green Man': ['Green Man, Grantchester'],
  'The Blue Ball Inn, Grantchester': ['Blue Ball, Grantchester'],
  'The Red Bull': ['Newnham Red Bull'],
  "St Mark's (Newnham Parish Church)": ['Newnham Church'],
  'The Green Dragon': ['Green Dragon, Chesterton'],
  'Premier Inn Cambridge North (Girton)': ['Premier Inn Girton', 'Premier Inn Huntingdon Road'],
  Crofters: ['Lammas Land kiosk'],
  'Co-op Food, Milton Road': ['Co-op, 129 Milton Road'],
  'Co-op, 414 Milton Road': ['Co-op Green End Road', 'Co-op Food, 414 Milton Road'],
  'The Plough, Fen Ditton': ['Fen Ditton Plough'],
  'Sainsbury’s Local, Trumpington Meadows': ['Sainsbury’s Trumpington Meadows', 'Trumpington Meadows Local'],
  'Abbey Leisure Complex': ['Abbey swimming pool', 'Abbey Leisure Complex, Whitehill Road'],
  'RSPCA Clinic': ['RSPCA Cambridge'],
  'Helmore Building': ['ARU East Road', 'ARU Cambridge', 'Anglia Ruskin University, East Road'],
  'Science Centre': ['ARU Science Centre', 'Anglia Ruskin University Science Centre'],
  'University Eye Clinic': ['ARU Eye Clinic', 'Anglia Ruskin University Eye Clinic'],
  'Thomas Graham House': ['Royal Society of Chemistry'],
  'OMED Health Cambridge Clinic': ['OMED Health Clinic'],
  'Owlstone Medical, 183 Cambridge Science Park': ['Owlstone Medical', '183 Cambridge Science Park'],
  'The Warehouse Indoor Skatepark': ['Cam Skate', 'Cam Skate Warehouse'],
  'Waitrose & Partners, Cambridge': ['Waitrose Trumpington', 'Trumpington Waitrose'],
  'The Golden Hind': ['Golden Hind, Milton Road', '355 Milton Road, Cambridge CB4 1SP'],
  'Cambridge Pianoforte Centre': ['Cambridge Pianoforte LLP', '10–12 Kings Hedges Road, Cambridge CB4 2PA'],
  'Hazelwood Stores': ['Hazelwood General Stores', 'Londis Hazelwood Close'],
  Budgens: ['Budgens Arbury Court'],
  // Both shops share the public approach to w126246147.
  'Carlton Terrace': ['1 Carlton Terrace', '3–4 Carlton Terrace'],
  // The avenue is mapped with both JJ and J J on different sections.
  'Roger Needham Building': ['7 JJ Thomson Avenue'],
  'Nanoscience Centre': ['11 JJ Thomson Avenue'],
  'William Gates Building': ['15 JJ Thomson Avenue'],
  'Physics of Medicine': ['19 JJ Thomson Avenue'],
  // The laboratory moved here from the buildings south of it in 2025.
  'Ray Dolby Centre': ['Cavendish Laboratory', 'Cavendish Lab'],
  'University of Cambridge Sports Centre': ['University Sports Centre', 'Cambridge University Sports Centre'],
}
const regionalStops = new Map<string, Viewpoint>(
  region.pois.map(({ id, tags, point, view, pitch }) => [
    tags.name,
    {
      name: tags.name,
      pos: point,
      // Look out from Castle Mound over St Giles towards both chapels.
      view: id === 'n314662327' ? [-188.52, -887.19] : view,
      pitch: pitch ?? (tags.amenity || tags.railway || tags.tourism ? 0.075 : 0),
      aliases: regionAliases[tags.name] ?? [],
    },
  ])
)
// An authored block can refine an existing stop, even when the original
// stop was mapped as a separate entrance node. Keep the search aliases.
for (const block of regionalBlockViews) {
  // Per-wing developer cameras still select the correct detail packs.
  if ('partOf' in block) continue
  const { name, pos, view, pitch } = block
  const prior = regionalStops.get(name)?.aliases ?? regionAliases[name] ?? []
  const aliases = new Set([...prior, ...block.aliases])
  // Keep the unqualified company name at Owlstone’s headquarters, No. 183.
  // The clinic has its own address and qualified company alias at No. 162.
  if (block.id === 'w28875318') aliases.delete('Owlstone Medical Ltd')
  // Excelitas acquired the Noblelight business in 2024.
  if (block.id === 'w28875314') aliases.delete('Heraeus Noblelight Ltd')
  if (regionalAddresses[name]) aliases.add(regionalAddresses[name])
  regionalStops.set(name, {
    name,
    pos: [pos[0], pos[1]],
    view: [view[0], view[1]],
    pitch,
    aliases: [...aliases],
  })
}
// The office lobby of w455715705 faces Station Road. These five doors
// face Station Square, behind the pillars. Qualify the shop names so
// existing searches for their central branches still land in the centre.
function stationShop(name: string, pos: Vec2, view: Vec2, ...aliases: string[]): Viewpoint {
  return { name: name + ' · Station Square', pos, view, pitch: 0.17, aliases }
}

// These ways have a distinct subject and a public approach. Keep the original
// longest-segment midpoint as the physical pin (view). Search, walking and
// teleporting to that pin all use the street-side camera (pos).
type WayView = Viewpoint & { address: string }
export const regionalCourtViews: WayView[] = [
  // Face the gate of w695857783 from w1539062231. Keep the player
  // outside the readers and off both the cycle lane and the crossing.
  {
    name: 'Mount Pleasant Halls',
    address: 'St Edmund’s College · Huntingdon Road gate',
    pos: [-469.18, -1097.73],
    view: [-471.95, -1093.88],
    pitch: -0.123,
    aliases: ['MPH', 'Mount Pleasant Hall', 'St Edmund’s College Mount Pleasant Halls'],
  },
  // Robinson College. The ramp w106337100 is private and High Court is
  // upstairs. Face the entrance corner from Herschel Road and Grange Road.
  {
    name: 'High Court',
    address: 'Robinson College · Herschel Road',
    pos: [-818.4, -24],
    view: [-833, -174.15], // w143413306
    pitch: 0.1,
    aliases: ['Robinson High Court'],
  },
  {
    name: 'Long Court',
    address: 'Robinson College · Herschel Road',
    pos: [-820.8, -24],
    view: [-826.35, -121.45], // w143413290
    pitch: 0.1,
    aliases: ['Robinson Long Court'],
  },
  {
    name: 'Hershel Court',
    address: 'Robinson College · Grange Road',
    pos: [-810, -48],
    view: [-887.65, -62.15], // w143413326
    pitch: 0.1,
    aliases: ['Herschel Court', 'Robinson Herschel Court'],
  },
  // Trumpington Street, opposite Nos. 33–34. The passage is private.
  {
    name: "Tunwell's Court",
    address: 'Trumpington Street · opposite Nos. 33–34',
    pos: [156, 399.6],
    view: [170.35, 396.75], // w1218908458
    pitch: 0.16,
    aliases: [],
  },
  // The two Old Schools courts lie behind the Trinity Lane arch
  // n1490411025. Stay on the lane, outside private way w135762316.
  {
    name: 'Cobble Court',
    address: 'Old Schools · Trinity Lane',
    pos: [-102, -138],
    view: [-56.5, -140.1], // w135762299
    pitch: 0.16,
    aliases: ['Old Schools Cobble Court'],
  },
  {
    name: 'West Court',
    address: 'Old Schools · Trinity Lane',
    pos: [-102, -136.8],
    view: [-63.1, -141.35], // w135762303
    pitch: 0.16,
    aliases: ['Old Schools West Court'],
  },
  // Trinity visitors meet at Great Gate. Each bearing from the forecourt
  // to the original pin passes through the gate at [6, -349.25].
  {
    name: 'Half-Moon Steps',
    address: 'Trinity Great Gate · Trinity Street',
    pos: [20.4, -355.16],
    view: [-89.45, -310.1], // w681099118
    pitch: 0.38,
    aliases: ['Halfmoon Steps', 'Trinity Half-Moon Steps'],
  },
  {
    name: 'The Cloisters',
    address: 'Trinity Great Gate · Trinity Street',
    pos: [26.4, -348.95],
    view: [-134.35, -351.3], // w681114790
    pitch: 0.34,
    aliases: ['Trinity Cloisters'],
  },
  {
    name: 'Tribunal',
    address: 'Trinity Great Gate · Trinity Street',
    pos: [21.6, -352.76],
    view: [-112.8, -322.55], // w681114787
    pitch: 0.38,
    aliases: ['Trinity Tribunal'],
  },
]

export const regionalCourtNames = new Set(regionalCourtViews.map(({ name }) => name))

export const regionalStreetViews: WayView[] = [
  // Face the field gates from the shared path w4159699. FP 1 continues
  // south as The Footpath w1259660901. The bare name Grantchester Meadows
  // still finds the residential street in Newnham.
  {
    name: 'Grantchester Meadows walk',
    address: 'Grantchester Meadows cycleway · Public footpath 1',
    pos: [-1217.75, 2054.95],
    view: [-1210.12, 2047.02],
    pitch: -0.0321,
    aliases: ['Grantchester Meadows footpath', 'Grantchester Meadows path', 'Grantchester FP 1'],
  },
  // The midpoint overlaps water w431162577 west of the tagged bridge.
  // Stand on the level Lammas Land footway w87285855, clear of the kerb.
  {
    name: 'The Fen Causeway',
    address: 'Lammas Land footway',
    pos: [-210, 674.4],
    view: [-198.5, 671.7], // w53456163
    pitch: 0,
    aliases: [],
  },
]

export const regionalApproaches = [
  ...regionalStops.values(),
  ...regionalCourtViews,
  ...regionalStreetViews,
  // Both service drives named The Perse School are private (w4040873,
  // w4040873.2). Keep that search on the east pavement of Trumpington Road.
  {
    name: 'The Perse Prep School',
    pos: [4.8, 2418], // w1113730543
    view: [105.5, 2425.5], // w172275062
    pitch: 0.034,
    aliases: ['The Perse School', 'Perse Prep', 'Perse Preparatory School', 'Perse Prep, Trumpington Road'],
  } satisfies Viewpoint,
  ...siteViews,
  stationShop('Caffè Nero', [1316.4, 1056], [1308.39, 1052.38], 'Nero Station Square'),
  stationShop('Greggs', [1323.6, 1041.6], [1315.14, 1037.72]),
  stationShop('Wasabi', [1329.6, 1027.2], [1321.88, 1023.06]),
  stationShop('Pret A Manger', [1333.2, 1020], [1325.25, 1015.74], 'Pret Station Square'),
  stationShop('Sainsbury’s Local', [1339.2, 1006.8], [1332, 1001.08], 'Sainsburys Station Square'),
]

// Keep arrivals on the inside pavement where road centrelines leave the map.
// Retain the established approaches on streets now inside the southern edge.
function roadside(name: string, pos: Vec2, view: Vec2, ...aliases: string[]): Viewpoint {
  return { name, pos, view, pitch: 0, aliases }
}
export const edgeApproaches = [
  roadside('Tavistock Road', [-620.23, -2170.51], [-606.6, -2166.2]), // w4076114
  roadside('Carisbrooke Road', [-525.34, -2090.04], [-519.3, -2082.5]), // w4076110
  roadside('Gilbert Road', [235.39, -1760.9], [304.8, -1702.1]), // w3994632
  // Stay inside the near kerb of w58535225.
  roadside('High Street', [1473.84, -1489.18], [1448.3, -1477.1], ...highStreetAliases('Chesterton')),
  roadside('Camside', [1695.79, -1425.27], [1683.4, -1446.2]), // w4008131
  roadside('Brooks Road', [2692.45, 495.04], [2691.4, 509.9]), // w3752135
  roadside('Perne Road', [2486.47, 1494.34], [2518.9, 1374.5]), // w4040907
  roadside('Cherry Hinton Road', [1831.93, 1766.14], [1787.8, 1761.2]), // w44367572, footway w176821643
  roadside('Hinton Avenue', [2210, 1945], [2189.98, 2038.6]), // w173463226
  roadside('Cavendish Avenue', [1799, 2104.8], [1868.95, 2095.84]), // w3292985
  roadside('Luard Road', [1358, 2236], [1397.2, 2223.76]), // w840595006
  roadside('Brooklands Avenue', [503.2, 1382.89], [516.6, 1389.7]), // w434890578, shared path w87281292
  roadside('Driftway', [-230.74, 921.35], [-263, 911.1]), // w44960948
]
