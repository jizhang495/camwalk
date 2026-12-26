import type { Vec2 } from '../../geo'
import { moundSolids } from './moundPlan'
import { frameAt, solidBed, solidQuad, solidShrub, type Solid } from './solidSpans'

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
/** The garden front of the Kennedy Building: U from its west corner, V out of it. */
export const front = { at: [-809.7, 416.1] as Vec2, turn: Math.atan2(416.1 - 418, -780.8 + 809.7) }
/** Taller shrubs of its border: place, width and height. By eye from the view of 2000 and the college's own pages. */
export const shrubs: [u: number, v: number, w: number, h: number][] = [
  [6.5, 0.8, 1.1, 0.8],
  [8.3, 1.3, 1.1, 1.3],
  [21.2, 1.5, 1.4, 1.3],
  [23.4, 1.2, 1.2, 1.1],
  [25.5, 2.3, 3.7, 3.5],
  [27.9, 1.7, 2.3, 1.8],
  [30.3, -1.6, 2.1, 1.4],
  [30.2, -7.9, 2, 1.2],
]
/** Beds of that border and what grows in them. */
export const beds: [Vec2, Vec2, 'border' | 'lavender' | 'rose'][] = [
  [[0.2, 0.12], [8.9, 1.9], 'border'],
  [[13, 0.95], [15.6, 2.2], 'lavender'],
  [[19.8, 0.12], [28.7, 2.2], 'rose'],
  // The deep border on the lawn, with a way round it to both doors.
  [[1.4, 4.5], [17.2, 7.9], 'border'],
]
const onFront = frameAt(front.at, front.turn)
/** Brick pier at the corner of the porch, and the seat on the Mound. */
export const kennedySolids: Solid[] = [
  solidQuad(
    'buttery-pier',
    [at(porch.end, 0), at(porch.pier, 0), at(porch.pier, -porch.deep), at(porch.end, -porch.deep)],
    4
  ),
  ...beds
    .filter(([, , mix]) => mix !== 'lavender')
    .map(([a, b], i) => solidBed('kennedy-bed-' + i, onFront, a, b)),
  ...shrubs.flatMap(([u, v, w, h], i) => solidShrub('kennedy-shrub-' + i, onFront(u, v), w, h)),
  ...moundSolids,
]
