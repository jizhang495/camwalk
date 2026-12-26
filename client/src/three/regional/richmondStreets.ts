import type { Vec2 } from '../../geo'
import { corner, edge, ruler, type Offsets, type Ruler } from './laidStreet'

// New Park Street, St John's Road, Richmond Terrace and the short lane between them, laid between
// their real fronts. The map puts each line so near to one row that the usual pavement ends inside
// the walls. The kerbs keep the widths of these photographs:
//   the lane and its corners   https://www.geograph.org.uk/photo/5916870 (2018), from above,
//                              /photo/6297012 (15 October 2019) and /photo/6251498 (30 August 2019)
//   St John's Road             /photo/4620849 (19 August 2015), /photo/5333134 (17 March 2017)
//   Richmond Terrace           /photo/767915 (14 April 2008), /photo/7731067 (20 March 2024)
//   New Park Street            /photo/748146 (22 March 2008), /photo/6297016 (2019)
// All widths are estimates within about 0.3 m. Figures only, no drawing.
export const lane = ruler([
  [54.5, -712.3],
  [28.9, -726.3],
])
export const terrace = ruler([
  [28.9, -726.3],
  [40.2, -748.7],
  [79.6, -821.6],
  [83.6, -823],
])
export const johns = ruler([
  [115, -784.5],
  [98.9, -766.5],
  [67.7, -728.8],
  [54.5, -712.3],
])
export const park = ruler([
  [54.5, -712.3],
  [87, -690.9],
  [112.4, -673.2],
  [118.3, -669.8],
  [121.7, -667.2],
  [143.7, -637],
])
// Neighbours that keep their mapped width. Only the corners turn into them.
export const thompsons = ruler([
    [43.5, -685.3],
    [44.8, -694.7],
    [46.6, -701.5],
    [49.9, -707.3],
    [54.5, -712.3],
  ]),
  portugal = ruler([
    [112.4, -673.2],
    [158.2, -737.1],
  ]),
  parade = ruler([
    [88.1, -821.4],
    [115, -784.5],
    [158.2, -737.1],
  ]),
  lower = ruler([
    [143.7, -637],
    [164.7, -650.3],
  ])
const wide = (right: number): Offsets => [
  [0, right],
  [200, right],
]

/** Kerbs in metres to the right of each mapped line, less than zero to its left. */
export const kerbs = {
  /** Before the old warehouse. There is hardly any pavement on this side. */
  laneSouth: [
    [8, -2.3],
    [12, -2.45],
    [27, -2.8],
  ],
  laneNorth: [
    [0, 0.95],
    [12, 0.75],
    [18, 1.15],
    [27, 1.35],
  ],
  /** Before the houses of Richmond Terrace. */
  terraceEast: [
    [4, 1.45],
    [20, 1.75],
    [25, 1.5],
    [30, 1.35],
    [78, 1.25],
    [84, 1.5],
    [92, 2.1],
    [105, 2.9],
  ],
  /** Before Beaufort Place. */
  terraceWest: [
    [4, -2.85],
    [79, -2.85],
    [84, -2.2],
    [93, -2.4],
    [98, -3],
    [105, -3.4],
  ],
  johnsWest: [
    [3, 1.8],
    [9, 2.2],
    [20, 2.1],
    [26, 1.4],
    [70, 1.2],
    [90, 1.5],
  ],
  johnsEast: [
    [3, -3.4],
    [21, -3.6],
    [27, -3.05],
    [60, -2.75],
    [80, -2.4],
    [90, -2.2],
  ],
  parkSouth: [
    [2, 2.6],
    [30, 2.85],
    [48, 3.15],
    [56, 2.7],
    [61, 2.3],
    [70, 2.3],
    [78, 2.6],
    [83, 2.2],
    [86.3, 1.3],
    [88.5, 1.3],
    [92, 2],
    [98, 2.3],
    [118, 2.3],
  ],
  /** Before No. 22 St John's Road and the row of 1996. */
  parkNorth: [
    [2, -6.6],
    [12, -6.6],
    [20, -6],
    [24, -5.3],
    [28.5, -3.2],
    [31, -2.95],
    [62, -2.75],
  ],
  parkSchool: [
    [77, -2.6],
    [87, -2.75],
    [91, -2.6],
    [96, -2.4],
    [118, -2.4],
  ],
} satisfies Record<string, Offsets>

