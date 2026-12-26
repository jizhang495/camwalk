import type { Vec2 } from '../../geo'
import { moundSolids } from './moundPlan'
import { frameAt, solidQuad, type Solid } from './solidSpans'

// The Buttery of Newnham College as walkers meet it. U runs west along its
// front on Sidgwick Avenue, V north out of it. The map draws the entrance
// 5.9 m from the east end. The views of 14 June 2007 and 26 October 2018 show
// one brick pier there, a metre wide, and the porch beside it. Ten windows
// fill the rest of the front, so the porch is set at the end of the outline.
// This file holds no drawing code, because the route planner loads it.
// https://cambridge2000.com/cambridge2000/html/2007/P61417674.html
// https://www.geograph.org.uk/photo/6433901
export const buttery = 'w160958890'
export const porch = { end: -9.28, pier: -8.29, jamb: -6.36, back: -3.1, deep: 1.1 }

const corner: Vec2 = [-685.8, 402.3],
  turn = Math.atan2(402.3 - 401.1, -712.5 + 685.8)
const at = frameAt(corner, turn)

/** Walls at the ground: the outline without the porch, which stands open to the north and the east. */
export function butteryRing(ring: Vec2[]): Vec2[] {
  if (ring.length !== 15) return ring
  return [
    ...ring.slice(0, 8),
    at(porch.end, porch.back),
    at(porch.jamb, porch.back),
    at(porch.jamb, 0),
    ...ring.slice(13),
  ]
}
/** Brick pier at the corner of the porch, and the seat on the Mound. */
export const kennedySolids: Solid[] = [
  solidQuad(
    'buttery-pier',
    [
      at(porch.end, 0),
      at(porch.pier, 0),
      at(porch.pier, -porch.deep),
      at(porch.end, -porch.deep),
    ],
    4
  ),
  ...moundSolids,
]
