import type { Vec2 } from '../../../../geo'
import { boxAt, solids, type Thing } from '../../laidStreet'
import { backOf, homeAt } from '../../lowerParkPlan'
import { behind, onWall, stretches } from '../../parkTerracePlan'
import type { PlacePlan } from '../../places'
import { yawOf } from '../../../roadPlan'

// The shared garden between the backs of Lower Park Street and Park Street, and the tall trees of
// Jesus College behind it. Seen over the wall in https://www.geograph.org.uk/photo/744253 (22 March 2008),
// trees, fence, table and kettle barbecue, and from the lawn in /photo/4420663 (9 April 2015), bicycles
// at the back doors, daffodils and a clipped evergreen. Trees and shrubs stand where the Environment
// Agency 1 m height survey of 2022 shows them, moved 1.5 m west to fit the outlines here.
// Crowns are estimates, because the survey was flown without leaves.

type Solid = NonNullable<PlacePlan['solids']>[number]

const rear = (no: number, u: number, out: number) => {
  const { i, back } = homeAt(no),
    wall = backOf(i)
  return { at: wall.at(back.from + u, out), yaw: wall.yaw }
}
/** Bicycles against the back walls, between a window and the next door. */
export const bikes: Thing[] = [
  [21, 3.3],
  [28, 3.2],
  [36, 2.95],
  [40, 3.2],
  [41, 3.25],
].map(([no, u], i) => ({ ...rear(no, u, 0.36), yaw: rear(no, u, 0).yaw + (i % 2) * Math.PI, kind: i * 3 + 1 }))
/** Second row in front of one of them. */
bikes.push({ ...rear(40, 3.45, 0.74), kind: 8 })
export const table = rear(24, 1.2, 4.1)
export const barbecue = rear(21, 0.6, 2.15).at
export const pots: Vec2[] = [rear(25, 3.1, 0.32).at, rear(36, 1.05, 0.5).at, rear(41, 0.62, 0.42).at]
/** Daffodils in the grass. */
export const flowers: Vec2[] = [
  rear(33, 1, 5.2).at,
  rear(33, 2.6, 5.7).at,
  rear(34, 0.6, 5.4).at,
  rear(38, 1.4, 4.6).at,
  rear(40, 2, 6.2).at,
]
export const shrubs: [x: number, z: number, size: number, tint: string][] = [
  [179.4, -623.4, 3.2, '#3d5631'],
  [179.2, -626.4, 2.3, '#4d6a3a'],
  [200.6, -624.3, 2.7, '#5a7a42'],
  [155.6, -619.2, 1.5, '#7d6a4c'],
  [196.2, -600.6, 2.4, '#4d6a3a'],
  // Clipped into a dome
  [242.6, -665.4, 3.1, '#6b8545'],
]

/** Post of a cycle route sign at the back of the pavement of Park Street, before the hedge of 12. */
const hedged = stretches.find((s) => s.hedge)!,
  post = (hedged.from + hedged.to) / 2 + 0.5
export const sign = {
  at: behind([onWall(post - 0.4), onWall(post), onWall(post + 0.4)], -0.42)[1],
  yaw: yawOf(onWall(post - 0.4), onWall(post + 0.4)),
}

export default {
  bounds: [145, -668, 246, -575],
  trees: [
    [183.2, -599.4, 11, 8],
    [196.6, -593, 16, 9.5],
    [196.7, -613.2, 9.5, 7],
    [181.7, -616.8, 9.8, 6.5],
    [190.4, -608.8, 7.9, 5],
    [204.8, -625, 7.7, 5.5],
    [220.7, -625.4, 15.5, 9],
    [245.4, -632.4, 17.6, 10],
    [237.9, -635.3, 9.2, 5.5],
    [251, -626.6, 14.3, 8],
    [253.6, -666.2, 12.9, 7.5],
    [254.8, -681.8, 20, 11],
    [260.4, -697.4, 13.2, 9],
  ],
  solids: [
    ...solids.bikes(bikes),
    ['table', boxAt(table.at, table.yaw, 1.8, 1.5), 0.75] as Solid,
    ['barbecue', boxAt(barbecue, 0, 0.55, 0.55), 0.95] as Solid,
    ...shrubs.map(
      ([x, z, size], i): Solid => ['shrub-' + i, boxAt([x, z], 0, size * 0.78, size * 0.78), size * 0.9]
    ),
    ['sign', boxAt(sign.at, 0, 0.12, 0.12), 2.8] as Solid,
  ],
} satisfies PlacePlan
