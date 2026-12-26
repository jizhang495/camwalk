import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'
import { post } from '../../yardPlan'

// Christchurch Street, going south from Newmarket Road. The mapped line nears the west fronts from 6.7 to 1.4 m,
// so the road has its own kerbs. 13 and 14 stand 2 m farther back than their neighbours.
//
// Seen: the Grafton daylight report of July 2023, 4 to 13 with the iron lamp before 6, yellow lines before 4 to 7
// and cars before 8 to 14; https://www.geograph.org.uk/photo/1022277 (26 October 2008), the whole street.
// Estimates: kerbs to about 0.3 m, and single cars.
export const street = 'w3986821'
export const on = wayFrame([
  [1057, -459.3],
  [1063, -349.8],
])
const at = (s: number, r: number) => on(s, r).at
type Side = -1 | 1
/** The west side is on the right. */
export const kerbs: Record<Side, Edge> = {
  [-1]: [
    [0, 2.95, 4.43],
    [48, 3.1, 4.6],
    [53, 3.6, 5.36],
    [62, 4, 5.74],
    [80, 4.4, 5.9],
    [96, 4.4, 5.85],
    [102, 3.85, 5.3],
    [109.7, 3.85, 5.3],
  ],
  1: [
    [0, 2.95, 4.43],
    [15, 3.4, 5],
    [20.8, 5.1, 6.66],
    [53, 3.72, 5.02],
    [53.3, 3.72, 6.8],
    [64.6, 3.2, 6.36],
    [65, 3.15, 4.46],
    [76.5, 2.2, 3.44],
    [94, 1.2, 2.42],
    [109.7, 0.3, 1.5],
  ],
}
export const mouths: Record<Side, Vec2[]> = {
  [-1]: [
    [0, 4.6],
    [94.6, 106.4],
  ],
  1: [[0, 4.6]],
}
export const yellow: [side: Side, from: number, to: number][] = [
  [1, 88.6, 109],
  [-1, 80, 94],
  [1, 5, 21],
]
export const bays: [side: Side, from: number, to: number][] = [[1, 22, 88]]
export const lamp = at(97.6, 1.06)

export default {
  bounds: [1050, -461, 1070, -348],
  ways: [street],
  kerbs: { [street]: kerbs },
  solids: [['lamp', post(lamp, 0.12), 4.5]],
} satisfies PlacePlan
