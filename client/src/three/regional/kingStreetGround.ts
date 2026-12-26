import type { Vec2 } from '../../geo'
import { corner, edge, ruler, type Offsets, type Pavement, type Ruler } from './laidStreet'

// King Street from the bend at Manor Street to the Wesley Methodist Church, and
// the first part of Manor Street. The map draws both 5.9 m wide on a line that
// wanders between the fronts, so the usual pavement left grass before the walls.
// Here each kerb keeps the width in the photographs:
//   https://www.geograph.org.uk/photo/8246645, from Manor Place to the east
//   https://www.geograph.org.uk/photo/7807531 and 4816410, the bend at Cromwell Court
//   https://www.geograph.org.uk/photo/7906498, before Epworth Court
//   https://www.geograph.org.uk/photo/5032440, the corner of Manor Street
//   https://www.geograph.org.uk/photo/5913631, cobbles at Pike's Walk
// The height survey shows where the walls and the parked cars stand. All widths are
// estimates within about 0.3 m. Figures only, no drawing.
export const king = ruler([
  [411.6, -373.9],
  [428.4, -376.8],
  [439.8, -378.1],
  [446.7, -377.9],
  [476.7, -375],
  [517, -369.4],
  [524.9, -368.8],
  [528.7, -368.7],
  [559.2, -370.4],
  [574.4, -374.4],
  [592.7, -381.6],
  [627.2, -396.2],
  [639.9, -401],
])
export const manor = ruler([
  [411.6, -373.9],
  [411.9, -378.5],
  [414.2, -394.8],
  [418.7, -415.8],
])
// Neighbours that keep their mapped width. Only the corners turn into them.
const belmont = ruler([
  [562.3, -371.3],
  [560.8, -376.6],
  [560.8, -386.1],
])
const malcolm = ruler([
  [414.2, -394.8],
  [403.4, -397.6],
])
const flats = ruler([
  [417.1, -408.4],
  [408.8, -410.3],
])
const carPark = ruler([
  [627.2, -396.2],
  [622.2, -375.9],
])
const wide = (right: number): Offsets => [
  [0, right],
  [200, right],
]

/** Kerbs in metres to the right of each mapped line. King Street runs east, Manor Street north. */
export const kerbs = {
  north: [
    [0, -2.6],
    [66, -2.6],
    [75, -2.9],
    [90, -3.5],
    [100, -3.55],
    [110, -3.9],
    [120, -4.5],
    [130, -4.55],
    [144, -4.3],
    [160, -4.2],
    [170, -3.9],
    [180, -2.95],
    [190, -2.7],
    [220, -2.6],
    [226, -2.95],
    [235, -2.95],
  ],
  south: [
    [0, 2.95],
    [0.8, 2.7],
    [4.5, 1.95],
    [15, 2.15],
    [30, 2.3],
    [45, 2.4],
    [57, 2.75],
    [66, 3.1],
    [73, 3.65],
    [100, 3.5],
    [105, 3.3],
    [117, 3.5],
    [120, 3.75],
    [126, 4.3],
    [145, 5.05],
    [151, 5.1],
    [157, 5.2],
    [165, 4.1],
    [175, 3.7],
    [190, 3.6],
    [235, 3.4],
  ],
  manorEast: [
    [0, 4.4],
    [8, 4.7],
    [30, 5],
    [36, 4.6],
    [42.5, 2.95],
  ],
  manorWest: [
    [0, -2.95],
    [43, -2.95],
  ],
} satisfies Record<string, Offsets>

