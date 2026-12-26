import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres along segments 1 and 2 of w4196838 and out to the left,
// towards Boundary Court. The pavement ends 4.43 m from each axis.
function front([x, z]: Vec2, [u, v]: Vec2) {
  const d = Math.hypot(u - x, v - z),
    c = (u - x) / d,
    s = (v - z) / d
  return (a: number, b: number): Vec2 => [x + a * c + b * s, z + a * s - b * c]
}
export const west = front([1541.8, 1776.9], [1549.3, 1778])
export const bend = front([1549.3, 1778], [1555.8, 1785.5])
export const posts = [
  west(0.88, 4.65),
  west(3.27, 4.65),
  ...[-1.02, 1.1, 3.22, 5.34, 7.46].map((s) => bend(s, 4.65)),
]
export const lamp = bend(8.48, 4.65)
type Solid = NonNullable<PlacePlan['solids']>[number]
function column(id: string, [x, z]: Vec2, h: number): Solid {
  const r = 0.09
  return [
    id,
    [
      [x - r, z - r],
      [x + r, z - r],
      [x + r, z + r],
      [x - r, z + r],
    ],
    h,
  ]
}

// Looking up the Close in October 2024. Black posts stand in front
// of low brickwork with planting behind it. Leave a long opening for
// the skew path to w172152136 and stop before the door of w172152138.
// Estimate wall ends, post count and the position of the grey lamp.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=UHjHzd8R6Oz-Rs9sEut1jQ&heading=342.11&pitch=-6.30&fov=90
export default {
  bounds: [1542, 1770, 1562, 1796],
  walls: [
    ['west', [west(0.32, 5.09), west(3.85, 5.09)], 0.29, 0.56],
    ['court', [bend(-1.35, 5.09), bend(9.02, 5.09)], 0.29, 0.59],
  ],
  solids: [column('lamp', lamp, 5.6), ...posts.map((p, i) => column('post-' + i, p, 0.84))],
  // Environment Agency TL4555, P_10771, 11 December 2019. A broad
  // crown above the western entrance and a weaker 4.38 m return in
  // the recess between the blocks. Fit estimated stems and spreads
  // inside the garden, clear of the entrance and both building lines.
  // https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
  trees: [
    [...west(3.22, 6.29), 5.2, 5.4],
    [...bend(3.24, 5.63), 4.4, 3.35],
  ],
} satisfies PlacePlan
