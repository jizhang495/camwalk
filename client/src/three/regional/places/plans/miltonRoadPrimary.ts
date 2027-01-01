import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// Ascham Road. The left post carries the school board. The two leaves
// fold back along w4072501 to keep the existing drive clear. Its branch
// w121179095 serves the north entrance beyond the covered classroom walk.
export const gateYaw = Math.atan2(9.6, -10.8)
export const gate = frameAt([666.6, -1692.5], gateYaw)
export const school = frameAt([608.9, -1716.7], Math.atan2(29.3, -1.2))
export const apron: Vec2[] = [
  school(-0.4, 0),
  school(29.4, 0),
  school(29.4, -6.91),
  school(34.25, -6.91),
  school(34.25, -21.15),
  school(38.8, -22),
  school(44.7, -2.84),
  school(32.5, 14.82),
  school(26.11, 14.79),
  school(-0.3, 12.8),
]
export const walk = [
  gate(3.6, -3.9),
  gate(4.1, 3.87),
  gate(11.8, 4.07),
  gate(15.7, 2.14),
  gate(29.1, 5.21),
  gate(50.53, 8.1),
  gate(50.61, -2.12),
  gate(22.4, -4.54),
  gate(10.4, -4.34),
]
export const bars = [
  [gate(8.49, -7.98), gate(8.49, -2.75)],
  [gate(8.49, 2.75), gate(8.49, 5.57)],
]
export const leaves = [-1, 1].map((side) => [gate(8.49, side * 2.75), gate(11.12, side * 2.75)])
export const screen = [
  [school(0, 6.21), school(2.4, 6.21)],
  [school(3.82, 6.21), school(17.34, 6.21), school(24.21, 10.12), school(28.61, 7.19), school(31.76, 4.63)],
  [school(33.09, 3.54), school(36.25, 0.72), school(35.34, -6.83)],
]
export const piers = [1.78, 5.69, 9.6, 13.53, 17.45, 21.37, 25.29, 29.14].map((x) => school(x, 1.51))
export const privet = [
  [gate(9.11, -7.83), gate(9.11, -4.84), gate(12.37, -4.84)],
  [gate(14.1, -4.78), gate(22, -4.33), gate(35.59, -1.74)],
  [gate(11.65, 4.05), gate(14.73, 4.29)],
]
export const lamp = gate(31.31, -2.98)
type Edge = NonNullable<PlacePlan['walls']>[number]

export default {
  bounds: [585, -1762, 667, -1689],
  homes: ['r2211839'],
  walls: [
    ...bars.map((line, i): Edge => ['boundary' + i, line, 0.14, 1.97]),
    ...leaves.map((line, i): Edge => ['leaf' + i, line, 0.12, 2.19]),
    ...screen.map((line, i): Edge => ['play' + i, line, 0.09, 1.14]),
    ...privet.map((line, i): Edge => ['privet' + i, line, 0.74, 1.31]),
  ],
  solids: [
    ['lamp', post(lamp, 0.12), 4.85],
    ...piers.map((p, i): [string, ReturnType<typeof post>, number] => ['post' + i, post(p, 0.13), 3.12]),
  ],
  trees: [
    [...gate(10.08, -6.2), 6.34, 3.8],
    [...gate(15.6, -7.4), 7.75, 4.4],
    [...gate(19.5, -5.9), 6.21, 3.5],
    [...gate(28.74, -6.71), 7.84, 4.66],
    [...gate(35.65, -3.18), 9.18, 5.72, 'Betula'],
    [...gate(41.71, -3.66), 7.78, 4.27, 'Betula'],
    [...gate(12.7, 5.9), 8.4, 4.75, 'Betula'],
    [...gate(21.24, 7.9), 9.47, 5.6, 'Betula'],
    [...school(6.91, 5.52), 5.77, 3.29],
    [...school(15.9, 5.51), 5.51, 3.1],
    [...school(22.66, 5.97), 5.45, 2.36],
    [...school(31.07, 4.17), 5.24, 2.41],
    [...school(34.01, 1.86), 5.77, 2.65],
  ],
} satisfies PlacePlan
