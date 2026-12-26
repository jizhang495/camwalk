import type { Vec2 } from '../../geo'
import { castlebraeEdges } from './castlebraePlan'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, solidQuad, type Solid } from './solidSpans'

// Parts of the houses of Castle Court that stand outside their mapped outlines.
// The models in blocks/ draw the same figures.

/** Front of 9 and 11 Chesterton Lane, left to right. */
export const saints: [Vec2, Vec2] = [
  [-93.5, -852.9],
  [-85, -860.2],
]
/** Bays under the gable, porches in the corners beside it, and the steps in front of them. */
export const saintsBay = { at: [2.95, 8.25], w: 3.1, d: 0.72, cant: 0.72 }
export const saintsPorch = [
  { l: -2.45, r: 0, back: -2.15, front: -0.12 },
  { l: 11.2, r: 13.65, back: -2.75, front: -0.72 },
]
export const saintsSteps = { w: 1.6, out: 2.4 }

const front = frameAt(saints[0], yawOf(...saints))
const bays = saintsBay.at.map((x, i) => {
  const { w, d, cant } = saintsBay
  return solidQuad(
    'chesterton-9-bay-' + i,
    [front(x - w / 2, 0), front(x - w / 2 + cant, d), front(x + w / 2 - cant, d), front(x + w / 2, 0)],
    8.5
  )
})
const porches = saintsPorch.flatMap(({ l, r, back, front: f }, i) => [
  solidBox('chesterton-9-porch-' + i, front, (l + r) / 2, (back + f) / 2, r - l, f - back, 6),
  solidBox(
    'chesterton-9-steps-' + i,
    front,
    (l + r) / 2,
    f + saintsSteps.out / 2,
    saintsSteps.w,
    saintsSteps.out,
    2
  ),
])

export const clareCourtEdges: Solid[] = [...castlebraeEdges, ...bays, ...porches]
