import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plotWest, seymour, west } from '../../seymourLine'
import { guards, offset, parked, plot, post, type Yard } from '../../yardPlan'

// The ground of Janes Court: block paving from wall to wall, lawns with young birches, planting
// strips and the parking bays towards Seymour Street. ../janesCourt.ts draws it and names the
// photographs. The buildings have models of their own or are rows of streets/w3959621.ts.
//
// Measured: the three lawns inside the court are mapped. The low store between them, the hedge behind the
// back gardens and the trees over 6 m are in the 1 m height survey of 11 December 2019.
// Estimated from photographs, to a metre or so: the bays, beds, birches, lamps and posts. Estimated by
// type: the gardens of 23 and 25 and what the store is made of.

/** From the corner by 14 to Seymour Street, metres along the court and to its south side. */
const leg: Vec2[] = [
  [2537, 686.5],
  [2573.7, 693.7],
]
const south = (s: number, r: number) => offset(leg, s, r)

/** The row from 12 at its south end to 4: metres along each front from its left end, then out from it. */
const row: Vec2[] = [
  [2533.2, 676],
  [2533.8, 668.1],
  [2534.3, 660.2],
  [2534.9, 652.2],
  [2535.5, 644.3],
  [2536, 636.4],
]
const homes = row.slice(1).map((_, i) => (u: number, v: number) => offset([row[i], row[i + 1]], u, v))
/** Way to each door, and the strip of shrubs under and beside its metal box. */
const doorways = homes.map((at) => [at(0.1, 0), at(2.35, 0), at(2.35, 1.8), at(0.1, 1.8)])
const strips = homes.map((at) => [at(2.35, 0), at(7.85, 0), at(7.85, 1.4), at(2.35, 1.4)])

