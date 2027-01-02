import { allTrees } from './trees'
import { buildingPin, entranceViews, indoorStops } from './indoorStops'
import { arcadeStops } from './arcadeStops'
import { xuFence, xuGardenSite, xuZhimo, xuZhimoObstacles } from './xuZhimo'
import { crippsApproach, landmarkObstacles, landmarkSites } from './landmarkSites'
import { rails, channels, hostelSlip } from '../three/causeway'
import blockViews from './blockViews.json'
import { edgeApproaches, regionalApproaches, regionalCourtViews } from './regionalApproaches'
import { greenFronts, greenShops } from './greenStreet'
import { frontageAddresses, frontageNodes } from './frontageNodes'
import { shopApproaches, shopFootprints, shopNodes } from './shopApproaches'
import { andrewFronts, andrewNodes, andrewShops } from './stAndrews'
import { sidneyFurniture } from '../three/SidneyPaving'
import { streetObstacles } from '../three/fixtures'
import { laundressGates } from '../three/MillApproach'
import { millApproach, millBerth } from '../three/life/millBerth'
import { saxCorner } from '../three/life/saxCorner'
import { city, type Feature, type Vec2 } from './index'
import { isCentre, region } from './region'
import { placeWays } from '../three/regional/places'
import { footWidth, riversideWalk } from '../three/regional/roadSection'
import { parkedCars } from '../three/regional/parkingPlan'
import { navigationGrid } from './navigationGrid'
import { grantaApproach, landingRoute } from './landingRoute'
import { servicePinLevel } from './servicePin'
import { coreJunctions, parsonsGate, parsonsPassage } from './coreJunctions'
import {
  chisholmCut,
  cityStops,
  dockPoint,
  millQuay,
  millStair,
  millStairPoint,
  southPoint,
  withinCity,
} from '@camwalk/shared'
import {
  bridges,
  nearest,
  nevileGate,
  occupies,
  privateGallery,
  railApproach,
  roadWidth,
  streetAxes,
  streetClear,
} from '../three/streetPlan'
import { regionalDeckHeight } from '../three/regional/bridgeDecks'
import { openGround } from '../three/regional/estatePlan'
import { blockPaths } from '../three/regional/homeBlockPlan'
import { homePaths } from '../three/regional/homePlan'
import { johnsRails } from '../three/regional/johnsRails'
import { villageGate } from '../three/regional/castleEndPlan'
import { gardenGate } from '../three/regional/emmanuelWalls'
import { chimneyGate, churchGate } from '../three/regional/jesusLaneWalls'
import { riverDoor } from '../three/regional/magdalenePlan'
import { lodgeGate } from '../three/regional/parkerPlan'
import { guardRail as hillsRail } from '../three/regional/places/plans/botanicCorner'
import { south as chestertonSouth } from '../three/regional/places/plans/chestertonZebra'
import { pavement as huntingdonPavement } from '../three/regional/places/plans/huntingdonCrossing'
import { pavement as johnsPavement } from '../three/regional/places/plans/johnsRoad'
import { kitchenGate } from '../three/regional/places/plans/kitchenBridge'
import { guardRail as stationRail } from '../three/regional/places/plans/stationRoad'
import { pavement as warkworthPavement } from '../three/regional/places/plans/warkworthStreet'
import { screenGate } from '../three/regional/selwynPlan'
import { passageWalk } from '../three/regional/shortStreetPlan'
import { stationThresholds } from '../three/stationAccess'
import { visibleWall, fountain, cafe, chairs, marketFurniture } from '../three/CitySurface'
import { pembrokeRoute } from '../three/pembrokePlan'
import { arcadeHeight } from '../three/grandArcade/collision'
import { arcadeRoute } from '../three/grandArcade/routes'

const pointOf = ({ x, z }: { x: number; z: number }): Vec2 => [x, z]
// Aim at the pedestrian approach, leaving room for the avatar to stop and
// interact with each doorway, market stall or dock.
export const destinations = {
  parade: pointOf(cityStops.parade),
  court: pembrokeRoute.at(-1)!,
  market: [95, -146],
  chapel: pointOf(cityStops.chapel),
  dock: [-100.6, 277],
  bridge: pointOf(cityStops.backs),
} satisfies Record<string, Vec2>

// Only multi-storey destinations need an absolute floor height. Leave
// ordinary street pins two-dimensional so their usual approach still wins.
export type Waypoint = { name: string; pos: Vec2; y?: number }
export type WalkPlan = { path: Vec2[]; heights?: (number | undefined)[] }
export function inCity([x, z]: Vec2) {
  return withinCity(x, z)
}

