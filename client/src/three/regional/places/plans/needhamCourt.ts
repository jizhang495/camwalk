import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Quad, type Yard } from '../../yardPlan'

// Local x follows the front edge of the private porch w161871536.
export const yaw = Math.atan2(-14.4, -3.8)
export const court = frameAt([-1656.7, -808.3], yaw)
export const access = { start: 5.08, width: 2.3, depth: 4.92, transfer: 1.1, x: 4.245 }
export const visitors = [18.015, 20.507, 22.999, 25.491]
export const bollards = [court(3.257, 2.38), court(4.757, 2.38)]
// On the opposite grass w419363784. Approximate positions from
// the line of sight to the covered parking and the yellow kerb line.
export const lamp = court(6.169, 25.31)
export const boxes = [court(3.034, 28.23), court(4.48, 28.17)]
export const yard: Yard = {
  // Keep the established diagonal walk of engineeringShelter above
  // the block paving and the full crossing from w28103206 clear.
  paving: [
    {
      ring: [
        court(0, 0.024),
        court(14.889, 0.024),
        court(14.887, -4.833),
        court(29.82, -4.83),
        court(29.84, 16.296),
        court(-0.177, 16.399),
        court(-0.178, 12.235),
      ],
      finish: 'setts:#bdb7ad',
      y: -0.037,
    },
    {
      ring: [court(0, 0.02), court(1.76, 0.02), court(1.76, 13.58), court(-0.175, 13.58)],
      finish: 'flags:#cfc7b9',
      y: -0.029,
    },
    {
      ring: [court(-0.185, 13.553), court(29.82, 13.553), court(29.82, 16.307), court(-0.185, 16.415)],
      finish: 'flags:#d6cec1',
      y: -0.031,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [court(29.05, -1.51), court(29.06, 5.24)],
      depth: 0.914,
      height: 1.167,
      tint: '#596a3b',
    },
  ],
  cars: [
    parked(court(access.x, 9.63), court(0, 9.63), 6, 0.973),
    parked(court(visitors[0], 8.04), court(visitors[0], 2), 0, 1.016),
    parked(court(visitors[1], 8.236), court(visitors[1], 2), 2, 0.957),
    parked(court(visitors[2], 8.162), court(visitors[2], 2), 4, 1.045),
  ],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [-1686, -814, -1655, -777],
  walls,
  solids: [
    ...solids,
    ...bollards.map((p, i): [string, Quad, number] => ['post-' + i, post(p), 0.891]),
    ['lamp', post(lamp, 0.186), 5.51],
    ...boxes.map((p, i): [string, Quad, number] => ['cabinet-' + i, plot(p, yaw, 0.55, 0.31), 0.605]),
  ],
  trees: [
    [...court(21.353, -1.68), 8.04, 3.028],
    [...court(25.626, -1.566), 7.295, 2.994],
    [...court(29.066, 1.897), 6.51, 3.92],
  ],
} satisfies PlacePlan