/** Grey blocks between the two joints with the tarmac. */
export const blocks: Vec2[][] = [
  [
    [2535.9, 624.8],
    [2543.2, 624.2],
    [2544.4, 634.7],
    [2547, 635.8],
    [2550.4, 635.3],
    [2552.2, 636.7],
    [2551.7, 646],
    [2541.5, 646.3],
    [2540.5, 662.7],
    [2541.5, 666],
    [2539.6, 681.1],
    [2539.2, 683.9],
    south(11, -4.4),
    south(17, -4.4),
    south(17, 2.8),
    south(6.1, 2.8),
    south(5.9, 11.2),
    south(2.1, 11.4),
    south(2, 2.8),
    [2535, 689.4],
    [2533.7, 689.8],
    [2526.4, 687.8],
    [2523.5, 687],
    [2524.2, 684],
    [2532.7, 684.4],
    [2534, 684.4],
    [2534.6, 679.5],
    [2527, 679],
    [2527.3, 675.7],
    [2535.1, 676.2],
    [2536.1, 660],
    [2537.2, 641],
    [2537.2, 636.4],
    [2530.2, 635.8],
    [2530.4, 632.1],
    [2537.1, 632.4],
    [2537.2, 628],
  ],
  ...doorways,
  // Entrances between the towers of 22 and 24 and beside 24.
  [south(17, 2.8), south(17, 4.5), south(13.9, 11), south(10.3, 11.2), south(10.6, 2.8)],
]
/** The mouths at both ends. The southern one runs on to the first car on its north side. */
export const mouths: Vec2[][] = [
  [
    [2534.2, 616.2],
    [2540.9, 614.9],
    [2542.4, 616.2],
    [2543.2, 624.2],
    [2535.9, 624.8],
    [2535.4, 618.2],
  ],
  [south(17, -4.4), south(23.6, -4.4), south(25.4, -2.9), south(34.2, -3.4), south(34.2, 3.6), south(17, 2.8)],
]
/** Paved bays across the lawns of Seymour Street, and paths to the doors. */
export const bays: Vec2[][] = [
  // Two cars before the south flats, the drives of 23 and 25, one car before the lower wing.
  plotWest(17.6, 24.6, 4.5, 9.2),
  plotWest(-1.3, 9.6, 4.5, 10.3),
  [
    [2581.6, 635.6],
    [2580.5, 642.5],
    [2574.9, 641.6],
    [2576.1, 634.7],
  ],
  // One car and the way to the stair of the north flats.
  [
    [2557.1, 616.5],
    [2560.6, 615.9],
    [2561.6, 622],
    [2558.1, 622.7],
  ],
  [
    [2552.7, 617.2],
    [2554.5, 616.9],
    [2555.8, 623.4],
    [2554, 623.8],
  ],
]
/** Slab paths behind the lawns. */
export const paths: Vec2[][] = [
  [
    [2549.4, 646.3],
    [2551.4, 646.3],
    [2550.9, 658.6],
    [2550.3, 662],
    [2549.4, 666.8],
    [2547.2, 666.5],
    [2547.2, 663.1],
    [2548.3, 658.6],
  ],
  // To the doors of 24 and of the south flats.
  [south(19.2, 2.8), south(21.4, 2.8), south(21.3, 11.4), south(18.4, 11.3)],
  [[2560.6, 685.8], [2562.6, 686.1], south(25.3, -3), south(23.6, -3)],
]
export const lawns: Vec2[][] = [
  [
    [2547, 663],
    [2549.2, 647.1],
    [2541.7, 646.4],
    [2540.7, 662.6],
  ],
  [
    [2563.3, 646.9],
    [2564.4, 634.7],
    [2552.4, 636.7],
    [2551.9, 645.7],
  ],
  [
    [2557.1, 672.4],
    [2558.5, 662.9],
    [2551.4, 661.8],
    [2550, 671.3],
  ],
]
/** Dark planted soil along the walls. */
export const beds: Vec2[][] = [
  ...strips,
  // West wall of the north flats, behind a rail.
  [
    [2543.2, 624.2],
    [2544.3, 625.9],
    [2545.4, 634.4],
    [2544.4, 634.6],
  ],
  // North gable of 27, and its south gable below the balcony.
  [
    [2541.7, 663.6],
    [2549.3, 664.4],
    [2549.4, 666.8],
    [2541.6, 665.8],
  ],
  [
    [2539.4, 683.7],
    [2539.8, 681.2],
    [2547.5, 682.2],
    [2557.2, 685.1],
    south(20, -4.5),
    south(17, -4.5),
    south(11, -4.5),
  ],
  // Before 20 and 22.
  [[2534, 689.6], [2535.3, 689.2], south(1.9, 2.8), [2538.1, 690.9]],
  [south(6.2, 2.8), south(10.5, 2.8), [2546.4, 692.7], [2542.3, 691.6]],
  [south(14.1, 2.8), south(18.9, 2.8), [2554.4, 694.6], [2550.1, 693.4]],
]

