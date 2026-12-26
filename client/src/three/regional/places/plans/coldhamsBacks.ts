import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, type Quad, type Yard } from '../../yardPlan'

// The ground behind Coldham's Lane between An Lac House, Coldhams Place and St Philip's School.
//
// Hedges, trees and stores: places and heights from the Environment Agency 1 m survey flown on
// 11 December 2019. The fence of the school is on OpenStreetMap as way 733521736 (9 September 2020).
// Fences and bins of the drive, the planted bed and the cars before the houses:
// https://www.geograph.org.uk/photo/7101366 (Hugh Venables, 25 August 2021) and
// https://www.geograph.org.uk/photo/7109724 (John Sutton, 2 March 2022).
//
// Estimates: the surfaces of the school grounds, the kind of the school fence and of the garden
// fences, the walls and doors of the stores, and the parking court north-east of the lane.

/** Coldhams Place, 8 to 14: metres from the south-east end along the fronts, then out to the street. */
const [ax, az] = [2569, 339.5],
  [ux, uz] = [-0.7276, -0.686]
export const front = (u: number, v: number): Vec2 => [ax + u * ux - v * uz, az + u * uz + v * ux]
const facing = (u: number, v: number, paint: number) => parked(front(u, v), front(u, 0), paint, 0.92)

/** Wire fence of the school, from the corner by An Lac House to the gate at the footpath. */
export const mesh: Vec2[] = [[2494.5, 307.4], [2534.2, 346.4], [2552.2, 363.7], [2575.6, 384]] // prettier-ignore
export const meshHigh = 1.8

const [blue, green, black] = ['#24468a', '#2f6242', '#26282b']
// Along the brown fence, lids towards the drive.
const bins = [blue, green, blue, blue, green, blue, green, blue, blue, black].map(
  (tint, i): NonNullable<Yard['bins']>[number] => [2580.55 - i * 0.55 + (i % 3) * 0.05, 309.1 + i * 0.61, 2.31 + (i % 4) * 0.05, tint]
)

export const yard: Yard = {
  paving: [
    // Before the school, from the end of its drive
    {
      ring: [[2475.4, 307.4], [2478.2, 304.4], [2488.6, 312.1], [2494.7, 308.4], [2514.9, 328.3], [2533, 346], [2523.8, 343.4], [2514.6, 343.7], [2514.1, 330.2], [2503.2, 330.7], [2503.8, 344.8], [2490, 345.3], [2490.8, 366], [2486.6, 366], [2487.4, 336]],
      finish: 'asphalt:#a29e98',
    },
    // Playground beside the hall
    {
      ring: [[2523.8, 343.4], [2533, 346], [2551.6, 363.9], [2551, 397.5], [2538, 402.8], [2531.9, 399.3], [2531.9, 393.1], [2536.3, 388.3], [2528.9, 381.3], [2524.1, 386.1], [2521.9, 386.1], [2520.6, 353.3], [2524.2, 353.2]],
      finish: 'asphalt:#a7a39d',
    },
    { ring: [[2551.4, 377.5], [2574.6, 383.6], [2575.2, 385.6], [2551.3, 379.4]], finish: 'asphalt:#9b9791' },
    // Coldhams Place has no raised pavement here. The asphalt runs to the blocks before the houses.
    { ring: [front(12.6, 4.5), front(36.8, 4.5), front(36.8, 16.4), front(14, 16.4), front(12.6, 12.4)], finish: 'asphalt:#a5a19b', y: -0.02 },
    { ring: [[2574.4, 325.9], [2577.9, 321.9], [2580.2, 324], [2578.9, 327.7]], finish: 'soil:#5b4c3c' },
  ],
  edges: [
    // Hedge between the drive of the school and An Lac House
    { kind: 'leaves', line: [[2468, 293.2], [2472, 298.1], [2478, 301.2], [2483.5, 304.2], [2488.6, 308.6]], height: 2.1, tint: '#4c6a38', depth: 1.2 },
    // South-east side of An Lac House
    { kind: 'leaves', line: [[2524.6, 296.4], [2519.5, 301.9], [2515.5, 305.2], [2511.6, 309]], height: 2.2, tint: '#557540', depth: 1.2 },
    { kind: 'leaves', line: [[2504.4, 312.6], [2507.6, 316], [2510.6, 321.4]], height: 2.3, tint: '#4f6f3b', depth: 1.3 },
    { kind: 'board', line: [[2547, 288], [2542.5, 292.5], [2532.6, 304.9], [2527.5, 308.6], [2521.4, 315.6]], height: 1.6, tint: '#857762' },
    // Brown boards on the left of the drive and pales on its right, seen from the houses
    { kind: 'board', line: [[2580.4, 307.6], [2572.2, 316.8], [2568, 313.8], [2560.4, 306.2]], height: 1.85, tint: '#8a6a4b' },
    { kind: 'palings', line: [[2597.7, 299.2], [2583.4, 315]], height: 1.25, tint: '#8d8778' },
    { kind: 'leaves', line: [[2528.4, 320.8], [2531.4, 318.4], [2534.4, 315.6]], height: 2, tint: '#58753f', depth: 1.1 },
    { kind: 'leaves', line: [[2549.4, 359.4], [2554.6, 364.4]], height: 2, tint: '#4f6d3a', depth: 0.9 },
    // Ends of the gardens of Vinery Road
    { kind: 'board', line: [[2475, 309.6], [2485.6, 332.8]], height: 1.75, tint: '#7d6c56' },
    { kind: 'board', line: [[2484.2, 343.4], [2476.9, 379]], height: 1.75, tint: '#867559' },
    { kind: 'board', line: [[2474.8, 391.4], [2469.6, 414]], height: 1.75, tint: '#7d6c56' },
  ],
  sheds: [
    // Two stores of the school with flat roofs
    { at: [2482.6, 337.6], yaw: 0, size: [8.4, 6.8, 2.4, 2.4], walls: 'brick:#b58f5c', roof: '#7c8082', door: '#3f5a68' },
    { at: [2482.6, 385.2], yaw: Math.PI / 2, size: [9.4, 8.2, 3.1, 3.1], walls: 'brick:#b58f5c', roof: '#7c8082', door: '#3f5a68' },
    // Garden sheds
    { at: [2478, 357.9], yaw: -1.34, size: [4.4, 4.2, 2.1, 2.7], walls: 'matte:#7c6a52', roof: 'slate:#73706c' },
    { at: [2475.2, 363.6], yaw: -1.34, size: [4.6, 6.4, 2.1, 2.7], walls: 'matte:#6f6351', roof: 'slate:#73706c' },
  ],
  shrubs: [
    [2575.9, 325.6, 0.75, '#a9a75c'],
    [2577.3, 323.6, 0.85, '#7f9061'],
    [2578.7, 324.6, 0.7, '#a9a75c'],
    [2578.3, 326.6, 0.75, '#8c9a55'],
    [2525, 325.6, 1.6, '#5d7f45'],
    [2562.2, 311.2, 0.8, '#6f8a45'],
    [2565.6, 314.6, 0.7, '#7f9061'],
    [2470.4, 296.8, 0.9, '#5d7f45'],
  ],
  cars: [facing(3.3, 2.65, 6), facing(6.1, 2.65, 3), facing(11.3, 2.65, 6)],
  bins,
}

