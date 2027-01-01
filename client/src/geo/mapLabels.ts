import { insetCityPoint, withinCity } from '@camwalk/shared'
import { streetAxes } from '../three/streetPlan'
import { city, type Vec2 } from './index'
import { region } from './region'
import { siteViews } from './glasshouseAndCintra'
import { xuZhimo } from './xuZhimo'
import { crippsApproach, landmarkSites } from './landmarkSites'
import { greenAddresses } from './greenStreet'
import { frontageAddresses, frontageNodes } from './frontageNodes'
import { entranceViews } from './indoorStops'
import { arcadeDirectory, arcadeStops } from './arcadeStops'
import { floorSymbols } from './arcadeMap'
import { arcadeSolids } from '../three/grandArcade/collision'
import { southernAddresses } from './southernApproaches'
import { shopApproaches, shopNodes } from './shopApproaches'
import { andrewAddresses } from './stAndrews'
import {
  christsGate,
  distance,
  exteriorStops,
  inCity,
  viewpoints,
  mapDirectory,
  physicalPosition,
  type Waypoint,
} from './walkingRoute'
import {
  regionalAddresses,
  regionalApproaches,
  regionalCourtNames,
  regionalCourtViews,
  regionalStreetViews,
} from './regionalApproaches'
import { majorRoad, mapPoint, worldPoint, type View } from './atlas'
export { physicalPosition }

// The label describes the building. Travel uses its separate walkable approach.
export const addressLabels: Record<string, string> = {
  ...Object.fromEntries(arcadeStops.map(({ name, address }) => [name, address])),
  ...greenAddresses,
  ...frontageAddresses,
  ...andrewAddresses,
  ...southernAddresses,
  ...regionalAddresses,
  'Premier Inn - Cambridge City Centre': 'Lion Yard · Guildhall Street entrance',
  'Premier Inn Cambridge North (Girton)': 'Huntingdon Road, Girton',
  'St Giles Court': 'Wesley House · 24 Castle Street',
  'Gutteridge Building': 'Jesus College · Jesus Lane',
  'Department of Veterinary Medicine': 'West Cambridge · Madingley Road',
  [christsGate.name]: 'Great Gate · St Andrew’s Street',
  'Corpus Christi College': 'Main Gate · Trumpington Street',
  'St Catharine’s College': 'Porters’ Lodge · Trumpington Street',
  'Homerton College': 'Hills Road · Porters’ Lodge · Exterior only',
  "St Mark's (Newnham Parish Church)": 'Barton Road, Newnham',
  'Newnham Croft Social and Sports Club': 'Hardwick Street, Newnham · Members only',
  Crofters: 'Lammas Land · Refreshment kiosk',
  'Grantchester Village Hall': 'High Street, Grantchester',
  'St Andrew and St Mary (Grantchester Parish Church)': 'High Street, Grantchester',
  'St Mary and St Michael (Trumpington Parish Church)': 'Grantchester Road, Trumpington',
  'Sainsbury’s Local, Trumpington Meadows': 'Kestrel Rise, Trumpington Meadows',
  'Helmore Building': 'Anglia Ruskin University · East Road',
  'Science Centre': 'Anglia Ruskin University · East Road',
  'University Eye Clinic': 'Bradmore Street · Exterior only',
  'The Plough, Fen Ditton': 'Green End, Fen Ditton',
  'Abbey Leisure Complex': 'Pool Way, Whitehill Road · Exterior only',
  'Chartwell House': '620–622 Newmarket Road · Salon at 618',
  'Owlstone Medical, 183 Cambridge Science Park': 'Headquarters · Milton Road',
  'Cledara Abbey Stadium · Newmarket Road End': 'Newmarket Road',
  'Cambridge United Club Shop and Ticket Office': 'Abbey Stadium · Newmarket Road',
  'The Carlton Arms': 'Carlton Way',
  'Carlton Terrace': 'Carlton Way · Cooper Trophies and One Stop',
  'Milton Road Library': 'Ascham Road',
  'The Orchard Community Centre': 'Central Avenue, Orchard Park',
  'Orchard House': 'Unwin Square, Orchard Park',
  'Orchard Park Sports Centre': 'Ring Fort Road, Orchard Park',
  'Marfield Court': 'Arbury Road',
  'Unit 11, Cambridge Retail Park': 'Coldham’s Lane',
  'Centre for Mathematical Sciences': 'Wilberforce Road',
  'Coton Countryside Reserve': 'Grass path east of the M11',
  'The Perse Prep School': 'Trumpington Road · Exterior only',
  'The Perse Sports Centre': 'Long Road · Exterior only',
  'Downing Site': 'University of Cambridge · Downing Street entrance',
  'Social Anthropology': 'Main entrance · Free School Lane',
  'The Anchor': 'Silver Street · Riverside entrance',
  ...Object.fromEntries(entranceViews.map(({ name, address }) => [name, address])),
  ...Object.fromEntries(exteriorStops.map(({ name, address }) => [name, address])),
  ...Object.fromEntries(regionalCourtViews.map(({ name, address }) => [name, address + ' · Exterior only'])),
  ...Object.fromEntries(regionalStreetViews.map(({ name, address }) => [name, address])),
  ...Object.fromEntries(siteViews.map(({ name, address }) => [name, address])),
  ...Object.fromEntries(shopApproaches.map(({ name, address }) => [name, address])),
  ...Object.fromEntries([...landmarkSites, crippsApproach].map((site) => [site.name, site.address])),
  'Scott’s Building · Alan Turing plaque': 'King’s College · Trumpington Street',
  Michaelhouse: 'Michaelhouse Café · Trinity Street',
  'Scudamore’s Punting Company': 'South boathouse · Granta Place',
  [xuZhimo.name]: '徐志摩诗碑 · King’s College Bridge',
  'Le Creuset': '15 Rose Crescent',
  Freckleface: '16 Rose Crescent · photographed frontage',
  'TK Maxx': '12–13 Market Street',
  'Flat Iron & Butch Annie’s': '23 Market Street',
  'Henry Martyn Hall & size?': '24 Market Street',
  Boots: 'Sidney Street entrance · 28 Petty Cury',
  'Charles Darwin plaques': 'Sidney Street · Boots',
  MODO: '62 Sidney Street',
  'David Clulow': 'Unit C, 59 Sidney Street',
  Superdrug: 'Unit B, 59 Sidney Street',
  'Cambridge Wine Merchants': '2 King’s Parade',
  '9 King’s Parade': 'Wilfreds in the 2023 photograph',
  '10 King’s Parade': 'Primavera in the 2023 photograph',
  'Fudge Kitchen': '11 King’s Parade',
  'Old Cavendish Laboratory': 'Free School Lane',
  'Whipple Museum of the History of Science': 'Free School Lane · Visitor entrance',
  'Museum of Zoology': 'Pembroke Arch · Exterior only',
  'Sedgwick Museum of Earth Sciences': 'Downing Site · Museum approach',
  'Corpus Playroom': '10 St Edward’s Passage',
  'Town and Gown': '6–8 Market Passage',
  'House of Wizard': '5 Market Hill',
  'The Mill': '14 Mill Lane',
  'Scudamore’s Mill Lane Punting Station': 'Granta Place, Mill Lane',
}