const greens = ['#5a6e3c', '#77824f', '#4c6237', '#8a7f58', '#66763f']
/** Low shrubs: position, size and shade. Berries stand along the north flats. */
export const shrubs: [x: number, z: number, size: number, tint: string][] = [
  // They stand before the foot of the metal boxes of 4 to 12.
  ...homes.flatMap((at, i) =>
    [3.75, 4.55, 5.35, 6.4, 7.3].map((u, j): [number, number, number, string] => [
      ...at(u, j < 3 ? 0.92 : 0.6 + 0.15 * (i % 3)),
      j < 3 ? 0.72 : 0.62,
      greens[(i * 2 + j) % 5],
    ])
  ),
  [2543.9, 626.3, 0.85, '#5f6f3c'],
  [2544.1, 627.7, 0.95, '#7c5a3c'],
  [2544.4, 629.2, 0.8, '#586c3a'],
  [2544.5, 630.7, 1, '#6d7a45'],
  [2544.8, 632.2, 0.85, '#84573f'],
  [2544.9, 633.6, 0.8, '#4f6838'],
  [2542.6, 664.7, 0.8, '#4c6237'],
  [2544.3, 664.8, 0.95, '#566b3b'],
  [2546, 665.2, 0.9, '#4c6237'],
  [2547.8, 665.5, 1, '#64763f'],
  [2540.7, 682.9, 0.95, '#55683a'],
  [2542.4, 683.2, 0.8, '#6b7b49'],
  [2544.2, 683.7, 0.95, '#4c6237'],
  [2546.2, 684.1, 0.85, '#5f7140'],
  [2548.9, 684.8, 0.7, '#77824f'],
  [2551.4, 685.4, 0.75, '#5a6e3c'],
  [2535.6, 689.9, 0.7, '#6d7a45'],
  [2537.2, 690.2, 0.65, '#586c3a'],
  [2543.5, 691.2, 0.7, '#5f7140'],
  [2545.4, 691.7, 0.6, '#7b8551'],
  [2551.6, 692.9, 0.7, '#566b3b'],
  [2553.6, 693.3, 0.75, '#6d7a45'],
  // Beside the big hedge at the corner of 24.
  [2558.6, 698.3, 2, '#465c34'],
  [2560.5, 698.7, 1.8, '#3f5531'],
  [2562.1, 699.3, 1.5, '#51663a'],
  // Along the store wall of the south flats and beside the corner tower.
  [...west(11.4, 9.3), 0.8, '#4a5f36'],
  [...west(12.8, 9.2), 0.75, '#53683a'],
  [...west(14.4, 9.3), 0.85, '#465b33'],
  [...west(16.2, 9.1), 0.8, '#5a6d3e'],
  [2576.6, 619.6, 0.9, '#4a5f36'],
  [2577.2, 621.6, 0.8, '#5f7140'],
  [2577.5, 623.7, 0.95, '#53683a'],
]

/** Birches on the lawns, with their height and crown. */
export const birches: [x: number, z: number, height: number, crown: number][] = [
  [2542, 661.2, 6.8, 3],
  [2545.4, 661.6, 7.4, 3.2],
  [2547.4, 659.8, 6.2, 2.8],
  [2543, 648.3, 6.4, 2.8],
  [2574.2, 662.5, 8.6, 3.6],
  [2579.6, 645.8, 7.8, 3.4],
  [2580.6, 632.2, 7.2, 3.2],
  [2581, 624.6, 6.6, 3],
  [2546.3, 619.9, 5.6, 2.4],
  [2564.6, 615.9, 5.8, 2.6],
  [2570.6, 673.5, 5.2, 2.4],
]
/** Young trees in an iron guard: the two on the north lawn and the one beside the bay. */
export const guarded = [birches[8], birches[9], birches[10]]

/** Lamp columns and the point over which each head reaches. */
export const lamps: [at: Vec2, over: Vec2][] = [
  [
    [2543, 623],
    [2540, 623.3],
  ],
  [
    [2541.3, 664.6],
    [2538.6, 664.4],
  ],
  [south(22.2, -5), south(22.2, -1)],
]
/** Low black rail before the bed at the north mouth. */
export const lowRail: Vec2[] = [
  [2543.1, 624.3],
  [2543.25, 625.6],
  [2544.35, 634.5],
]
/** Two warning triangles on one post at the back of the pavement. */
export const warning = west(10.3, 4.75)
/** Double yellow lines, in metres along Seymour Street from its first point here. */
export const lines: [from: number, to: number, side: -1 | 1][] = [
  [0, 21.5, 1],
  [30, 152, 1],
  [0, 16, -1],
]
export { seymour }