const normal = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/['’.]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/^the /, '')
    .replace(/\bsaint\b/g, 'st')
    .replace(/\bsydney\b/g, 'sidney')
    .replace(/ st$/, ' street')
    .replace(/ rd$/, ' road')
    .replace(/ ln$/, ' lane')

export type Viewpoint = Waypoint & { view: Vec2; pitch: number; aliases: string[] }
// Keep the generated block catalogue separate from search terms. In
// particular, a named OSM node on a wall must use the matching block view.
const extraAliases: Record<string, string[]> = {
  w13858373: ['Trinity Chapel'],
  w147488006: ['Christ’s Chapel'],
  w148880405: ['Corpus Christi Chapel'],
  w157588901: ['St Catharine’s Chapel', 'Catz Chapel'],
  w1211948487: ['Optical Express Market Hill'],
  w157588880: ['71 Trumpington Street'],
  w137152219: ['10 Guildhall Street'],
  w1288730355: ['3 Market Street'],
  r3240: ['Whewell’s Court', 'Blue Boar Court', 'Blue Boar Court entrance'],
  w148880379: ['Corpus Christi'],
  w40937939: ['10 Downing Street', 'John Lewis Cambridge'],
  w131662340: ['New Museums Site', 'New Museums Site Pembroke Arch'],
  w1288730358: ['TK Maxx Market Street', 'TK Maxx Market Street entrance'],
  w28343062: ['MAA', 'Museum of Archaeology & Anthropology'],
  w164830069: ['Alan Turing', 'Turing', 'Turing plaque', 'Alan Turing memorial', 'Alan Turing blue plaque'],
  r2196957: ['G. David', 'G David Books', 'G David Bookshop'],
  w95406730: ['Michaelhouse Café', 'Michaelhouse Centre'],
  w119881004: ['The Cambridge Satchel Company', 'Cambridge Satchel Co'],
  w149032878: ['Fitzbillies Trumpington', 'Fitzbillies Trumpington Street'],
  w1222243457: ['Fitzbillies King’s Parade'],
  w1222243455: ['Caffe Nero King’s Parade', 'Cafe Nero', 'Cafe Nero King’s Parade'],
  w169783538: ['Scudamore’s boathouse', 'Scudamore’s Granta Place', 'South boathouse'],
}
const buildingViews = (blockViews as (Viewpoint & { id: string; connected: boolean })[]).map((site) => ({
  ...site,
  aliases: [...site.aliases, ...(extraAliases[site.id] ?? [])],
}))
const blockNames = new Set(buildingViews.map((site) => site.name))
// Main entrance n1607012452, on the gatehouse of w147487949. An exact
// college search takes precedence over the Hobson Street cycle court alias.
export const christsGate: Viewpoint = {
  name: 'Christ’s College',
  pos: [298.25, -136.59],
  view: [304.57, -141.68],
  pitch: 0.32,
  aliases: ['Christ’s College Great Gate', 'Christ’s Great Gate', 'Christ’s College Porters’ Lodge'],
}

// A shop's atlas thumbnail uses its existing walkable approach. Register
// that camera only once, even if it also has a named street address.
const shopPreviews = new Set([
  'Next',
  'Ittou Noodle Bar',
  'Pizza Pilgrims',
  'Scribbler',
  'Neal’s Yard Remedies',
  'La Raza',
  'Loake',
  'Seasalt',
  'SageBrown',
  'Monsoon',
  'Jigsaw',
  'Cambridge Contemporary Art',
  'Aesop',
  'Up & Running',
  'Rohan',
  'Podarok',
  'SmokeWorks Tap',
  'Smokeworks',
  'Espresso Lane',
  'Trumpington Street Medical Practice',
  'Trockel Ulmann & Freunde',
])

// Use an unobstructed approach to photographed landmarks, rather than
// aiming for the centre of an inaccessible footprint.
export const landmarks = [
  {
    name: 'St Andrew’s Street',
    pos: [352.56, -55.66],
    view: [347.47, -65.41],
    pitch: -0.04,
    aliases: ['St Andrews Street shops'],
  },
  ...andrewShops,
  {
    name: 'Green Street',
    pos: [141.085, -313.335],
    view: [108.2, -293.71],
    pitch: 0.012,
    aliases: ['Green Street shops'],
  },
  ...greenShops,
  {
    name: 'Sidney Street',
    pos: [234.9, -191.2],
    view: [226, -212.5],
    pitch: 0.165,
    aliases: ['sidney street shops', 'sidney'],
  },
  // Start at street level opposite each entrance. On Market Street, a
  // single mapped polygon can contain up to four distinct businesses.
  { name: 'Market Street', pos: [123, -199.5], view: [141, -212], pitch: 0.093, aliases: ['market st shops'] },
  { name: 'Rose Crescent', pos: [96, -224], view: [85, -249.5], pitch: 0.125, aliases: [] },
  { name: 'Petty Cury', pos: [167, -124.4], view: [201, -134.5], pitch: 0.102, aliases: ['petty curry'] },
  {
    name: 'Costa Coffee · Market Hill',
    pos: [120, -195.5],
    view: [116.92, -200.62],
    pitch: 0.236,
    aliases: ['costa', 'costa coffee'],
  },
  {
    name: 'Five Guys',
    pos: [126, -199],
    view: [122.46, -203.4],
    pitch: 0.234,
    aliases: ['five guys market street'],
  },
  {
    name: 'Tortilla',
    pos: [132, -203],
    view: [127.73, -207.59],
    pitch: 0.209,
    aliases: ['tortilla burritos', 'Unit 1, 18 Market Street'],
  },
  {
    name: 'iMobile',
    pos: [128, -207],
    view: [133.9, -201.8],
    pitch: 0.196,
    aliases: ['imobile market street', '19 Market Street', '20 Market Street'],
  },
  {
    name: 'Ben’s Cookies',
    pos: [135, -210],
    view: [141.65, -205.5],
    pitch: 0.18,
    aliases: ['bens cookies cambridge'],
  },
  {
    name: 'Pret A Manger',
    pos: [139, -213],
    view: [147.93, -208.66],
    pitch: 0.191,
    aliases: ['pret', 'pret market street'],
  },
  {
    name: 'Caffè Nero · Market Street',
    pos: [161, -218.5],
    view: [157.93, -224.74],
    pitch: 0.24,
    aliases: ['caffe nero market st', 'Cafe Nero Market Street'],
  },
  {
    name: 'Taco Bell',
    pos: [165, -220],
    view: [164.72, -228.12],
    pitch: 0.217,
    aliases: ['taco bell market street', '10 Market Passage'],
  },
  {
    name: 'Marks & Spencer',
    pos: [230.8, -191],
    view: [244, -198.5],
    pitch: 0.231,
    aliases: ['marks and spencer', 'm&s'],
  },
  {
    name: 'Holy Trinity Church',
    pos: [222, -217.5],
    view: [207, -215],
    pitch: 0.232,
    aliases: ['holy trinity'],
  },
  {
    name: 'North Sidney Street',
    pos: [196.5, -297.24],
    view: [181, -315.5],
    pitch: 0.159,
    aliases: ['sidney street north'],
  },
  {
    name: 'Sidney Sussex College',
    pos: [163.36, -344.02],
    view: [170.54, -347.95],
    pitch: 0.488,
    aliases: ['sidney sussex', 'sidney college', 'sidney sussex gate'],
  },
  {
    name: 'Montagu House',
    pos: [189.74, -302.27],
    view: [199.8, -306.7],
    pitch: 0.196,
    aliases: ['montagu'],
  },
  {
    name: 'Waterstones',
    pos: [205.7, -260.9],
    view: [214.55, -260.5],
    pitch: 0.246,
    aliases: ['Waterstones Sidney Street', 'Waterstones bookshop', '22 Sidney Street'],
  },
  {
    name: 'Sainsbury’s',
    pos: [166.1, -349.7],
    view: [159.9, -348.7],
    pitch: 0.219,
    aliases: ['Sainsbury', 'Sainsburys Sidney Street'],
  },
  {
    name: 'Lloyds Bank',
    pos: [248.6, -161.9],
    view: [261, -169],
    pitch: 0.425,
    aliases: ['lloyds', '3 sidney street'],
  },
  {
    name: 'Joshua Taylor Building',
    pos: [215, -239],
    view: [204, -251],
    pitch: 0.17,
    aliases: ['joshua taylor', '59 sidney street'],
  },
  {
    name: 'Heffers Bookshop',
    pos: [40.65, -335.4],
    view: [49, -336],
    pitch: 0.27,
    aliases: ['heffers', 'heffers books', 'trinity street books'],
  },
  {
    name: 'Trinity Street shops',
    pos: [50.8, -280.5],
    view: [54, -302],
    pitch: 0.21,
    aliases: ['trinity shops'],
  },
  {
    name: 'Free School Lane',
    pos: [48, 6.9],
    view: [60.5, 4.1],
    pitch: 0.19,
    aliases: ['friar house'],
  },
  {
    name: 'Cambridge Chop House',
    pos: [0.4, 20.1],
    view: [10.2, 13.9],
    pitch: 0.24,
    aliases: ['chop house', 'chophouse', '1 kings parade'],
  },
  {
    name: 'Trinity Great Gate',
    pos: [26.5, -348.15],
    view: [6, -349.25],
    pitch: 0.34,
    aliases: [
      'trinity college',
      'trinity college great gate',
      'great gate',
      'trinity great court',
      'trinity college cambridge',
    ],
  },
  {
    name: 'Queens’ College',
    pos: [-145, 229.15],
    view: [-164.5, 199.4],
    pitch: 0.083,
    aliases: ['queens', 'queens college riverside', 'silver street bridge', 'mathematical bridge view'],
  },
  {
    name: 'The Eagle',
    pos: [31.1, 17.01],
    view: [40.9, 6.24],
    pitch: 0.21,
    aliases: ['pub', 'eagle', 'eagle pub', 'the eagle pub'],
  },
  {
    name: 'St Bene’t’s Church',
    pos: [46.85, 6.02],
    view: [49.9, 22.5],
    pitch: 0.26,
    aliases: ['st benets', 'st benet', 'st benet church', 'benets church'],
  },
  {
    name: 'Silver Street',
    pos: [-126.35, 217.13],
    view: [-115, 206],
    pitch: 0.321,
    aliases: ['silver st', 'queens college silver street', 'queens college south range'],
  },
  {
    name: 'King’s Parade shops',
    pos: [6, -26.5],
    view: [14, -18],
    pitch: 0.19,
    aliases: [
      'inner space',
      'innerspace',
      'the meditation centre',
      'nomads',
      'parade shops',
      '5 King’s Parade',
      '6 King’s Parade',
    ],
  },
  {
    name: 'Gonville & Caius College',
    pos: [20, -157],
    view: [16, -184],
    pitch: 0.32,
    aliases: [
      'caius',
      'caius college',
      'Gonville & Caius',
      'gonville and caius',
      'gonville and caius college',
      'waterhouse building',
    ],
  },
  {
    name: 'The Old Schools',
    pos: [18, -145],
    view: [-28.8, -143],
    pitch: 0.11,
    aliases: ['old schools', 'old schools site'],
  },
  {
    name: 'King’s College Gate',
    pos: [4, -40.7],
    view: [-17.705, -38.375],
    pitch: 0.42,
    aliases: ['kings gate', 'wilkins gate', 'kings college gatehouse', 'wilkins screen'],
  },
  {
    name: 'Senate House',
    pos: [20, -134],
    view: [-6, -163],
    pitch: 0.17,
    aliases: ['the senate house', 'university senate house'],
  },
  {
    name: '1–3 Market Hill',
    pos: [131, -124],
    view: [139, -138],
    pitch: 0.21,
    aliases: ['market hill shops'],
  },
  {
    name: 'Great St Mary’s',
    pos: [50, -124],
    view: [45, -136],
    pitch: 0.18,
    aliases: [
      'great st marys church',
      'st marys',
      'university church',
      'Great Saint Mary, The University Church',
    ],
  },
  {
    name: 'Corpus Clock',
    pos: [9.64, 23.33],
    view: [12.85, 26.84],
    pitch: 0.04,
    aliases: ['corpus christi clock', 'grasshopper clock', 'chronophage'],
  },
  {
    name: 'Cambridge Wine Merchants',
    pos: [2.4, 3.6],
    view: [9, 3],
    pitch: 0.346,
    aliases: ['wine merchants', '2 kings parade'],
  },
  {
    name: 'The Copper Kettle',
    pos: [2.4, -6],
    view: [9.5, -6.9],
    pitch: 0.363,
    aliases: ['copper kettle', 'agora at the copper kettle', '3 kings parade', '4 kings parade'],
  },
  {
    name: 'Fudge Kitchen',
    pos: [8.4, -48.9],
    view: [17.3, -48.8],
    pitch: 0.243,
    aliases: ['fudge', '11 kings parade'],
  },
  {
    name: 'Old Cavendish Laboratory',
    pos: [81.45, 66.15],
    view: [83.42, 57.7],
    pitch: 0.366,
    aliases: ['cavendish', 'old cavendish', 'free school lane laboratory'],
  },
  {
    name: 'The Mill',
    pos: [-101.6, 271.3],
    view: [-96.6, 278.7],
    pitch: 0.198,
    aliases: ['mill pub', 'the mill pub', '14 mill lane'],
  },
  {
    name: 'David Clulow',
    pos: [206.2, -273.35],
    view: [201.14, -273.86],
    pitch: 0.16,
    aliases: [
      'david clulow opticians',
      'opticians',
      'clulow',
      'unit c 59 sidney street',
      'market passage corner',
    ],
  },
  {
    name: 'Superdrug',
    pos: [209.93, -264.23],
    view: [204.22, -263.75],
    pitch: 0.227,
    aliases: ['superdrug sidney street', 'sidney street pharmacy', 'unit b 59 sidney street'],
  },
  {
    name: 'Boots',
    pos: [236.74, -191.6],
    view: [228.224, -191.79],
    pitch: 0.201,
    aliases: ['boots pharmacy', 'boots sidney street', 'boots the chemist', '28 petty cury', 'boots cambridge'],
  },
  {
    name: 'Charles Darwin plaques',
    pos: [235.6, -189.52],
    view: [231.889, -185.512],
    pitch: 0.622,
    aliases: [
      'darwin',
      'darwin plaque',
      'blue plaque',
      'darwin plaques',
      'charles darwin plaque',
      'darwin lodgings',
      'charles darwin',
    ],
  },
  {
    name: 'MODO',
    pos: [229.8, -200.68],
    view: [224.54, -198.49],
    pitch: 0.298,
    aliases: ['modo art', 'modo gallery', '62 sidney street', 'modo art gallery'],
  },
  {
    name: 'Wasabi',
    pos: [253.62, -165.39],
    view: [247.79, -160.38],
    pitch: 0.22,
    aliases: ['wasabi sushi', 'wasabi sushi and bento', '23 petty cury', '23a petty cury'],
  },
  {
    name: 'Le Creuset',
    pos: [95.7, -226.4],
    view: [92.55, -224.93],
    pitch: 0.282,
    aliases: ['15 Rose Crescent'],
  },
  {
    name: 'Freckleface',
    pos: [94.8, -231.5],
    view: [90.4, -231.21],
    pitch: 0.266,
    aliases: ['16 Rose Crescent'],
  },
  ...buildingViews.filter((site) => site.connected),
  // Several businesses share one outline. Route to the opposite pavement,
  // not the POI inside the shop. The last three units are visible from the
  // edge of the walking area, so keep their map labels on the real frontage.
  {
    name: 'Yippee Noodle Bar',
    pos: [343.8, -370.1],
    view: [345.16, -378.88],
    pitch: 0.15,
    aliases: ['Yippee', '7 King Street', '9 King Street', '7–9 King Street'],
  },
  {
    name: 'King Street Post Office',
    pos: [351.4, -369.85],
    view: [354.66, -378.71],
    pitch: 0.16,
    aliases: ['11 King Street', 'Kings Convenience Shop'],
  },
  {
    name: 'Morresi',
    pos: [344.84, -376.1],
    view: [344.53, -367.94],
    pitch: 0.16,
    aliases: ['20 King Street', 'Morresi Hair Stylist'],
  },
  {
    name: 'King’s Dough',
    pos: [356.65, -370.23],
    view: [362.31, -378.57],
    pitch: 0.14,
    aliases: ['13 King Street'],
  },
  {
    name: 'Tindalls Art',
    pos: [357.25, -369.58],
    view: [374.14, -378.36],
    pitch: 0.095,
    aliases: ['Tindalls', '15–21 King Street'],
  },
  {
    name: 'Flannels',
    pos: [357.18, -376.5],
    view: [364.64, -366.59],
    pitch: 0.136,
    aliases: ['24–32 King Street'],
  },
  {
    name: 'Senate House Passage',
    pos: [18.24, -180.85],
    view: [-16, -179.4],
    pitch: 0.046,
    aliases: ['Senate Passage'],
  },
  // Keep the arrival clear of the pedestrian turning point outside the Chop House.
  { name: 'Bene’t Street', pos: [16.68, 20.36], view: [19.91, 11.52], pitch: 0.148, aliases: ['Benet St'] },
  // The Whipple's visitor entrance is the recessed bay beside the Perse
  // plaque, south of the laboratory's other door. See w131111124.
  {
    name: 'Whipple Museum of the History of Science',
    pos: [115.35, 144.15],
    view: [119.31, 142.49],
    pitch: 0.185,
    aliases: ['Whipple', 'Whipple Museum', 'Museum of the History of Science'],
  },
  // Downing Site, facing the main entrance (OSM n1448453500) rather
  // than the separate view of the Sedgwick Building's east elevation.
  {
    name: 'Sedgwick Museum of Earth Sciences',
    pos: [313.35, 123.506],
    view: [307.11, 108.77],
    pitch: 0.305,
    aliases: ['Sedgwick Museum', 'Sedgwick', 'Earth Sciences Museum'],
  },
  {
    name: 'Town and Gown',
    pos: [166.8, -262.8],
    view: [165.94, -266.995],
    pitch: 0.28,
    aliases: ['Town & Gown', 'Town and Gown Theatre', '6–8 Market Passage'],
  },
  xuZhimo,
  xuGardenSite,
  christsGate,
  ...entranceViews,
  ...landmarkSites.filter((site) => site.connected),
  ...shopApproaches.filter((site) => shopPreviews.has(site.name)),
] satisfies Viewpoint[]

// Enclosed college courts have valid landing sites but no path from the
// parade. Keep them available in the map without inventing gate openings.
export const viewpoints: Viewpoint[] = [
  ...landmarks,
  ...landmarkSites.filter((site) => !site.connected),
  ...buildingViews.filter((site) => !site.connected),
  {
    name: 'Nevile’s Court',
    pos: [-147, -328],
    view: [-172.25, -333.72],
    pitch: 0.2827,
    aliases: ['Wren Library courtyard', 'Neviles Court Trinity'],
  },
]

export const hireApproaches: Viewpoint[] = [
  {
    name: 'Mill Lane self-hire punts',
    pos: millApproach,
    view: [millBerth.x, millBerth.z],
    pitch: -0.32,
    aliases: ['hire a punt', 'punt hire', 'self hire', 'self hire punt', 'Scudamore’s self hire'],
  },
  {
    name: 'The Anchor self-hire punts',
    pos: [-132, 229.2],
    view: dockPoint(1, 0.7), // down the steps w165371915 onto the landing
    pitch: -0.37,
    aliases: ['Anchor punts', 'Silver Street punts', 'Anchor punt hire', 'Silver Street self hire'],
  },
  {
    name: 'Granta Place self-hire punts',
    pos: grantaApproach,
    view: southPoint(1.6, 1.2),
    pitch: -0.32,
    aliases: ['Granta Place punts', 'Upper Cam punts', 'Upper river punts', 'Granta punt hire'],
  },
]

// These entrances have a viewing direction without claiming an interior preview.
export const arrivalViews: Viewpoint[] = [
  ...viewpoints,
  ...hireApproaches,
  {
    name: 'Street saxophonist',
    pos: [210.6, -239.4],
    view: pointOf(saxCorner),
    pitch: -0.13,
    aliases: ['sax', 'saxophone', 'saxophonist', 'busker', 'street musician'],
  },
  crippsApproach,
  ...shopApproaches.filter((site) => !shopPreviews.has(site.name) && !blockNames.has(site.name)),
  ...regionalApproaches,
  ...edgeApproaches,
]
export const exteriorStops = indoorStops(arrivalViews)
export const exteriorEntrances = new Map(exteriorStops.map(({ name, gate }) => [name, gate.name]))
// These courts have individual views of the public approach. Keep their
// own pins and arrival positions while naming where travel actually ends.
for (const { name, address } of regionalCourtViews) exteriorEntrances.set(name, address)

// Looking down a street does not make the far end of the view a destination.
// A shop, exhibit or doorway has a distinct subject which may be inside a
// solid. Keep one source for where the map shows it and where a pin takes us.
const streetViewsAlongRoad = new Set([
  'Sidney Street',
  'North Sidney Street',
  'Market Street',
  'Petty Cury',
  'Rose Crescent',
  'Silver Street',
  'Senate House Passage',
  'Bene’t Street',
  'Free School Lane',
  'Green Street',
  'St Andrew’s Street',
  'Trinity Street shops',
  'King’s Parade shops',
  // Village and suburb views look down a road from the public stop.
  // In Fen Ditton the sightline ends at the Ancient Shepherds drive.
  ...region.pois.flatMap(({ tags }) =>
    tags.place === 'village' || tags.place === 'suburb' ? [tags.name] : []
  ),
])
const physicalPins = new Map<string, Vec2>()
for (const site of [...viewpoints, ...shopApproaches, ...regionalApproaches])
  if (!streetViewsAlongRoad.has(site.name) && !physicalPins.has(site.name))
    physicalPins.set(site.name, site.view)
for (const site of exteriorStops) physicalPins.set(site.name, site.pin)
physicalPins.set('Scudamore’s Mill Lane Punting Station', [-107.2, 277.02])
export const physicalPosition = (place: Waypoint) => physicalPins.get(place.name) ?? place.pos

// The service drives at Petersfield Mansions share the name of the flats
// (w134555065). Only the two inner ways carry a private access tag.
const homeDrives = new Set(['w3986799', 'w642028186', 'w642028187'])
export function isDirectoryStreet({ id, tags }: Feature) {
  return !!tags.name && (tags.highway !== 'service' || !homeDrives.has(id))
}

function makeDirectory() {
  const entries: { place: Waypoint; keys: string[] }[] = []
  const indexed = new Map<string, Waypoint>()
  function index(place: Waypoint, aliases: string[]) {
    const { name, pos } = place
    if (!name || !inCity(pos) || indexed.has(normal(name))) return
    const keys = [name, ...aliases].map(normal)
    const address = frontageAddresses[name]
    if (address) keys.push(normal(address))
    // Keep the first exact alias, just like the ranked map results.
    for (const k of keys) if (!indexed.has(k)) indexed.set(k, place)
    entries.push({ place, keys })
  }
  function add(name: string, pos: Vec2, ...aliases: string[]) {
    index({ name, pos }, aliases)
  }
  add('King’s Parade', destinations.parade, 'kings', 'parade', 'king parade', 'start', 'spawn')
  add(
    'Pembroke College Old Court',
    destinations.court,
    'Pembroke Courtyard',
    'pembroke',
    'pembroke college',
    'pembroke court',
    'pembroke old court',
    'old court',
    'courtyard',
    'quad',
    'college courtyard'
  )
  add(
    'Market Square',
    destinations.market,
    'market',
    'fountain',
    'market fountain',
    'market square fountain',
    'cambridge market',
    'cambridge market square'
  )
  add('King’s College Chapel', destinations.chapel, 'chapel', 'kings chapel', 'kings college')
  add(
    'Scudamore’s Mill Lane Punting Station',
    destinations.dock,
    'punting dock',
    'scudamores',
    'Scudamore’s Mill Lane',
    'mill lane punting station',
    'river',
    'river cam',
    'cam',
    'dock',
    'punts',
    'punting',
    'punting station'
  )
  add('King’s College Bridge', destinations.bridge, 'bridge', 'kings bridge', 'backs')
  // Nearby public street nodes for the district labels on the overview. A building
  // called after its district, like the pub The Petersfield, leaves it the bare name.
  const districts: [string, Vec2][] = [
    ['Petersfield', [1245.5, 447.6]], // Mill Street / Mawson Road, w3241037
    ['The Kite', [880.1, -224.7]], // Eden Street, w165503471
    ['Castle Hill', [-554.2, -1101.9]], // Buckingham Road, w4195886
    ['Newnham', [-838.4, 395.8]], // Grange Road / Sidgwick Avenue, w3997769
  ]
  // Two surveyed elevations can share a building name (for instance
  // Scott’s Building and its Turing plaque). A specific pin takes priority
  // over another site's shorthand, regardless of the order of OSM IDs.
  const names = new Set(
    [
      ...arrivalViews.map(({ name }) => name),
      ...exteriorStops.map(({ name }) => name),
      ...arcadeStops.map(({ name }) => name),
      ...districts.map(([name]) => name),
    ].map(normal)
  )
  for (const site of arrivalViews)
    add(site.name, site.pos, ...site.aliases.filter((alias) => !names.has(normal(alias))))
  for (const site of exteriorStops) add(site.name, site.pos, ...site.aliases)
  for (const [name, pos] of districts) add(name, pos)
  // Only these positions carry absolute heights. The Y values of street
  // landmarks describe their subjects, such as plaques above the pavement.
  for (const { name, pos, y, aliases } of arcadeStops)
    index(
      { name, pos, y },
      aliases.filter((alias) => !names.has(normal(alias)))
    )
  // Streets span multiple OSM ways. Take the midpoint of their longest
  // in-bounds segment, never the centroid of a curve across a city block.
  const roads = new Map<string, { length: number; pos: Vec2 }>()
  for (const way of [...streetAxes, ...region.roads]) {
    if (!isDirectoryStreet(way)) continue
    const {
      points,
      tags: { name },
    } = way
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i]
      const pos: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      // A through-road may extend several kilometres past the centre.
      // Keep its established central approach ahead of outlying sections.
      const length = Math.hypot(a[0] - b[0], a[1] - b[1])
      const prior = roads.get(name)
      const prefer =
        !prior || (isCentre(...pos) === isCentre(...prior.pos) ? length > prior.length : isCentre(...pos))
      if (prefer && inCity(pos)) roads.set(name, { length, pos })
      else if (!prior && (inCity(a) || inCity(b))) roads.set(name, { length: 0, pos: inCity(a) ? a : b })
    }
  }
  // The centres of these narrow ways are behind gates or too tight for
  // the avatar's capsule. Aim for the accessible junction on the same way.
  const junctions: Record<string, Vec2> = {
    ...coreJunctions,
    'Hobsons Passage': [261.81, -270.91],
    'Kings Lane': [-6.67, 52.07],
    'Mathematical Bridge': [-173.38, 202.6],
    'Kitchen Lane': [23.59, -391.69],
    'Post Office Terrace': [319.44, -98.64],
    'Blackmoor Head Yard': [35.4, -538.5],
    "Jordan's Yard": [44, -526.7],
    'Hope Street Yard': [1838.2, 736.3],
    'Tredgold Lane': [1116.6, -418.9],
    // Use the Hills Road arm (w4235425). The longer arm beyond the gate is private.
    "St Paul's Walk": [815.2, 736.4],
  }
  for (const [name, { pos }] of roads) add(name, junctions[name] ?? pos)
  // Historic tenant nodes replaced by more recent photographed shopfronts.
  // Retain the original data for future resurvey and geometry comparisons.
  const replaced = new Set(['n9250947559', 'n2379150447', 'n2379150457', 'n2379150442'])
  for (const { id, tags, point } of city.pois) if (!replaced.has(id)) add(tags.name, point)
  for (const { tags, points } of city.buildings) if (tags.name) add(tags.name, buildingPin(points))
  return { directory: entries, exactPlaces: indexed }
}
const { directory, exactPlaces } = makeDirectory()
export const mapDirectory = directory.map(({ place }) => place)
function matches(key: string) {
  const exact: Waypoint[] = [],
    prefix: Waypoint[] = [],
    partial: Waypoint[] = []
  // "2 King Street" must not match the last digit of "24–32 King Street".
  // Still allow a house number after a shop name and partial text searches.
  const fragment = /^\d/.test(key) ? ' ' + key : key
  if (key)
    for (const { place, keys } of directory) {
      if (keys.includes(key)) exact.push(place)
      else if (keys.some((k) => k.startsWith(key))) prefix.push(place)
      else if (keys.some((k) => k.includes(fragment))) partial.push(place)
    }
  return { exact, prefix, partial }
}
export function searchWaypoints(query: string) {
  const { exact, prefix, partial } = matches(normal(query))
  return [...exact, ...prefix, ...partial]
}
export function resolveWaypoint(query: string): Waypoint | undefined {
  const key = normal(query)
  if (!key) return
  const exact = exactPlaces.get(key)
  if (exact || key.length < 3) return exact
  const { prefix, partial } = matches(key)
  return prefix.length === 1 ? prefix[0] : !prefix.length && partial.length === 1 ? partial[0] : undefined
}

