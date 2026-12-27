import type { Vec2 } from './index'
import type { Viewpoint } from './walkingRoute'
import { arcadeFloor, hallLocal, hallPoint } from '../three/arcadePlan'
import { costaHatch, escalator } from '../three/grandArcade/courtFixtures'
import { escalatorPoint } from '../three/grandArcade/escalators'
import { jlHeights, jlLift } from '../three/grandArcade/jlPlan'
import { inLibrary, libraryHeights, type LibraryLevel } from '../three/grandArcade/libraryPlan'
import { rise } from '../three/grandArcade/plan'
import { shops } from '../three/grandArcade/retailPlan'
import { shopPoint, type Shop } from '../three/grandArcade/retailTypes'

// The library has shorter storeys than the shopping centres. Share the
// button labels, but use each building's actual floor heights in world metres.
export const arcadeFloors = jlHeights.map((height, i) => ({
  level: i - 1,
  y: arcadeFloor + height,
  label: jlLift.labels[i],
  name: ['Lower ground floor', 'Ground floor', 'First floor', 'Second floor', 'Third floor'][i],
}))
const libraryFloors = arcadeFloors.map((floor) =>
  floor.level > 0 ? { ...floor, y: arcadeFloor + libraryHeights[floor.level - 1] } : floor
)

function floorsAt(pos?: Vec2) {
  return pos && inLibrary(...hallLocal(...pos), 1, 0.001) ? libraryFloors : arcadeFloors
}

export function arcadeFloorHeight(level: number, pos: Vec2) {
  return floorsAt(pos)[level + 1]?.y
}

export function floorForHeight(y: number, pos?: Vec2) {
  return floorsAt(pos).reduce((best, floor) => (Math.abs(y - floor.y) < Math.abs(y - best.y) ? floor : best))
}

type Category = 'Shops' | 'Food' | 'Services' | 'Sights'
type Stop = Viewpoint & {
  level: number
  y: number
  category: Category
  address: string
  label: string
  searchOnly?: boolean
}

const arcade = 'Grand Arcade',
  yard = 'Lion Yard',
  store = 'John Lewis',
  library = 'Cambridge Central Library'
function stop(
  building: string,
  level: number,
  label: string,
  [x, s]: Vec2,
  view: Vec2,
  category: Category = 'Shops',
  aliases: string[] = []
): Stop {
  const floor = arcadeFloors[level + 1]
  const pos = hallPoint(x, s)
  const name = building === store || building === library ? building + ' · ' + label : label + ' · ' + building
  return {
    name,
    label,
    level,
    category,
    pos,
    view: hallPoint(...view),
    y: arcadeFloorHeight(level, pos) + (level === 0 ? rise(x, s) : 0),
    pitch: 0.05,
    address: building + ' · ' + floor.name,
    aliases: [label, building + ' ' + label, label + ' ' + building, ...aliases],
  }
}

function libraryDesk(level: LibraryLevel, label: string, pos: Vec2, view: Vec2) {
  const { name } = arcadeFloors[level + 1]
  return stop(library, level, label, pos, view, 'Services', [
    'Library level ' + level,
    'Central Library level ' + level,
    library + ' level ' + level,
    'Central Library ' + name,
    library + ' ' + name,
    'Library ' + label,
  ])
}

// Smaller sections can be searched without putting a pin over every aisle.
function readingRoom(level: LibraryLevel, label: string, pos: Vec2, view: Vec2, aliases: string[] = []) {
  const place = stop(library, level, label, pos, view, 'Services', ['Library ' + label, ...aliases])
  return { ...place, pitch: 0.12, searchOnly: true }
}

// The branch store guide gives each department's floor. Its position on
// the sales floor follows the modelled aisles, clear of freestanding stock.
// https://www.johnlewis.com/our-shops/cambridge
function department(level: number, label: string, s: number, aliases: string[], category: Category = 'Shops') {
  const floor = arcadeFloors[level + 1]
  const floorNames = s === 28 ? [store + ' ' + floor.name, store + ' level ' + floor.label] : []
  const display: Vec2 = category === 'Food' ? [-35.5, 51.8] : [-35, s + 1]
  return stop(store, level, label, [-30, s], display, category, [...floorNames, ...aliases])
}

// Stop on the concourse looking through the actual opening, including
// off-centre doors and the two sloping rows in Lion Yard.
export function shopApproach(shop: Shop) {
  return shopPoint(shop, shop.door, -1.2)
}

const byId = new Map(shops.map((shop) => [shop.id, shop]))
// Leave the established street result and the first-floor Sports Direct
// as the first matches. The additional doors have distinct search terms.
const doorLabels: Record<string, string> = {
  'upper-face': 'FaceGym',
  'hall-uniqlo': 'UNIQLO mall entrance',
  'church-sports': 'Sports Direct ground floor',
}
function entrance(id: string, category?: Category, aliases: string[] = []) {
  const shop = byId.get(id)!
  const { wing, kind, level, door, name } = shop
  const building = wing === 'hall' || wing === 'court' || wing === 'mall' ? arcade : yard
  const label = doorLabels[id] ?? name
  const type = category ?? (kind === 'food' ? 'Food' : kind === 'service' ? 'Services' : 'Shops')
  return stop(building, level, label, shopApproach(shop), shopPoint(shop, door, 1.2), type, aliases)
}

