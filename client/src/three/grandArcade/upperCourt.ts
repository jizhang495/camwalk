import type { Vec2 } from '../../geo'
import { bridgeStart } from '../arcadePlan'
import { escalator } from './courtFixtures'
import { escalatorPair, escalatorPoint } from './escalators'
import { first, second, type Deck, type Slab, type Wall } from './levels'
import { court } from './plan'
import { crossingHead, galleryHead, galleryStrip } from './upperGalleries'
import { southMouth, southStairCut } from './upperSouth'

// Upper corridors w1539977595/96 and w1541037816, aligned to the ground
// arcade piers and the two pairs of bridges. The short escalators
// w1038848953/54 serve the second floor beside Castle Fine Art.
export const castleEscalator = escalatorPair({
  id: 'castle',
  x: 22.7,
  s: 71.4,
  yaw: 0.17,
  width: 3.6,
  depth: 9.35,
  base: first,
  rise: second - first,
  enclosed: true,
})

type Side =
  | 'stone'
  | 'south'
  | 'coffee'
  | 'hobbs'
  | 'window'
  | 'timber'
  | 'wc'
  | 'return'
  | 'rail'
  | 'corner'
  | 'mall'
export const courtSides: (Wall & { kind: Side })[] = []
export const courtDeck: Deck = { slabs: [], walls: courtSides, fixtures: [] }
const [, , , west, coffee, fashion, east, mall, , , bridge] = court
const [liftLeft, liftRight] = southMouth
const back = southStairCut[1]
const hobbs: Vec2 = [fashion[0], 95.8]
const far: Vec2 = [east[0], 97.1]
const shop: Vec2 = [bridge[0], bridgeStart]
const art: Vec2 = [20.7, 61.44]
const turn: Vec2 = [26.4, 61.92]
const [lobby, door, link, crossing] = galleryStrip(15.5, 24, false)
const elbow: Vec2 = [crossing[0], 76.1]
const midpoint: Vec2 = [(lobby[0] + door[0]) / 2, (lobby[1] + door[1]) / 2]

const corner = (side: number, top: number) =>
  escalatorPoint(castleEscalator, (side * castleEscalator.width) / 2, (top * castleEscalator.depth) / 2)
const topLeft = corner(-1, 1)
const topRight = corner(1, 1)
const lowLeft = corner(-1, -1)
const lowRight = corner(1, -1)

// Intersect the skewed White Company frontage with each side of the
// first escalator. The slab edges continue the handrails exactly.
const at = (x: number, z: number) => escalatorPoint(escalator, x, z)
const slope = (art[1] - shop[1]) / (art[0] - shop[0])
function frontage(x: number) {
  const [u, s] = at(x, 0)
  return at(x, (s - shop[1] - (u - shop[0]) * slope) / (escalator.cos + slope * escalator.sin))
}
const half = escalator.width / 2
const left = at(-half, escalator.depth / 2)
const right = at(half, escalator.depth / 2)
const pier = at(-5.47, 3.3)
const post = at(-half, 3.3)
const endLeft = frontage(-half)
const endRight = frontage(half)
const endCafe = frontage(3.72)

function ceiling(id: string, points: Slab['points'], y: number) {
  courtDeck.slabs.push({ id: 'ceiling-' + id, points, y, thickness: 0, ceiling: true })
}

function slab(id: string, y: number, points: Slab['points']) {
  const key = 'court-' + (y === first ? '1-' : '2-') + id
  courtDeck.slabs.push({ id: key, y, points, thickness: 0.57 })
  if (y === second) ceiling(key, points, crossingHead)
}

function wall(y: number, a: Vec2, b: Vec2, kind: Side = 'stone') {
  const guard = kind === 'rail' || kind === 'corner' || kind === 'mall'
  const top = guard ? y + 1.12 : y === first ? second - 0.57 : crossingHead
  courtSides.push({ a, b, base: y, top, guard, kind })
}

for (const y of [first, second]) {
  // The rear balcony runs from the South Lifts to the far mall gallery.
  slab('south', y, [west, coffee, back, liftLeft])
  slab('coffee', y, [coffee, fashion, hobbs, back])
  slab('hobbs', y, [fashion, east, far, hobbs])
  wall(y, west, liftLeft, 'south')
  wall(y, liftRight, back, 'stone')
  wall(y, back, hobbs, 'coffee')
  wall(y, hobbs, far, 'hobbs')
  wall(y, west, coffee, 'rail')
  wall(y, coffee, fashion, 'rail')
  wall(y, fashion, east, 'rail')

  // The near balcony wraps around the opening above Costa. The bridge
  // at s=60.9..63.5 continues west through x=4.1 directly to John Lewis.
  const front = y === first ? 2.67 : 3.3
  const returnPost = at(half, front)
  const side = at(3.72, front)
  slab('white', y, [shop, endLeft, left, bridge])
  slab('pier', y, [bridge, left, post, pier])
  slab('comb', y, [endLeft, endRight, right, left])
  slab('cafe', y, [endRight, endCafe, side, returnPost])
  wall(y, art, shop, 'window')
  wall(y, pier, bridge, 'rail')
  wall(y, post, pier, 'rail')
  wall(y, side, returnPost, 'rail')
  wall(y, mall, side, 'corner')
  if (y === first) {
    wall(y, left, post, 'rail')
    wall(y, returnPost, right, 'rail')
  } else {
    slab('over-cafe', y, [left, right, returnPost, post])
    wall(y, returnPost, post, 'rail')
  }

  // Keep both ends of the second escalator open. On the upper level
  // the lobby to the customer WCs passes above the foot of the run.
  slab('art', y, [endCafe, art, topLeft, side])
  slab('side', y, [side, topLeft, lowLeft, elbow])
  slab('corner', y, [side, elbow, crossing, mall])
  slab('lobby', y, [elbow, lowLeft, midpoint, lobby])
  slab('passage', y, [lowLeft, lowRight, door, midpoint])
  wall(y, door, lowRight)
  wall(y, lowRight, topRight, 'timber')
  if (y === first) {
    slab('townhouse', y, [lobby, door, link, crossing])
    ceiling('court-townhouse', [lobby, door, link, crossing], galleryHead)
    wall(y, crossing, link, 'mall')
    wall(y, topLeft, art)
    wall(y, topLeft, lowLeft, 'timber')
  } else {
    slab('landing', y, [art, turn, topRight, topLeft])
    ceiling('court-castle', [topLeft, topRight, lowRight, lowLeft], crossingHead)
    wall(y, turn, art)
    wall(y, topRight, turn)
    wall(y, topLeft, lowLeft, 'rail')
    wall(y, lowLeft, lowRight, 'rail')
    wall(y, lobby, door, 'wc')
    wall(y, crossing, lobby, 'return')
  }
}
