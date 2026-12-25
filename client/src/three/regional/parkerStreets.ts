import type { Vec2 } from '../../geo'
import { behind, corner, edge, ruler, type Offsets, type Pavement, type Ruler } from './laidStreet'

// Emmanuel Road, Earl Street, Victoria Street and Parker Street between their
// real fronts. The map draws every street 5.9 m wide on a line that runs close to
// one row of houses, so that the usual pavement ends inside the walls. Here
// each kerb keeps the width that the photographs show in front of the houses:
//   Emmanuel Road  https://www.geograph.org.uk/photo/4973755 (20 February 2016)
//                  https://www.geograph.org.uk/photo/7648703 (22 October 2023)
//   Victoria Street  https://www.geograph.org.uk/photo/1131399 (23 December 2008)
//   Earl Street  https://www.geograph.org.uk/photo/5469291 (20 July 2017)
//   Parker Street  https://www.geograph.org.uk/photo/710742 (22 February 2008)
// The 2022 height survey shows on which side cars stand and how far from the
// walls. All widths are estimates within about 0.3 m. Figures only, no drawing.
export const emmanuel = ruler([
  [644, -269],
  [636.8, -254.3],
  [625.7, -233],
  [604, -187.6],
  [579.4, -138.2],
  [558.4, -100.9],
  [548.8, -90.4],
])
export const earl = ruler([
  [604, -187.6],
  [730, -129],
])
export const victoria = ruler([
  [703, -77.8],
  [626, -114.6],
  [579.4, -138.2],
])
export const parker = ruler([
  [671.9, -13.9],
  [617.6, -48.7],
  [558.6, -79.2],
  [548.8, -90.4],
])
// Neighbours that keep their mapped width. Only the corners turn into them.
const square = ruler([
  [636.8, -254.3],
  [642.3, -252],
  [645.7, -252.6],
])
const elm = ruler([
  [633.4, -247.6],
  [708.4, -212.6],
])
const orchard = ruler([
  [625.7, -233],
  [693, -199],
])
const drummer = ruler([
  [548.8, -90.4],
  [536.2, -93.6],
])
const clarendon = ruler([
  [747.1, -161.4],
  [703, -77.8],
  [671.4, -19.6],
])
export const terrace = ruler([
  [671.9, -13.9],
  [670.6, -9.7],
  [669.3, -6.8],
  [652, 23.9],
])
const wide = (right: number): Offsets => [
  [0, right],
  [200, right],
]

/** Kerbs in metres to the right of each mapped line. The name says which side it is on. */
export const kerbs = {
  emmanuelEast: [
    [0, -2.95],
    [12, -2.95],
    [26, -3.7],
    [38, -3.95],
    [46, -3.45],
    [66, -3.5],
    [80, -4.15],
    [99, -4.25],
    [144, -4.5],
    [160, -5.1],
    [176, -5.85],
    [190, -6.45],
    [203, -6.45],
  ],
  emmanuelWest: [
    [0, 2.95],
    [20, 3.2],
    [45, 3.5],
    [70, 3.5],
    [99, 3.1],
    [144, 2.9],
    [160, 2.9],
    [176, 3.7],
    [190, 5.3],
    [203, 6],
  ],
  earlNorth: [
    [0, -3],
    [8, -3],
    [24, -2.85],
    [66, -1.62],
    [121, -2.35],
    [139, -2],
  ],
  earlSouth: [
    [0, 4.7],
    [30, 4.45],
    [82, 4.4],
    [122, 4.95],
    [139, 5],
  ],
  victoriaNorth: [
    [0, 1.6],
    [12, 1.75],
    [18, 3.05],
    [71, 3.45],
    [104, 3.1],
    [115, 2.9],
    [120, 2.2],
    [123.6, 0.98],
    [137.6, 0.95],
  ],
  victoriaSouth: [
    [0, -3.6],
    [20, -3.35],
    [28, -3.1],
    [76, -2.25],
    [96, -2.15],
    [111, -2.6],
    [137.6, -2.25],
  ],
  parkerNorth: [
    [0, 5.5],
    [10, 5.5],
    [43, 3.65],
    [66, 1.85],
    [121, 2.15],
    [128, 2.3],
    [140, 2.3],
  ],
  parkerSouth: [
    [0, -2.7],
    [14, -2.55],
    [37, -2.15],
    [45, -2.75],
    [60, -3.05],
    [128, -3],
    [140, -3],
  ],
} satisfies Record<string, Offsets>