export const categories = {
  Food: { color: '#cd5809', symbol: 'M-4 -5v3q0 2 2 2t2 -2v-3M-2 -5v10M4 5v-10q-3 1 -2 5h2' },
  Shops: { color: '#196bbd', symbol: 'M-4 -2h8l1 7h-10ZM-2 -2v-1a2 2 0 0 1 4 0v1' },
  Colleges: { color: '#406c84', symbol: 'M-6 -2l6 -3 6 3 -6 3zM-3 0v3q3 2 6 0v-3M6 -2v5' },
  Sights: { color: '#834cc0', symbol: 'M-5 -2L0 -5 5 -2ZM-3 0v3M0 0v3M3 0v3M-5 5h10' },
  Services: { color: '#537580', symbol: 'M0 -4v.1M-1 0h1v4M-2 4h4' },
  Streets: { color: '#526379', symbol: 'M-5 5l2-10M5 5L3-5M0-4v2m0 3v3' },
}
export type Category = keyof typeof categories
const streetNames = new Set([...streetAxes, ...region.roads].map((f) => f.tags.name))
const regionalNames = new Set(regionalApproaches.map((place) => place.name))
// Keep the correct category when two branches share an OSM name.
const tags = new Map(
  [...region.pois, ...city.buildings, ...city.pois]
    .filter(({ tags }) => tags.name)
    .map((f) => [shopNodes[f.id] ?? frontageNodes[f.id] ?? f.tags.name, f.tags])
)
const photographed = new Set(viewpoints.map((s) => s.name))
const campusRooms = new Set(exteriorStops.map((s) => s.name))
const overrides: Record<string, Category> = {
  ...Object.fromEntries(regionalStreetViews.map(({ name }) => [name, 'Streets'])),
  ...Object.fromEntries(siteViews.map(({ name }) => [name, 'Sights'])),
  'Downing Site': 'Colleges',
  'Social Anthropology': 'Colleges',
  '14A Trinity Street': 'Services',
  'Philip Helliar': 'Services',
  'Tapi Carpets': 'Shops',
  'Premier Inn - Cambridge City Centre': 'Services',
  'Parish Centre': 'Services',
  'Trumpington Street Medical Practice': 'Services',
  'Bridge Street Medical Centre': 'Services',
  'Darwin artwork · Christ’s College': 'Sights',
  'Pathology Building': 'Colleges',
  'Sidgwick Site · Sidgwick Avenue entrance': 'Colleges',
  'Language Centre - Old Music School': 'Colleges',
  'Gonville & Caius · West Road Lodge': 'Colleges',
  'Gonville & Caius · Trinity Street Lodge': 'Colleges',
  'Spalding Hostel · St Edward’s Passage': 'Colleges',
  'Pembroke College · Mill Lane Gatehouse': 'Colleges',
  '16 Mill Lane gate': 'Colleges',
  '17 Mill Lane gate': 'Colleges',
  'Westcott House': 'Colleges',
  'Malcolm Place': 'Services',
  'Malcolm Place · King Street steps': 'Services',
  "St Columba's Halls": 'Sights',
  'Photo-Me': 'Services',
  'Photo-Me · Grand Arcade ground floor': 'Services',
  'Cambridge Central Telephone Exchange': 'Services',
  Peterhouse: 'Colleges',
  'Kenmare House': 'Colleges',
  'McCrum Theatre': 'Sights',
  'Sidney Sussex Chapel': 'Sights',
  'Emmanuel College Chapel': 'Sights',
  'The Bar': 'Food', // Trinity College
  // Authored entrances without a matching OSM point. Classify the destination
  // of the walk, since one building can have shops and a separate office lobby.
  'The Museum of Cambridge': 'Sights',
  'Cheddars Lane chimney': 'Sights',
  'Gutteridge Building': 'Colleges',
  'Department of Veterinary Medicine': 'Colleges',
  'Centre for Mathematical Sciences': 'Colleges',
  'Roger Needham Building': 'Colleges',
  'Nanoscience Centre': 'Colleges',
  'William Gates Building': 'Colleges',
  'Physics of Medicine': 'Colleges',
  'Maxwell Centre': 'Colleges',
  'Sainsbury’s Eddington': 'Shops',
  'Sainsbury’s Local · Station Square': 'Shops',
  'Sainsbury’s Local, Trumpington Meadows': 'Shops',
  'Cafe Trumpington': 'Food',
  'Co-op Food, Milton Road': 'Shops',
  'Co-op, 414 Milton Road': 'Shops',
  Crofters: 'Food',
  'Helmore Building': 'Colleges',
  'Mumford Building': 'Colleges',
  'Lord Ashcroft Building': 'Colleges',
  'Science Centre': 'Colleges',
  'Ruskin Building, west wing': 'Colleges',
  'Ruskin Building, south entrance': 'Colleges',
  'University Eye Clinic': 'Services',
  'Al-Amin': 'Shops',
  'Taank Optometrists': 'Shops',
  '3 Station Square': 'Food', // The approach faces GAIL’s Bakery.
  'Greggs · Station Square': 'Food',
  'Wasabi · Station Square': 'Food',
  'Pret A Manger · Station Square': 'Food',
  'Restaurant 22': 'Food',
  'The Boathouse': 'Food',
  'The Tivoli': 'Food',
  "St Mark's (Newnham Parish Church)": 'Sights',
  'The Red Bull': 'Food',
  'Derby Stores': 'Shops',
  'Clark & Son Butchers': 'Shops',
  'The Green Man': 'Food',
  'The Red Lion, Grantchester': 'Food',
  'The Blue Ball Inn, Grantchester': 'Food',
  'The Rupert Brooke, Grantchester': 'Food',
  'The Orchard Tea Garden': 'Food',
  'Cambridge Distillery, Grantchester': 'Shops',
  'The Meadow Lark': 'Food',
  'Waitrose & Partners, Cambridge': 'Shops',
  'St Andrew and St Mary (Grantchester Parish Church)': 'Sights',
  'St Mary and St Michael (Trumpington Parish Church)': 'Sights',
  'Grantchester Meadows walk': 'Sights',
  'First Church of Christ, Scientist': 'Sights',
  Soleá: 'Food',
  'Zhong Hua Snacks': 'Food',
  'The Blue Moon': 'Food',
  'All Seasons Food': 'Shops',
  'Eko Kitchen': 'Food',
  Fu: 'Food',
  'Day 1': 'Shops',
  'Kings Head, Fen Ditton': 'Food',
  'The Plough, Fen Ditton': 'Food',
  'Cledara Abbey Stadium · Newmarket Road End': 'Sights',
  'Cambridge United Club Shop and Ticket Office': 'Shops',
  'The Green Dragon': 'Food',
  'St Laurence’s Catholic Church': 'Sights',
  'The Golden Hind': 'Food',
  "Chesterton Working Men's Club": 'Food',
  'Bite Street India': 'Food',
  'F J & F J Farrington': 'Shops',
  'Orchard House': 'Shops',
  "Hickory's Smokehouse": 'Food',
  'Arbury Road Baptist Church': 'Sights',
  'Parish Church of the Good Shepherd': 'Sights',
  'Cambridge Gurdwara': 'Sights',
  'Leper Chapel of St Mary Magdalene': 'Sights',
  'Cambridge Pianoforte Centre': 'Shops',
  'The Carlton Arms': 'Food',
  'Carlton Terrace': 'Shops',
  'Hazelwood Stores': 'Shops',
  'Arbury Court': 'Shops',
  Budgens: 'Shops',
  'Chesterton Tower': 'Sights',
  'Girton College': 'Colleges',
  'Fitzwilliam College': 'Colleges',
  "Fancett's": 'Food',
  'The Grafton': 'Shops',
  'Cambridge University Botanic Garden': 'Sights',
  'Castle Mound': 'Sights',
  'Mill Road Cemetery': 'Sights',
  'Coe Fen': 'Sights',
  'Fitzwilliam Museum': 'Sights',
  'West Road Concert Hall': 'Sights',
  'Bridge of Sighs': 'Sights',
  'Romsey Recreation Ground': 'Sights',
  'Cambridge Leisure Park': 'Sights',
  'Jesus Green Lido': 'Sights',
  'West Hub': 'Colleges',
  'Cambridge Judge Business School': 'Colleges',
  'Sidgwick Site': 'Colleges',
  'Department of Materials Science and Metallurgy': 'Colleges',
  Barclays: 'Services',
  'HSBC UK': 'Services',
  Santander: 'Services',
  'Metro Bank': 'Services',
  'Grand Arcade': 'Shops',
  UNIQLO: 'Shops',
  'Wendy’s': 'Food',
  'Rudy’s Pizza Napoletana': 'Food',
  'St Andrew’s House': 'Services',
  'Cambridge Magistrates’ Court': 'Services',
  'The Cambridge Building Society': 'Services',
  'Cambridge Central Post Office': 'Services',
  'TK Maxx Green Street entrance': 'Shops',
  'Oliver Brown': 'Shops',
  'Bill’s': 'Food',
  '40 Green Street': 'Shops',
  OSKA: 'Shops',
  'Cambridge Gin Laboratory': 'Food',
  '25 Green Street': 'Colleges',
  '26–27 Green Street': 'Colleges',
  'Cloud & Co Hairdressers': 'Services',
  CSL: 'Services',
  [crippsApproach.name]: 'Sights',
  'Pembroke College’s War Memorial': 'Sights',
  'G. David Bookseller · 16 St Edward’s Passage': 'Shops',
  'Cambridge Satchel · 2 St Mary’s Passage': 'Shops',
  'Optical Express · 39–41 Petty Cury': 'Shops',
  'King Street Brew House': 'Food',
  'King’s Dough': 'Food',
  'Shops at 7–21 King Street': 'Shops',
  'New Court · King Street shops': 'Shops',
  'King Street Post Office': 'Services',
  'Le Creuset': 'Shops',
  Freckleface: 'Shops',
  'TK Maxx': 'Shops',
  'Flat Iron & Butch Annie’s': 'Food',
  'Henry Martyn Hall & size?': 'Shops',
  'University Museums Shop': 'Shops',
  Troon: 'Shops',
  'Caffè Nero · Market Street': 'Food',
  'Costa Coffee · Market Hill': 'Food',
  'Ben’s Cookies': 'Food',
  Boots: 'Shops',
  'Charles Darwin plaques': 'Sights',
  MODO: 'Sights',
  Wasabi: 'Food',
  Waterstones: 'Shops',
  'Sainsbury’s': 'Shops',
  'Marks & Spencer': 'Shops',
  'Heffers Bookshop': 'Shops',
  'Trinity Street shops': 'Shops',
  'King’s Parade shops': 'Shops',
  'Cambridge Chop House': 'Food',
  'The Eagle': 'Food',
  'The Mill': 'Food',
  'The Copper Kettle': 'Food',
  'Fudge Kitchen': 'Food',
  'Cambridge Wine Merchants': 'Shops',
  'Indelibly Cambridge': 'Shops',
  '9 King’s Parade': 'Shops',
  '10 King’s Parade': 'Shops',
  'Old Cavendish Laboratory': 'Sights',
  'Lloyds Bank': 'Services',
  'Cambridge University Press Bookshop': 'Shops',
  'Victoria Stores and Victoria Road Tattoo': 'Shops',
  'Sidney Sussex College': 'Colleges',
}
export function kind(name: string): Category {
  const indoor = arcadeDirectory.get(name)
  if (indoor) return indoor.category
  const t = tags.get(name)
  if (overrides[name]) return overrides[name]
  if (regionalCourtNames.has(name)) return 'Colleges'
  if (/Halifax|Nationwide/.test(name)) return 'Services'
  if (/Fitzbillies|Benets|Caffè Nero|Nanna México|Amorino|Héfaure/.test(name)) return 'Food'
  if (/Petty Cury|Rose Crescent|Market Street|King’s Parade/.test(name) && photographed.has(name))
    return 'Shops'
  if (/\b(College|University)\b/.test(name) && !/Chapel|Bridge|Church|Gate|Museum/.test(name)) return 'Colleges'
  if (t) {
    if (
      ['cafe', 'restaurant', 'pub', 'ice_cream', 'fast_food', 'bar', 'biergarten'].includes(t.amenity) ||
      ['bakery', 'coffee', 'tea', 'confectionery'].includes(t.shop)
    )
      return 'Food'
    if (t.shop || t.amenity === 'pharmacy' || t.building === 'retail') return 'Shops'
    if (
      t.tourism ||
      t.historic ||
      ['park', 'garden', 'nature_reserve'].includes(t.leisure) ||
      ['arts_centre', 'theatre', 'place_of_worship', 'cinema'].includes(t.amenity)
    )
      return 'Sights'
  }
  if (campusRooms.has(name)) return 'Colleges'
  return photographed.has(name) ? 'Sights' : 'Services'
}
export const sites = mapDirectory
  .filter(
    ({ name }) =>
      arcadeDirectory.has(name) ||
      ((!streetNames.has(name) ||
        campusRooms.has(name) ||
        regionalNames.has(name) ||
        name === 'Grand Arcade') &&
        ![
          'St Andrew’s Street',
          'Sidney Street',
          'North Sidney Street',
          'Trinity Street shops',
          'King’s Parade shops',
        ].includes(name) &&
        (tags.has(name) ||
          campusRooms.has(name) ||
          photographed.has(name) ||
          regionalNames.has(name) ||
          name === crippsApproach.name))
  )
  .map((place) => ({ ...place, category: kind(place.name) }))
  .sort((a, b) => Number(photographed.has(b.name)) - Number(photographed.has(a.name)))
