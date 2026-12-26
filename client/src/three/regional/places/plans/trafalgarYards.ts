import type { Vec2 } from '../../../../geo'
import { region } from '../../../../geo/region'
import type { PlacePlan } from '../../places'
import { bushes, gardenRow, guards, merge, parked, type Edge, type Yard } from '../../yardPlan'

// Behind Trafalgar Road, Trafalgar Street, Ferry Path and the shops of Victoria
// Avenue, with the lane w54511889 between two rows of sheds, and Boathouse Court.
//
// Measured on the Environment Agency 1 m height survey of 11 December 2019: party
// lines, sheds, back rooms, trees and the walls that close the lane.
// Estimates: the make of the walls and gates, terraces, beds, bins and shrubs.

const gault = 'gault:#a8976f',
  coping = 'gault:#8f7d5c'

const trafalgar = gardenRow({
  parties: [
    -1143.5, -1138.3, -1133, -1127.8, -1122.6, -1117.7, -1112.4, -1107.3, -1102.3, -1096.9, -1091.8, -1086.8, -1080.9,
    -1076.3, -1071.9, -1066.5, -1061.5, -1055.4,
  ],
  rears: [
    661.2, 661.2, 661.2, 661.2, 665.3, 661.3, 662.6, 662.6, 662.3, 664.6, 664.6, 664.5, 664.5, 660.1, 660.4, 660.4,
    660.3,
  ],
  foot: 678.6,
  skip: [0],
  seed: 2,
  deep: 2.4,
})
const ferry = gardenRow({
  parties: [
    -1150.8, -1144.8, -1139.3, -1135.3, -1131.2, -1127.8, -1123.3, -1119.2, -1115.1, -1110.7, -1106.6, -1100.4,
    -1094.7, -1087.6, -1083.8, -1079.9, -1075.2, -1070.6, -1067.5, -1064, -1060.6, -1055.4, -1049.3, -1044.6, -1039.7,
    -1035.2, -1030.5,
  ],
  rears: [
    697.1, 697.1, 694.7, 694.7, 698.3, 698.8, 697.3, 697.3, 698.6, 695, 696.5, 696.5, 691.8, 699.3, 699.3, 702.9,
    702.9, 698.4, 698.4, 702.7, 698.1, 695.1, 695.1, 693.6, 693.5, 694.9,
  ],
  // The sheds stand along the lane, and the fences end behind them.
  foot: 683.1,
  skip: [0, 26],
  seed: 8,
  deep: 2,
})
const street = gardenRow({
  parties: [591.9, 595.7, 599.7, 603.7, 608.3, 612.5, 617.4, 622.4, 627.7, 632.5, 637.1, 642],
  rears: [
    -1087.3, -1087.8, -1088.2, -1085.4, -1085.5, -1083.5, -1087.9, -1088.4, -1085.9, -1089.3, -1089.8,
  ],
  foot: [-1073, -1073, -1073, -1073, -1069, -1068, -1066.2, -1064, -1062, -1060, -1058],
  skip: [0, 11],
  seed: 4,
  deep: 2.6,
  turned: true,
})
const north = gardenRow({
  parties: [594.8, 599, 603, 608.6, 613.4, 618.2],
  rears: [-1114.8, -1115.4, -1111.2, -1114.6, -1112.8],
  foot: -1120.6,
  skip: [0],
  seed: 9,
  deep: 2.2,
  turned: true,
})