const turn = (a: [Ruler, Offsets, number, 1 | -1], b: [Ruler, Offsets, number, 1 | -1], radius: number) =>
  corner(
    { street: a[0], line: a[1], s: a[2], towards: a[3] },
    { street: b[0], line: b[1], s: b[2], towards: b[3] },
    radius
  )
const { emmanuelEast, emmanuelWest, earlNorth, earlSouth, victoriaNorth, victoriaSouth } = kerbs,
  { parkerNorth, parkerSouth } = kerbs

/** Rounded kerb of every corner, seen from the street from left to right. */
export const corners = {
  squareNorth: turn([emmanuel, emmanuelEast, 8, 1], [square, wide(-2.95), 6.2, -1], 3),
  squareSouth: [
    ...turn([square, wide(2.95), 6.6, -1], [emmanuel, emmanuelEast, 21.4, -1], 1.1).slice(0, -1),
    ...turn([emmanuel, emmanuelEast, 21.5, 1], [elm, wide(-1.65), 5.4, -1], 0.7),
  ],
  elm: turn([elm, wide(1.65), 6.6, -1], [emmanuel, emmanuelEast, 28, -1], 2),
  orchardNorth: turn([emmanuel, emmanuelEast, 35, 1], [orchard, wide(-2.95), 6.4, -1], 1.9),
  orchardSouth: turn([orchard, wide(2.95), 6.6, -1], [emmanuel, emmanuelEast, 46.2, -1], 1.9),
  earlNorth: turn([emmanuel, emmanuelEast, 84, 1], [earl, earlNorth, 8, -1], 2.6),
  earlSouth: turn([earl, earlSouth, 11, -1], [emmanuel, emmanuelEast, 99.5, -1], 3.4),
  victoriaNorth: turn([emmanuel, emmanuelEast, 140.5, 1], [victoria, victoriaNorth, 131.4, 1], 1.5),
  victoriaSouth: turn([victoria, victoriaSouth, 130.6, 1], [emmanuel, emmanuelEast, 152.4, -1], 2.4),
  parkerNorth: turn([emmanuel, emmanuelEast, 193, 1], [parker, parkerNorth, 122.6, 1], 5),
  // One long kerb, which meets the southern kerb of Drummer Street past the garden wall.
  parkerSouth: [
    parker.at(122, -3),
    [557, -76.9],
    [550.4, -81.1],
    [546.6, -85],
    drummer.at(6.2, -2.95),
  ] as Vec2[],
  drummer: turn([drummer, wide(2.95), 9.4, -1], [emmanuel, emmanuelWest, 189, 1], 6),
  // Where the three streets end at Clarendon Street and Parker's Piece.
  earlEast: turn([earl, earlNorth, 131, 1], [clarendon, wide(3), 30.6, 1], 1.2),
  earlWest: turn([clarendon, wide(3), 45.4, -1], [earl, earlSouth, 129, 1], 1.8),
  victoriaEast: turn([victoria, victoriaNorth, 6.8, -1], [clarendon, wide(3), 89.4, 1], 1.4),
  victoriaWest: turn([clarendon, wide(3), 101.4, -1], [victoria, victoriaSouth, 7.4, -1], 1.8),
  parkerEast: turn([parker, parkerNorth, 10.6, -1], [clarendon, wide(3), 154.4, 1], 2.4),
  parkerWest: turn([terrace, wide(2.95), 10.4, -1], [parker, parkerSouth, 9.2, -1], 2.6),
}

