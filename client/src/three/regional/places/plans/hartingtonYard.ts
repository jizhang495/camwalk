import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Positive u follows the 6.1 m northern wall of w172265145 towards the
// west. The footway is near v = -30, measured from its north-east corner.
export const at = (u: number, v: number): Vec2 => [
  1830.2 + (1.1 * v - 6 * u) / 6.1,
  1889.1 + (1.1 * u + 6 * v) / 6.1,
]

// The private drive passes the gables of w176954413 and w176954421.
// Estimate timber returns to the rear gardens. The side gate closes
// the garden of No. 100 and leaves the lane to the court clear.
export const fences = [
  // Set the return back at the turn to the entrance path, then follow
  // the short rear of the terrace which approaches within 5.6 m.
  [at(-2.78, -13.36), at(-3.18, -13.36), at(-3.18, -5.28), at(1.7, -5.28), at(2.2, -4.78), at(6.1, -4.78)],
  [at(-7.03, -12.68), at(-6.71, -12.68)],
  [at(-6.71, -11.48), at(-6.71, -4.78), at(-12.46, -4.78), at(-12.46, 11.9)],
]
export const gate = [fences[1][1], fences[2][0]]
export const tree = at(0.86, -25.94)
export const shrubs: [u: number, v: number, size: number, tint: string][] = [
  [-11.01, -28.85, 1.39, '#52713e'],
  [-9.57, -28.21, 1.08, '#768745'],
  [-0.18, -28.19, 1.12, '#a6b63c'],
  [1.35, -28.28, 1.26, '#90a744'],
]

type Wall = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [1822.6, 1857, 1845, 1902],
  walls: [
    ...fences.map((line, i): Wall => ['boards-' + i, line, 0.1, 1.78]),
    ['side-gate', gate, 0.1, 1.68],
    ['trunk', [at(0.73, -25.94), at(0.99, -25.94)], 0.26, 2.5],
    ...shrubs.map(([u, v, h], i): Wall => {
      const r = 0.35 * h
      return ['shrub-' + i, [at(u - r, v), at(u + r, v)], 2 * r, 0.9 * h]
    }),
  ],
} satisfies PlacePlan
