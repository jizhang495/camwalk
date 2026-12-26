import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The ground round The Six Six and the flats across East Road: the hoarding of the cleared
// Abbeygate House site, the paving of Burleigh Place and the wall along the green.

/** Hoarding from the gate beside 168 East Road round to the substation, then behind it back to the gate. */
export const hoarding: Vec2[] = [
  [1145.6, -163.6],
  [1168.2, -190.9],
  [1168, -199.8],
  [1158.9, -208.2],
  [1146, -207.5],
  [1127.6, -183.4],
  [1126.8, -183.1],
]
export const rear: Vec2[] = [
  [1137.5, -173],
  [1139.4, -170.6],
  [1145.6, -163.6],
]
export const gate: Vec2[] = [
  [1143.35, -163],
  [1145.6, -163.6],
]
/** Cleared ground behind the boards. */
export const site: Vec2[] = [...hoarding.slice(0, -1), [1126.8, -183.1], [1137.5, -173], [1139.4, -170.6]]

/** Metres along East Road from the mouth of Norfolk Street, then out from its cycle lane to the flats. */
export const road = (t: number, o: number): Vec2 => [1155.4 + 0.654 * t + 0.757 * o, -148.5 - 0.757 * t + 0.654 * o]
/** Low wall with a railing round the grass, then the high wall on both sides of the steps. */
export const rails: Vec2[][] = [
  [
    [1173.4, -118.6],
    [1156.1, -124.4],
    [1161.1, -147],
    road(7.5, 3.95),
  ],
  [road(35, 3.2), road(56, 3.2)],
]
export const walls: Vec2[][] = [
  [road(7.5, 3.95), road(14.75, 4.84), road(18.5, 4.8)],
  [road(20.8, 4.8), road(22.5, 3.2), road(35, 3.2)],
]

/** Bollards along the kerb where the pavement turns into Crispin Place. */
const kerb: Vec2[] = [
  [1173.4, -192],
  [1172.9, -201.4],
  [1161.6, -211.9],
]
export const bollards: Vec2[] = kerb.slice(1).flatMap((b, i) => {
  const a = kerb[i],
    n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.7)
  return Array.from({ length: n }, (_, j): Vec2 => [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n])
})

/** Pavement from the fronts of the pub, 169 and 168 and the boards to the mapped footway. */
export const pavement: Vec2[] = [
  [1131.1, -149.8],
  [1134.4, -153.3],
  [1138.8, -158.1],
  [1143.2, -162.9],
  [1145.6, -163.6],
  [1168.2, -190.9],
  [1168, -199.8],
  [1158.9, -208.2],
  [1146, -207.5],
  [1146.3, -212.6],
  [1163.6, -215.2],
  [1177, -202.8],
  [1176.8, -193.2],
  [1134.2, -143.8],
  [1129.6, -149.8],
]
/** Burleigh Place, between the pub, the backs of 169 and 168, the boards and 31 to 39 Burleigh Street. */
export const yard: Vec2[] = [
  [1115, -167.6],
  [1118.7, -171.6],
  [1119.5, -170.9],
  [1123.2, -175],
  [1128.4, -170.2],
  [1126.4, -168.1],
  [1127.7, -166.8],
  [1128.4, -167.8],
  [1131.8, -164.6],
  [1135.5, -168.6],
  [1136.7, -167.5],
  [1137.2, -168],
  [1143.2, -162.9],
  [1145.6, -163.6],
  [1139.4, -170.6],
  [1137.4, -173.1],
  [1134.6, -170.1],
  [1123.9, -180],
  [1126.6, -183],
  [1127.6, -183.4],
  [1146, -207.5],
  [1146.3, -212.6],
  [1111, -211.2],
  [1097, -211.2],
  [1096.5, -209.9],
  [1093.5, -207],
  [1100.6, -199.9],
  [1105.4, -204.7],
  [1110.4, -199.8],
  [1106.1, -195.8],
  [1118.6, -184.4],
  [1109.7, -174.7],
  [1103.6, -174.4],
  [1102.8, -173.4],
  [1112.6, -164.6],
  [1115, -164.7],
  [1116.4, -166.2],
]
/** Paving between the raised pavement of East Road and the walls of the green. */
export const verge: Vec2[] = [
  [1155.9, -124.5],
  [1161, -147],
  road(7.5, 3.95),
  road(14.75, 4.84),
  road(18.6, 4.8),
  road(20.8, 4.8),
  road(22.5, 3.2),
  road(56, 3.2),
  road(56, 1),
  road(4, 1),
  [1158.9, -144.6],
  [1154.3, -124.4],
]
/** Foot of the steps to the deck, from the gap in the wall. */
export const apron: Vec2[] = [road(18.7, 4.7), road(20.7, 4.7), [1175.2, -164.9], [1176.8, -165.6], [1178.2, -157.5], [1174.2, -156.7]]

export default {
  bounds: [1104, -215, 1196, -117],
  // The mapped deck of the flats and its steps. Walkers stay on the ground beside them.
  ways: ['w135053161', 'w135070409'],
  closed: ['w135053161'],
  walls: [
    ['hoarding', hoarding, 0.12, 2.4],
    ['hoarding-rear', rear, 0.12, 2.4],
    ['hoarding-gate', gate, 0.1, 2.3],
    ...rails.map((line, i): [string, Vec2[], number, number] => ['estate-rail-' + i, line, 0.26, 1.15]),
    ...walls.map((line, i): [string, Vec2[], number, number] => ['estate-wall-' + i, line, 0.26, 1.4]),
  ],
  solids: [
    // The end of the flats at Amblecote stands a little outside the mapped line.
    [
      'amblecote-end',
      [
        [1178.21, -157.13],
        [1178.79, -154.04],
        [1179.82, -154.23],
        [1179.24, -157.33],
      ],
      9,
    ],
    ...bollards.map(([x, z], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'bollard-' + i,
      [
        [x - 0.07, z - 0.07],
        [x + 0.07, z - 0.07],
        [x + 0.07, z + 0.07],
        [x - 0.07, z + 0.07],
      ],
      1,
    ]),
  ],
} satisfies PlacePlan