/** Fronts, garden walls and railings behind the pavements, just inside their faces. */
export const backs = {
  earlNorth: [
    [7.6, -4.25],
    [23.7, -4.1],
    [66.1, -2.85],
    [121.7, -3.67],
    [134.35, -3.14],
  ],
  earlSouth: [
    [9, 8.8],
    [31.8, 8.8],
    [31.9, 6.42],
    [48.7, 6.4],
    [48.8, 6.62],
    [81.4, 6.62],
    [81.5, 6.43],
    [123.7, 7.18],
    [133.1, 7.36],
  ],
  victoriaNorth: [
    [4.6, 2.87],
    [12.4, 3.05],
    [12.5, 4.42],
    [71.2, 4.86],
    [101.9, 4.49],
    [115.5, 4.24],
    [115.6, 2.9],
    [123.2, 1.83],
    [131.2, 1.74],
  ],
  victoriaSouth: [
    [5.2, -5.6],
    [12, -5.3],
    [12.1, -4.6],
    [24.5, -4.5],
    [75.9, -3.58],
    [76, -5.4],
    [92.1, -5.4],
    [92.2, -3.8],
    [94.6, -3.46],
    [110.6, -4.03],
    [114, -4.1],
    [115.7, -3.48],
    [131.3, -3.65],
  ],
  parkerNorth: [
    [9.6, 6.8],
    [42.9, 4.98],
    [51.8, 4.28],
    [51.9, 4.42],
    [59.5, 3.92],
    [59.6, 3.56],
    [66.3, 3.12],
    [121.3, 3.49],
    [121.4, 6],
    [123.2, 5.66],
    [127.7, 3.68],
  ],
  parkerSouth: [
    [4, -4.3],
    [13.7, -4.1],
    [24.5, -3.93],
    [37.3, -3.76],
    [43.1, -3.84],
    [43.2, -4.6],
    [58.6, -5.5],
    [58.7, -6.4],
    [69.4, -6.4],
    [69.5, -4.5],
    [112.4, -4.3],
    [130.2, -4.15],
  ],
  church: [
    [149.2, -6.53],
    [158.8, -7.14],
    [166.8, -7.53],
    [173.5, -7.95],
    [175.5, -7.47],
    [188.4, -8.46],
  ],
  /** Fence of Christ’s Pieces. */
  park: [
    [1.2, 5.8],
    [61, 8.3],
    [151, 6.8],
    [187, 10.4],
    [197.6, 11.3],
  ],
} satisfies Record<string, Offsets>

