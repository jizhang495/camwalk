import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// The garden of Brook House, the ground west of it and the trees of the green at Wycliffe Road.
// ../brookHouse.ts draws it and names the photographs.
//
// The fence, the name board and the gazebo were placed with the camera of the photograph of 8 February
// 2026, good to a metre or so. The low block west of the drive, the hedge behind it and the trees over 5 m
// are in the 1 m height survey of 11 December 2019. Estimated: the fence away from the road, both gates,
// what the low block is and its cars.

/** Close boards 1.6 m high: along the road to the drive, and from there round the corner to the path. */
export const fence: Vec2[][] = [
  [
    [2535.6, 609.2],
    [2549, 606.9],
    [2563, 604.3],
    [2568.4, 602.6],
    [2573.2, 601.1],
    [2574.8, 601.1],
  ],
  [
    [2578.4, 603.6],
    [2579.4, 605.2],
    [2582.2, 607],
    [2586.6, 608.4],
    [2590, 603.4],
    [2591.2, 599.8],
    [2591.4, 578],
    [2590.7, 561.2],
  ],
]
/** Two leaves of the same boards, open. In February 2026 boards closed this drive. The map keeps it, so it stays free. */
export const gates: Vec2[][] = [
  [
    [2574.8, 601.1],
    [2574.4, 599.4],
  ],
  [
    [2578.4, 603.6],
    [2578.8, 601.9],
  ],
]
export const sign = { at: [2566.3, 604.2] as Vec2, yaw: 0.27 }
export const gazebo = { at: [2579.2, 581.6] as Vec2, yaw: 0.17, wide: 3 }
/** White benches and tables of the garden. */
export const seats: { at: Vec2; yaw: number }[] = [
  { at: [2583.4, 583.4], yaw: -0.5 },
  { at: [2566.4, 590.6], yaw: 2.6 },
]
/** Tarmac before the low block. */
export const apron: Vec2[] = [
  [2529.3, 582.2],
  [2529.3, 596.2],
  [2532.8, 596.2],
  [2536.8, 595.2],
  [2538.2, 594.6],
  [2537, 587.2],
  [2536.6, 582.2],
]
const garages = [584.2, 587.2, 590.2, 593.2]
export const yard: Yard = {
  edges: [
    {
      kind: 'hedge',
      line: [
        [2521.6, 540],
        [2523.4, 566],
        [2522.8, 581.4],
      ],
      height: 2,
      depth: 1,
      tint: '#4c6439',
    },
    {
      kind: 'leaves',
      line: [
        [2519.2, 598.6],
        [2520.2, 606.4],
        [2526.6, 607.2],
      ],
      height: 2.6,
      depth: 1.8,
      tint: '#435a34',
    },
    // Boundary to the gardens of Wycliffe Road.
    {
      kind: 'board',
      line: [
        [2538.6, 542.4],
        [2556, 540.6],
        [2568.4, 545.4],
      ],
      height: 1.8,
      tint: '#857258',
    },
  ],
  sheds: garages.map((z) => ({
    at: [2526.6, z] as Vec2,
    yaw: Math.PI / 2,
    size: [2.98, 5.2, 2.4, 2.4] as [number, number, number, number],
    walls: 'brick:#a07b5e',
    roof: '#6b6a66',
    door: '#d9d9d2',
  })),
  shrubs: [
    [2562.4, 593.2, 1.7, '#4c6439'],
    [2564.6, 600.6, 1.1, '#5f7140'],
    [2568.8, 598.6, 1.3, '#6b7b49'],
    [2571.4, 597.2, 1, '#4f6838'],
    [2583.4, 603.4, 1.5, '#3f5531'],
    [2585.8, 604.8, 1.7, '#465c34'],
    [2541.4, 604.6, 1.5, '#48603a'],
    [2545.6, 604.2, 1.2, '#5f7140'],
    [2551.2, 603, 1.3, '#55683a'],
    [2587.6, 588.4, 1.4, '#55683a'],
    [2588.2, 582.6, 1.6, '#48603a'],
    [2588, 576.2, 1.5, '#5f7140'],
  ],
  cars: [parked([2533.8, 589.4], [2533.4, 580], 2), parked([2536, 583.6], [2536.3, 570], 4, 0.94)],
}

const behind = guards(yard)
/** Rails of the gazebo on all sides but the one to the house. */
const rails = (() => {
  const [c, s] = [Math.cos(gazebo.yaw), Math.sin(gazebo.yaw)],
    r = gazebo.wide / 2 - 0.1
  const at = (u: number, v: number): Vec2 => [
    gazebo.at[0] + r * (u * c + v * s),
    gazebo.at[1] + r * (v * c - u * s),
  ]
  return [[at(-1, -1), at(-1, 1), at(1, 1), at(1, -1)]]
})()
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [2517, 539, 2592, 610],
  trees: [
    // Bare trees over the fence and on the lawn, and the conifers at the west end.
    [2560.8, 601.2, 9.5, 6.5, 'Acer'],
    [2584.6, 600.4, 15.5, 10.5],
    [2538.6, 605.6, 9, 4, 'Taxus'],
    [2536.6, 603.4, 7.5, 3.4, 'Taxus'],
    [2569.6, 594.4, 4.6, 3.2, 'Prunus'],
    [2520.4, 602.2, 8, 4.6],
    [2588.6, 568.4, 7, 4],
    [2588.9, 592.8, 7.5, 4.4],
    // Along the path to Wycliffe Road.
    [2575.4, 552, 9, 5.5],
    [2582.6, 555, 8.5, 5],
    [2578.6, 559.4, 6.5, 4.4],
    [2559.6, 545.2, 7, 5],
    [2565.4, 549, 6.6, 4.6],
    // Green of Wycliffe Road. The white birch stands in every view of it.
    [2582.2, 500.2, 9, 8, 'Betula'],
    [2563, 480.4, 7.4, 5],
    [2554.6, 480.6, 6.2, 4],
    [2565.6, 490.2, 6.4, 4.4],
    [2562.4, 498.6, 5.4, 3.6],
    // Behind the houses on the south side of Seymour Street.
    [2432.4, 618.6, 8.8, 5],
    [2438.4, 624.4, 7.4, 5],
    [2446.4, 627.4, 7, 5.6],
    [2455, 629, 8, 5.5],
    [2474.6, 632.4, 7.2, 5.6],
    [2484.6, 633.6, 5.6, 4],
  ],
  walls: [
    ...fence.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['fence-' + i, line, 0.12, 1.6]),
    ...gates.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['gate-' + i, line, 0.1, 1.6]),
    ...rails.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rail-' + i, line, 0.08, 0.95]),
    ...behind.walls,
  ],
  solids: [
    ...behind.solids,
    ...[-1, 1].flatMap((u) =>
      [-1, 1].map((v): Solid => {
        const [c, s] = [Math.cos(gazebo.yaw), Math.sin(gazebo.yaw)],
          r = gazebo.wide / 2 - 0.1
        const [x, z] = gazebo.at
        return [`gazebo-${u}-${v}`, post([x + r * (u * c + v * s), z + r * (v * c - u * s)], 0.14), 2.3]
      })
    ),
    // Shrubs above the chest, or people would walk through their leaves.
    ...yard.shrubs!.flatMap(([x, z, size], i): Solid[] =>
      size > 1.25 ? [['shrub-' + i, post([x, z], size * 1.1), 1.2]] : []
    ),
    ...seats.map(({ at, yaw }, i): Solid => ['seat-' + i, plot(at, yaw, 1.6, 0.56), 0.45]),
  ],
} satisfies PlacePlan
