import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The 1822 west gate is recessed from Queen’s Road. Centre on w1564060119,
// 2.45 m into the college from w1564060113. The piers and returns are estimates
// from Smb1001's 16 Oct 2021 view, Commons page 111149064. +Z faces the road.
export const gate: Vec2 = [-427.9, -526.91]
export const yaw = -1.73
const at = frameAt(gate, yaw)
export const wings = [-1, 1].map((side) => {
  const point = (u: number, v: number) => at(side * u, v)
  const pier = (u: number, v: number, width: number, height: number) => ({
    centre: point(u, v),
    line: [point(u - width / 2, v), point(u + width / 2, v)],
    width,
    height,
  })
  return {
    side,
    eagle: pier(1.55, 0, 0.8, 3.47),
    ball: pier(4.45, 2.4, 0.67, 2.57),
    // Hold both leaves open against the college side of the posts.
    leaf: [point(1.17, -0.39), point(1.78, -1.36)] as [Vec2, Vec2],
    curve: [
      point(1.89, 0),
      point(2.63, 0.08),
      point(3.27, 0.35),
      point(3.85, 0.86),
      point(4.27, 1.55),
      point(4.45, 2.22),
    ],
    wall: [point(4.7, 2.4), point(10.52, 2.4)],
    hedge: [point(2.56, -1.03), point(4.17, -0.2), point(5.37, 1.53), point(10.48, 1.53)],
  }
})

// Follow the recessed wall out to the east kerb, including its slight turn
// at the crossing. Keep the original path surface inside the college.
export const forecourt = [
  ...wings[0].curve.slice().reverse(),
  ...wings[1].curve,
  at(4.45, 3.55),
  at(2.37, 3.6),
  at(2.37, 4.64),
  at(0, 4.64),
  at(-4.45, 4.99),
]

export default {
  bounds: [-434, -538, -423, -515],
  // The October canopy reaches across the ironwork and down behind the
  // railings. Use the rounded evergreen form for the lower north screen.
  // Spread and species are estimates. Keep the avenue and stems in place.
  trees: [
    [...at(-5.8, -3.2), 11.4, 14.3, 'Quercus ilex'],
    [...at(2.85, -2.53), 10.5, 13.1],
  ],
  walls: wings.flatMap(({ side, eagle, ball, leaf, curve, wall, hedge }): NonNullable<PlacePlan['walls']> => {
    const label = side < 0 ? '-north' : '-south'
    return [
      ['eagle' + label, eagle.line, eagle.width, eagle.height],
      ['ball' + label, ball.line, ball.width, ball.height],
      ['leaf' + label, leaf, 0.09, 2.76],
      ['return' + label, curve, 0.42, 2.12],
      ['wall' + label, wall, 0.39, 2.12],
      ['hedge' + label, hedge, 0.78, 1.56],
    ]
  }),
} satisfies PlacePlan