/** Faces of the walls, houses and railings behind the pavements. */
export const fronts = {
  north: [
    [10, -8.2],
    [12, -7.4],
    [15, -6.2],
    [18, -5.42],
    [24, -5.04],
    [30, -4.25],
    [36, -4.25],
    [48, -4.5],
    [66, -4.76],
    [75, -5.26],
    [87, -5.93],
    [93, -6.26],
    [105, -6],
    [114, -6.98],
    [119, -7.1],
    [144, -6.59],
    [156, -6.05],
    [165, -6.05],
    [171, -5.44],
    [177, -4.8],
    [183, -4.28],
    [189, -3.95],
    [219, -3.95],
    [225, -4.2],
    [228, -4.47],
  ],
  south: [
    [0, 3.09],
    [6, 3.24],
    [15, 3.47],
    [33, 3.55],
    [45, 3.72],
    [57, 4.07],
    [66, 4.47],
    [72, 5.13],
    [90, 5.2],
    [99, 4.9],
    [111, 4.7],
    [117, 4.92],
    [120, 5.23],
    [126, 5.83],
    [144, 6.57],
  ],
} satisfies Record<string, Offsets>

type Turn = [Ruler, Offsets, number, 1 | -1]
const turn = (a: Turn, b: Turn, radius: number) =>
  corner(
    { street: a[0], line: a[1], s: a[2], towards: a[3] },
    { street: b[0], line: b[1], s: b[2], towards: b[3] },
    radius
  )
const { north, south, manorEast, manorWest } = kerbs
/** The slabs run on to just inside the walls, so that no ground shows between them. */
const wallsOf = (street: Ruler, line: Offsets, from: number, to: number) => edge(street, line, from, to, 0.3)
const M = (s: number, right: number) => manor.at(s, right)

/** Rounded kerb of every corner, seen from the street from left to right. */
export const corners = {
  // Past the corner, which has its own place: see malcolmCorner.
  manorWest: [M(7.6, -2.95), M(9, -2.95)] as Vec2[],
  malcolmSouth: turn([manor, manorWest, 16, 1], [malcolm, wide(-1.8), 6, -1], 1.4),
  malcolmNorth: turn([malcolm, wide(1.8), 6, -1], [manor, manorWest, 26.5, -1], 1.4),
  flatsSouth: turn([manor, manorWest, 29, 1], [flats, wide(-2.9), 6, -1], 1.2),
  flatsNorth: turn([flats, wide(2.9), 6, -1], [manor, manorWest, 42.4, -1], 1.2),
  manorEast: turn([manor, manorEast, 12, -1], [king, north, 14, -1], 4.2),
  belmontWest: turn([king, north, 141, 1], [belmont, wide(-2.95), 8.6, -1], 2.4),
  // The end wall of Nos 101 to 115 leaves less than the mapped width.
  belmontEast: turn([belmont, wide(1.7), 7.6, -1], [king, north, 162, -1], 1.8),
  carParkEast: turn([king, south, 230.5, -1], [carPark, wide(-2), 7.2, -1], 1.6),
  carParkWest: turn([carPark, wide(2), 7.2, -1], [king, south, 212, 1], 1.6),
}
const slabs = king.yaw(60),
  east = king.yaw(200)
/** Fence of Epworth Court, which stands on a low brick wall behind the pavement. */
export const courtRail: Vec2[] = [
  king.at(166.6, 5.5),
  king.at(175, 5.25),
  king.at(183, 5.25),
  king.at(191.5, 5.25),
  king.at(202, 5.3),
  king.at(211, 5.3),
]