/** Fronts, garden walls and railings behind the pavements, just inside their faces. */
export const backs = {
  laneSouth: [
    [9.2, -2.75],
    [27, -3.62],
  ],
  laneNorth: [
    [5.5, 2.12],
    [9.3, 1.96],
    [9.5, 1.9],
    [17.8, 2.5],
    [18, 2.7],
    [24, 2.65],
  ],
  terraceEast: [
    [4, 2.78],
    [20, 3.26],
    [24, 3.3],
    [26.4, 2.85],
    [80, 2.65],
    [80.3, 2.95],
    [92, 3.7],
    [105, 4.6],
  ],
  terraceWest: [
    [3, -3.78],
    [28, -3.78],
    [28.3, -4.03],
    [82, -4.03],
    [83.5, -3.6],
    [93.4, -3.8],
    [94, -4.6],
    [105, -5],
  ],
  johnsWest: [
    [3, 3.4],
    [7, 3.95],
    [13, 4.7],
    [15, 4],
    [23, 3.95],
    [25.8, 3.6],
    [26.2, 2.85],
    [70.8, 2.6],
    [74.6, 2.5],
    [88, 3],
  ],
  johnsEast: [
    [5, -5.45],
    [22, -5.75],
    [23.5, -5.2],
    [28.5, -4.55],
    [31, -4.42],
    [72, -3.98],
    [86.4, -3.62],
  ],
  parkSouth: [
    [8, 3.94],
    [49, 4.75],
    [49.2, 6.3],
    [56.8, 6.3],
    [57, 3.8],
    [68.6, 3.8],
    [68.8, 4.7],
    [76.6, 4.7],
    [77, 4.3],
    [80, 4.25],
    [84, 3.5],
    [87, 2.6],
    [88.3, 2.6],
    [89.5, 4],
    [101, 4],
    [101.2, 3.9],
    [114, 3.8],
  ],
  parkNorth: [
    [29.2, -4.62],
    [50, -4.25],
    [59, -4.22],
  ],
  parkSchool: [
    [80, -4.4],
    [87, -5.3],
    [94, -4.2],
    [96, -3.98],
    [112, -3.96],
  ],
} satisfies Record<string, Offsets>

const turn = (a: [Ruler, Offsets, number, 1 | -1], b: [Ruler, Offsets, number, 1 | -1], radius: number) =>
  corner(
    { street: a[0], line: a[1], s: a[2], towards: a[3] },
    { street: b[0], line: b[1], s: b[2], towards: b[3] },
    radius
  )
/** Rounded kerb of every corner, seen from the street from left to right. */
export const corners = {
  /** Under the turret of 1 St John's Road. */
  turret: turn([lane, kerbs.laneNorth, 5.5, -1], [johns, kerbs.johnsWest, 87.5, 1], 2.6),
  /** Under the turret of 1 Richmond Terrace. */
  west: turn([terrace, kerbs.terraceEast, 6, -1], [lane, kerbs.laneNorth, 23, 1], 2.4),
  alley: turn([lane, kerbs.laneSouth, 24.5, 1], [terrace, kerbs.terraceWest, 5, -1], 2.2),
  /** Garden of 22 St John's Road. */
  garden: turn([johns, kerbs.johnsEast, 84, 1], [park, kerbs.parkNorth, 11, -1], 2.3),
  /** Round shop of Bishop Bateman Court. */
  round: turn([park, kerbs.parkSouth, 9, -1], [thompsons, wide(2.35), 25.4, 1], 2.6),
  /** Before the pavilion of the hotel. */
  pavilion: [
    thompsons.at(25.4, -2.35),
    [48.95, -711.7],
    [48.1, -712.75],
    [47.15, -713.6],
    lane.at(8.6, -2.31),
  ] as Vec2[],
  forecourt: turn([park, kerbs.parkNorth, 56, 1], [portugal, wide(-3.1), 7.2, -1], 3.4),
  even: turn([portugal, wide(3.1), 8, -1], [park, kerbs.parkSchool, 81, -1], 3),
  school: turn([park, kerbs.parkSchool, 112.4, 1], [lower, wide(-2.95), 4.4, -1], 1.6),
  parkWest: turn([johns, kerbs.johnsWest, 5.6, -1], [parade, wide(1.85), 40.4, 1], 2.6),
  parkEast: turn([parade, wide(1.85), 51.2, -1], [johns, kerbs.johnsEast, 6.4, -1], 2.6),
}

