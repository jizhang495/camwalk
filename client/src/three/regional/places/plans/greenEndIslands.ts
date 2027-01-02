import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post, type Quad } from '../../yardPlan'

// The Scarsdale Close centreline is station zero. Face south-east
// down w53019315 towards Green Park. Keep both independent cycleways
// clear, including crossings n12303111867 and n12303111873.
export const yaw = Math.atan2(-32.3, 25)
export const at = frameAt([1983.7, -2517.6], yaw)
export const east = (s: number) => -5.54 - ((s + 28.72) * 3.1) / 68.54
export const pillar: Vec2 = [2010.91, -2500.65] // n21137749, EIIR
export const stops: Vec2[] = [
  [1969.01, -2541.26],
  [1989.66, -2504.16],
] // n533791652 and n4433296190

// Raised beds between traffic and the east track. Approximate widths
// from the remaining gap to the track and depths from the photograph.
export const beds: [number, number, number, number][] = [
  [-25.4, -20.58, -2.61, -4.01],
  [-9.24, -5.08, -3.03, -4.79],
  [1.92, 8.3, -3.13, -5.46],
  [12.82, 20.62, -3.13, -5.93],
  [27.18, 30.38, -3.15, -6.62],
]
export const stems: Vec2[] = [at(-24.25, -3.19), at(16.42, -4.37), at(29.1, -4.95)]
export default {
  bounds: [1967, -2545, 2058, -2423],
  solids: [
    ['postbox', post(pillar, 0.48), 1.41],
    ...stops.map((p, i): [string, Quad, number] => ['flag-' + i, post(p), 3]),
  ],
  trees: [
    [...stems[0], 6.52, 3.63, 'Betula'],
    [...stems[1], 10.56, 5.98, 'Betula'],
    [...stems[2], 5.36, 3.31, 'Acer'],
  ],
} satisfies PlacePlan