export const yard: Yard = {
  edges: [
    // Between the back gardens of 4 to 12, up to the hedge.
    ...(
      [
        [2524.2, 635.7, 2514.9, 634.9],
        [2523.6, 643.5, 2514.3, 642.8],
        [2523, 651.4, 2513.9, 650.8],
        [2522.4, 659.3, 2513.5, 658.7],
        [2521.9, 667.3, 2513.1, 666.7],
        [2521.3, 675.3, 2512.7, 674.7],
        [2520.8, 683.2, 2512.4, 682],
      ] as const
    ).map(([x, z, X, Z]) => ({
      kind: 'board' as const,
      line: [
        [x, z],
        [X, Z],
      ] as Vec2[],
      height: 1.8,
      tint: '#94805f',
    })),
    // Round the back gardens of 23 and 25.
    {
      kind: 'board',
      line: [
        [2563.8, 647.35],
        [2557, 646.2],
        [2555.9, 652.4],
        [2554.8, 658.65],
        [2561.6, 659.75],
      ],
      height: 1.8,
      tint: '#9a8059',
    },
    {
      kind: 'board',
      line: [
        [2562.7, 653.6],
        [2556, 652.4],
      ],
      height: 1.8,
      tint: '#9a8059',
    },
    // Behind the back gardens of 16 to 24.
    {
      kind: 'leaves',
      line: [
        [2516.6, 701.6],
        [2530, 705.2],
        [2543, 709.2],
        [2557.5, 714.4],
      ],
      height: 2,
      depth: 1.3,
      tint: '#4d6338',
    },
    ...(
      [
        [
          [2530.8, 701.4],
          [2529.9, 704.8],
        ],
        [
          [2539.1, 703.6],
          [2537.9, 707.2],
        ],
        [
          [2546.8, 705.7],
          [2545.6, 709.6],
        ],
        [
          [2554.5, 707.7],
          [2553, 712.4],
        ],
        [
          [2519, 695.4],
          [2517, 701.3],
        ],
      ] as [Vec2, Vec2][]
    ).map((line) => ({ kind: 'board' as const, line, height: 1.8, tint: '#94805f' })),
    // Tall hedge between the back gardens and the service road of the hospital site.
    {
      kind: 'hedge',
      line: [
        [2514.9, 629.5],
        [2514, 640],
        [2512.4, 670],
        [2510.9, 700.5],
      ],
      height: 2.3,
      depth: 1.2,
      tint: '#4a6137',
    },
  ],
  cars: [
    parked([2546.6, 638.2], [2553, 637.8], 0),
    parked([2546.4, 641], [2553, 640.8], 4, 0.96),
    parked([2546.2, 644], [2540, 643.8], 2),
    parked(south(14.4, -3.35), south(30, -3.35), 5, 0.92),
    parked(west(19.4, 7), west(19.4, 20), 5),
    parked(west(22.5, 6.9), west(22.5, 20), 1, 0.94),
    parked(west(5.4, 7.1), west(5.4, 20), 3, 0.96),
    parked([2578.8, 638.7], [2570, 637.3], 5),
    parked([2559.2, 618.9], [2558, 610], 0, 0.94),
  ],
  bins: [
    [2535.8, 648.4, 1.63, '#2b2d2f'],
    [2535.6, 652.8, 1.63, '#2b2d2f'],
    [2535.2, 664.2, 1.63, '#33502f'],
  ],
}
/** Low flat store for cycles and bins, with slatted walls. */
export const store = { at: [2552.95, 652.7] as Vec2, yaw: 0.06, wide: 2.7, long: 8.6, high: 2.45 }

const behind = guards(yard)
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [2509, 612, 2586, 717],
  ways: ['w245288028'],
  unraised: ['w245288028'],
  trees: [
    ...birches.map(
      ([x, z, height, crown]) => [x, z, height, crown, 'Betula'] as [number, number, number, number, string]
    ),
    // The pair of tall trees south of the court.
    [2563.4, 695.9, 17.5, 10.5],
    [2560.6, 702.2, 18, 11],
    [2563.6, 708.6, 8.5, 5],
    // Beside the service road behind the hedge.
    [2508.4, 706.6, 12.5, 8.5],
    [2508.6, 660.6, 8.6, 5],
    [2507.4, 689.2, 8, 4],
  ],
  walls: [['low-rail', lowRail, 0.07, 0.8], ...behind.walls],
  solids: [
    ...behind.solids,
    ['store', plot(store.at, store.yaw, store.wide, store.long), store.high],
    ['warning', post(warning, 0.12), 3],
    ...lamps.map(([at], i): Solid => ['lamp-' + i, post(at, 0.18), 5]),
    ...shrubs
      .filter(([, , size]) => size > 0.6)
      .map(([x, z, size], i): Solid => ['shrub-' + i, post([x, z], size * 0.7), size]),
  ],
} satisfies PlacePlan