// Gaps between the sheds of the lane, from north to south. A gate fills the
// middle of the wider ones.
const gaps: [x: number, from: number, to: number][] = [
  [678.75, -1148.8, -1142.1],
  [678.95, -1135.2, -1133.4],
  [678.95, -1127.9, -1123.2],
  [678.95, -1092.3, -1081.1],
  [678.7, -1075.5, -1070.6],
  [678.85, -1065.1, -1059.6],
  [682.95, -1156, -1145.3],
  [682.85, -1127.5, -1124.4],
  [682.95, -1097.3, -1092.9],
  [682.95, -1070, -1065.4],
]
const paints = ['#4c5b4e', '#6a5846', '#3f4d5c', '#75624c', '#5a4a3f']
const lane: Edge[] = gaps.flatMap(([x, from, to], i): Edge[] => {
  const long = to - from,
    gate = long > 3 ? 2.5 : 0.95,
    a = from + (long - gate) * (i % 2 ? 0.35 : 0.6),
    b = a + gate
  const wall = (z0: number, z1: number): Edge[] =>
    z1 - z0 < 0.15
      ? []
      : [
          {
            kind: 'wall',
            line: [
              [x, z0],
              [x, z1],
            ],
            height: 1.85 + (i % 3) * 0.1,
            tint: i % 4 === 1 ? 'brick:#8d6351' : gault,
            coping,
          },
        ]
  return [
    ...wall(from, a),
    {
      kind: 'palings',
      line: [
        [x, a],
        [x, b],
      ],
      height: 1.85,
      tint: paints[i % paints.length],
    },
    ...wall(b, to),
  ]
})

const felt = 'matte:#55585a',
  lead = 'metal:#83888a',
  quarter = Math.PI / 2
/** Bed on the north side of Boathouse Court. */
export const bed: Vec2[] = [
  [656.2, -1048.6],
  [661.6, -1048.4],
  [669.8, -1045.2],
  [669.8, -1049],
  [678.8, -1049],
  [678.8, -1040.2],
  [676.4, -1040.4],
  [664.5, -1044.6],
]
export const court: Vec2[] = [
  [647.2, -1050],
  [649.5, -1051.4],
  [656.2, -1048.6],
  [664.5, -1044.6],
  [676.4, -1040.4],
  [678.9, -1040.2],
  [678.9, -1028.6],
  [670.4, -1028.6],
  [670.4, -1030.9],
  [665.7, -1030.9],
  [665.7, -1033],
  [660.6, -1033],
  [660.6, -1035.2],
  [654.2, -1035.2],
  [654.2, -1038.4],
  [647, -1038.4],
  [645.2, -1038.4],
  [645.2, -1049.6],
]
/** From the carriageway of Trafalgar Road to the first row of blocks. */
export const mouth: Vec2[] = [
  [645.2, -1049.6],
  [649.4, -1051.6],
  [650.8, -1050.9],
  [650.8, -1038.4],
  [645.2, -1038.4],
]
/** Narrow footway below the end house. */
export const side: Vec2[] = [
  [646.6, -1050.4],
  [647.6, -1054.4],
  [656.4, -1054.4],
  [661.6, -1050.4],
  [661.6, -1048.3],
  [656.2, -1048.5],
  [649.4, -1051.4],
]