export const regionalSites = sites.filter((s) => regionalNames.has(s.name))
// On a floor plan reserve space for indoor labels before the long
// street-level photograph captions around the edge of the building.
const floorSites = [...sites].sort(
  (a, b) => Number(arcadeDirectory.has(b.name)) - Number(arcadeDirectory.has(a.name))
)
// Widely spaced landmarks remain visible when fitting the whole region
// brings the map below the threshold for individual buildings.
const overviewPins: Record<string, string> = {
  'Cambridge Central Mosque': 'Mosque',
  'Cambridge Railway Station': 'Station',
  'Cambridge North': 'North station',
  'Cambridge Junction': 'Junction',
  'Homerton College': 'Homerton',
  Grantchester: 'Grantchester',
  Trumpington: 'Trumpington',
  'Fen Ditton': 'Fen Ditton',
  'Grantchester Meadows walk': 'Meadows walk',
  'Coton Countryside Reserve': 'Coton reserve',
  'Girton College': 'Girton College',
  'Fitzwilliam College': 'Fitzwilliam College',
  'Chesterton Tower': 'Chesterton Tower',
}
const byPriority = [...regionalSites].sort(
  (a, b) => Number(!!overviewPins[b.name]) - Number(!!overviewPins[a.name])
)
export function mapLink([x, z]: Vec2) {
  const { east, north, lat, lon } = city.projection
  return (
    'https://www.google.com/maps/search/?api=1&query=' +
    (lat - z / north).toFixed(6) +
    '%2C' +
    (lon + x / east).toFixed(6)
  )
}

