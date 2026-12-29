import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Local to the recessed office wall of w172265143 in w23911369.
// Positive z is out towards the gate. The west rails are with the school.
export const at = (u: number, z: number): Vec2 => [
  1822.8 + 0.98551 * u + 0.16963 * z,
  1963.8 - 0.16963 * u + 0.98551 * z,
]
type Solid = NonNullable<PlacePlan['solids']>[number]
export const stands = [1.97, 2.97, 3.97, 4.97, 5.97, 6.97]
export const hedges: NonNullable<PlacePlan['walls']> = [
  ['west', [at(-2.96, 10.05), at(0.24, 10.05)], 0.78, 1.04],
  ['front', [at(14.51, 10.05), at(53.22, 10.05)], 0.91, 1.18],
]
// The eastern gate retains the opening from u=60.91 to 63.41.
// Sutton's 23 January 2025 view shows the school cycle yard through
// open ironwork. Keep the hoops between the wall and the pruned tree.
// https://www.geograph.org.uk/photo/7962942
export const railings: NonNullable<PlacePlan['walls']> = [
  ['yard', [at(53.22, 10.68), at(60.91, 10.68)], 0.08, 1.38],
  ['corner', [at(63.41, 10.68), at(66.5, 10.68)], 0.08, 1.38],
  // The two 75 mm end posts meet on the corner without coincident faces.
  ['return', [at(66.5, 10.605), at(66.5, -0.74)], 0.08, 1.38],
]
export const classroomStands = [2, 1, 1, 2, 1, 1, 2].map((bikes, i) => ({ u: 50.15 + i * 1.36, v: 6.7, bikes }))
// Against the outer face of the school rail, before the adjoining
// property's hedge. The back of the north footway is at v ≈ 11.13.
export const cabinet = at(66, 10.91)
export default {
  bounds: [1821, 1951, 1891, 1975],
  walls: [...hedges, ...railings],
  // EA 1 m composite, TL4555 P_10771, 11 December 2019. Crown centres
  // near (1846.8,1970.2) and (1880.2,1964.1). The winter 2025 photo
  // shows a rounder, denser crown directly behind the eastern rail.
  // Estimate growth since the survey and a stem between the stands
  // and the rail, where the 2019 returns cluster at u = 55–57.
  // Taxus gives the dense dark dome retained through January. The
  // species and the extent of ivy in the branches are uncertain.
  // The weaker return above the main gate does not locate a stem.
  // https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
  trees: [
    [...at(21.95, 8.79), 7.5, 7.2],
    [...at(55.3, 9.48), 6.85, 6.65, 'Taxus'],
  ],
  solids: [
    ['cabinet', [at(65.59, 10.73), at(66.41, 10.73), at(66.41, 11.09), at(65.59, 11.09)], 0.87],
    ...stands.map(
      (x, i): Solid => [
        'rack-' + i,
        [at(x - 0.043, 8.21), at(x + 0.043, 8.21), at(x + 0.043, 9.04), at(x - 0.043, 9.04)],
        0.81,
      ]
    ),
    ...classroomStands.map(({ u, v, bikes }, i): Solid => {
      const left = u - (bikes === 2 ? 0.46 : 0.08)
      const right = u + 0.46
      return ['cycle-' + i, [at(left, v - 1), at(right, v - 1), at(right, v + 1), at(left, v + 1)], 1.01]
    }),
  ],
} satisfies PlacePlan