/**
 * Richmond Terrace turns into Park Parade round No. 28, before the old pub and the green:
 * https://www.geograph.org.uk/photo/7841013 (20 March 2024) and /photo/767914 (14 April 2008).
 */
const northEnd: Record<'inner' | 'outer' | 'green', Vec2[]> = {
  inner: [
    [86.6, -820.3],
    [85.2, -820.5],
    [83.4, -820.1],
    [81.8, -818.9],
  ],
  outer: [
    [76, -822.4],
    [77.4, -824.4],
    [79.5, -825.9],
    [82, -826.8],
  ],
  green: [
    [85.2, -826.8],
    [87.4, -825.8],
    [89, -824.3],
    [89.7, -822.6],
  ],
}

/** Pavement from its kerb to the walls behind it, both from left to right as seen from the road. */
export type Paved = {
  kerb: Vec2[]
  back: Vec2[]
  yaw: number
  finish: 'flags' | 'blocks' | 'tar'
  drops?: Vec2[]
}
const run = (street: Ruler, line: Offsets, from: number, to: number) => edge(street, line, from, to)
const on = (street: Ruler, line: Offsets, s: number) => run(street, line, s, s + 0.01)[0]
export const pavements: Record<string, Paved[]> = {
  richmondTerrace: [
    {
      kerb: [
        ...northEnd.inner,
        ...run(terrace, kerbs.terraceEast, 105, 7),
        ...corners.west,
        ...run(lane, kerbs.laneNorth, 22, 5.5),
      ],
      back: [
        [85.3, -819.4],
        [84.2, -819],
        [82.9, -818],
        ...run(terrace, backs.terraceEast, 105, 5),
        [32.9, -727.6],
        ...run(lane, backs.laneNorth, 24, 5.5),
      ],
      yaw: terrace.yaw(50),
      finish: 'flags',
      // The passage under the houses and the path behind them.
      drops: [on(terrace, kerbs.terraceEast, 25.2), on(terrace, kerbs.terraceEast, 81.5)],
    },
    {
      kerb: [
        ...run(lane, kerbs.laneSouth, 8.6, 23.5),
        ...corners.alley,
        ...run(terrace, kerbs.terraceWest, 7, 105),
        ...northEnd.outer,
      ],
      back: [
        ...run(lane, backs.laneSouth, 9.2, 27),
        [23.2, -725.1],
        [21, -727.7],
        [21, -728.3],
        [23, -728],
        [26, -729.7],
        ...run(terrace, backs.terraceWest, 3.6, 105),
        // Along the front of the old pub to the cycle path of Jesus Green.
        [74.2, -822.2],
        [79.1, -832.4],
        [82.1, -832.4],
      ],
      yaw: terrace.yaw(50),
      finish: 'blocks',
      drops: [[26, -725.4], on(terrace, kerbs.terraceWest, 12.7), on(terrace, kerbs.terraceWest, 29)],
    },
    // Narrow strip against the green, east of the cycle path.
    {
      kerb: northEnd.green,
      back: northEnd.green.map(([x, z]): Vec2 => [x + 0.35, z - 0.4]),
      yaw: 0,
      finish: 'blocks',
    },
  ],
  johnsRoad: [
    {
      kerb: [...run(johns, kerbs.johnsWest, 87.5, 7), ...corners.parkWest],
      back: [...run(johns, backs.johnsWest, 87.5, 3), parade.at(40.4, 3.42)],
      yaw: johns.yaw(50),
      finish: 'flags',
      drops: [on(johns, kerbs.johnsWest, 72.7), on(johns, kerbs.johnsWest, 24.6)],
    },
    {
      kerb: [...corners.parkEast, ...run(johns, kerbs.johnsEast, 8, 84)],
      back: [parade.at(51.2, 3.42), [116.2, -777.9], ...run(johns, backs.johnsEast, 5, 84)],
      yaw: johns.yaw(50),
      finish: 'flags',
      drops: [on(johns, kerbs.johnsEast, 25.2)],
    },
  ],
  newParkStreet: [
    {
      kerb: corners.turret,
      back: [lane.at(5.5, 2.12), [52.1, -716.25], [53.7, -716.6], johns.at(87.5, 2.98)],
      yaw: lane.yaw(3),
      finish: 'blocks',
    },
    {
      kerb: corners.pavilion,
      back: [[46.35, -708.4], [44.6, -714.5], lane.at(9.2, -2.75)],
      yaw: lane.yaw(3),
      finish: 'blocks',
    },
    {
      kerb: [...run(park, kerbs.parkSouth, 57, 10.5), ...corners.round],
      back: [
        ...run(park, backs.parkSouth, 56.9, 8.6),
        [58.2, -704.4],
        [55.4, -704.7],
        [53.4, -704],
        [51.4, -702.9],
      ],
      yaw: park.yaw(20),
      finish: 'flags',
      // The gateway of the court.
      drops: [on(park, kerbs.parkSouth, 39)],
    },
    {
      kerb: [...run(park, kerbs.parkSouth, 114, 57)],
      back: [...run(park, backs.parkSouth, 114, 57)],
      yaw: park.yaw(100),
      finish: 'tar',
      drops: [on(park, kerbs.parkSouth, 73)],
    },
    {
      kerb: [...corners.garden, ...run(park, kerbs.parkNorth, 13, 54), ...corners.forecourt],
      back: [
        johns.at(84, -3.66),
        [62.75, -717.95],
        [65.3, -716.3],
        [79.1, -704.6],
        [82, -701.6],
        ...run(park, backs.parkNorth, 29.2, 59),
        [108.35, -681.6],
        [109.1, -682.35],
        [110.2, -682.6],
        [111.6, -682.75],
        [112.75, -682.2],
        portugal.at(10, -4.9),
      ],
      yaw: park.yaw(40),
      finish: 'flags',
      drops: [on(park, kerbs.parkNorth, 26.6)],
    },
    {
      kerb: [...corners.even, ...run(park, kerbs.parkSchool, 83, 111), ...corners.school],
      back: [
        portugal.at(11.3, 4.7),
        // Along the wall of the school and the fence of its yard.
        [125.35, -677.6],
        [122.85, -674.95],
        [129.2, -667],
        ...run(park, backs.parkSchool, 87, 112),
        [145.2, -642.6],
        lower.at(4.4, -4.4),
      ],
      yaw: park.yaw(100),
      finish: 'tar',
    },
  ],
}

