import type { Vec2 } from '../../../../geo'
import { region } from '../../../../geo/region'
import { cricketFrame, elm, elmFrame, points, pressFrame, rowFrame, shop, shopFrame } from '../../prospectPlan'
import { frontFrame } from '../../parkerPlan'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'
import { plot } from '../../yardPlan'

// Prospect Row and the south end of Eden Street, whose fronts stand nearer to the mapped lines
// than a road of the usual width allows. The backs of the pavements are the measured fronts and
// railings. The kerbs are read from https://www.geograph.org.uk/photo/5469593 and /5469301
// (20 July 2017), /7299143 (2 October 2022) and /5810677 (17 June 2018) and are estimates.
type Sides = Record<-1 | 1, Edge>
export const row = 'w147495426',
  eden = 'w147495410'
/** Metres along each way, to the kerb and to the back of the pavement, on the left (-1) and right. */
export const kerbs = {
  // Prospect Row, the houses on the left
  [row]: {
    [-1]: [
      [0, 2.3, 2.43],
      [2.9, 2.3, 2.43],
      [3, 2.3, 4.66],
      [10.7, 2.2, 4.7],
      [10.9, 2.15, 3.1],
      [22, 1.85, 3.22],
      [44.6, 1.95, 3.47],
      [55.4, 2, 3.28],
      [57.4, 2.2, 4.2],
      [57.5, 2.3, 2.43],
      [60, 2.3, 2.43],
      [60.1, 2.45, 4.24],
      [62.6, 2.5, 4.05],
      [66.5, 2.6, 4.05],
      [66.7, 2.6, 5],
      [70.8, 2.7, 5.02],
      [71, 2.7, 5.2],
      [82.4, 2.8, 5.25],
      [82.6, 2.8, 4.43],
      [87.8, 2.1, 4.43],
      [88, 2.1, 3.26],
      [98, 2.1, 3.26],
      [98.2, 2.3, 4.43],
      [104, 2.95, 4.43],
      [186.8, 2.95, 4.43],
    ],
    1: [
      [0, 1.8, 1.93],
      [3.9, 1.8, 1.93],
      [4, 1.75, 3.72],
      [5.9, 1.65, 2.97],
      [8, 1.55, 2.68],
      [10.4, 1.45, 2.5],
      [12, 1.5, 2.68],
      [20.4, 2.05, 3.34],
      [21.6, 2.15, 3.45],
      [21.8, 2.2, 4.43],
      [27, 2.7, 4.43],
      [44, 2.95, 4.43],
      [186.8, 2.95, 4.43],
    ],
  },
  // Eden Street, The Elm Tree on the left and the corner shop on the right
  [eden]: {
    [-1]: [
      [0, 2.35, 2.48],
      [4.9, 2.35, 2.48],
      [5, 2.35, 3.42],
      [10.6, 2.3, 3.22],
      [10.7, 2.3, 2.43],
      [12.3, 2.3, 2.43],
    ],
    1: [
      [0, 0.6, 0.73],
      [3.9, 0.6, 0.73],
      [4, 0.6, 1.66],
      [12.3, 0.66, 1.72],
    ],
  },
} satisfies Record<string, Sides>

/** Where a side street or a path leaves no kerb, from one distance to another. */
export const mouths: Record<keyof typeof kerbs, Record<-1 | 1, Vec2[]>> = {
  [row]: {
    [-1]: [
      [0, 3],
      [57.45, 60.05],
      [182, 186.8],
    ],
    1: [
      [0, 4],
      [40.4, 48.8],
      [182, 186.8],
    ],
  },
  [eden]: {
    [-1]: [
      [0, 5],
      [10.65, 12.3],
    ],
    1: [[0, 4]],
  },
}
/** Double yellow lines beside the kerbs. */
export const lines: Record<keyof typeof kerbs, [side: -1 | 1, from: number, to: number][]> = {
  [row]: [
    [-1, 3.2, 57.2],
    [-1, 60.3, 120],
    [1, 4.2, 40],
    [1, 49, 120],
  ],
  [eden]: [
    [-1, 5.2, 10.5],
    [1, 4.2, 12.1],
  ],
}

/** A point beside a way: metres along its first stretch, then to the right. */
export function beside(id: string, s: number, right: number): Vec2 {
  const [[x, z], [u, v]] = region.roads.find((f) => f.id === id)!.points,
    d = Math.hypot(u - x, v - z)
  return [x + ((u - x) * s - (v - z) * right) / d, z + ((v - z) * s + (u - x) * right) / d]
}
const bend = (p: Vec2, c: Vec2, q: Vec2, n = 8): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = i / n,
      at = (j: 0 | 1) => (1 - t) ** 2 * p[j] + 2 * t * (1 - t) * c[j] + t * t * q[j]
    return [at(0), at(1)]
  })
/** Kerbs round the corners, with the pavement behind each. */
export const corners: { kerb: Vec2[]; back: Vec2[] }[] = [
  // Corner shop, round to its splayed door
  {
    kerb: bend(beside(row, 3, -2.3), beside(row, 0.42, -2.3), beside(eden, 4, 0.6)),
    back: [shopFrame(-1.49, shop.side - 0.6), shopFrame(-1.46, shop.side), shopFrame(0, shop.front), beside(row, 3, -4.66)],
  },
  // The Elm Tree, round to the narrow strip along Elm Street
  {
    kerb: [
      ...bend(beside(eden, 10.6, -2.3), elmFrame(-0.9, 0.55), elmFrame(1.4, 0.5)),
      elmFrame(9.5, 0.86),
      elmFrame(elm.end + 0.1, 1.55),
    ],
    back: [
      elmFrame(elm.end, elm.wing - 0.05),
      elmFrame(elm.splay[1], elm.wing - 0.05),
      elmFrame(elm.splay[0], elm.link - 0.05),
      elmFrame(elm.gable[1], elm.link - 0.05),
      elmFrame(elm.gable[1], elm.main - 0.05),
      elmFrame(-0.02, elm.main - 0.05),
    ],
  },
]

