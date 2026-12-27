import type { Vec2 } from '../../geo'
import { emptyDeck, first, rectangle, second, type Deck, type Slab } from './levels'
import { liftDepth, liftDoor, liftHead, liftPoint, liftWidth, type Lift } from './liftPlan'
import { south } from './plan'
import { stairBank } from './stairs'

// The first floor footway w1038848948 passes n12051015330 beside
// John Lewis. The narrower upper lobbies share the same lift shafts.
const [a, b, c, d] = south
const s = 93.6
const dx = b[0] - a[0]
const ds = b[1] - a[1]
export const southMouth: [Vec2, Vec2] = [
  [a[0] + ((s - a[1]) * dx) / ds, s],
  [-6.41, s],
]
export const southUpper: Slab['points'] = [southMouth[0], b, c, southMouth[1]]
export const southHead = [4.3, second - first - 0.57, 13.4 - second]
export const southOffset = 1.52
const length = Math.hypot(dx, ds)
export const southLift: Lift = {
  id: 'south',
  name: 'South Lifts',
  x: b[0] - (dx * southOffset) / length,
  s: b[1] - (ds * southOffset) / length,
  yaw: Math.atan2(ds, dx),
  stops: [0, first, second],
  labels: ['G', '1', '2'],
}

const stair = stairBank.south
const stairLeft = stair.x - stair.width / 2
const stairRight = stair.x + stair.width / 2
const landingEnd = stair.s
const stairEnd = stair.s + stair.depth
function sideAt(side: Vec2, at: number): Vec2 {
  return [side[0] + ((c[0] - side[0]) * (at - side[1])) / (c[1] - side[1]), at]
}
// Between south[3] and south[2], opening around the return stair.
export const southStairCut: Vec2[] = [
  sideAt(d, s),
  [stairRight, s],
  [stairRight, stairEnd],
  [stairLeft, stairEnd],
  [stairLeft, landingEnd],
  sideAt(d, landingEnd),
]
export function southLanding(level: number): Slab['points'] {
  const side = level ? southMouth[1] : d
  return [sideAt(side, s), southStairCut[1], [stairRight, landingEnd], sideAt(side, landingEnd)]
}

export const southDeck: Deck = emptyDeck()
const [start, end] = [-1, 1].map((side) => liftPoint(southLift, (side * liftDoor) / 2, 0))
const shaft = [
  liftPoint(southLift, -liftWidth / 2, 0),
  liftPoint(southLift, -liftWidth / 2, -liftDepth),
  liftPoint(southLift, liftWidth / 2, -liftDepth),
  liftPoint(southLift, liftWidth / 2, 0),
]
// The ground footprint follows the full shaft. Close each 300 mm
// pocket up to the doorway without doubling back along that footprint.
southDeck.walls.push(
  { a: shaft[0], b: start, base: 0, top: first },
  { a: end, b: shaft[3], base: 0, top: first }
)
for (let i = 1; i < shaft.length; i++) {
  southDeck.walls.push({ a: shaft[i - 1], b: shaft[i], base: first, top: second + southHead[2] })
}
// Ground-floor collision follows southStairCut up to the first storey.
// Keep the outer walls above the turn landings continuous across floors.
for (let i = 1; i < 4; i++) {
  southDeck.walls.push({
    a: southStairCut[i],
    b: southStairCut[i + 1],
    base: first,
    top: second + southHead[2],
  })
}
for (const [level, y] of southLift.stops.entries()) {
  const top = y + southHead[level]
  const [l, p, q, r] = southUpper
  const thickness = level ? y - southLift.stops[level - 1] - southHead[level - 1] : 0.2
  const landing = southLanding(level)
  southDeck.slabs.push({ id: 'south-landing-' + level, points: landing, y, thickness })
  if (level) {
    southDeck.slabs.push({ id: 'south-lifts-' + level, points: [l, r, q, p], y, thickness })
    // The rear wall of the atrium already closes the front of the landing.
    for (const [a, b] of [
      [l, start],
      [end, p],
      [p, q],
      [q, landing[3]],
      [landing[3], southStairCut[4]],
    ]) {
      southDeck.walls.push({ a, b, base: y, top })
    }
  }
  southDeck.walls.push({ a: start, b: end, base: y + liftHead, top: southLift.stops[level + 1] ?? top })
}
const ceiling = (name: string, points: Slab['points']) =>
  southDeck.slabs.push({
    id: 'south-ceiling-' + name,
    points,
    y: second + southHead[2],
    thickness: 0,
    ceiling: true,
  })
ceiling('landing', southLanding(2))
ceiling('lobby', [southMouth[0], southMouth[1], c, b])
ceiling('stair', rectangle(stairLeft, stairRight, landingEnd, stairEnd))