/** Tar from kerb to kerb. The corners belong to New Park Street. */
export const roads: Record<string, Vec2[]> = {
  richmondTerrace: [
    ...pavements.richmondTerrace[0].kerb,
    ...pavements.richmondTerrace[1].kerb,
    [83.6, -827],
    ...northEnd.green,
  ],
  johnsRoad: [...pavements.johnsRoad[0].kerb, ...pavements.johnsRoad[1].kerb],
  newParkStreet: [
    ...pavements.newParkStreet[3].kerb.slice(0, -1),
    ...pavements.newParkStreet[2].kerb,
    ...corners.pavilion,
    ...corners.turret,
    ...pavements.newParkStreet[4].kerb,
    ...pavements.newParkStreet[5].kerb,
    [145.4, -640.4],
    [142.8, -636.6],
  ],
}

/** Yellow lines and parking bays along a kerb, from one distance to another. */
export type Marks = { street: Ruler; line: Offsets; from: number; to: number }
export const bays: Record<string, Marks[]> = {
  richmondTerrace: [{ street: terrace, line: kerbs.terraceWest, from: 32, to: 79.5 }],
  johnsRoad: [{ street: johns, line: kerbs.johnsEast, from: 29.5, to: 79 }],
  newParkStreet: [{ street: park, line: kerbs.parkNorth, from: 32, to: 55 }],
}
const marks = (street: Ruler, line: Offsets, from: number, to: number) => run(street, line, from, to)
/** Kerbs with double yellow lines, from left to right. */
export const yellow: Record<string, Vec2[][]> = {
  richmondTerrace: [
    pavements.richmondTerrace[0].kerb,
    marks(terrace, kerbs.terraceWest, 8, 31.6),
    [...marks(terrace, kerbs.terraceWest, 80, 105), ...northEnd.outer],
  ],
  johnsRoad: [
    pavements.johnsRoad[0].kerb,
    [...corners.parkEast, ...marks(johns, kerbs.johnsEast, 8, 29)],
    marks(johns, kerbs.johnsEast, 79.4, 84),
  ],
  newParkStreet: [
    corners.turret,
    [...marks(park, kerbs.parkSouth, 114, 10.5), ...corners.round],
    [...corners.garden, ...marks(park, kerbs.parkNorth, 13, 31.6)],
    [on(park, kerbs.parkNorth, 55.4), ...corners.forecourt],
    [...corners.even, ...marks(park, kerbs.parkSchool, 83, 111), ...corners.school],
  ],
}
