import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Gwydir Street between Milford Street and Hooper Street: the closure for cars
// beside the Alexandra Arms, the telegraph poles of the east pavement and the
// marked parking bays. ../gwydirStreet.ts draws all of it.
//
// The street file has no poles because its kerbs stand up to 1.3 m east of the
// mapped line (see roadSection.ts), and `posts` are placed from that line.
export type Wire = [x: number, height: number, z: number]
/** Poles 0.3 m behind the kerb with the eaves that their wires run to. */
export const poles: { at: Vec2; wires: Wire[] }[] = [
  // Between 52 and 54.
  {
    at: [1497.2, 94.8],
    wires: [
      [1497.1, 5.3, 78.9],
      [1498.6, 5.8, 88.2],
      [1498.8, 5, 99.2],
      [1499, 5, 104],
      [1499.1, 5, 108.2],
      [1489.3, 5.2, 78],
      [1489.4, 5.2, 84.5],
      [1489.5, 5.6, 93],
      [1489.6, 5.6, 99.5],
      [1489.6, 5.5, 108],
      [1489.95, 5.45, 117.44],
      [1495.82, 5.05, 70.95],
      [1488.25, 5.15, 73.33],
      [1494.92, 5.25, 66.15],
      [1499.08, 5.15, 121.37],
      [1490.12, 5.35, 126.02],
      [1494.02, 5.25, 61.35],
      [1499.15, 5.25, 125.98],
    ],
  },
  // Between 80 and 82.
  {
    at: [1497.33, 161.7],
    wires: [
      [1500.2, 5.5, 149],
      [1499.7, 5.5, 156.9],
      [1498.4, 5.5, 166.3],
      [1497.7, 5.5, 172.5],
      [1497.1, 5.5, 178.5],
      [1489.4, 5.2, 150.5],
      [1489.1, 5.2, 158],
      [1488.7, 5.2, 166],
      [1488.1, 5.6, 176],
      [1488.1, 4.85, 173.5],
      [1489.1, 4.65, 148.46],
      [1489.97, 4.95, 140.45],
      [1499.26, 5.25, 138.41],
      [1495.81, 5.4, 188.05],
      [1489.95, 5.25, 139.31],
      [1499.25, 5.35, 134.2],
      [1495.31, 5.2, 191.58],
      [1486.58, 4.65, 186.73],
      [1499.16, 5.15, 130.01],
    ],
  },
  // Beside the drainpipe between 122 and 124.
  {
    at: [1486.16, 255.8],
    wires: [
      [1490, 5.9, 236],
      [1489.6, 5.9, 239.9],
      [1488.2, 5.9, 254],
      [1487.3, 5.9, 260],
      [1486.6, 5.9, 266.6],
      [1481.4, 5.1, 234],
      [1480.3, 5.6, 243],
      [1479.4, 5.4, 250],
      [1478.3, 5.4, 258],
      [1478.52, 5.25, 255.49],
      [1488.97, 5.75, 245.04],
      [1477.5, 5.25, 264.03],
      [1477.29, 4.85, 265.9],
      [1480.33, 4.95, 239.86],
      [1490.22, 5.15, 234.34],
      [1491.1, 5.25, 227.42],
      [1481.7, 4.75, 228.21],
      [1491.69, 5.25, 222.5],
    ],
  },
]

/** Outer line of the parking bays, 2.05 m from the east kerb, in the pieces between its gaps. */
export const bays: Vec2[][] = [
  [
    [1485.94, 36.9],
    [1487.17, 43.5],
  ],
  [
    [1488.25, 49.3],
    [1489.48, 55.9],
    [1490.79, 62.9],
    [1492.1, 70.0],
    [1492.88, 74.2],
    [1493.82, 79.9],
  ],
  [
    [1494.72, 88.4],
    [1494.89, 98.9],
    [1495.01, 105.9],
    [1495.11, 111.9],
  ],
  [
    [1495.3, 123.6],
    [1495.44, 132.0],
    [1495.59, 141.3],
  ],
  [
    [1495.68, 146.7],
    [1495.8, 153.3],
    [1495.32, 157.9],
    [1494.9, 162.0],
    [1494.27, 168.0],
    [1493.65, 174.0],
    [1493.02, 180.1],
    [1492.39, 186.1],
    [1491.3, 195.0],
    [1490.07, 205.1],
    [1487.62, 225.2],
    [1484.54, 250.3],
    [1481.6, 274.4],
  ],
]

/** Leaves of the gate to the mews, folded back along the gables of 50 and 52, and their height. */
export const leaves: Vec2[][] = [
  [
    [1498.37, 83.52],
    [1500.03, 83.47],
  ],
  [
    [1498.85, 86.35],
    [1500.5, 86.3],
  ],
]
export const leafHigh = 1.8

