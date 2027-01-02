import { ruler, type Corners } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// D11 B081. Facing 27 Ashvale from w146483050, x runs towards the
// junction with the public walk along Arbury Road (w129263238).
const frame = ruler([
  [282.5, -2869.4],
  [277.3, -2864.5],
])
export const { at } = frame
export const turn = frame.yaw(0)
export const hedge = [
  at(0.91, 5.44),
  at(3.42, 5.37),
  at(6.71, 5.28),
  at(7.45, 4.82),
  at(7.43, 1.6),
  at(7.44, -0.19),
]
export const fence = [at(7.43, -0.16), at(7.5, -7.94), at(7.6, -13.18), at(6.22, -13.33)]
export const low = [at(-12.884, 5.86), at(-8.81, 5.95), at(-3.04, 5.85)]
export const screen = [at(-0.94, 4.97), at(-0.91, 0.11)]
export const post = at(7.48, 5.37)
export const strip = [at(10.24, -16.31), at(10.58, -7.87), at(10.93, 1.79), at(11.09, 5.07)]
export const lamp = at(10.58, -7.87)
export const gate = [at(-2.187, -0.51), at(-0.014, -0.03)]
const area = (l: number, r: number, a: number, b: number): Corners => [at(l, a), at(l, b), at(r, b), at(r, a)]
export default {
  homes: ['w146483048', 'w146483056', 'w430051680'],
  bounds: [268, -2886, 294, -2847],
  // The tree by the cut-through stands in the neighbouring garden.
  trees: [[...at(-10.98, 3.84), 4.34, 5.28]],
  walls: [
    ['verge', strip, 1.22, 1.29],
    ['hedge', hedge, 1.04, 2.26],
    ['fence', fence, 0.085, 1.85],
    ['screen', screen, 0.49, 1.04],
    ['low', low, 0.67, 0.92],
    ['gate', gate, 0.093, 1.772],
  ],
  solids: [
    ['lamp', area(10.495, 10.665, -7.955, -7.785), 6.43],
    ['porch', area(0.755, 3.38, -0.026, 1.634), 3.233],
    ['glasshouse', area(3.373, 6.912, -10.917, -7.836), 3.12],
    ['porch-west', area(-15.112, -12.756, -0.081, 1.44), 3.089],
    ['post', area(7.395, 7.565, 5.285, 5.455), 3.91],
  ],
} satisfies PlacePlan