const ends: [string, Quad, number][] = []
/** Tall trees of the school and its neighbours, from their tops in the survey. */
const trees: NonNullable<PlacePlan['trees']> = [
  [2479.4, 310.8, 13.5, 6],
  [2485.6, 317.6, 16.2, 6.4],
  [2489.6, 326.4, 12.4, 6.6],
  [2512.9, 312.6, 6.1, 3.6],
  [2516.4, 324.4, 9.1, 7.6],
  [2530.3, 290, 6.3, 3.4],
  [2545, 299.8, 5.6, 3.4],
  [2538.1, 313.2, 15.4, 4.6],
  [2531.2, 339.8, 17.4, 5],
  [2537.6, 351.8, 17.4, 6.4],
  [2546.6, 351.4, 6.2, 4.4],
  [2517.6, 337.6, 7.1, 2.6],
  [2577.2, 325.2, 4.2, 1.8],
  [2486.2, 372.8, 11.4, 4.2],
  [2485.5, 354.6, 9.6, 3],
  [2471.6, 412.4, 16.8, 6],
  [2477.8, 410.6, 16, 4],
  [2487, 416, 16, 3.8],
  [2495.6, 415.8, 16.4, 3.8],
  [2501.4, 416, 13.4, 2.8],
  [2520.8, 418.4, 8.2, 3.8],
  [2541, 419.2, 7.8, 3.8],
  [2550.4, 418.4, 9, 2.8],
  [2558.6, 416.6, 13.2, 6],
]

const { walls, solids } = guards(yard)
// The loose hedges are broader at their ends than their line is long.
for (const [name, line] of walls)
  if (name.startsWith('leaves'))
    for (const [i, j] of [[0, 1], [line.length - 1, line.length - 2]]) {
      const [[x, z], [p, q]] = [line[i], line[j]],
        d = Math.hypot(x - p, z - q)
      ends.push([name + (i ? '-end' : '-start'), plot([x + (0.35 * (x - p)) / d, z + (0.35 * (z - q)) / d], Math.atan2(x - p, z - q), 1.5, 0.8), 2])
    }
export default {
  bounds: [2466, 287, 2599, 415],
  ways: ['w856816085'],
  unraised: ['w856816085'],
  trees,
  walls: [...walls, ['mesh', mesh, 0.08, meshHigh]],
  solids: [...solids, ...ends, ['bed', plot([2577.6, 325], 0.75, 2.6, 2.4) as Quad, 0.5]],
} satisfies PlacePlan
