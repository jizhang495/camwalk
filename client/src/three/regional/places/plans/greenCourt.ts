import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, type Quad } from '../../yardPlan'

// Local +z looks out of the buildings. The mapped High Street plots include
// the shallow front yards shown on the block plan and in the architect's views.
export const highStreet = { origin: [1400, -1452.4] as Vec2, yaw: Math.atan2(7.7, 10.2) }
export const front = frameAt(highStreet.origin, highStreet.yaw)
export const courts = [
  { corner: [1388.4, -1488.7] as Vec2, yaw: Math.PI * 0.75, w: 11.738, d: 11.09 },
  { corner: [1377.8, -1498.4] as Vec2, yaw: Math.atan2(10.5, -11), w: 15.21, d: 10.62 },
  { corner: [1374.7, -1504.7] as Vec2, yaw: Math.atan2(7.8, 7.3), w: 10.68, d: 9.91 },
]
export const one = frameAt(courts[0].corner, courts[0].yaw)
export const lamps = [one(-1.28, 4.16), one(5.56, 4.23), one(10.55, 4.24)]
export const planting: [number, number, number, number][] = [
  [1389.35, -1488.28, 4.29, 2.31],
  [1379.48, -1497.95, 3.89, 2.06],
  [1386.24, -1497.15, 3.16, 1.94],
  [1376.5, -1504.72, 3.33, 2.15],
  [1381.25, -1503.53, 4.15, 2.07],
  [1384.59, -1507.4, 3.93, 2.21],
]

export default {
  bounds: [1367, -1513, 1410, -1452],
  homes: ['w1379373244', 'w1379373245', 'w1379373246', 'w1379373247', 'w1379373248'],
  // The original route and court stay clear. Sapling sizes and three
  // low garden lights are estimated from the two views down the path.
  trees: planting,
  solids: [
    ['oriel', plot(one(-0.233, -1.919), courts[0].yaw, 0.455, 1.945), 2.343],
    ...lamps.map((p, i): [string, Quad, number] => ['lamp' + i, plot(p, 0, 0.156, 0.156), 0.77]),
  ],
} satisfies PlacePlan