/** The closure looking north: metres to the right of the cycle route and beyond the gates. */
const [cx, cz] = [1480.85, 15]
const [dx, dz] = [-0.1856, -0.9826]
export const turn = Math.atan2(dx, -dz)
export const on = ([u, v]: Vec2): Vec2 => [cx - dz * u + dx * v, cz + dx * u + dz * v]
/** Inner and outer end of both gates, which leave the way open between them. */
export const gate = { from: 0.86, to: 2.06 }
export const signPost: Vec2 = [-2.17, 0]
export const bollards: Vec2[] = [
  [3.05, 0.3],
  [-2.96, -3.45],
  [-1.81, -3.45],
]
/** Brick paving from wall to wall. */
export const paved: Vec2[] = [
  [1474.8, 8.3],
  [1475.9, 12.9],
  [1477, 18.3],
  [1477.85, 22.4],
  [1486.9, 20.7],
  [1486.35, 20.4],
  [1484.6, 11.5],
  [1477.4, 11.2],
]
/** The yard in front of 62 to 62c, round the end of its road. */
export const yard: Vec2[] = [
  [1507, 119.4],
  [1507, 112.2],
  [1508.7, 112.1],
  [1508.6, 103.5],
  [1511.1, 103.5],
  [1511.3, 109.3],
  [1517.8, 109.1],
  [1517.9, 114.7],
  [1519, 114.7],
  [1519.1, 119.7],
  [1514.7, 119.8],
  [1514.8, 125.2],
  [1511.4, 125.3],
  [1511.3, 119.4],
]
/** The passage beside the free gable of No. 65 and the gate across it. The boards and the tarmac are an estimate. */
export const passage: Vec2[] = [
  [1490.15, 132.4],
  [1489.95, 135],
  [1482, 135],
  [1482.2, 132.4],
]
export const sideGate: Vec2[] = [
  [1489.35, 132.42],
  [1489.2, 134.98],
]
/** Flags up to the free gable of No. 60, as on every other wall of the street. */
export const gableStrip: Vec2[] = [
  [1499.32, 112],
  [1507, 111.82],
  [1507, 112.8],
  [1499.32, 113.1],
]
/** The end of the carriageway in front of the boards. */
export const apron: Vec2[] = [
  [-2.95, -7.6],
  [-2.95, -4.3],
  [-2.75, -3.3],
  [-2.1, -2.75],
  [2.1, -2.75],
  [2.75, -3.3],
  [2.95, -4.3],
  [2.95, -7.6],
].map(([u, v]) => on([u, v]))
/**
 * The bed, with the bollards and the stands before it, leaves a pavement of 1.6 m at Nos. 19 and 21. It is as
 * wide as that on https://www.geograph.org.uk/photo/8292949 (9 April 2026), where the sign stands in the plants.
 */
export const bed = { u: [-2.91, -2.08], v: [-3.1, 0.7] } as const
/** Sheffield stands with the number of bicycles at each. */
export const stands: { at: Vec2; bikes: number }[] = [
  { at: [-2.11, -4.6], bikes: 2 },
  { at: [-2.86, -4.6], bikes: 1 },
]

const block = ([u, v]: Vec2, w: number, d: number): [Vec2, Vec2, Vec2, Vec2] => [
  on([u - w / 2, v - d / 2]),
  on([u + w / 2, v - d / 2]),
  on([u + w / 2, v + d / 2]),
  on([u - w / 2, v + d / 2]),
]
const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
const middle = (gate.from + gate.to) / 2,
  wide = gate.to - gate.from
export default {
  bounds: [1474, 8, 1520, 276],
  walls: [
    ...leaves.map((line, i): [string, Vec2[], number, number] => ['leaf-' + i, line, 0.06, leafHigh]),
    ['side-gate', sideGate, 0.08, 1.8],
  ],
  solids: [
    ...poles.map(
      ({ at }, i) => ['pole-' + i, square(at, 0.14), 3] as [string, ReturnType<typeof square>, number]
    ),
    ['gate-west', block([-middle, 0], wide, 0.1), 1.2],
    ['gate-east', block([middle, 0], wide, 0.1), 1.2],
    ['sign', block(signPost, 0.14, 0.14), 2.6],
    ['gate-post', block([-signPost[0], 0], 0.14, 0.14), 1.3],
    ['bed', block([(bed.u[0] + bed.u[1]) / 2, (bed.v[0] + bed.v[1]) / 2], bed.u[1] - bed.u[0], 3.8), 0.9],
    ...bollards.map(
      (p, i) => ['bollard-' + i, block(p, 0.26, 0.26), 0.95] as [string, ReturnType<typeof block>, number]
    ),
    ...stands.map(
      ({ at, bikes }, i) =>
        ['stand-' + i, block(at, 0.2 + bikes * 0.22, 1.76), 1.05] as [string, ReturnType<typeof block>, number]
    ),
  ],
} satisfies PlacePlan
