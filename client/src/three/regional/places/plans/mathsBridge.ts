import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import { plot, type Floor } from '../../placeFloors'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Pavilion A to B. U follows the mapped private link, V goes south
// towards the external steps. The private walk w135774068 crosses
// the span at U = 2.21 on the original terrain.
export const bridge = 'w135774045'
export const stairs = 'w135774010'
export const origin: Vec2 = [-1098.2, -695.3]
export const yaw = -Math.atan2(2.8, 9.3)
const frame = frameAt(origin, yaw)
export const at = (u: number, v: number) => frame(-u, v)
const toMap = ([u, v]: Vec2) => at(u, v)

// The EA 1 m survey of 11 December 2019 has returns at 5.46–5.55 m
// by the doors, 9.32 m above and 1.5 m on the actual lower walk.
// Estimate the soffit, handrails and the width of the open sides.
// The April 2003 aerial shows both spans. Only the lower one carries
// the mapped way. The upper link ends on the closed roof.
// https://www.statslab.cam.ac.uk/~grg1000/photos/dfphotos.html
export const level = 5.58
export const soffit = 5.31
export const canopy = 9.07
export const edge = 0.977
export const ends: Vec2 = [-0.26, 11.14]
export const gap: Vec2 = [4.96, 6.6]
const [a, b] = gap

// The mapped steps reach the middle of the deck. Start the descent
// at its edge and end before the adjoining path w135774059. The
// ground-level apron turns slightly west to meet its surveyed node.
export const toe = 7.1
const base = terrainHeight(...at((a + b) / 2, toe)) + 0.026
const middle = (base + level) / 2
export const flights: Vec2[] = [
  [edge, level],
  [3.49, middle],
  [4.59, middle],
  [toe, base],
]
export function treadLevel(v: number) {
  for (let i = 1; i < flights.length; i++) {
    const [b, h] = flights[i]
    if (v <= b) {
      const [a, y] = flights[i - 1]
      return y + ((v - a) * (h - y)) / (b - a)
    }
  }
  return base
}
const slab = { soffit, cover: canopy - level }
export const mathsBridgeFloors: Floor[] = [
  plot(toMap, bridge, [ends[0], a], [-edge, edge], level, 'ew', slab),
  plot(toMap, bridge, gap, [-edge, edge], level, 'e', slab),
  plot(toMap, bridge, [b, ends[1]], [-edge, edge], level, 'ew', slab),
  ...flights
    .slice(1)
    .map(([v], i) => plot(toMap, stairs, gap, [flights[i][0], v], (_, d) => treadLevel(d), 'ns')),
]

export default {
  ways: [bridge, stairs],
  // Tree north of the link in the university aerial and 2019 lidar.
  trees: [[-1102.8, -700.2, 6.2, 4.06]],
} satisfies PlacePlan
