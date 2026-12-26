import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The court of the university buildings between New Street and Young Street: lawn with a brick
// seat round it, railings to Young Street, nine tall lights and cycle stands. ../youngCampus.ts
// draws them and names the pictures. The buildings are in blocks/, with their walls in
// ../../youngCampusPlan.ts.
const [ox, oz] = [1398.7, -300.2],
  [c, s] = [0.9527, -0.3038]
/** Metres along Young Street from the corner of the old school, and in from the street. */
export const court = (u: number, v: number): Vec2 => [ox + u * c + v * s, oz + u * s - v * c]
const area = (...ring: Vec2[]) => ring.map(([u, v]) => court(u, v))

/** Asphalt from the walls to the pavements, which lie higher. */
export const aprons: Vec2[][] = [
  // New Street, from Sturton Street to the round west end.
  [
    [1446.9, -359.9],
    [1402.4, -342.2],
    [1401.8, -343.8],
    [1446.3, -361.5],
  ],
  [
    [1402.4, -342.2],
    [1375.4, -331.3],
    [1374.6, -332.9],
    [1401.8, -343.8],
  ],
  [
    [1375.4, -331.3],
    [1353.6, -315.3],
    [1352.5, -316.7],
    [1374.6, -332.9],
  ],
  [
    [1353.6, -315.3],
    [1349.8, -307.7],
    [1347.4, -308.8],
    [1351.8, -317.4],
  ],
  // The space before the lecture theatre and the mouth of the lane.
  [
    [1349.8, -307.7],
    [1353.4, -304],
    [1350.5, -299.4],
    [1344.5, -293],
    [1343, -293.2],
    [1343.6, -300],
    [1348.2, -308.4],
  ],
  [
    [1341.6, -293.2],
    [1341.6, -287.4],
    [1346, -284],
    [1351, -283.8],
    [1350.5, -290],
    [1345.5, -293.5],
  ],
  // From there to the pavements at the corner of New Street and Young Street.
  [
    [1338.8, -287.3],
    [1343.6, -285.9],
    [1341.7, -287.3],
  ],
  [
    [1338.8, -287.3],
    [1341.7, -287.3],
    [1341.7, -293.3],
    [1341.2, -293.3],
  ],
  [
    [1341.1, -293.1],
    [1343.1, -293.1],
    [1343.4, -297.6],
  ],
  [
    [1347.8, -284.1],
    [1351, -283.9],
    [1351, -282.9],
    [1350.1, -283.2],
  ],
  // The corner of New Street and Sturton Street.
  [
    [1452.6, -358.5],
    [1452.6, -361],
    [1448, -363.8],
    [1440, -360.8],
    [1440, -357.2],
  ],
  // Round the two drums at Sturton Street, and at the cut corner of 78 Young Street.
  [
    [1452, -348.2],
    [1456.2, -348],
    [1457, -355],
    [1452.6, -361],
    [1446.3, -361.5],
    [1446.8, -357],
  ],
  [
    [1460.6, -310.8],
    [1453.8, -308.8],
    [1454.3, -307.2],
    [1461.4, -307.3],
  ],
  area([31.5, -1.6], [40.6, -1.9], [40.6, 1.95], [31.5, 1.85]),
  // Under the columns, and along Young Street to the corner of Sturton Street.
  area([-50.2, -0.6], [-20.5, -1.2], [-20.5, 1.8], [-50.2, 2.4]),
  area([-20.5, -1.2], [-13.5, -1.2], [-13.5, 0.3], [-20.5, 0.6]),
  area([-13.5, -1.2], [24.8, -1.2], [24.8, 0.65], [-13.5, 0.4]),
  area([24.8, -1.2], [62.3, -2.6], [62.3, -0.7], [24.8, 0.65]),
]
/** Garden wall of the nursery on Young Street, with its gate of boards. */
export const wallHigh = 1.95
export const gardenLine: Vec2[] = [court(41, 0.05), court(58.4, -0.75)]
export const gate: Vec2[] = [court(58.4, -0.75), court(61.9, -0.95)]
/** Floor of the passage from New Street. */
export const passage: Vec2[] = [
  [1399.2, -342.6],
  [1394.35, -340.65],
  [1399.4, -327.8],
  [1403, -329],
]