export const arcadeStops: Stop[] = [
  department(-1, 'Menswear', 28, ['Men’s clothing', 'John Lewis LG']),
  department(-1, 'Nursery', 48, ['Baby', 'Childrenswear']),
  department(0, 'Beauty Hall', 28, ['Cosmetics', 'Fragrance', 'John Lewis ground']),
  department(0, 'Cookshop', 48, ['Kitchenware', 'Cookware']),
  department(1, 'Womenswear', 28, ['Women’s clothing', 'Fashion', 'Handbags']),
  department(1, 'Ori Caffè', 48, ['Ori Cafe'], 'Food'),
  department(2, 'TV & Audio', 28, ['Televisions', 'TV and audio']),
  department(2, 'Technology', 48, ['Computers', 'Electronics']),
  department(3, 'Furniture', 28, ['Beds', 'Sofas']),
  department(3, 'Espresso Bar', 48, ['John Lewis café'], 'Food'),
  stop(arcade, 0, 'Central court', [0, 81], [-10, 79], 'Sights', ['Grand Arcade ground floor']),
  stop(arcade, 0, 'Costa Coffee', costaHatch, escalatorPoint(escalator, -1.8, 1.975), 'Food', [
    'Costa Grand Arcade',
    'Grand Arcade Costa',
  ]),
  entrance('mall-apple', 'Shops', ['Apple Store']),
  stop(yard, 0, 'Central court', [98, 102], [108, 99], 'Sights', ['Lion Yard ground floor']),
  stop(arcade, 1, 'Court bridge', [13.75, 87], [3, 84], 'Sights', [
    'Grand Arcade first floor',
    'Grand Arcade level 1',
  ]),
  stop(arcade, 2, 'Upper bridge', [13.75, 87], [3, 84], 'Sights', [
    'Grand Arcade second floor',
    'Grand Arcade level 2',
  ]),
  entrance('court-starbucks'),
  entrance('court-hobbs'),
  entrance('court-white'),
  entrance('court-sostrene', 'Shops', ['Sostrene Grene']),
  entrance('court-castle'),
  entrance('upper-phase'),
  entrance('upper-rigby', 'Shops', ['Rigby and Peller']),
  entrance('upper-cinema', 'Sights', ['Everyman Cinema']),
  entrance('upper-townhouse', 'Services'),
  entrance('upper-clinic', 'Services'),
  entrance('upper-elem', 'Services'),
  entrance('upper-face', 'Services', ['Face Gym']),
  entrance('upper-pop'),
  // The library entrance is on the higher bridge, before the ramp and
  // five steps down to the reception floor.
  {
    ...stop(yard, 1, 'Central Library', [75.9, 104.4], [75.4, 109.5], 'Services', [
      'Lion Yard Library',
      'Central Library Cambridge',
      '7 Lion Yard',
    ]),
    name: library,
  },
  stop(yard, 1, 'Library bridge', [75.9, 99], [75.9, 106], 'Sights', [
    'Lion Yard first floor',
    'Lion Yard level 1',
  ]),
  entrance('yard-upper-ellis'),
  entrance('yard-upper-new-look'),
  entrance('yard-upper-sports'),
  libraryDesk(1, 'Reception', [78.15, 120.05], [78.15, 122.2]),
  readingRoom(1, 'Fiction', [116.15, 117.35], [108.1, 118.35]),
  readingRoom(1, 'Teenage', [125.9, 117.45], [129.5, 122.45], ['Young adult books']),
  stop(library, 1, 'Children’s Library', [142.3, 117.3], [147.7, 121.3], 'Services', [
    'Children’s books',
    'Storytime',
  ]),
  libraryDesk(2, 'Enquiries', [80.5, 119.9], [80.5, 122.05]),
  readingRoom(2, 'Periodicals', [94.3, 117.4], [99.9, 113.6], ['Newspapers', 'Magazines']),
  readingRoom(2, 'Public computers', [105.6, 117.32], [112.6, 121.42], ['Library computers']),
  stop(library, 2, 'Reference', [120.6, 117.3], [128.4, 119.2], 'Services', [
    'Library reference',
    'Non-fiction',
    'Nonfiction',
  ]),
  readingRoom(2, 'Maps', [133, 117.4], [136.4, 115.4]),
  readingRoom(2, 'Quiet study', [143.1, 117.3], [149.1, 122.1], ['Reading room']),
  { ...libraryDesk(3, 'Third floor enquiries', [78.1, 117.15], [78.1, 114.9]), searchOnly: true },
  stop(library, 3, 'Cambridgeshire Collection', [80.05, 121.35], [80.05, 124], 'Services', [
    'Local studies',
    'Local history',
  ]),
  stop(library, 3, 'EverySpace', [114.85, 117.24], [117.2, 117.42], 'Services', ['Every Space']),
]

// The other named doors can be found by typing without crowding the map.
for (const { id, name } of shops) {
  if (!name) continue
  const door = entrance(id)
  if (!arcadeStops.some((p) => p.name === door.name)) arcadeStops.push({ ...door, searchOnly: true })
}

export const arcadeDirectory = new Map(arcadeStops.map((stop) => [stop.name, stop]))
