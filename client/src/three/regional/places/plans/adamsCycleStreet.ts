import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// w3997909 is the single straight between Wilberforce Road and Grange Road.
// Measure from its west end, then to the right towards Robinson College.
const length = Math.hypot(474.7, 103.1)
export const yaw = Math.atan2(-103.1, 474.7)
export const at = (s: number, r: number): Vec2 => [
  -1266.9 + (474.7 * s - 103.1 * r) / length,
  -312.4 + (103.1 * s + 474.7 * r) / length,
]

// Fit the beds between the openings in wilberforceAdams and adamsRoad.
// The shorter sections are among the drives of 9–18. The longer run
// on the north side follows the hedge of the Old Field.
export const beds: [side: number, from: number, to: number][] = [
  [1, 11.6, 24.9],
  [-1, 25.8, 42.6],
  [1, 36.1, 47.7],
  [1, 59.8, 71.4],
  [-1, 68.8, 84.6],
  [1, 84.7, 102.3],
  [-1, 104.9, 121.5],
  [1, 116.6, 124.5],
  [1, 149.6, 165.8],
  [-1, 157.7, 171.8],
  [-1, 210.8, 224.1],
  [-1, 245.2, 259.4],
  [-1, 276.2, 295.4],
  [-1, 310, 332.5],
  [-1, 345.3, 361.7],
  [-1, 376.3, 395.4],
  [-1, 416.8, 440],
]

export const kerb = 2.45,
  depth = 0.76

export default {
  ways: ['w3997909'],
  bounds: [-1258, -312, -835, -220],
  walls: beds.map(([side, a, b], i): [string, Vec2[], number, number] => {
    const r = side * (kerb + depth / 2)
    return ['garden-' + i, [at(a, r), at(b, r)], depth, 0.44]
  }),
} satisfies PlacePlan