export const paving: Vec2[][] = [
  area([-20.4, 0.3], [-15.65, 0.3], [-15.65, 13.4], [-20.4, 14.3]),
  area([-15.65, 9.2], [0.2, 9.2], [0.2, 21.2], [-15.9, 21.8]),
  area([-15.65, 0.2], [-13.5, 0.2], [-13.5, 9.2], [-15.65, 9.2]),
  area([-20, 14.1], [-15.65, 13.3], [-15.9, 21.8], [-21.2, 16]),
  // The lane between the two buildings.
  area([-49, 12.4], [-19.9, 12.8], [-20.9, 16.4], [-42.2, 17.4]),
  area([0.2, 17.1], [20, 17.1], [20, 21.2], [0.2, 21.2]),
  area([6.5, 21.2], [20, 21.2], [20, 27.1], [9.3, 27.1]),
  area([-1, 5.7], [0.2, 5.7], [0.2, 9.2], [-1, 9.2]),
]
export const lawn: Vec2[][] = [
  area([-13.2, 0.7], [-1, 0.7], [-1, 8.95], [-13.2, 8.95]),
  area([-1, 0.7], [6.2, 0.7], [6.2, 5.7], [-1, 5.7]),
]
export const seatHigh = 0.48
export const seat: Vec2[] = [court(-13.35, 0.8), court(-13.35, 9.1), court(-1.1, 9.1)]
export const railing: Vec2[] = [court(-13.5, 0.45), court(6.15, 0.45)]
export const trees: [at: Vec2, high: number, crown: number][] = [
  [court(-10.8, 2.6), 6.2, 3],
  [court(-6.7, 2.5), 5.8, 2.8],
  [court(-2.4, 2.7), 6.4, 3.1],
]
export const lights: [at: Vec2, high: number][] = [
  [court(-9.5, 11.2), 6.2],
  [court(-7.2, 12.6), 7],
  [court(-4.9, 11.4), 5.6],
  [court(-10.2, 13.6), 5.2],
  [court(-7.6, 14.9), 6],
  [court(-5.3, 14), 6.7],
  [court(-9.2, 16.2), 6.8],
  [court(-6.5, 17), 5.4],
  [court(-4.2, 16.3), 6.3],
]
/** Stands beside the wall of the range, across the wall. */
export const stands: Vec2[] = Array.from({ length: 7 }, (_, i) => court(-13.6 + i * 1.05, 20))
/** Steel posts at the mouth of the lane beside the theatre. */
export const posts: Vec2[] = [court(-45.6, 15.4), court(-45.4, 16.4)]

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z + r],
  [x + r, z + r],
  [x + r, z - r],
  [x - r, z - r],
]
export default {
  bounds: [1338, -365, 1462, -282],
  trees: trees.map(([[x, z], high, crown]): [number, number, number, number] => [x, z, high, crown]),
  walls: [
    ['seat', seat, 0.42, seatHigh],
    ['railing', railing, 0.24, 1.8],
    ['garden', gardenLine, 0.24, wallHigh],
    ['gate', gate, 0.12, wallHigh],
    ...stands.map((at, i): [string, Vec2[], number, number] => {
      const [dx, dz] = [s * 0.38, -c * 0.38]
      return [
        'stand-' + i,
        [
          [at[0] - dx, at[1] - dz],
          [at[0] + dx, at[1] + dz],
        ],
        0.08,
        0.8,
      ]
    }),
  ],
  solids: [
    ...lights.map(([at], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['light-' + i, square(at, 0.09), 5]),
    ...posts.map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['post-' + i, square(at, 0.08), 1]),
  ],
} satisfies PlacePlan
