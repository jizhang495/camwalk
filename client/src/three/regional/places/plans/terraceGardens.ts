import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { gardenRow, guards, merge, type Yard } from '../../yardPlan'

// Back gardens of The Terrace on St Peter's Street, down to the garages of Honey Hill Mews,
// and of 12 to 17 Albion Row, down to Mason's Court. The walls follow w146351829,
// w148701724 and w147984443 and the side gate w1548419069 of OpenStreetMap. Shrubs over a
// metre high, the tree and the shed stand where the Environment Agency survey of
// 11 December 2019 shows them. No photograph shows the gardens, so fences, terraces and
// beds are illustrative.
type Frame = (depth: number, along: number) => Vec2
const frame =
  ([x, z]: Vec2, [c, s]: Vec2): Frame =>
  (depth, along) => [x + along * c + depth * s, z + along * s - depth * c]
/** Metres behind No. 1 The Terrace, then along the row towards Pound Hill. */
export const terrace = frame([-287.9, -807.7], [-0.79, -0.613])
/** Metres behind No. 12, then along the row towards Haymarket Road. */
export const albion = frame([-373.3, -857], [-0.7, 0.714])

/** A row drawn along the axes of the map, set down behind its houses. */
const behind = (at: Frame, row: Yard): Yard => ({
  paving: row.paving?.map((area) => ({ ...area, ring: area.ring.map(([v, u]) => at(v, u)) })),
  edges: row.edges?.map((edge) => ({ ...edge, line: edge.line.map(([v, u]) => at(v, u)) })),
  shrubs: row.shrubs?.map(([v, u, size, tint]) => [...at(v, u), size, tint]),
})
const brick = { kind: 'wall', tint: 'gault:#a8946c', coping: 'gault:#94825f' } as const,
  worn = 'aggregate:#a9a08c'

/** Side way between Nos. 4 and 5, from its gate to the door between the garages. */
export const sideWay: Vec2[] = [terrace(-11.5, 17.7), terrace(12.6, 17.7)]
/** Side way between the houses of Albion Row. */
export const albionWay: Vec2[] = [albion(-12.5, 13.4), albion(9, 13.4)]

export const yard = merge(
  behind(terrace, gardenRow({ parties: [-1.3, 2.3, 7.15, 12.1, 16.7], rears: [0, 0, 0, 0], foot: [12.25, 12.2, 12.4, 12.6], seed: 3 })),
  behind(terrace, gardenRow({ parties: [18.7, 23.45, 28.05], rears: [-0.6, 0], foot: [13, 13.1], skip: [2], seed: 9 })),
  behind(terrace, gardenRow({ parties: [28.2, 33.05], rears: [1], foot: 7, skip: [0, 1], seed: 12 })),
  behind(albion, gardenRow({ parties: [0, 4.35, 8.3, 12.4], rears: [0, 0.2, 0.2], foot: 8.3, seed: 4 })),
  behind(albion, gardenRow({ parties: [14.4, 19.1, 23.2, 27.3], rears: [0.6, 0.7, 0.4], foot: [8.4, 9, 9.7], skip: [3], seed: 17 })),
  {
    paving: [
      { ring: [terrace(-12.3, 16.8), terrace(-12.3, 18.6), terrace(12.9, 18.6), terrace(12.9, 16.8)], finish: worn },
      { ring: [albion(-12.6, 12.5), albion(-12.6, 14.3), albion(9, 14.3), albion(9, 12.5)], finish: worn },
    ],
    edges: [
      { ...brick, line: [terrace(12.3, 7.3), terrace(12.35, -2.4), terrace(18.5, -2.4)], height: 1.7 },
      { ...brick, line: [terrace(3.7, 33.2), terrace(7.1, 33.3), terrace(7.2, 28), terrace(13.1, 28.1)], height: 1.75 },
      { kind: 'board', line: [terrace(-3.6, 28.3), terrace(7.1, 28.05)], height: 1.7, tint: '#86745c' },
      { kind: 'board', line: [terrace(-12.2, 16.78), terrace(-12.2, 18.62)], height: 1.9, tint: '#3c4a40' },
      { kind: 'board', line: [albion(8.3, 0), albion(8.3, 12.4)], height: 1.7, tint: '#7d6c56' },
      { kind: 'board', line: [albion(8.5, 14.4), albion(8.6, 16.3)], height: 1.7, tint: '#8a7558' },
      { ...brick, line: [albion(-2.9, 28.25), albion(10.4, 26.75)], height: 1.5 },
    ],
    sheds: [{ at: terrace(4.6, 20.2), yaw: 2.48, size: [2.1, 1.7, 1.9, 2.5], walls: 'matte:#7a6650', roof: 'matte:#4a4a48' }],
    shrubs: [
      [-302.2, -814.6, 1.5, '#4f7038'],
      [-291.8, -809.8, 1.4, '#5d7f45'],
      [-313.6, -822.4, 1.5, '#6f8a45'],
      [-371.6, -853.6, 1.3, '#5d7f45'],
      [-369.8, -861.6, 1.5, '#4f7038'],
      [-365.6, -864.4, 1.5, '#66803f'],
      [-363.2, -865.6, 1.2, '#5f7f45'],
    ],
  }
)
const { walls, solids } = guards(yard)

export default {
  bounds: [-398, -869, -283, -789],
  trees: [
    [-293, -801, 6.5, 5],
    [-368.2, -863.6, 4.2, 3],
  ],
  walls,
  solids,
} satisfies PlacePlan