export const distance = (a: Vec2, b: Vec2) => Math.hypot(a[0] - b[0], a[1] - b[1])

// Footways between the garden walls, wings and beds of Hobart Road, Marmora
// Road and Mill Road, and the steps between two ranges of Buckingham Court.
// They are open for a walker, but some stretches have less
// room than the grid asks for.
const gardenWalks = new Set([
  'w653141156',
  'w653141157',
  'w653216344',
  'w653216347',
  'w653216348',
  'w944575892',
  'w4196812',
  'w137992341',
  // The passage beside No. 59 Gwydir Street.
  'w860363288',
  // The lane beside the Fitzwilliam boathouse, 1.4 m wide between two buildings.
  'w289757389',
  // The path from Bridge Street past the Round Church to the garden of the Cambridge Union.
  'w1087907234',
  // Blackmoor Head Yard narrows again beyond the lock-ups. Follow the
  // lane to its blind end beside Wilde, without cutting through the hotel.
  'w3992993',
  // The short end turns at the doorways of the Carisbrooke and
  // Farringford flats leave little room between opposite end walls.
  'w1005437474',
  'w1005437476',
  'w1005437541',
  // The paths between the terraces of Thoday Street and Ross Street.
  'w151748339',
  'w152277741',
  'w220401881',
  // The path beside the last house of Ross Street, from there to the church hall.
  'w1382771083',
  // Holland Place, between the court houses and the gardens of Ross Street.
  'w1119266140',
  // The lane between the gardens on both sides of Suez Road.
  'w653215684',
  // The paths between the porches and the railings of Winstanley Court.
  'w1007077604',
  'w1007077607',
  // The lane between 50 and 52 Maids' Causeway, at an angle to the grid.
  'w3986813',
  // Brunswick Walk, 2.2 m wide between its garden walls and the rails of the common.
  'w3986922',
  // Gonville Place between both rails of Donkey’s Common, including the turn to the pool.
  'w1069011492',
  'w484357364',
  // Mud Lane, where its south end slants between two corners 2 m apart.
  'w147495422',
  // The alley beside the old warehouse of Ship Lane and the lanes behind Richmond Terrace.
  'w3992997',
  'w25751103',
  'w25751115',
  // The gravel path behind St John's Road, between extensions and the yards of Park Parade.
  'w356499916',
  // Milton's Walk follows the corner of the Champion of the Thames all the way to King Street.
  'w585725773',
  // Arbury Court. The cycle path skirts the west shops. The other three
  // ways run between the columns and shops beneath the flats.
  'w698843156',
  'w1044450255',
  'w1044450256',
  'w1044450259',
  // Behind Arbury Court, between the east shops and the corner of the gurdwara.
  'w1194721199',
  // Cycleway between the four covered links behind Arbury Road.
  // Both ends of each approach are recessed between the flats.
  'w881757782',
  'w881757760',
  'w881765392',
  'w1113762778',
  // The turn at the store doorway on the path from Hazelwood Close.
  'w891095792',
  // Diagonal gravel accesses behind Green End Road and 1A–1E Arbury Road.
  'w746010820',
  'w1238541725',
  // The delivery lane passes within 64 cm of the Co-op corner on Milton Road.
  'w764420513',
  // St Mary's, Fen Ditton. Through the churchyard gate to the porch,
  // then around the chancel buttresses to the north gate.
  'w211713396',
  'w367700634',
  // The narrow asphalt path between the gardens off Chieftain Way.
  'w206882126',
  // The 1.23 m alley between the houses on Graham Road.
  'w869928194',
  // Footpath through the gap beside Harvest House, Fen Ditton.
  'w607106571',
])

