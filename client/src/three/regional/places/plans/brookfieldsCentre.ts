import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { seymour, west } from '../../seymourLine'
import { guards, parallel, plot, type Yard } from '../../yardPlan'

// The ground of Brookfields Health Centre: car park, front, hedges, the row of limes along Seymour
// Street and the entrance board. ../brookfieldsCentre.ts draws it and names the photographs.
//
// Measured: the tall hedge at the car park, the big tree south of the building and the size of the car park
// (the lanes are mapped) are in the 1 m height survey of 11 December 2019. Estimated: the places of the
// limes along the row, all cars, the lines between the bays and the narrow sign.

const origin: Vec2 = [2520, 713.2]
/** Metres along the northern lane of the car park and towards the building. */
export const park = (u: number, v: number): Vec2 => [
  origin[0] + 0.97 * u - 0.244 * v,
  origin[1] + 0.244 * u + 0.97 * v,
]
const yaw = -Math.atan2(0.244, 0.97)
export const tarmac: Vec2[][] = [
  [park(-2.2, -6.4), park(36, -6.4), park(36, 14.8), park(23.2, 14.8), park(-2.2, 14.8)],
  // Turning place and the way in.
  [
    [2538.7, 733.6],
    [2535.2, 746.7],
    [2552.1, 751],
    [2556.2, 752.1],
    [2557.4, 746.6],
    [2549.6, 744.7],
    [2546.2, 742.7],
    [2544.4, 739.6],
    [2544.6, 735],
  ],
]
/** Paved strip under the windows, from the north pavilion to the corner at the road. */
export const front: Vec2[] = [
  [2536.7, 734.8],
  [2533.2, 748],
  [2551.6, 752.7],
  [2552.1, 750.9],
  [2535.3, 746.6],
  [2538.6, 734.4],
]
export const kerbs: Vec2[][] = [
  [
    [2538.6, 734.4],
    [2535.3, 746.6],
    [2552.1, 750.9],
  ],
  [
    [2557.2, 746.5],
    [2549.6, 744.7],
    [2546.2, 742.7],
    [2544.4, 739.6],
    [2544.6, 735],
  ],
]
/** Ends of the lines between two bays, in the frame of the car park. */
export const lines: [a: Vec2, b: Vec2][] = [
  ...Array.from({ length: 13 }, (_, i): [Vec2, Vec2] => [park(2 + i * 2.45, 1.9), park(2 + i * 2.45, 10.7)]),
  ...Array.from({ length: 14 }, (_, i): [Vec2, Vec2] => [
    park(0.4 + i * 2.45, -6.2),
    park(0.4 + i * 2.45, -1.9),
  ]),
  [park(2, 6.3), park(31.4, 6.3)],
]

const round = ([x, z]: Vec2): Vec2 => [Math.round(x * 10) / 10, Math.round(z * 10) / 10]
/** Limes, seven on the grass strip between hedge and building or car park. */
export const limes = [
  [67.5, 11.4],
  [75.2, 12.6],
  [83.2, 12.2],
  [91, 11],
  [109.6, 12.4],
  [118.4, 13],
  [127.6, 12],
  [136.4, 11.2],
].map(([s, height]) => ({ at: round(west(s, 6.6)), height }))

/** Board with the name of the practice, seen in 2017, and a narrow sign beyond the way in, seen in 2024. */
export const board = { at: [2554.4, 742.2] as Vec2, yaw: 0.72, wide: 1.9 }
export const totem = { at: round(west(105.2, 5.9)), yaw: 0.72 }
/** Yellow bin for grit at the wall. */
export const grit = { at: [2549.6, 751.3] as Vec2, yaw: -0.25 }

const car = (u: number, v: number, turn: number, paint: number, scale = 1) => ({
  at: park(u, v),
  yaw: yaw + turn * Math.PI,
  paint,
  scale,
})
export const yard: Yard = {
  edges: [
    {
      kind: 'hedge',
      line: [...parallel(seymour.slice(9), 64, 96.6, 5.2), [2549.8, 743.1]],
      height: 0.95,
      depth: 0.95,
      tint: '#5f6d3c',
    },
    { kind: 'hedge', line: parallel(seymour.slice(9), 104, 139, 5.2), height: 1, depth: 0.95, tint: '#64683b' },
    {
      kind: 'hedge',
      line: [...parallel(seymour.slice(9), 64, 91.5, 8.7), [2547.6, 738.6]],
      height: 2.6,
      depth: 1.4,
      tint: '#465d36',
    },
  ],
  cars: [
    car(3.2, 4.1, 0, 1, 0.95),
    car(8.1, 4, 0, 5),
    car(13, 4.2, 1, 0, 0.94),
    car(15.5, 4.1, 0, 2),
    car(22.8, 4, 0, 3, 0.96),
    car(27.7, 4.1, 1, 4),
    car(5.7, 8.6, 1, 0),
    car(10.6, 8.5, 1, 4, 0.95),
    car(17.9, 8.6, 0, 5),
    car(25.3, 8.5, 1, 1),
    car(4, -4.1, 1, 3),
    car(11.4, -4, 1, 1, 0.94),
    car(18.8, -4.1, 0, 5, 0.97),
    car(28.6, -4, 1, 2),
  ],
}

const behind = guards(yard)
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [2513, 705, 2566, 786],
  trees: [
    ...limes.map(({ at: [x, z], height }): [number, number, number, number, string] => [
      x,
      z,
      height,
      height * 0.6,
      'Tilia',
    ]),
    // Between the building and Ashtead Court, dense in the survey.
    [2534.4, 796.6, 13, 8.5],
    [2560.2, 805, 8.5, 5],
    [2514.6, 763.8, 5, 3.4],
    // Birches on the far side of the street, seen in October 2024.
    [2576.6, 752.4, 11.5, 6.4, 'Betula'],
    [2574.2, 775.8, 12.5, 7, 'Betula'],
    [2562, 772.6, 7.6, 4.2, 'Betula'],
  ],
  walls: behind.walls,
  solids: [
    ...behind.solids,
    ['board', plot(board.at, board.yaw, board.wide, 0.16), 2.4],
    ['totem', plot(totem.at, totem.yaw, 0.5, 0.14), 2.1],
    ['grit', plot(grit.at, grit.yaw, 1.15, 0.8), 0.9],
  ] satisfies Solid[],
} satisfies PlacePlan
