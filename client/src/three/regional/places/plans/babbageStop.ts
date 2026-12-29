import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Along w53600488 segment 1, west from the Materials Science entrance.
// Positive r is north, towards the car park. All furniture positions and
// sizes are estimates from the two views cited in the painter.
const d = Math.hypot(91.1, 10.8),
  dx = -91.1 / d,
  dz = -10.8 / d
export const at = (t: number, r: number): Vec2 => [-2220 + dx * t - dz * r, -667.2 + dz * t + dx * r]
export const local = (x: number, z: number): Vec2 => [
  (x + 2220) * dx + (z + 667.2) * dz,
  (z + 667.2) * dx - (x + 2220) * dz,
]
export const stop: Vec2 = [17.45, 7.38]
export const shelter = { east: 25.5, west: 29.8, front: 7.55, back: 8.65 }
export const fence: [Vec2, Vec2] = [
  [12, 10.7],
  [69, 10.7],
]
export const lamps: Vec2[] = [
  [43, -3.38],
  [59.4, -3.38],
]
export const trees: Vec2[] = [
  [22.8, 7.48],
  [33, 7.58],
  [43, 7.72],
  [53, 7.86],
  [63, 8],
  [73, 8.14],
]

type Solid = NonNullable<PlacePlan['solids']>[number]
const base = ([t, r]: Vec2, w: number, depth: number): Solid[1] => [
  at(t - w / 2, r - depth / 2),
  at(t - w / 2, r + depth / 2),
  at(t + w / 2, r + depth / 2),
  at(t + w / 2, r - depth / 2),
]
const { east, west, front, back } = shelter
export default {
  bounds: [-2309, -691, -2220, -667],
  // Replace only the 5 m ribbon around the paved polygon. Keep the road,
  // its walking profile and the through paths on their original axes.
  ways: ['w266636685'],
  walls: [
    ['shelter', [at(east, front), at(east, back), at(west, back), at(west, front)], 0.11, 2.48],
    ['rail', [at(...fence[0]), at(...fence[1])], 0.1, 1.32],
  ],
  solids: [
    ['stop', base(stop, 0.21, 0.21), 5.6],
    ['timetable', base([stop[0], stop[1] - 0.15], 0.28, 0.16), 1.7],
    ...lamps.map((p, i): Solid => ['lamp-' + i, base(p, 0.18, 0.18), 5.4]),
  ],
  trees: trees.map(([t, r], i) => [...at(t, r), 9.1 - (i % 3) * 0.5, 7.3 - (i % 2) * 0.7, 'Platanus']),
} satisfies PlacePlan