export type Paving = Pavement & { name: string; lay?: string }
export const pavements: Paving[] = [
  {
    name: 'manorWest',
    kerb: [...corners.manorWest, ...corners.malcolmSouth],
    back: [M(7.6, -8), M(14.5, -7.6), M(16.5, -4.5), malcolm.at(6, -3.1)],
    yaw: slabs,
    lay: 'herringbone:#b3b1a9',
  },
  {
    name: 'manorMiddle',
    kerb: [...corners.malcolmNorth, ...corners.flatsSouth],
    back: [malcolm.at(6, 3.1), M(25.5, -4.43), M(30, -4.43), flats.at(6, -4.3)],
    yaw: manor.yaw(30),
  },
  {
    name: 'manorNorth',
    kerb: corners.flatsNorth,
    back: [flats.at(6, 4.3), M(42.4, -4.43)],
    yaw: manor.yaw(38),
  },
  {
    name: 'manorPlace',
    kerb: [
      ...edge(manor, manorEast, 42.4, 13.5),
      ...corners.manorEast,
      ...edge(king, north, 16, 138),
      ...corners.belmontWest,
    ],
    back: [
      M(42.4, 4.43),
      M(36, 7.2),
      M(33, 7.6),
      M(21, 7.6),
      M(12, 6.9),
      [420.2, -385],
      [427.4, -382.5],
      ...wallsOf(king, fronts.north, 18, 141.5),
      [557.2, -377],
      belmont.at(8.6, -4),
    ],
    yaw: slabs,
    // Crossing of Manor Street.
    drops: [king.at(14.5, -2.6)],
  },
  {
    name: 'east',
    kerb: [...corners.belmontEast, ...edge(king, north, 165, 230.5), [637.9, -403.2]],
    back: [
      belmont.at(7.6, 2.6),
      [564.6, -378.4],
      ...wallsOf(king, fronts.north, 157.5, 228),
      [629.9, -405],
      [635, -407],
      [637.3, -406.6],
      [636.7, -404.1],
    ],
    yaw: east,
  },
  {
    name: 'church',
    kerb: [[641.9, -398.9], ...corners.carParkEast],
    back: [[642, -395.9], [637, -394.3], [631.4, -392], [630.9, -392.2], carPark.at(7.2, -2.4)],
    yaw: east,
  },
  {
    name: 'epworth',
    kerb: [...corners.carParkWest, ...edge(king, south, 210, 151)],
    back: [
      carPark.at(7.2, 2.3),
      [619.6, -387.2],
      ...courtRail.slice(1, 5).reverse(),
      [578, -369.6],
      [575.4, -367.6],
      [566.6, -364.3],
      king.at(151, 7.2),
    ],
    yaw: east,
  },
  {
    name: 'pike',
    kerb: edge(king, south, 151, 145.5),
    back: [king.at(151.4, 8.2), king.at(145.5, 8.4)],
    yaw: king.yaw(148),
    drops: [king.at(148.2, 5.08)],
    lay: 'setts:#969a9c',
  },
  {
    name: 'south',
    kerb: edge(king, south, 145.5, 0),
    back: wallsOf(king, fronts.south, 145.5, 0),
    yaw: slabs,
    // The way to Milton's Walk.
    drops: [king.at(69, 3.3)],
  },
]

/** Tar from kerb to kerb over both streets, with their mouths. */
export const road: Vec2[] = [
  [411.4, -376.7],
  [409, -376.75],
  [408.95, -377.2],
  [409.15, -379.5],
  ...corners.manorWest,
  ...corners.malcolmSouth,
  ...corners.malcolmNorth,
  ...corners.flatsSouth,
  ...corners.flatsNorth,
  ...pavements.slice(3, 6).flatMap(({ kerb }) => kerb),
  ...corners.carParkWest,
  ...edge(king, south, 210, 0),
  // A step under the end of the western part, so that no ground shows at the joint.
  king.at(-0.7, 2.9),
  king.at(-0.7, -2.7),
]

/**
 * Corner before Malcolm Place. The raised pavement of the western part of the street reaches
 * round it, so that feet stand 26 mm above the ground there. It widens to the end of the house.
 */
export const malcolmCorner = {
  kerb: [[407.5, -376.6], [408.4, -376.85], [408.85, -377.5], [409.08, -379.5], M(7.6, -2.95)] as Vec2[],
  back: [[407, -378.4], [405.6, -379.4], M(7.6, -8)] as Vec2[],
  /** Tar beside that kerb, which joins the two streets. */
  gutter: [
    [407.3, -376.4],
    [411.4, -376.4],
    [411.4, -376.8],
    [409.3, -377],
    [409.4, -379.5],
    M(7.7, -2.7),
    M(7.7, -3.1),
    [409, -379.5],
    [408.7, -377.4],
    [408.3, -377],
    [407.3, -376.8],
  ] as Vec2[],
}
