import type { Vec2 } from './index'
import type { Viewpoint } from './walkingRoute'
import { arcadeFloor, hallPoint } from '../three/arcadePlan'
import { jlHeights, jlLift } from '../three/grandArcade/jlPlan'
import { mallFar, mallNear, rise } from '../three/grandArcade/plan'

// Level numbers are shared by all three buildings. Only John Lewis has
// a lower ground and third floor. Keep heights in world metres on pins.
export const arcadeFloors = jlHeights.map((height, i) => ({
  level: i - 1,
  y: arcadeFloor + height,
  label: jlLift.labels[i],
  name: ['Lower ground floor', 'Ground floor', 'First floor', 'Second floor', 'Third floor'][i],
}))
export function floorForHeight(y: number) {
  return arcadeFloors.reduce((best, floor) => (Math.abs(y - floor.y) < Math.abs(y - best.y) ? floor : best))
}

type Category = 'Shops' | 'Food' | 'Services' | 'Sights'
type Stop = Viewpoint & {
  level: number
  y: number
  category: Category
  address: string
  label: string
}

const arcade = 'Grand Arcade',
  yard = 'Lion Yard',
  store = 'John Lewis'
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
  const name = building === store ? store + ' · ' + label : label + ' · ' + building
  return {
    name,
    label,
    level,
    category,
    pos: hallPoint(x, s),
    view: hallPoint(...view),
    y: floor.y + (level === 0 ? rise(x, s) : 0),
    pitch: 0.05,
    address: building + ' · ' + floor.name,
    aliases: [label, building + ' ' + label, label + ' ' + building, ...aliases],
  }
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

// First-floor positions sit in the middle of the gallery overlooking
// the ground-floor shopfronts. Face the window of the selected unit.
function gallery(x: number, far: boolean, label: string, category: Category = 'Shops', aliases: string[] = []) {
  const s = far ? mallFar(x) : mallNear(x)
  const side = far ? 1 : -1
  return stop(arcade, 1, label, [x, s + side * 1.4], [x + 1, s + side * 3], category, aliases)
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
  stop(arcade, 0, 'Costa Coffee', [5.4, 68.4], [8.3, 67.4], 'Food'),
  stop(arcade, 0, 'Apple', [34, 94], [34, mallFar(34)], 'Shops', ['Apple Store']),
  stop(yard, 0, 'Central court', [98, 102], [108, 99], 'Sights', ['Lion Yard ground floor']),
  stop(arcade, 1, 'Court bridge', [13.75, 87], [3, 84], 'Sights', [
    'Grand Arcade first floor',
    'Grand Arcade level 1',
  ]),
  stop(arcade, 2, 'Upper bridge', [13.75, 87], [3, 84], 'Sights', [
    'Grand Arcade second floor',
    'Grand Arcade level 2',
  ]),
  stop(arcade, 1, 'Starbucks', [1.8, 93.5], [1.1, 94.8], 'Food'),
  stop(arcade, 1, 'Hobbs', [8, 95.1], [8, 96.5]),
  stop(arcade, 1, 'The White Company', [7, 62.9], [7, 61]),
  stop(arcade, 1, 'Søstrene Grene', [16.8, 63.6], [16.8, 61.4], 'Shops', ['Sostrene Grene']),
  stop(arcade, 2, 'Castle Fine Art', [21.1, 64], [21.1, 61.4]),
  gallery(16.6, true, 'Phase Eight'),
  gallery(24, true, 'Rigby & Peller', 'Shops', ['Rigby and Peller']),
  gallery(51.5, true, 'Everyman', 'Sights', ['Everyman Cinema']),
  gallery(27, false, 'Townhouse', 'Services'),
  gallery(33.2, false, 'Thérapie Clinic', 'Services'),
  gallery(40, false, 'Elem Hair', 'Services'),
  gallery(46.5, false, 'FaceGym', 'Services', ['Face Gym']),
  gallery(57.3, false, 'Polarn O. Pyret'),
  stop(yard, 1, 'Library bridge', [75.9, 99], [75.9, 106], 'Sights', [
    'Lion Yard first floor',
    'Lion Yard level 1',
  ]),
  stop(yard, 1, 'Ellis Brigham', [78.1, 91.5], [78.1, 87.9]),
  stop(yard, 1, 'New Look', [113.4, 95], [115.75, 95]),
  stop(yard, 1, 'Sports Direct', [98.5, 62.4], [98.5, 61.2]),
]

export const arcadeDirectory = new Map(arcadeStops.map((stop) => [stop.name, stop]))