// At Huntingdon Road and Victoria Road, keep the carriageways walkable at
// ordinary ground cost. Give the six paths through the refuges the same
// preference as the pavements so walkers turn between the rows of studs.
const huntingdonLanes = new Set(['w136023186', 'w349325744', 'w3905471', 'w136023194'])
const huntingdonCrossings = new Set([
  'w1032682167',
  'w1032682168',
  'w141699649',
  'w141699652',
  'w1587285895',
  'w1587285896',
])

function grid() {
  const graph = navigationGrid()
  const { stroke } = graph
  for (const f of region.roads) {
    const { highway, access, foot } = f.tags
    if (!highway || foot === 'no' || access === 'private' || access === 'no' || highway.startsWith('motorway'))
      continue
    if (huntingdonLanes.has(f.id)) continue
    if (huntingdonCrossings.has(f.id)) {
      stroke(f.points, 1.24, false, 'fitted')
      continue
    }
    // The 80 cm gate at Ditton Meadows and the dogleg between the
    // maisonettes at Lisa Court are both narrower than a grid cell.
    // The staggered Castle Street refuge also runs diagonally between
    // two railings. Follow the surveyed crossing rather than rounding
    // each end to a cell on the opposite side of a rail.
    if (f.id === 'w1190510314' || f.id === 'w781135434' || f.id === 'w1032682170') {
      graph.guide(f.points)
      continue
    }
    // Keep the lower route along the jetty and round the base of the
    // Chisholm Trail ramp. Retain the full width for joining paths.
    if (f.id === 'w1272168382') graph.guide(f.points)
    if (f.id === 'w508703890') graph.guide(f.points.slice(2, 5))
    // Wellbrook Way. The surveyed footway runs between w486138192 and
    // w1098930166. Its mapped axis is only 24 cm from the first wall,
    // 69 cm from the opposite corner. Follow the middle through the pinch.
    if (f.id === 'w1098930163') {
      const [a, b] = f.points
      const d = distance(a, b)
      const dx = (b[0] - a[0]) / d,
        dz = (b[1] - a[1]) / d
      const middle = (s: number): Vec2 => [a[0] + s * dx - 0.22 * dz, a[1] + s * dz + 0.22 * dx]
      graph.guide([a, middle(3), middle(d - 4), b])
      continue
    }
    stroke(
      f.points,
      Math.max(1, roadWidth(f) * 0.42),
      false,
      // Hedges and walls stand close beside the ways of a place.
      placeWays.has(f.id) ||
        ((riversideWalk(f) || f.id === 'w1421108252' || f.id === 'w3992997') && 'centreline')
    )
  }
  // Join the two trail ramps beneath the road deck at ground level.
  stroke([chisholmCut.north, chisholmCut.south], 1.8, false, true)
  for (const f of streetAxes)
    stroke(
      f.points,
      Math.max(1, roadWidth(f) * 0.42),
      false,
      // The last cell of the graded walk to staircase A (Wilkins)
      // falls between the projecting jambs and the paved court.
      f.id === 'w1053163079' ||
        ['Hobsons Passage', 'Market Passage', 'Post Office Terrace', 'Kings Lane'].includes(f.tags.name)
    )
  // The aisle between market roofs w400160684 and w400160683 is about
  // two metres wide. Use the same capsule-checked diagonals as Market Passage.
  stroke(
    [
      [118, -150.6],
      [120.65, -129.88],
    ],
    1,
    false,
    true
  )
  for (const gate of laundressGates) stroke(gate, 1, false, 'centreline')
  // w25751091 enters the passage under 4 and 5 Richmond Terrace beside its middle.
  stroke(
    [
      [40.2, -748.7],
      [42.3, -747],
      [49.85, -742.95],
      [52.4, -741.6],
      [55, -740.1],
      [67.7, -728.8],
    ],
    1,
    false,
    'fitted'
  )
  // w1364617546 passes through a 1.39 m gap between the river wall
  // and the corner of the Granta Place boathouse (w169783538).
  stroke(
    [
      [-96.54, 323.7],
      [-96.54, 326.1],
    ],
    1,
    false,
    'fitted'
  )
  // Keep the narrow footway w164848702 between the projecting Wilkins
  // steps and wall w164848767 on the same side of the wall as its pins.
  stroke(
    [
      [-28.5, 22.18],
      [-24.2, 21.98],
    ],
    1,
    false,
    'fitted'
  )
  // These lines keep to the middle of gaps of 1.3 to 1.5 m between mapped
  // buildings: w1263787527 beside Young's Court, and w147495445 from
  // St Andrew's Street to Downing Place.
  for (const line of [
    [
      [536, 114.9],
      [544.8, 121.05],
      [549.7, 124.4],
      [552.9, 126.4],
      [556.4, 130.9],
      [560.5, 134.7],
    ],
    [
      [449.5, 122.8],
      [438.8, 127.95],
      [428.1, 133.5],
      [417.4, 139.05],
      [415.4, 140.2],
      [413.3, 143.5],
      [410.4, 145.6],
    ],
    // The end of w152277741 at Ross Street, where the mapped line runs close to the south wall.
    [
      [2115.5, 450.3],
      [2117.4, 450.97],
      [2120.2, 452.05],
      [2123.5, 453.3],
      [2125.8, 454.7],
    ],
    // Parker's Terrace between the new walls of the Tram Depot and its beds.
    [
      [1365.07, -389.85],
      [1368.27, -384.78],
      [1371.64, -379.8],
      [1373.7, -377.59],
      [1377.54, -371.7],
      [1378.6, -369.2],
    ],
    // The passage w884149312 through a block of St Matthew's Gardens, north of the mapped line.
    [
      [1698.4, -318.2],
      [1700.18, -319.17],
      [1703.6, -320.32],
      [1705.98, -320.75],
      [1709.1, -321.8],
    ],
    // The footpath beside Orchard Court, between its beds and the buff wall.
    [
      [747.38, -161.81],
      [751.52, -159.01],
      [753.07, -157.75],
      [764.86, -149.76],
      [810.25, -124.36],
    ],
    // The gap in the estate wall of the East Road flats, and on to the corner of the stair.
    [
      [1167.5, -164],
      [1172.63, -159.54],
      [1174.2, -158.6],
    ],
    [
      [1176, -160.5],
      [1177.45, -157.62],
    ],
    // Portugal Place, its path to the river past a garden wall and its short arm to the east.
    [
      [91.6, -637.3],
      [63.84, -587.75],
    ],
    [
      [90.6, -635.4],
      [82.61, -639.96],
      [68.62, -652.88],
    ],
    [
      [97.7, -608.3],
      [81.46, -618.55],
    ],
    // The path w147495439 between two houses at Mud Lane.
    [
      [836, -64.3],
      [829.44, -69.73],
      [808.01, -79.61],
      [805.91, -80.79],
    ],
    // The recess between two blocks of Winstanley Court with a door at its end.
    [
      [1980.6, 0.2],
      [1977.92, 6.3],
    ],
    // The path w134644741 between the council blocks west of St Matthew's Street.
    [
      [1283.8, -209.5],
      [1293.6, -211.5],
      [1297.65, -211.65],
      [1305.95, -213.4],
      [1309.3, -214.8],
      [1367.5, -226.8],
    ],
    // The arch under 6 Short Street.
    passageWalk,
    // The way w3986819 between the Grafton Centre and its western car park.
    [
      [957.1, -353.2],
      [956, -346.5],
      [955.6, -343.5],
      [955.9, -336],
      [956.9, -331.4],
      [957.1, -326],
      [957.5, -320],
      [957.9, -315.4],
      [957.6, -312.4],
    ],
    // Burleigh Place, w147495401, behind the shops of Burleigh Street.
    [
      [1023.2, -275.1],
      [1014, -274.95],
      [1007, -274.65],
      [999, -274.3],
      [992.9, -272.6],
    ],
    // The alley w172138430 and the passage w272542823 of Bailey Mews.
    [
      [1068.1, -554.9],
      [1069.1, -552.2],
      [1069.6, -550.2],
      [1071.1, -545.7],
      [1072.8, -540.4],
    ],
    [
      [1047.2, -530.6],
      [1045.9, -534.9],
      [1043.1, -544.5],
      [1042.2, -547.2],
    ],
    // Wellington Passage, w237684845, beside Byron House.
    [
      [1230.8, -420.1],
      [1231.9, -416],
      [1233, -411],
      [1234.1, -404.5],
      [1234.3, -402.5],
      [1234.1, -397.4],
    ],
    // Willow Place, w147495438, between the walls of 7 to 10 and 11 to 12 Fair Street.
    [
      [803.2, -365.5],
      [808.5, -365.3],
      [814, -365.85],
      [819, -366.2],
      [824, -366.6],
      [830.1, -367.2],
    ],
  ] satisfies Vec2[][])
    stroke(line, 1, false, 'fitted')
  // The Westcott House courts are reached behind All Saints’ Church. The gap
  // there is about 1.6 m wide and runs at an angle to the grid.
  stroke(
    [
      [371.5, -466.4],
      [390, -461.4],
    ],
    1,
    false,
    'fitted'
  )
  // The way between the Pepys Library and the end of the garden wall.
  stroke(
    [
      [-58.8, -755.6],
      [-58.1, -757.6],
      [-56.8, -759.4],
    ],
    1,
    false,
    'fitted'
  )
  // The footpath w462823138 in Ashbury Close, 1.2 m wide between the corners of
  // houses 7 and 8.
  stroke(
    [
      [2009.5, 1533.3],
      [2013.5, 1530.2],
      [2014.6, 1531],
    ],
    1,
    false,
    'fitted'
  )
  // The yards between Mawson Road and Tenison Road have two ways in: the alley
  // beside the hall at 2A Tenison Road, and a gap of about 1.2 m between two
  // garages on Felton Street.
  stroke(
    [
      [1310.4, 443.4],
      [1308, 443.2],
      [1307.2, 442.6],
      [1299.3, 438.7],
    ],
    1,
    false,
    'fitted'
  )
  stroke(
    [
      [1241, 524.4],
      [1242.5, 523.5],
      [1244.3, 520.3],
      [1245.6, 519.2],
    ],
    1,
    false,
    'fitted'
  )
  // The passage behind the tiled bank at the Seeley Library, 1.2 m wide where
  // it starts beside the podium.
  stroke(
    [
      [-595.7, 216.4],
      [-596.15, 218.4],
      [-595.8, 220.9],
      [-595.2, 222],
    ],
    1,
    false,
    'fitted'
  )
  // The strip behind the guard rail of its reading room, 2.8 m wide. The only
  // way in is the western end, 1.4 m wide.
  stroke(
    [
      [-614.5, 265.2],
      [-614.1, 264.3],
      [-611, 264.6],
      [-599.8, 263.4],
      [-585.5, 245.5],
      [-586.6, 234.6],
    ],
    1,
    false,
    'fitted'
  )
  // The yard end of the passage beside 59 Gwydir Street, as narrow as the passage.
  stroke(
    [
      [1482, 112.97],
      [1477.5, 113.05],
    ],
    1,
    false,
    'fitted'
  )
  // The middle of the path behind the flats of Castle Row, a metre wide between two corners.
  stroke(
    [
      [-310, -938.4],
      [-312.865, -937.537],
      [-315.173, -936.894],
      [-316.18, -936.55],
      [-316.95, -936.15],
      [-319.7, -935.7],
    ],
    1,
    false,
    'fitted'
  )
  // King Street, between Manor Place and the garden wall of No. 89, 1.5 m wide.
  stroke(
    [
      [507.4, -377.6],
      [507.8, -380.5],
      [508.4, -383.5],
      [508.7, -385.4],
    ],
    1,
    false,
    'fitted'
  )
  // The pavement between the fronts of Trafalgar Street and the parked cars, about
  // a metre wide. Seven front doors open on to it.
  stroke(
    [
      [617.7, -1104.4],
      [595.1, -1101.85],
    ],
    1,
    false,
    'fitted'
  )
  // The pavements beside the parked cars of Warkworth Street and St John's Road, as narrow.
  for (const line of [warkworthPavement, johnsPavement]) stroke(line, 1, false, 'fitted')
  // From the gate of Mount Pleasant Halls to the surgery, clear of the cycle lane.
  stroke(huntingdonPavement, 0.9, false, 'fitted')
  // Chesterton High Street. Follow the 1.48 m footway behind the lay-by
  // to the garden gates of the south terrace.
  stroke([chestertonSouth(34, 7.3), chestertonSouth(69, 7.3)], 0.74, false, 'fitted')
  // Gates that stand open, also at an angle: the way to the river at Magdalene,
  // its village, the Chimney at Jesus, the churchyard of All Saints, the
  // garden behind Emmanuel, the gravel of Park Lodge, the Kitchen Bridge of
  // St John's and the screen at Selwyn, just 1.24 m wide.
  const gates = [
    riverDoor,
    villageGate,
    chimneyGate,
    churchGate,
    gardenGate,
    lodgeGate,
    kitchenGate,
    screenGate,
  ]
  for (const [[x, z], [u, v]] of gates) {
    const t = 1.6 / Math.hypot(u - x, v - z)
    stroke(
      [-t, t].map((s): Vec2 => [(x + u) / 2 - s * (v - z), (z + v) / 2 + s * (u - x)]),
      1,
      false,
      'fitted'
    )
  }
  // Follow the actual openings of the two Ravensworth wings and the
  // Norfolk Street arch. The mapped lines at Ravensworth graze the jamb
  // of one and turn through the side wall of the other.
  const passages = new Set(['w134668654', 'w134668655', 'w865475152'])
  for (const [site, { walks, ceilings }] of openGround) {
    if (passages.has(site.id) && walks.length === 1 && ceilings.length === 1 && ceilings[0].length === 4) {
      const [a, b, c, d] = ceilings[0]
      graph.guide(walks[0], [
        [a, d],
        [b, c],
      ])
    } else {
      // The Lichfield Road stairs and bridges and many other passages
      // are less than 3 m wide. Fit them on the usual clearance.
      for (const walk of walks) stroke(walk, 1, false, 'fitted')
    }
  }
  // The footway between a parked car and the garden walls is not two cells wide.
  for (const { way, segment, centre } of parkedCars) {
    const f = region.roads.find((road) => road.id === way)!
    const [a, b] = [f.points[segment], f.points[segment + 1]]
    const d = distance(a, b)
    const [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
    const offset = (centre[1] - a[1]) * u - (centre[0] - a[0]) * v
    const aside = Math.sign(offset) * (roadWidth(f) / 2 + footWidth(f) / 2) - offset
    const beside = (along: number): Vec2 => [
      centre[0] + along * u - aside * v,
      centre[1] + along * v + aside * u,
    ]
    stroke([beside(-4), beside(4)], 0.7, false, 'fitted')
  }
  // Garden gates are a metre wide, less than one cell of the grid.
  graph.strokes(homePaths, 1, 'fitted')
  graph.strokes(blockPaths, 1, 'fitted')
  for (const f of region.roads) if (gardenWalks.has(f.id)) stroke(f.points, 1, false, 'fitted')
  stroke(pembrokeRoute, 1.3)
  stroke(parsonsPassage, 1, false, true)
  stroke(parsonsGate, 0.85, true)
  // Mill Lane has one entrance from the street. Leave the whole
  // descent to landingRoute. Block the stair and the north wall return.
  stroke([millStairPoint(millStair.top), millStair.turn], millStair.half + 0.25, true)
  stroke(millQuay.slice(1, 4), 0.68, true)
  // Allow the final step between café seats and piers while checking the
  // diagonals against the same walls used by the character controller.
  for (const approach of stationThresholds) stroke(approach, 1, false, true)
  for (const f of city.walls.filter(visibleWall)) stroke(f.points, 0.85, true)
  for (const line of rails) stroke(line, 0.66, true)
  for (const line of hostelSlip.rails) stroke(line, 0.66, true)
  // The railings at the kerb where Station Road meets Hills Road. The paved walk behind them is
  // narrow, and there a step from cell to cell could pass over the rail.
  for (const line of [hillsRail, stationRail]) stroke(line, 0.66, true)
  stroke(xuFence, 0.75, true)
  for (const line of channels) stroke(line, 1.38, true)
  for (const b of bridges) {
    if (!b.tags.name) continue
    const a = b.points[0],
      c = b.points.at(-1)!
    const angle = Math.atan2(a[1] - c[1], c[0] - a[0])
    for (const s of [-1, 1]) {
      const w = b.tags.name === 'Silver Street' ? s * 4.73 - 0.54 : (s * roadWidth(b)) / 2
      stroke(
        [a, c].map(([x, z]) => [x + w * Math.sin(angle), z + w * Math.cos(angle)]),
        0.84,
        true
      )
    }
  }
  const avoid = (p: Vec2, r: number) => stroke([p, p], r, true)
  for (const t of allTrees) avoid(t.point, 0.92)
  for (const { pos, r } of sidneyFurniture) avoid(pos, r + 0.79)
  for (const { pos, r, routePad = 0.75 } of streetObstacles) avoid(pos, r + routePad)
  for (const p of cafe) avoid(p, 1.24)
  for (const { x, z } of chairs) avoid([x, z], 1)
  avoid(fountain, 2.66)
  for (const { pos, r } of marketFurniture) avoid(pos, r + 0.77)
  return graph
}
let cache: ReturnType<typeof grid> | undefined

// The closest free cell behind a terrace can be an enclosed yard. A pin
// inside a mapped King's Parade shop should take you to its street front.
const frontage = city.buildings
  .filter((b) => b.tags['addr:street'] === "King's Parade" && b.tags['addr:housenumber'])
  .map((b) => {
    const numbers = b.tags['addr:housenumber'].split('-')
    const stops = numbers.flatMap((n) => matches(normal(n + ' Kings Parade')).exact)
    return { b, stops }
  })
  .filter((f) => f.stops.length)
const streetFronts = [
  ...greenFronts,
  ...andrewFronts,
  ...shopFootprints,
  // Single premises with a mapped street door. Free School Lane n921621548
  // and the riverside corner of the Anchor n1769222811.
  ...buildingViews.filter((v) => v.id === 'w500707195' || v.id === 'w136330945'),
  // Each of these chapels has an internal campus view separate from the
  // college gate. Do not apply this to building ranges that enclose courts.
  ...buildingViews.filter((v) => ['w147488006', 'w148880405', 'w157588901'].includes(v.id)),
]
for (const id of new Set(streetFronts.map((s) => s.id))) {
  // These two shopping centres extend across several streets. Only redirect
  // known shops and frontage pins, never the entire footprint.
  if (id === 'w273015950' || id === 'w4273290') continue
  const b = city.buildings.find((f) => f.id === id)
  if (!b) continue
  const stops = streetFronts.filter((s) => s.id === id).map((s) => ({ name: s.name, pos: s.pos as Vec2 }))
  frontage.push({ b, stops })
}
// Pins can come from the original OSM feature, a relocated wall anchor or
// a rendered map icon. All three should lead to the same camera.
// Raw OSM names can be shared by different branches, so bind these
// particular nodes to their own entrances instead of taking the first hit.
const branch: Record<string, string> = {
  ...frontageNodes,
  ...andrewNodes,
  ...shopNodes,
  n4566837192: '17 Rose Crescent',
  n1448802317: 'Whipple Museum',
  n8687402376: 'Museum of Zoology',
  n497841920: 'Sedgwick Museum',
  n497841913: 'Museum of Archaeology and Anthropology',
  n298291229: 'Fitzbillies King’s Parade',
  n1469982916: 'Fitzbillies Trumpington Street',
  n298291231: 'Caffè Nero King’s Parade',
  n302365445: 'Caffè Nero Market Street',
  n581171315: 'Scudamore’s Mill Lane',
  n470931043: 'Michaelhouse Café',
  n781634625: 'G. David',
  n4510848039: 'The Cambridge Satchel Company',
}
const subjectPins = mapDirectory.flatMap(({ name, pos }) => {
  const point = physicalPins.get(name)
  return point ? [{ point, pos }] : []
})
subjectPins.push({ point: crippsApproach.view, pos: crippsApproach.pos })
// Retain original central building pins. A gate outside the extract may
// serve a core room, but must not redirect an entire regional building.
for (const site of entranceViews) {
  const building = city.buildings.find((b) => b.id === site.id)
  if (building) subjectPins.push({ point: buildingPin(building.points), pos: site.pos })
}
for (const { id, point, tags } of city.pois) {
  const key =
    branch[id] ??
    ((['memorial', 'monument'].includes(tags.historic) ||
      tags['addr:street'] === 'Green Street' ||
      greenFronts.some((site) => site.name === tags.name)) &&
      tags.name)
  if (!key) continue
  const destination = resolveWaypoint(key)
  if (destination) subjectPins.push({ point, pos: destination.pos })
}
// Gate node n1443478323 lies directly on the collision wall.
subjectPins.push({ point: [148.29, -10.47], pos: coreJunctions["Dead Man's Alley"] })
const johnsWall = city.walls.find((wall) => wall.id === 'w158932507')!
const gallery = new Set([privateGallery])
const galleryView = resolveWaypoint('Bridge of Sighs')!.pos
export function publicApproach(pos: Vec2, feet?: number): Vec2 {
  // A selected floor, a ground click or a teammate gives us an exact
  // indoor position. A street pin above or below it may have another door.
  if (feet !== undefined && arcadeHeight(...pos, feet) !== undefined) return pos
  // A pin on the private gallery or either covered approach should
  // lead to the same public view as selecting the named landmark.
  if (regionalDeckHeight(...pos, undefined, gallery) !== undefined) return galleryView
  // A click rounded to a CSS pixel at search zoom (4.4 px/m) can miss a
  // doorway by 16 cm. Only tolerate that error inside a blocked surface.
  // A custom pin on open pavement must keep its requested coordinates.
  let nearestPin: Vec2 | undefined
  let gap = 0.17
  for (const pin of subjectPins) {
    if (Math.abs(pin.point[0] - pos[0]) >= gap) continue
    const d = distance(pin.point, pos)
    if (d < 0.01) return pin.pos
    if (d < gap) {
      nearestPin = pin.pos
      gap = d
    }
  }
  if (nearestPin && !streetClear(...pos)) return nearestPin
  for (const obstacle of landmarkObstacles)
    if (distance(obstacle.pos, pos) <= obstacle.r) return obstacle.approach
  // A dropped pin directly on the stone should face the poem too.
  if (xuZhimoObstacles.some((o) => distance(o.pos, pos) <= o.r)) return xuZhimo.pos
  const approach = railApproach(...pos)
  if (approach) return approach
  // The First Court screen is behind the chapel lawn. A pin in the
  // ironwork should show it from St John's Street. At the separate yard
  // gate keep a blocked pin on the driveway side of the closed leaves.
  if (pos[0] > 27 && pos[0] < 54 && pos[1] > -495 && pos[1] < -444) {
    const rail = johnsRails.find((r) => occupies(...pos, r, 0.36))
    if (rail && rail.part !== 'screen') return [50.1, -481.8]
    // Project the inset screen and low coping onto the public flags.
    const [a, b] = johnsWall.points
    // Match the landing clearance around the whole wall, including its ends.
    if (rail || nearest(...pos, a, b) < (0.36 + 0.14) ** 2) {
      const dx = b[0] - a[0],
        dz = b[1] - a[1]
      const w = Math.hypot(dx, dz)
      const along = ((pos[0] - a[0]) * dx + (pos[1] - a[1]) * dz) / w
      const t = Math.max(0, Math.min(w, along))
      return [a[0] + (t * dx - dz) / w, a[1] + (t * dz + dx) / w]
    }
  }
  // Keep a pin blocked by Nevile’s Gate on the Trinity Lane side.
  // A pin behind the original fence can still reach the enclosed court.
  if (occupies(...pos, nevileGate, 0.36)) {
    const [[x, z], , [u, v]] = nevileGate.points
    if ((pos[0] - x) * (z - v) + (pos[1] - z) * (u - x) >= 0) return [-78.59, -266.02]
  }
  const match = frontage.find(({ b }) => occupies(...pos, b))
  if (!match) return pos
  return match.stops.reduce((best, stop) => (distance(stop.pos, pos) < distance(best.pos, pos) ? stop : best))
    .pos
}
export function snapDestination(pos: Vec2): Vec2 | undefined {
  return (cache ??= grid()).nearestGround(publicApproach(pos))
}

/** Whether a spot lies in a yard without a way out to the streets. */
export const enclosedGround = (pos: Vec2) => (cache ??= grid()).enclosed(pos)

function streetRoute(start: Vec2, target: Vec2, fromY?: number, toY?: number): Vec2[] {
  fromY ??= servicePinLevel(start, target, toY)
  toY ??= servicePinLevel(target, start, fromY)
  return landingRoute((cache ??= grid()).route, start, target, fromY, toY)
}

export function walkingPlan(start: Vec2, end: Vec2, fromY?: number, toY?: number): WalkPlan {
  const target = publicApproach(end, toY)
  return arcadeRoute(streetRoute, start, target, fromY, toY) ?? { path: streetRoute(start, target, fromY, toY) }
}

export function walkingRoute(start: Vec2, end: Vec2, fromY?: number, toY?: number): Vec2[] {
  return walkingPlan(start, end, fromY, toY).path
}

// These courts have their own landing spots. Offer a separate walk to a
// public entrance only when the player cannot already walk to the view.
const courtEntrances = new Map([
  ['Trinity College Chapel', 'Trinity Great Gate'],
  ['Nevile’s Court', 'Trinity Great Gate'],
  ['Sherlock Library', 'St Catharine’s College'],
  ['St Catharine’s Main Court', 'St Catharine’s College'],
  ["St Catharine's College Chapel", 'St Catharine’s College'],
  ["Christ's College Chapel", 'Christ’s College'],
  ['Corpus Christi College Chapel', 'Corpus Christi College'],
  ['Christopher Marlowe & John Fletcher', 'Corpus Christi College'],
])

export function walkingOptions(start: Vec2, place: Waypoint, fromY?: number): WalkPlan & { gate?: Waypoint } {
  const plan = walkingPlan(start, place.pos, fromY, place.y)
  if (plan.path.length) return plan
  const entrance = courtEntrances.get(place.name)
  const gate = entrance && resolveWaypoint(entrance)
  return gate && walkingRoute(start, gate.pos, fromY, gate.y).length ? { ...plan, gate } : plan
}
