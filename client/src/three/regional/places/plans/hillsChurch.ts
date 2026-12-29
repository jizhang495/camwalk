import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// St John the Evangelist, w172294686. From p13 southwards along the
// west wall, with positive depths out towards Hills Road. Metres.
export const yaw = Math.atan2(-28.9, 10.3)
export const at = frameAt([1463.8, 2075.6], yaw)
export const seats = [at(2.85, 0.82), at(15.9, 0.82)]

// West porch of evangelistWest.ts. Keep the central two metres open
// right up to the door, including the end of footway w1095709045.
type Solid = NonNullable<PlacePlan['solids']>[number]
const wing = (name: string, a: number, b: number): Solid => [
  name,
  plot(at((a + b) / 2, 0.9), yaw, b - a, 1.8),
  3.8,
]
export const tips = [
  [5.05, 5.54],
  [7.19, 7.61],
  [10.87, 11.29],
  [12.94, 13.43],
] as const

export default {
  bounds: [1430, 2074, 1475, 2107],
  ways: ['w1095709045', 'w1095709046'],
  solids: [
    wing('north', 5.05, 8.24),
    wing('south', 10.24, 13.43),
    ...tips.map(([a, b], i): Solid => ['buttress-' + i, plot(at((a + b) / 2, 1.95), yaw, b - a, 0.3), 2.3]),
    ...seats.map((p, i): Solid => ['bench-' + i, plot(p, yaw, 1.8, 0.62), 0.96]),
  ],
  // First return at (1486.772, 2053.546). Estimate the stem at the
  // adjoining 22.92 m last return, south of the Blinco Grove walk.
  trees: [[1487.742, 2054.576, 24.22, 12.4]],
} satisfies PlacePlan