type Road = { name: string; pos: Vec2; angle: number; length: number; major: boolean; inward?: Vec2 }
function roadLabels() {
  const candidates: Road[] = []
  const streetPins = new Map(regionalStreetViews.map(({ name, view }) => [name, view]))
  for (const { points, tags } of [...streetAxes, ...region.roads]) {
    // A court caption at the original way midpoint would reserve exactly
    // the space needed by its clickable college pin.
    if (!tags.name || regionalCourtNames.has(tags.name)) continue
    const pin = streetPins.get(tags.name)
    const major = majorRoad(tags.highway)
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i],
        dx = b[0] - a[0],
        dz = b[1] - a[1]
      const pos: Vec2 = [a[0] + dx / 2, a[1] + dz / 2]
      // Retain street captions along the rest of a through-road.
      if (pin && distance(pos, pin) < 0.01) continue
      const length = distance(a, b)
      if (length < 1.5) continue
      const angle = Math.atan2(dz, dx) - (dx < 0 ? Math.sign(dz || 1) * Math.PI : 0)
      const road = { name: tags.name, pos, angle, length, major }
      if (inCity(pos)) candidates.push(road)
      else if (major || tags.highway === 'residential') {
        // The perimeter follows the near kerb on roads such as Gilbert
        // Road. Keep anchors on that kerb, parallel to the actual street.
        // Leave an alternative alongside a selected pin on narrow screens.
        const count = Math.ceil(length / 12)
        const nx = (7 * dz) / length,
          nz = (-7 * dx) / length
        for (let j = 0; j < count; j++) {
          const t = (j + 0.5) / count
          const x = a[0] + t * dx,
            z = a[1] + t * dz
          if (!withinCity(x + nx, z + nz) && !withinCity(x - nx, z - nz)) continue
          const edge = insetCityPoint(x, z)
          const d = Math.hypot(edge[0] - x, edge[1] - z)
          if (!d || d > 6.5) continue
          const inward: Vec2 = [(edge[0] - x) / d, (edge[1] - z) / d]
          if (Math.abs(dx * inward[0] + dz * inward[1]) < length * 0.25)
            candidates.push({ ...road, pos: edge, inward })
        }
      }
    }
  }
  return candidates.sort((a, b) => Number(b.major) - Number(a.major) || b.length - a.length)
}
const roads = roadLabels()
// Orientation labels are geographic areas, separate from the precise
// searchable stops. Thresholds are pixels per metre.
const areas: [string, number, number, number][] = [
  ['West Cambridge', -1668, -741, 0],
  ['Petersfield', 1275, 447, 0],
  ['Castle Hill', -522, -1093, 0],
  ['Newnham', -913, 421, 0],
  ['The Kite', 897, -237, 0.11],
]
// Keep the overview readable without moving any waypoint to make room.
// Captions for large parks are clickable across the whole text box.
const shortNames: Record<string, string> = {
  'Cambridge University Botanic Garden': 'Botanic Garden',
  'Cambridge Railway Station': 'Cambridge station',
  'Cambridge Central Mosque': 'Central Mosque',
  "St Mark's (Newnham Parish Church)": 'St Mark’s, Newnham',
  'St Andrew and St Mary (Grantchester Parish Church)': 'Grantchester Church',
  'St Mary and St Michael (Trumpington Parish Church)': 'Trumpington Church',
  'Cledara Abbey Stadium · Newmarket Road End': 'Abbey Stadium',
  'Cambridge United Club Shop and Ticket Office': 'United club shop',
  'The Centre for Computing History': 'Computing History',
  'Cambridge Museum of Technology': 'Museum of Technology',
  'Cambridge University Library': 'University Library',
}
// A caption can sit over an enclosed court. Bind its whole text box to
// the exact directory stop once, leaving the label at the centre of the site.
function district(name: string, x: number, z: number, scale: number, stop = name) {
  return { name, x, z, scale, place: mapDirectory.find((p) => p.name === stop) }
}
const districts = [
  district('The Backs', -324, -43, 0.6, 'King’s College Bridge'),
  district('King’s College', -111, -30, 0.62, 'King’s College Chapel'),
  district('Trinity College', -102, -322, 0.6, 'Trinity Great Gate'),
  district('Clare College', -137, -139, 0.75, 'Clare College · Old Court'),
  district('Queens’ College', -123, 136, 0.81),
  district('Pembroke College', 152, 251, 0.8, 'Pembroke College Old Court'),
  district('Grand Arcade', 266, -58, 0.77),
  district('St Catharine’s College', -62, 92, 1.58),
  district('Corpus Christi College', 74, 100, 1.7),
  district('Sidney Sussex College', 230, -396, 0.85),
  district('Gonville & Caius', -46, -210, 1.23, 'Gonville & Caius College'),
  district('New Museums Site', 155, 76, 1.26, 'Museum of Zoology'),
]
type Box = [number, number, number, number]
export type Hit = { box: Box; place: Waypoint }
export function hitPlace(hits: Hit[], [x, y]: Vec2) {
  return hits.find(({ box: [a, b, c, d] }) => a <= x && x <= c && b <= y && y <= d)?.place
}
export function nearestMapHit(hits: Hit[], [x, y]: Vec2, radius = 18) {
  let closest: Hit | undefined
  let distanceSquared = radius * radius
  for (const hit of hits) {
    const [left, top, right, bottom] = hit.box
    const dx = Math.max(left - x, 0, x - right)
    const dy = Math.max(top - y, 0, y - bottom)
    const squared = dx * dx + dy * dy
    if (squared <= distanceSquared && (!closest || squared < distanceSquared)) {
      closest = hit
      distanceSquared = squared
      if (!squared) break
    }
  }
  return closest
}
const symbols = new Map<Category, Path2D>()
type IconPos = Waypoint & { left: number; top: number; color: string }
export function annotations(
  p: CanvasRenderingContext2D,
  v: View,
  aerial: boolean,
  icons: IconPos[],
  pointers: Vec2[],
  filter?: Category,
  floor?: number
) {
  const compact = v.width < 640
  const space: Box[] = [
    [0, 0, compact ? v.width : 676, 62],
    [v.width - 112, 0, v.width, 62],
    [0, v.height - 118, 105, v.height],
    [v.width - 71, v.height - (compact ? 188 : 270), v.width, v.height],
    [103, v.height - 73, 208, v.height],
  ]
  const hits: Hit[] = []
  const reserve = (x: number, y: number, w: number, h: number): Box => [
    x - w * 0.5,
    y - h * 0.5,
    x + w * 0.5,
    y + h * 0.5,
  ]
  const clear = ([l, t, r, b]: Box) => {
    if (!(l > 3 && r < v.width - 3 && t > 4 && b < v.height - 22)) return false
    // This inner loop runs for every label candidate and fallback position.
    for (let i = 0; i < space.length; i++) {
      const box = space[i]
      if (box[0] < r && box[2] > l && box[1] < b && box[3] > t) return false
    }
    return true
  }
  for (const { left, top } of icons) space.push(reserve(left, top, 34, 34))
  for (const [x, y] of pointers) space.push(reserve(x, y, 36, 36))
  if (floor !== undefined) {
    space.push([0, 53, 265, 113])
    for (const pos of floorSymbols[floor + 1]) space.push(reserve(...mapPoint(v, pos), 22, 22))
  }
  const names = new Set(icons.map((i) => i.name))
  // clear() keeps each candidate inside the viewport. If the entire view
  // fits, including the largest icon margin, no label can cross the border.
  const interior = withinCity(v.x, v.z, (Math.hypot(v.width / 2, v.height / 2) + 12) / v.scale)
  // A caption can be tried in several positions. Measure it once per paint
  // and font, without keeping stale metrics across font or canvas changes.
  const widths = new Map<string, number>()
  let activeFont = ''
  function width(name: string, font: string) {
    if (font !== activeFont) p.font = activeFont = font
    const key = font + '\n' + name
    const cached = widths.get(key)
    if (cached !== undefined) return cached
    const size = p.measureText(name).width
    widths.set(key, size)
    return size
  }
  function text(name: string, x: number, y: number, font: string, color: string, angle = 0, gap = 6) {
    if (x < 0 || x > v.width || y < 0 || y > v.height) return
    const w = width(name, font) + gap,
      h = 17
    const a = Math.abs(Math.sin(angle)),
      b = Math.abs(Math.cos(angle))
    const box = reserve(x, y, b * w + a * h, a * w + b * h)
    if (!clear(box)) return
    // In wider views, try the caption's enclosing circle. Near an edge,
    // retain the point checks so a bend cannot cross the halo.
    if (!interior && !withinCity(...worldPoint(v, [x, y]), (w / 2 + 10) / v.scale)) {
      const steps = Math.ceil(w / 10)
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps - 0.5) * w
        const pt = worldPoint(v, [x + t * Math.cos(angle), y + t * Math.sin(angle)])
        if (!withinCity(...pt, 10 / v.scale)) return
      }
    }
    space.push(box)
    p.save()
    p.translate(x, y)
    p.rotate(angle)
    p.lineWidth = aerial ? 3.7 : 3.3
    p.lineJoin = 'round'
    p.textBaseline = 'middle'
    p.textAlign = 'center'
    p.strokeStyle = aerial ? '#13221fdb' : '#ffffffed'
    p.fillStyle = aerial ? '#fff' : color
    p.strokeText(name, 0, 0)
    p.fillText(name, 0, 0)
    p.restore()
    return box
  }
  const font = '600 12px Arial,sans-serif'
  for (const { left: x, top: y, name, color, pos } of icons) {
    if (x < 0 || x > v.width || y < 0 || y > v.height) continue
    const d = width(name, font) / 2 + 23
    const box =
      text(name, x + d, y, font, color) ||
      text(name, x - d, y, font, color) ||
      text(name, x, y + 28, font, color) ||
      text(name, x, y - 28, font, color)
    if (box) hits.push({ box, place: { name, pos } })
  }
  if (v.scale < 0.8 && !filter) {
    for (const [name, x, z, minScale] of areas) {
      if (
        v.scale >= minScale &&
        text(
          name,
          ...mapPoint(v, [x, z]),
          compact ? '600 12px Arial,sans-serif' : '600 14px Arial,sans-serif',
          '#526379',
          0,
          14
        )
      )
        names.add(name)
    }
    for (const place of byPriority) {
      const { name } = place
      // Authored buildings and shop entrances can have no named OSM point.
      const t = tags.get(name) ?? {}
      const area = t.place === 'suburb' || t.place === 'village' || name === 'Darwin Green'
      const green =
        t.leisure === 'park' ||
        t.leisure === 'garden' ||
        t.leisure === 'nature_reserve' ||
        name === 'Coe Fen' ||
        name === 'Grantchester Meadows walk'
      const transit = t.railway === 'station'
      const marked = !!overviewPins[name]
      // Keep room for settlements, parks and key pins at overview scale.
      if (!green && !area && !marked && v.scale < 0.17) continue
      const title = compact && marked ? overviewPins[name] : (shortNames[name] ?? name)
      const color = green
        ? '#246f43'
        : transit
          ? '#125aa6'
          : area
            ? '#526379'
            : categories[place.category].color
      const font = area && !compact && !marked ? '600 14px Arial,sans-serif' : '600 12px Arial,sans-serif'
      const [x, y] = mapPoint(v, physicalPosition(place))
      // Keep the visible dot (4 px radius plus outline) inside the boundary.
      // Its larger click target still reserves 14 px between markers.
      if (
        marked &&
        (!clear(reserve(x, y, 14, 14)) || (!interior && !withinCity(...worldPoint(v, [x, y]), 5 / v.scale)))
      )
        continue
      // Only pins need side offsets. Let text() reject off-screen names
      // before measuring them, especially when the whole city is open.
      const d = marked ? width(title, font) / 2 + (compact ? 8 : 12) : 0
      const box = marked
        ? text(title, x - d, y, font, color) ||
          text(title, x + d, y, font, color) ||
          text(title, x - d + 10, y - 18, font, color) ||
          text(title, x + d - 10, y - 18, font, color) ||
          text(overviewPins[name], x, y - 18, font, color) ||
          (area && text(title, x - d / 2, y - 18, font, color)) ||
          text(title, x - d + 10, y + 18, font, color)
        : text(title, x, y, font, color, 0, 8) ||
          (area
            ? text(title, x, y - 20, font, color, 0, 8) ||
              text(title, x - 10, y - 30, font, color, 0, 8) ||
              text(title, x - 14, y + 16, font, color, 0, 8) ||
              text(title, x + 17, y, font, color, 0, 8)
            : undefined)
      if (box || marked) {
        if (marked) {
          p.beginPath()
          p.arc(x, y, 4, 0, 2 * Math.PI)
          p.fillStyle = color
          p.fill()
          p.strokeStyle = '#fff'
          p.lineWidth = 1.6
          p.stroke()
          const dot = reserve(x, y, 14, 14)
          space.push(dot)
          hits.push({ box: dot, place })
        }
        if (box) hits.push({ box, place })
        names.add(name)
      }
    }
  }
  for (const { name, x, z, scale, place } of districts) {
    if (floor !== undefined && name === 'Grand Arcade') continue
    if (v.scale < scale || v.scale > 4) continue
    const box = text(
      name,
      ...mapPoint(v, [x, z]),
      '600 14px Arial,sans-serif',
      name === 'The Backs' ? '#368550' : '#58636e'
    )
    if (!box) continue
    names.add(name)
    if (place) hits.push({ box, place })
  }
  if (v.scale > 0.53)
    for (const [x, z, degrees] of [
      [-233, -40, 85],
      [-206, 96, 67],
      [-241, -177, 82],
    ]) {
      text('River Cam', ...mapPoint(v, [x, z]), 'italic 13px Georgia', '#12659b', (degrees * Math.PI) / 180)
    }
  const drawn = new Map<string, Vec2[]>()
  function street(name: string, pos: Vec2, angle: number) {
    const pt = mapPoint(v, pos)
    const anchors = drawn.get(name) ?? []
    if (anchors.some((other) => distance(other, pt) < 355)) return
    if (
      text(
        name,
        ...pt,
        v.scale < 0.34 ? '500 11px Arial,sans-serif' : '500 12px Arial,sans-serif',
        '#455366',
        angle
      )
    )
      drawn.set(name, [...anchors, pt])
  }
  // Long streets made up of many short ways need stable anchors at low zoom.
  const main: [string, number, number, number][] = [
    ['Sidney Street', 234, -201, 65],
    ['Sidney Street', 176, -332, 60],
    ['King’s Parade', 9, -77, -83],
    ['Trinity Street', 41, -247, -79],
    ['Trumpington Street', 11, 102, 81],
    ['Silver Street', -55, 197, -13],
    ['Market Street', 165, -218, -27],
    ['Pembroke Street', 107, 193, -36],
  ]
  if (v.scale > 0.85) for (const [name, x, z, a] of main) street(name, [x, z], (a * Math.PI) / 180)
  for (const { name, pos, angle, length, major, inward } of roads) {
    if (v.scale < 0.22 && !major) break
    if (v.scale * length < (major ? Math.min(14, 6 + name.length * 0.5) : Math.min(65, 8 + 3 * name.length)))
      continue
    if (Math.abs(pos[0] - v.x) * v.scale > v.width / 2 || Math.abs(pos[1] - v.z) * v.scale > v.height / 2)
      continue
    if (inward) {
      if (v.scale < 1) continue
      const d = 13 / v.scale
      street(name, [pos[0] + d * inward[0], pos[1] + d * inward[1]], angle)
    } else street(name, pos, angle)
  }
  const gap = filter ? 25 : v.scale < 2 ? 54 : 32
  const used: Vec2[] = []
  for (const place of floor === undefined ? sites : floorSites) {
    const { name, category } = place
    if (names.has(name) || (filter && category !== filter)) continue
    const indoor = arcadeDirectory.get(name)
    if (indoor && (indoor.level !== floor || indoor.searchOnly)) continue
    // The two legacy Photo-Me pins retain their exterior approaches.
    if (floor !== undefined && (name === 'Photo-Me' || name === 'Photo-Me · Grand Arcade ground floor'))
      continue
    if (!filter) {
      const minScale = regionalNames.has(name)
        ? 0.24
        : photographed.has(name)
          ? 0.44
          : category === 'Services'
            ? 2.4
            : 1.1
      if (v.scale < minScale) continue
    }
    const pt = mapPoint(v, physicalPosition(place)),
      [x, y] = pt
    const icon = reserve(x, y, 23, 23)
    if (
      !clear(icon) ||
      (!interior && !withinCity(...worldPoint(v, pt), 12 / v.scale)) ||
      used.some((q) => distance(q, pt) < gap)
    )
      continue
    const { color, symbol } = categories[category]
    const title = indoor?.label ?? name
    const d = width(title, font) / 2 + 17
    const label =
      text(title, x + d, y, font, color) ||
      text(title, x - d, y, font, color) ||
      text(title, x, y + 22, font, color) ||
      text(title, x, y - 22, font, color)
    if (!label && !filter && v.scale < 2.1) continue
    space.push(icon)
    used.push(pt)
    names.add(name)
    hits.push({ box: icon, place })
    if (label) hits.push({ box: label, place })
    p.save()
    p.translate(x, y)
    p.beginPath()
    p.arc(0, 0, 9, 0, Math.PI * 2)
    p.fillStyle = color
    p.fill()
    p.lineWidth = 1.65
    p.strokeStyle = 'white'
    p.stroke()
    p.lineCap = 'round'
    p.lineJoin = 'round'
    if (!symbols.has(category)) symbols.set(category, new Path2D(symbol))
    p.stroke(symbols.get(category)!)
    p.restore()
  }
  if (v.scale >= 6 && !filter) {
    for (const building of city.buildings) {
      if (floor !== undefined && arcadeSolids.has(building)) continue
      const { tags: t, points } = building
      const number = t['addr:housenumber']
      if (!number || number.length > 8) continue
      const centre = points.reduce<Vec2>(
        ([x, z], [u, w]) => [x + u / points.length, z + w / points.length],
        [0, 0]
      )
      if (inCity(centre)) text(number, ...mapPoint(v, centre), '500 11px Arial,sans-serif', '#6b7682')
    }
  }
  return hits
}