/** Tarmac below the roads where the kerbs leave gaps: the west end, and the way to City Road. */
export const aprons: Vec2[][] = [
  [
    cricketFrame(-1, 0.3),
    cricketFrame(5.15, 0.01),
    cricketFrame(6.34, -1.2),
    cricketFrame(5.98, -22.3),
    cricketFrame(7.5, -22.3),
    cricketFrame(8, -5),
    cricketFrame(9, -4),
    [817.6, -118.4],
    elmFrame(0.4, -6.05),
    elmFrame(0.02, -1),
    beside(eden, 11.8, -3.2),
    beside(eden, 11.8, 1.6),
    shopFrame(-1.5, shop.side),
    shopFrame(-0.02, shop.front),
    shopFrame(6, shop.front + 0.02),
    beside(row, 9, -1.4),
    beside(row, 9, 1),
  ],
  [
    rowFrame(45.52, -1.5),
    pressFrame(-0.12, -2.4),
    pressFrame(-0.12, -1.2),
    pressFrame(1.3, 0),
    beside(row, 64, -3),
    beside(row, 64, 2),
    beside(row, 55, 2),
    rowFrame(43.4, 0.05),
  ],
  // Paving under the awning of The Free Press
  [pressFrame(9.78, -0.9), pressFrame(9.78, -5.1), pressFrame(12.7, -5.1), pressFrame(12.7, -0.2), pressFrame(9.78, -0.1)],
]
/** Shrubs behind the pales, as [along, out, height, width]. */
export const shrubs = [
  [14, -2.1, 1.5, 1.4],
  [16.2, -2.3, 1.9, 1.6],
  [18.4, -2.1, 1.4, 1.5],
  [20.4, -2.4, 1.8, 1.5],
]
export const bollards: Vec2[] = [
  // The corner of the shop, the corner of The Elm Tree and both ends of the path to City Road
  beside(eden, 4.9, 1.05),
  elmFrame(-0.55, 0.12),
  [872.7, -85.55],
  [885.3, -104.4],
]
const path = 'w3986843'
/** Path from the alley beside The Free Press past the planters of 25a to 25c, on the map. */
const cityA = frontFrame(points('w172019954'), 0),
  cityRow = frontFrame(points('w171421250'), 3)
/** Paving along the path: up to both walls of the alley, then up to the fronts of City Road. */
export const paths: Vec2[][] = [
  [
    pressFrame(-0.12, -1.4),
    pressFrame(0.04, -17.2),
    beside(path, 22, 1.6),
    beside(path, 28, 2.4),
    beside(path, 28, -2.4),
    beside(path, 21, -2.4),
    rowFrame(45.44, -13.9),
    rowFrame(45.5, -1.65),
  ],
  [
    beside(path, 28, 2.4),
    beside(path, 36, 1.75),
    beside(path, 53, 1.5),
    cityRow(13, 1.4),
    cityRow(13, 0.02),
    cityRow(0, 0.02),
    cityRow(-1.83, -0.86),
    frontFrame(points('w172019953'), 0)(3.7, -0.7),
    cityA(0, -0.7),
    cityA(-1.2, 0.3),
    beside(path, 28, -2.4),
  ],
]
/** Yard wall behind No. 6 with the name of 25 City Road, seen on 28 May 2024, and the fence of the public house. */
export const nameWall: Vec2[] = [rowFrame(45.35, -13.8), rowFrame(45.3, -17.3), rowFrame(35.75, -17.3)]
export const fence: Vec2[] = [pressFrame(0.1, -17.3), beside(path, 23.6, 1.55), beside(path, 27.4, 2.6)]
export const lamp = beside(path, 24.6, 1.45)
/** Raised bed at the closed end of City Road, seen on 22 February 2008. Its outline is an estimate. */
export const bed: Vec2[] = [
  beside(path, 37.6, 2.2),
  beside(path, 38.6, 1.8),
  beside(path, 46.4, 1.8),
  beside(path, 47.2, 2.4),
  beside(path, 46.6, 3.9),
  beside(path, 39.4, 4.9),
  beside(path, 38, 4.4),
]
const tree = beside(path, 42.6, 3.3)

export default {
  bounds: [808, -138, 903, -74],
  ways: Object.keys(kerbs),
  kerbs,
  trees: [[...tree, 8.5, 6.5, 'Acer']],
  walls: [
    ['bed', [...bed, bed[0]], 0.22, 0.45],
    ['name-wall', nameWall, 0.24, 2.2],
    ['fence', fence, 0.1, 1.85],
  ],
  solids: [
    ['lamp', plot(lamp, 0, 0.2, 0.2), 5],
    ...bollards.map((at, i): [string, ReturnType<typeof plot>, number] => ['bollard-' + i, plot(at, 0, 0.18, 0.18), 1]),
    ...shrubs.map(([u, v, high, wide], i): [string, ReturnType<typeof plot>, number] => [
      'shrub-' + i,
      plot(pressFrame(u, v), 0, wide * 0.85, wide * 0.85),
      high,
    ]),
  ],
} satisfies PlacePlan