const along = (street: Ruler, line: Offsets, from: number, to: number) => edge(street, line, from, to)
const eastward = earl.yaw(20)
/** Pavements by the place that draws them, from kerb to wall. */
export const pavements: Record<string, Pavement[]> = {
  emmanuelRoad: [
    {
      // Beside the green of New Square, up to the paths at the north end.
      kerb: [...along(emmanuel, emmanuelEast, 1, 7), ...corners.squareNorth],
      back: [emmanuel.at(1, -4.5), emmanuel.at(6.2, -4.6), square.at(6.2, -4.6)],
      yaw: emmanuel.yaw(4),
      finish: 'tar',
    },
    {
      kerb: corners.squareSouth,
      back: [
        [645.6, -249],
        [642.2, -247.8],
        [642.6, -246.3],
      ],
      yaw: emmanuel.yaw(22),
    },
    {
      // 18 and 19, from Elm Street round to Orchard Street.
      kerb: [...corners.elm, ...along(emmanuel, emmanuelEast, 29.5, 33.5), ...corners.orchardNorth],
      back: [elm.at(6.6, 3.1), [637.4, -242.9], [634.35, -236.2], [632.6, -232.4], orchard.at(6.4, -5.4)],
      yaw: emmanuel.yaw(30),
      finish: 'tar',
    },
    {
      // The Golden Rose and 15 to 13, from Orchard Street round to Earl Street.
      kerb: [...corners.orchardSouth, ...along(emmanuel, emmanuelEast, 48, 82), ...corners.earlNorth],
      back: [
        orchard.at(6.6, 4.5),
        [629.1, -228.1],
        [626.75, -223.4],
        [623.9, -216.3],
        [618.8, -205.9],
        [618.05, -201.4],
        [615.85, -196.4],
        [612.05, -188.55],
        earl.at(8, -4.25),
      ],
      yaw: emmanuel.yaw(60),
    },
    {
      // 12 to 7, from the yard in Earl Street round to Victoria Street.
      kerb: [...corners.earlSouth, ...along(emmanuel, emmanuelEast, 102, 138), ...corners.victoriaNorth],
      back: [earl.at(11, 8.8), [605.65, -177.2], [585.95, -136.9], victoria.at(131.4, 1.74)],
      yaw: emmanuel.yaw(120),
    },
    {
      // The church, its forecourt and 5 to 1, round to Parker Street.
      kerb: [...corners.victoriaSouth, ...along(emmanuel, emmanuelEast, 155, 191), ...corners.parkerNorth],
      back: [
        victoria.at(130.6, -3.65),
        [583.4, -132.1],
        ...along(emmanuel, backs.church, 149.6, 188.4),
        [564.1, -92.4],
        [563.2, -80.9],
        parker.at(122.6, 5.7),
      ],
      yaw: emmanuel.yaw(165),
      // The zebra, the forecourt and the passage beside 4.
      drops: [behind(emmanuel, emmanuelEast, 189.3, 0), behind(emmanuel, emmanuelEast, 162.8, 0)],
    },
    {
      // Beside Christ's Pieces.
      kerb: [...corners.drummer, ...along(emmanuel, emmanuelWest, 187, 1)],
      back: [drummer.at(9.4, 4.7), ...along(emmanuel, backs.park, 196, 1.2)],
      yaw: emmanuel.yaw(100),
      drops: [behind(emmanuel, emmanuelWest, 189.3, 0)],
      finish: 'tar',
    },
  ],
  earlStreet: [
    {
      kerb: [...along(earl, earlNorth, 8, 129), ...corners.earlEast],
      back: [...along(earl, backs.earlNorth, 8, 134.35), clarendon.at(30.6, 4.6)],
      yaw: eastward,
    },
    {
      kerb: [...corners.earlWest, ...along(earl, earlSouth, 127, 11)],
      back: [clarendon.at(45.4, 4.5), ...along(earl, backs.earlSouth, 133.1, 11)],
      yaw: eastward,
      // Two garages and the way to the yard behind 7 to 12.
      drops: [21.8, 30.3, 127.4].map((s) => behind(earl, earlSouth, s, 0)),
    },
  ],
  victoriaStreet: [
    {
      kerb: [...along(victoria, victoriaNorth, 131.4, 9), ...corners.victoriaEast],
      back: [...along(victoria, backs.victoriaNorth, 131.4, 4.6), clarendon.at(89.4, 4.6)],
      yaw: eastward,
      drops: [behind(victoria, victoriaNorth, 118, 0)],
    },
    {
      kerb: [...corners.victoriaWest, ...along(victoria, victoriaSouth, 9.5, 130.6)],
      back: [clarendon.at(101.4, 4.6), ...along(victoria, backs.victoriaSouth, 5.2, 130.6)],
      yaw: eastward,
      // The arch of Christ's Court.
      drops: [behind(victoria, victoriaSouth, 84, 0)],
    },
  ],
  parkerStreet: [
    {
      kerb: [...along(parker, parkerNorth, 122.6, 13), ...corners.parkerEast],
      back: [...along(parker, backs.parkerNorth, 122.6, 9.6), clarendon.at(154.4, 4.6)],
      yaw: parker.yaw(90),
    },
    {
      kerb: [...corners.parkerWest, ...along(parker, parkerSouth, 11, 120), ...corners.parkerSouth],
      back: [
        // Low wall, gravel gate and corner pier of Park Lodge.
        terrace.at(10.4, 4.6),
        [664.9, -8.6],
        [666.35, -11.1],
        [666.4, -12.4],
        ...along(parker, backs.parkerSouth, 5.2, 130.2),
        [557.1, -74.4],
        [545, -80.8],
        // From here on the wall of Emmanuel House fills the ground up to Drummer Street.
        [540.5, -83.5],
        [542.6, -87.3],
      ],
      yaw: parker.yaw(90),
      // The gateway of the college and the gravel gate of Park Lodge.
      drops: [behind(parker, parkerSouth, 66.6, 0), terrace.at(6.4, 2.95)],
    },
  ],
}

/** Tar from kerb to kerb. The corners belong to Emmanuel Road. */
export const roads: Record<string, Vec2[][]> = {
  emmanuelRoad: [
    [
      ...pavements.emmanuelRoad.slice(0, 6).flatMap(({ kerb }) => kerb),
      ...corners.parkerSouth,
      ...pavements.emmanuelRoad[6].kerb,
    ],
  ],
  earlStreet: [
    [
      ...along(earl, earlNorth, 7.6, 129),
      ...corners.earlEast.slice(0, -1),
      ...corners.earlWest.slice(1),
      ...along(earl, earlSouth, 127, 10.8),
    ],
  ],
  victoriaStreet: [
    [
      ...along(victoria, victoriaNorth, 131.6, 9),
      ...corners.victoriaEast.slice(0, -1),
      ...corners.victoriaWest.slice(1),
      ...along(victoria, victoriaSouth, 9.5, 130.8),
    ],
  ],
  parkerStreet: [
    [
      ...along(parker, parkerNorth, 122.8, 13),
      ...corners.parkerEast.slice(0, -1),
      ...corners.parkerWest.slice(1),
      ...along(parker, parkerSouth, 11, 122.2),
    ],
  ],
}