const rest: Yard = {
  paving: [
    // Tarmac behind the shops, on both sides of the lane from Trafalgar Road.
    {
      ring: [
        [594.6, -1121],
        [594.6, -1130],
        [602.4, -1137],
        [610.6, -1142.8],
        [620, -1144.8],
        [624.5, -1150.4],
        [628.6, -1147.6],
        [634.8, -1149.6],
        [638.5, -1140.1],
        [642, -1141.3],
        [642, -1137],
        [633.8, -1136.2],
        [633.8, -1134],
        [629.6, -1133.8],
        [626.4, -1131.6],
        [617.8, -1128.6],
        [617.8, -1121],
      ],
      finish: 'asphalt:#9b968e',
    },
    // The gravel of the lane runs up to the walls and doors on both sides.
    {
      ring: [
        [678.6, -1166],
        [683.2, -1166],
        [683, -1030.2],
        [678.6, -1030.2],
      ],
      finish: 'aggregate:#baa382',
      y: -0.027,
    },
    // Yard between Nelson Court, the pub and the lane.
    {
      ring: [
        [679.8, -1168],
        [679.2, -1149],
        [682.4, -1149],
        [682.8, -1145.4],
        [690.4, -1145.4],
        [690.4, -1150.6],
        [687.4, -1150.8],
        [687.6, -1155],
        [693.6, -1155.2],
        [694.9, -1160.4],
        [697.8, -1160.4],
        [697.8, -1168.4],
        [683, -1165.4],
      ],
      finish: 'asphalt:#9b968e',
      y: -0.036,
    },
  ],
  edges: [
    ...lane,
    // Garden wall along the west side of Trafalgar Road.
    {
      kind: 'wall',
      line: [
        [642.12, -1090.6],
        [642.12, -1077],
        [642.12, -1063.9],
      ],
      height: 1.8,
      tint: gault,
      coping,
    },
    {
      kind: 'wall',
      line: [
        [642.12, -1060],
        [642.12, -1055.4],
      ],
      height: 1.8,
      tint: gault,
      coping,
    },
    // Hedge behind the Queens' boathouse and the end of the gardens beside it.
    {
      kind: 'leaves',
      line: [
        [609.4, -1069.4],
        [617.4, -1066.2],
        [630, -1060.9],
        [638.2, -1057.4],
      ],
      height: 2.4,
      tint: '#54743b',
      depth: 1.1,
    },
    {
      kind: 'board',
      line: [
        [592, -1086.8],
        [592, -1083.2],
      ],
      height: 1.7,
      tint: '#7a6a55',
    },
    {
      kind: 'wall',
      line: [
        [599.8, -1073.1],
        [608.4, -1073],
      ],
      height: 1.75,
      tint: gault,
      coping,
    },
    // Back wall of 22 to 30, and of the gardens behind 1 to 9.
    {
      kind: 'wall',
      line: [
        [594.8, -1120.8],
        [618.2, -1120.8],
      ],
      height: 1.8,
      tint: gault,
      coping,
    },
    {
      kind: 'board',
      line: [
        [618.2, -1112.9],
        [618.2, -1129.4],
        [625.4, -1130.6],
        [629.6, -1132.8],
      ],
      height: 1.7,
      tint: '#83735b',
    },
    {
      kind: 'board',
      line: [
        [618.6, -1122.8],
        [627, -1122.6],
      ],
      height: 1.5,
      tint: '#8d7b62',
    },
    // East end of Boathouse Court, beside the lane.
    {
      kind: 'wall',
      line: [
        [679, -1048.9],
        [679, -1028.9],
      ],
      height: 1.6,
      tint: gault,
      coping,
    },
  ],
  sheds: [
    // Back rooms and stores of the shops.
    { at: [615.4, -1140.6], yaw: 0, size: [4.2, 9.6, 3.1, 3.1], walls: 'gault:#b3a27c', roof: lead, door: '#4a5357' },
    { at: [622.3, -1137.9], yaw: 0, size: [5, 4, 2.3, 2.3], walls: 'brick:#8d6351', roof: felt, door: '#5a5f62' },
    { at: [632, -1144.6], yaw: 0.36, size: [4.6, 7.2, 2.7, 3], walls: 'gault:#b3a27c', roof: 'slate:#75787c', door: '#3f4a52' },
    { at: [593.4, -1122.6], yaw: 0, size: [4.6, 3.2, 2.3, 2.6], walls: 'brick:#8d6351', roof: felt },
    // Behind Trafalgar Street.
    { at: [606.4, -1115.2], yaw: 0, size: [2.6, 2.4, 2.4, 2.7], walls: 'matte:#77664f', roof: felt },
    { at: [615.3, -1086.9], yaw: 0, size: [3.4, 6, 2.7, 3], walls: 'gault:#b3a27c', roof: 'slate:#75787c', door: '#e8e6de' },
    { at: [634.8, -1080.4], yaw: quarter, size: [3, 2, 2, 2.4], walls: 'matte:#77664f', roof: felt },
    { at: [606.2, -1074.8], yaw: Math.PI, size: [3.2, 2.4, 2.3, 2.9], walls: 'brick:#8d6351', roof: 'slate:#75787c' },
    { at: [625, -1070.6], yaw: -quarter, size: [3.6, 2.2, 2.4, 3], walls: 'matte:#6c6d5d', roof: felt },
    // Beside the workshop at the south end of the gardens.
    { at: [667.6, -1051.6], yaw: Math.PI, size: [4.6, 5.2, 2.5, 2.5], walls: 'gault:#b3a27c', roof: lead, door: '#4a5357' },
    { at: [672.6, -1062.4], yaw: -quarter, size: [4.4, 2, 3.2, 3.2], walls: 'gault:#b3a27c', roof: lead },
    // Store between the pub and its yard.
    { at: [694.9, -1163.4], yaw: -quarter, size: [3.4, 3.2, 2.9, 2.9], walls: 'brick:#8d6351', roof: lead, door: '#3c4246' },
  ],
  shrubs: [
    [658.6, -1048.2, 0.9, '#5d7f45'],
    [661.4, -1047.2, 1.1, '#6f8a45'],
    [666, -1045.6, 1.2, '#4f7038'],
    [668.4, -1044.9, 0.8, '#a35d4f'],
    [672.4, -1043.2, 1.3, '#5d7f45'],
    [675, -1042.2, 1, '#8c9a55'],
    [677.6, -1044.6, 1.4, '#4f7038'],
    [673.6, -1047, 1.5, '#6f8a45'],
    [623.6, -1127, 1.3, '#5d7f45'],
    [621.4, -1130, 1.1, '#6f8a45'],
    [644.2, -1040.4, 0.9, '#5d7f45'],
  ],
  cars: [
    parked([598.2, -1128.4], [598.8, -1140], 4, 0.98),
    parked([601.2, -1129.4], [601.8, -1140], 6, 0.96),
    parked([604.3, -1134.8], [604.1, -1120], 0, 0.94),
    parked([673.8, -1033.2], [673.8, -1020], 5, 0.96),
    parked([663.4, -1037.2], [663.4, -1020], 2, 1),
  ],
  bins: [
    // Behind the corner shops, seen from Trafalgar Street on 2 October 2019.
    [636.9, -1142, -1.2, '#2f6b45'],
    [636.6, -1142.75, -1.2, '#2b4f86'],
    [636.3, -1143.5, -1.2, '#2b2d2f'],
    [619.6, -1121.5, Math.PI, '#2b2d2f'],
    [627.4, -1129.6, -quarter, '#2f6b45'],
    [684.1, -1153.4, quarter, '#2b2d2f'],
    [684.1, -1152.6, quarter, '#2b4f86'],
    [684.1, -1151.8, quarter, '#2f6b45'],
  ],
}
const all = merge(trafalgar, ferry, street, north, rest)
const bounds: [left: number, back: number, right: number, forward: number] = [590, -1169, 707, -1027]
const built = region.buildings.filter(({ points: [[x, z]] }) => x > bounds[0] && x < bounds[2] && z > bounds[1] && z < bounds[3])
/** Back rooms and sheds of the map take the place of some shrubs in the rows of gardens. */
const inside = (x: number, z: number) =>
  built.some(({ points }) => {
    let odd = false
    points.forEach(([a, b], i) => {
      const [c, d] = points[(i + 1) % points.length]
      if (b > z !== d > z && x < a + ((c - a) * (z - b)) / (d - b)) odd = !odd
    })
    return odd
  })
export const yard = { ...all, shrubs: (all.shrubs ?? []).filter(([x, z]) => !inside(x, z)) }
const { walls, solids } = guards(yard)

export default {
  bounds,
  ways: ['w3994637'],
  unraised: ['w3994637'],
  trees: [
    [659, -1048.7, 6.3, 4],
    [664, -1046.6, 5.2, 3.4],
    [671.2, -1044.4, 9.7, 5.4],
    [598.4, -1075.2, 8.1, 4.4],
    [614, -1072.4, 4.4, 3.2],
    [619.4, -1073.6, 4.5, 3.2],
    [629.8, -1074.5, 4.3, 3],
    [634.6, -1066.8, 7.8, 4.4],
    [631.4, -1083.4, 3.8, 2.8],
    [620.6, -1125.8, 5.7, 3.6],
  ],
  walls,
  solids: [...solids, ...bushes(yard)],
} satisfies PlacePlan
