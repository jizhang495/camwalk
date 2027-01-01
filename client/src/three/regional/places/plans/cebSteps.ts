import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import { plot, type Floor } from '../../placeFloors'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot as footprint } from '../../yardPlan'

// CEB main entrance. +Z is north towards the pavement. Centre on
// n4290628491, the northern point of the drum in w429862379.
export const origin: Vec2 = [-2175.2, -598.9]
export const yaw = Math.atan2(-2.1, -4.7) - 0.22
export const at = frameAt(origin, yaw)
const stairs = 'w603618789'

// Five 15 cm rises measured by AccessAble. The 2019 surface survey
// gives about 0.8 m from the pavement to the landing. Keep the rise,
// but tie the toe to the smoothed game terrain by w1575395928.
export const level = 13.22
export const left = -0.96,
  right = 4.666,
  wing = -2.214,
  sill = -0.52
export const risers = [2.792, 4.646, 6.362, 7.94, 9.38]
export const tread = (i: number) => level - i * 0.15
export const apron = 10.084
export const paving = (x: number, z: number) => terrainHeight(...at(x, z)) + 0.052
export const column: Vec2 = [2.302, 1.47]

// The bypass ramp returns behind a triangular shrub bed. Its outside
// rail continues down the pavement, clear of the private walkway.
export const head = 1.16,
  toe = 10.09,
  width = 1.776
export const outside = (z: number) => 7.111 + (toe - z) * (z > toe ? 0.302 : 0.174)
export const ramp = (z: number) => level - ((z - head) * 0.698) / (toe - head)
export const end = 11.98

const xy = ([u, v]: Vec2) => at(-u, v)
const west = outside(head)
const [a, b, c, d, e] = risers
const path = [a, (a + b) / 2, (b + c) / 2, (c + d) / 2, (d + e) / 2, e]
export const cebStepsFloors: Floor[] = [
  plot(xy, stairs, [-right, -wing], [sill, head], level, 'n'),
  plot(xy, stairs, [-right, -2.983], [-1.04, sill], level, 'n'),
  plot(xy, stairs, [-left, -wing], [head, a], level, 'nw'),
  plot(xy, stairs, [-right, -left], [head, a], level, 's'),
  ...path
    .slice(1)
    .map((z, i) =>
      plot(xy, stairs, [-right, -left], [path[i], z], (_, v) => (v === z ? tread(i + 1) : tread(i)), 'ns')
    ),
  plot(xy, stairs, [-right, -left], [e, apron], (u, v) => (v === e ? tread(5) : paving(-u, v)), ''),
  plot(xy, stairs, [width - west, -right], [-1.04, head], level, 'ew'),
  plot(xy, stairs, [-west, width - west], [-1.04, head], level, 'es'),
  plot(
    ([u, v]) => at(outside(v) - u, v),
    stairs,
    [0, width],
    [head, toe],
    (_, z) => ramp(z),
    'ns'
  ),
]

export default {
  ways: [stairs],
  walls: [['rail', [at(outside(toe), toe), at(outside(end), end)], 0.076, 1.081]],
  solids: [
    ['post', footprint(at(...column), yaw, 0.415, 0.415), 2.57, 'deck'],
    [
      'bed',
      [
        at(right + 0.063, head + 0.06),
        at(outside(head) - width - 0.05, head + 0.06),
        at(outside(e) - width - 0.053, e),
        at(right + 0.063, e),
      ],
      0.85,
      'ground',
    ],
  ],
} satisfies PlacePlan
