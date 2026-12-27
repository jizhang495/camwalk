import type { Vec2 } from '../../geo'
import { escalatorPair } from './escalators'
import { emptyDeck, first, rectangle, type Deck, type Slab } from './levels'
import { liftDoor, liftHead, type Lift } from './liftPlan'
import { mallFar, northLiftEdge } from './plan'

// w1539098588/9. Both combs sit clear of the shop returns, so there
// is room to turn from the main gallery to the descending flight.
export const northEscalator = escalatorPair({
  id: 'north',
  x: 67.35,
  s: 114,
  yaw: Math.PI,
  base: 0,
  rise: first,
  width: 3.2,
  depth: 11.2,
  enclosed: true,
})
export const northLift: Lift = {
  id: 'north',
  name: 'North Lifts',
  x: 71.75,
  s: 122.5,
  yaw: -Math.PI / 2,
  stops: [0, first],
  labels: ['G', '1'],
}

export const northDeck: Deck = emptyDeck()
export const northHead = 8.68
export const northMouth: [Vec2, Vec2] = [[68, mallFar(68) + 2.8], northLiftEdge[1]]
const [start, end] = northMouth
const inside: Vec2 = [68.95, 108.4]
const corner: Vec2 = [68, 108.4]
function floor(id: string, points: Slab['points']) {
  northDeck.slabs.push({ id: 'north-' + id, points, y: first, thickness: first - 3.7 })
}
function wall(a: Vec2, b: Vec2, base = first, top = northHead, guard = false) {
  northDeck.walls.push({ a, b, base, top, guard })
}
// The first gallery leads down the side of the open escalator well.
// A single landing spans the heads of the pair and the return stair.
floor('mouth', [start, end, inside, corner])
floor('aisle', [inside, end, northLiftEdge[2], [68.95, 117]])
floor('approach', rectangle(68.95, 71.75, 117, 119.6))
floor('landing', rectangle(65.75, 68.95, 119.6, 122))
floor('crossing', rectangle(68.95, 71.75, 119.6, 122))
floor('bank', rectangle(68.95, 71.75, 122, 126))
floor('end', rectangle(68.95, 71.75, 126, 129.5))
wall(start, corner)
wall([65.75, 108.4], corner, 3.7)
wall(corner, inside, first, first + 1.08, true)
wall(inside, [68.95, 119.6], first, first + 1.08, true)
wall([65.75, 119.6], [68.95, 119.6], 0, 3.7)
wall([65.75, 108.4], [65.75, 129.5])
wall([65.75, 129.5], [71.75, 129.5])
wall(end, northLiftEdge[2])
wall(northLiftEdge[2], northLiftEdge[3])
wall(northLiftEdge[6], [71.75, 129.5])

// The ground footprint already follows the three shaft returns.
for (let i = 3; i < 6; i++) wall(northLiftEdge[i], northLiftEdge[i + 1], 3.7)
const { x, s } = northLift
const near: Vec2 = [x, s - liftDoor / 2],
  far: Vec2 = [x, s + liftDoor / 2]
wall(northLiftEdge[3], near, 0)
wall(far, northLiftEdge[6], 0)
wall(near, far, liftHead, first)
wall(near, far, first + liftHead)
for (const [id, points] of [
  ['entry', [start, end, inside, corner]],
  ['well', rectangle(65.75, 68.95, 108.4, 117)],
  ['lobby', rectangle(65.75, 71.75, 117, 129.5)],
  ['side', [inside, end, northLiftEdge[2], [68.95, 117]]],
] as [string, Slab['points']][]) {
  northDeck.slabs.push({ id: 'north-ceiling-' + id, points, y: northHead, thickness: 0, ceiling: true })
}
