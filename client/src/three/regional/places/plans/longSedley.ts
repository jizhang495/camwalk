import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// D06 B784-07. Chainage relative to the button-operated crossing
// n4540003223 on w690156445, looking east towards Robinson Way.
export const road: Vec2[] = [
  [1069.8, 2732.1],
  [1136.9, 2739.8],
  [1171, 2743.3],
  [1232.2, 2750.6],
]
export const arm = Math.hypot(34.1, 3.5)
export const west = arm + Math.hypot(67.1, 7.7),
  east = Math.hypot(61.2, 7.3)
export const yaw = Math.atan2(-3.5, 34.1)
export const at = frameAt(road[2], yaw)
const way = 'w690156445'
export const head = [at(-2.13, -4.575), at(-2.34, -0.61), at(2.34, 0.61), at(2.16, 4.79)]
export const marker = [at(-4.39, 0), at(4.39, 0)]
export const lamps = [at(-27.38, -8.681), at(-12.74, -8.319), at(11.79, 9.095), at(43.28, -8.98)]
export const guard = [-1, 1].map((s) => [
  at(3.91 * s, -0.97),
  at(1.92 * s, -0.97),
  at(1.92 * s, 0.97),
  at(3.91 * s, 0.97),
])
export const bin = at(-9.75, 8.706)
export const south = [
  at(42.61, 11.94),
  at(39.61, 11.33),
  at(27.23, 10.59),
  at(15.14, 10.16),
  at(5.31, 9.67),
  at(-5.62, 9.53),
  at(-20.65, 9.21),
  at(-37.46, 9.18),
  at(-51.83, 9.19),
]
export const gardens = [
  [at(-46.52, -9.89), at(-40.81, -9.68), at(-40.89, -13.51)],
  [at(-27.41, -12.56), at(-26.29, -9.67), at(-22.14, -9.38)],
  [at(8.4, -9.17), at(17.59, -9.19)],
  [at(25.16, -9.37), at(29.54, -9.53)],
  [at(35.17, -9.52), at(39.84, -9.51)],
]
const kerb: [number, number, number][] = [
  [0, 4, 7.37],
  [west - arm, 4, 7.37],
  [west - 13, 4.31, 7.37],
  [west + 13, 4.31, 7.37],
  [west + arm, 4, 7.37],
  [west + east, 4, 7.37],
]
export default {
  bounds: [1071, 2725, 1225, 2761],
  // Drop both Sedley Taylor pavements across the separate cycleway w117314074.
  mouths: { w3291976: 3.7 },
  ways: [way],
  unraised: [way],
  kerbs: { [way]: { [-1]: kerb, 1: kerb } },
  walls: [
    ...guard.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['refuge-' + i, line, 0.064, 1.1]),
    ['south', south, 1.21, 1.34],
    ...gardens.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['garden-' + i, line, 1.08, 1.76]),
  ],
  solids: [
    ...head.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['signal-' + i, post(p, 0.124), 3.97]),
    ...marker.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['island-' + i, post(p, 0.37), 1.05]),
    ...lamps.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, post(p, 0.167), 8.57]),
    ['bin', post(bin, 0.552), 1.22],
  ],
  // Leave the existing trees on the south bank and bring a few of the largest
  // crowns towards the hedge, as in the 1 m EA composite for TL4555.
  trees: [
    [...at(-34.78, 10.81), 13.57, 11.24],
    [...at(-14.37, 11.86), 14.39, 11.46],
    [...at(19.98, 12.17), 13.36, 9.34],
    [...at(34.89, 12.41), 10.74, 8.73],
    [...at(44.74, 13.17), 11.83, 9.46],
    [...at(-43.14, -12.19), 6.56, 4.19],
    [...at(-25.68, -12.76), 7.53, 5.45],
    [...at(10.47, -11.11), 5.48, 4.15],
    [...at(42.14, -11.68), 6.97, 5.42],
  ],
} satisfies PlacePlan
