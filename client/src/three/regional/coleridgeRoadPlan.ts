import type { Vec2 } from '../../geo'
import type { Tree } from './castleEndTrees'
import type { PlacePlan } from './places'
import { depths, offset, parallel, plot, type Edge, type Quad } from './yardPlan'

// What stands along Coleridge Road between its homes, as plain data: the crossing at Greville
// Road, the corner of Brackyn Road, the signals at Davy Road and Radegund Road, and the edge of
// the recreation ground. The homes and their gardens are in the street files w23911338.ts,
// w1113730550.ts and w3301612.ts, lamps, poles and parked cars in those and in w23911337.ts.
//
// Photographs by John Sutton, CC BY-SA 2.0, geograph.org.uk/photo/:
// - 776701 (25 April 2008), 6318883 (12 November 2019), 7648298 (10 November 2023): signals,
//   zigzags and yellow lines at the crossing near Greville Road
// - 6412034 (12 March 2020), 7439282 (24 March 2023), 7728869 (15 March 2024), 6793228 (1 April
//   2021): the magnolia, the palm and the large evergreen south of the path to Malta Road
// - 6239866 (17 August 2019), 6066801 (22 February 2019), 6030363: shrubs before 66 and 68
// - 3543517 (1 July 2013), 4741243 (16 November 2015), 3375955 (18 March 2013), 6855254 (2 June
//   2021), 7787686 (2 June 2024): signals, fingerpost, signs, conifer and fence at the crossroads
// - 4807665 (28 January 2016), 6056798 (7 February 2019), 8175988 (21 October 2025), 5459451
//   (12 July 2017), 7992233 (9 March 2025), 5922236 (28 September 2018): railings, grass, limes,
//   purple plums, shelter and bin along the recreation ground
// - 6337654 (6 December 2019), 5303909 (7 March 2017), 8096633 (15 July 2025): the gate, its
//   boards and the trees inside
// - 3594668 (11 August 2013), 6398704 (25 February 2020), 6689475 (27 November 2020): birches
//   at Fanshawe Road. 7350983 (27 November 2022): the sumach before 131 and 133
// N Chadwick, CC BY-SA 2.0, 7151782 and 7151792 (25 June 2021): signals, zigzags, red cycle lane.
//
// The 1 m height survey of 11 December 2019 has the conifer (16 m high, 12 m wide), the back of
// the shelter and the stems of some plums. It misses the bare limes, so their spacing is read from
// the photographs to a few metres. Heights and crowns of all other trees are estimates, and so
// are the lengths of the painted lines. The magnolia is drawn in leaf with a few late flowers,
// because the walk is set in summer.

/** Coleridge Road from Fanshawe Road to Davy Road, then to Hobart Road, then to the first bend. */
export const rec: Vec2[] = [
  [1944, 1484],
  [1981.1, 1317.8],
  [2000.5, 1228.4],
]
export const north: Vec2[] = [
  [2000.5, 1228.4],
  [2026.9, 1089.6],
]
export const greville: Vec2[] = [
  [2026.9, 1089.6],
  [2052.7, 972.6],
  [2064.1, 925.2],
  [2078.1, 860.2],
]
/** From Fanshawe Road to Cherry Hinton Road, and Fanshawe Road from the west. */
export const south: Vec2[] = [
  [1944, 1484],
  [1931.6, 1543.7],
  [1914.1, 1622],
  [1874.4, 1776.5],
]
export const fanshawe: Vec2[] = [
  [1838.2, 1461.1],
  [1944, 1484],
]
export const davy: Vec2[] = [
  [1905.7, 1207.9],
  [2000.5, 1228.4],
]
export const radegund: Vec2[] = [
  [2000.5, 1228.4],
  [2481, 1330.9],
]
/** Yaw of something that looks along a line, or back along it. */
export const look = (line: Vec2[], s: number, back = false) => {
  const [a, b] = [offset(line, s, 0), offset(line, s + 0.1, 0)]
  return Math.atan2(b[0] - a[0], b[1] - a[1]) + (back ? Math.PI : 0)
}

export type Signal = { at: Vec2; faces: number[]; go: boolean }
const box = ([x, z]: Vec2, size = 0.14): Quad => plot([x, z], 0, size, size)

// Crossroads. Two poles serve both ways along Coleridge Road. Each stands on the left of the
// traffic that stops beside it.
export const crossSignals: Signal[] = [
  { at: offset(rec, 247.6, -3.45), faces: [look(rec, 240, true), look(rec, 240)], go: true },
  { at: offset(north, 14.6, 3.45), faces: [look(north, 14), look(north, 14, true)], go: true },
  { at: offset(davy, 82.2, -3.45), faces: [look(davy, 80, true)], go: false },
  { at: offset(radegund, 14.2, 3.45), faces: [look(radegund, 14)], go: false },
]
/** Black fingerpost with a white-edged board, on the west pavement south of the crossroads. */
export const fingerpost = { at: offset(rec, 239.5, -5.2), yaw: look(rec, 240, true) }
/** Fence of slim boards round the garden of 98, under the conifer. */
export const cornerFence: Edge = {
  kind: 'palings',
  line: [
    [1996.2, 1218.6],
    [1982.6, 1215.9],
  ],
  height: 1.05,
  tint: '#857a68',
}
/**
 * Garden wall of 115 with piers and a scalloped top, along Radegund Road and Coleridge Road:
 * photographs by John Sutton, geograph.org.uk/photo/6947810 (30 August 2021) and 7038082
 * (7 December 2021). Its height and the distance between its piers are read from them.
 */
export const scallops: Vec2[][] = [
  [
    [2021.8, 1244.4],
    [2003.88, 1240.4],
    [2002.77, 1245.4],
  ],
  [
    [2002.5, 1246.6],
    [2001.5, 1251.3],
  ],
]
export const scallopHigh = 1.12
/** Name plate on short posts against this wall, near the corner. */
export const radegundPlate = { at: [2006.06, 1240.58] as Vec2, yaw: 2.92 }
/** Shrub at the corner behind this wall. */
export const cornerShrub: Edge = {
  kind: 'leaves',
  line: [
    [2005.6, 1242.6],
    [2005.2, 1244],
  ],
  height: 2.1,
  depth: 1.6,
  tint: '#4d6a38',
}
export const conifer: NonNullable<PlacePlan['trees']>[number] = [1993.4, 1215.7, 15.6, 10, 'Taxus']

// Edge of the recreation ground. Distances run along `rec` from Fanshawe Road.
const rail = -8.7
export const gate = { from: 168.5, to: 172.7 }
export const gatePier = 0.24
export const railings: Vec2[][] = [parallel(rec, 85.6, gate.from, rail), parallel(rec, gate.to, 246.6, rail)]
export const railingHigh = 1.3
export const gateEnds: [Vec2, Vec2] = [offset(rec, gate.from, rail), offset(rec, gate.to, rail)]
export const intoPark = Math.atan2(1958.6 - 1981.1, 1311.9 - 1317.8)
/** Grass from the back of the pavement to the mapped lawn, on both sides of the way in. */
export const verge: Vec2[][] = [
  [...parallel(rec, 85.4, 167.6, -5.6), ...parallel(rec, 85.4, 167.6, -12.2).reverse()],
  [...parallel(rec, 173.6, 247.4, -5.6), ...parallel(rec, 173.6, 247.4, -12.6).reverse()],
]
/** Tarmac between the pavement and the gate. */
export const apron: Vec2[] = [
  offset(rec, 166.4, -5.5),
  offset(rec, 174.8, -5.5),
  offset(rec, gate.to + 0.2, -9.6),
  offset(rec, gate.from - 0.2, -9.6),
]
export const shelterSize = { wide: 3.9, deep: 1.35, high: 2.35 }
const shelterAt = 181
/** The shelter stands on tarmac before the railings, open to the road. */
export const shelter = { at: offset(rec, shelterAt, -7.65), yaw: look(rec, shelterAt) - Math.PI / 2 }
export const shelterPad: Vec2[] = [
  offset(rec, shelterAt - 4.2, -5.5),
  offset(rec, shelterAt + 2.6, -5.5),
  offset(rec, shelterAt + 2.6, -8.5),
  offset(rec, shelterAt - 4.2, -8.5),
]
export const bin = { at: offset(rec, shelterAt - 2.75, -7.4), yaw: shelter.yaw }
export const boards = [
  { at: offset(rec, gate.from - 1.4, -8.2), yaw: shelter.yaw },
  { at: offset(rec, gate.to + 1.4, -8.2), yaw: shelter.yaw },
]
/** Evergreen shrubs inside the railings, near the lavatories and at the south end, and one opposite. */
export const thickets: Edge[] = [
  { kind: 'leaves', line: parallel(rec, 213.5, 226, -10.1), height: 2.5, depth: 1.6, tint: '#5d7740' },
  { kind: 'leaves', line: parallel(rec, 87, 91.5, -10.2), height: 1.9, depth: 1.5, tint: '#4f6b3a' },
  // The large variegated shrub in the garden of 131, 7350983.
  {
    kind: 'leaves',
    line: [
      [1988.86, 1317.97],
      [1988.59, 1319.34],
    ],
    height: 2.4,
    depth: 1.7,
    tint: '#93a07c',
  },
]
// The scanned leaf is green, so a purple crown needs a mauve tint.
const purple = ['#84436f', '#74395f', '#8e4c6c', '#663452']
const plum = (s: number, r: number, h: number, spread: number): Tree => ({
  at: offset(rec, s, r),
  h,
  r: spread,
  clear: 1.9,
  girth: 0.17,
  tints: purple,
  bark: '#574c47',
  limbs: 14,
  sprays: 44,
  size: 0.72,
  tight: 0.95,
  stems: 3,
})
export const plums: Tree[] = [
  plum(206.6, -11.3, 7.2, 3.7),
  plum(235.4, -10.9, 6.4, 3.1),
  plum(103, -11.2, 7.4, 3.9),
  plum(94.8, -12.4, 6.8, 3.5),
]
const tree = (
  line: Vec2[],
  s: number,
  r: number,
  h: number,
  crown: number,
  genus: string
): NonNullable<PlacePlan['trees']>[number] => {
  const [x, z] = offset(line, s, r).map((v) => Math.round(v * 10) / 10)
  return [x, z, h, crown, genus]
}
/** Limes behind the railings, then the trees at the way in and in the gardens opposite. */
export const recTrees = [
  tree(rec, 112.4, -11.4, 11.5, 7.6, 'Tilia'),
  tree(rec, 121.5, -11.6, 12.4, 8.2, 'Tilia'),
  tree(rec, 130.8, -11.3, 12, 7.8, 'Tilia'),
  tree(rec, 140, -11.6, 12.8, 8.4, 'Tilia'),
  tree(rec, 149.4, -11.4, 12.2, 8, 'Tilia'),
  tree(rec, 158.6, -11.8, 11.6, 7.6, 'Tilia'),
  tree(rec, 186.4, -11.4, 12.4, 8.2, 'Tilia'),
  tree(rec, 196, -11.8, 12, 8, 'Tilia'),
  tree(rec, 228.6, -12.6, 11.4, 7.2, 'Tilia'),
  tree(rec, 243.6, -13.4, 11.8, 8, 'Tilia'),
  // Birch and willow beside the path, seen from the gate in 2019 and 2025.
  tree(rec, 177.6, -17.4, 11, 6.4, 'Betula'),
  tree(rec, 163.2, -17.8, 10.5, 8.6, 'Salix'),
]

/** Garden trees that mark the road in the photographs, and the limes on the verges of Fanshawe Road. */
export const gardenTrees = [
  tree(rec, 29.3, -8.8, 6.4, 2.6, 'Cupressus'),
  tree(rec, 127.6, 9.4, 4.6, 3.6, 'Acer'),
  tree(rec, 133.4, 10.2, 8.4, 4.4, 'Robinia'),
  tree(rec, 139, 7.6, 8.8, 5, 'Betula'),
  tree(rec, 167.1, 7.3, 4.8, 5, 'Rhus'),
  tree(fanshawe, 63, -4.1, 10.4, 8.4, 'Tilia'),
  tree(fanshawe, 48, -4.1, 9.8, 8, 'Tilia'),
  tree(fanshawe, 31, -4.1, 8.8, 7.2, 'Tilia'),
  tree(fanshawe, 78, 4.1, 10.2, 8.2, 'Tilia'),
  tree(fanshawe, 46, 4.1, 9.2, 7.6, 'Tilia'),
  tree(south, 14.6, 7.6, 11, 6.2, 'Betula'),
  tree(south, 121.4, 8.6, 5.4, 4, 'Sorbus'),
  // Behind the fence south of 205, 5383636 (9 May 2017).
  [1886.4, 1757.5, 6.4, 4.4, 'Malus'] as NonNullable<PlacePlan['trees']>[number],
]
export const crossTrees = [tree(north, 118.5, -8.2, 6.4, 4.6, 'Prunus')]

/**
 * Dormer in the south slope of 133, hung with red tiles, with white windows: photographs 3375968
 * (18 March 2013) by John Sutton. Its size is an estimate, and it may have changed since.
 */
export const dormer = {
  at: [1996.39, 1327.47] as Vec2,
  yaw: Math.atan2(-0.19764, 0.98028),
  foot: 5.92,
  top: 7.48,
  wide: 2.1,
  deep: 2.4,
}

// Painted lines, all on the carriageway.
export const kerbLines: [line: Vec2[], span: Vec2, side: -1 | 1][] = [
  [rec, [165, 247], -1],
  [rec, [166, 246], 1],
  [north, [13, 48], -1],
  [north, [13, 46], 1],
  [greville, [141, 151], -1],
  [greville, [141, 151], 1],
  [greville, [188, 206], -1],
  [greville, [188, 206], 1],
  [rec, [6.5, 16], -1],
]

// Signal crossing on the cycle route north of Greville Road, 168.6 m from Hobart Road.
const crossing = 168.6
export const crossingSignals: Signal[] = [
  {
    at: offset(greville, crossing - 2.7, -3.45),
    faces: [look(greville, 165, true), look(greville, 165)],
    go: true,
  },
  {
    at: offset(greville, crossing + 2.7, 3.45),
    faces: [look(greville, 172), look(greville, 172, true)],
    go: true,
  },
]
export const zigzags: [span: Vec2, r: number][] = [
  [[crossing - 17.5, crossing - 3.6], -2.55],
  [[crossing - 17.5, crossing - 3.6], 2.55],
  [[crossing + 3.6, crossing + 17.6], -2.55],
  [[crossing + 3.6, crossing + 17.6], 2.55],
]
/** Rows of studs that lead over the road. */
export const studs = [crossing - 1.5, crossing + 1.5]
export const stops = [crossing - 3.1, crossing + 3.1]

/** In front of the last home before the path to Malta Road, and of the first one behind it. */
export const magnolia: Tree = {
  at: offset(greville, 95, 9.4),
  h: 4.9,
  r: 2.5,
  clear: 1.4,
  girth: 0.12,
  tints: ['#7f9c5c', '#6f8c4f', '#8aa866', '#5f7c46', '#7f9c5c', '#c98ea4'],
  bark: '#7d776c',
  limbs: 15,
  sprays: 40,
  size: 0.56,
  tight: 1,
  stems: 3,
}
export const northTrees = [tree(greville, 85.3, 9.3, 3.4, 2.4, 'Trachycarpus')]
export const northBushes: Edge[] = [
  // The dense evergreen south of the palm.
  {
    kind: 'leaves',
    line: parallel(greville, 76.9, 78.3, 10.1),
    height: 3.6,
    depth: 2.2,
    tint: '#4b6840',
  },
  // Loose shrubs behind the front fences of 66 and 68.
  {
    kind: 'leaves',
    line: parallel(greville, 13.3, 14.9, -7.15),
    height: 1.6,
    depth: 1.3,
    tint: '#6a7a4a',
  },
  {
    kind: 'leaves',
    line: parallel(greville, 11.3, 12.5, -7.3),
    height: 1.7,
    depth: 1.3,
    tint: '#5c7446',
  },
]
/** Leaves spread past the ends of their line and a little over their depth. */
const spread = ({ kind, line, depth = 0 }: Edge): Vec2[] => {
  if (kind !== 'leaves') return line
  const reach = (from: Vec2, to: Vec2): Vec2 => {
    const t = (depth * 0.35) / Math.hypot(to[0] - from[0], to[1] - from[1])
    return [to[0] + (to[0] - from[0]) * t, to[1] + (to[1] - from[1]) * t]
  }
  return [reach(line[1], line[0]), ...line.slice(1, -1), reach(line[line.length - 2], line[line.length - 1])]
}
const guard = (edge: Edge, i: number, name: string): NonNullable<PlacePlan['walls']>[number] => [
  name + '-' + i,
  spread(edge),
  edge.depth ?? depths[edge.kind],
  edge.height,
]
const poles = (name: string, signals: Signal[]) =>
  signals.map(({ at }, i): NonNullable<PlacePlan['solids']>[number] => [name + '-' + i, box(at), 4])
const stems = (name: string, trees: Tree[]) =>
  trees.map(({ at, girth }, i): NonNullable<PlacePlan['solids']>[number] => [
    name + '-' + i,
    box(at, girth * 2.4),
    3,
  ])

export const crossGuards = {
  walls: [
    guard(cornerFence, 0, 'fence'),
    guard(cornerShrub, 0, 'shrub'),
    ...scallops.map((line, i): NonNullable<PlacePlan['walls']>[number] => [
      'scallops-' + i,
      line,
      0.3,
      scallopHigh,
    ]),
  ],
  solids: [
    ...poles('signal', crossSignals),
    ['fingerpost', box(fingerpost.at), 3] as NonNullable<PlacePlan['solids']>[number],
  ],
}
export const northGuards = {
  walls: northBushes.map((edge, i) => guard(edge, i, 'bush')),
  solids: [...poles('signal', crossingSignals), ...stems('magnolia', [magnolia])],
}
const { wide, deep, high } = shelterSize
/** A piece of the shelter: along its back, then from its back to the road. */
const piece = (u: number, v: number, w: number, d: number): Quad => {
  const c = Math.cos(shelter.yaw),
    s = Math.sin(shelter.yaw),
    [x, z] = shelter.at
  return plot([x + u * c + v * s, z - u * s + v * c], shelter.yaw, w, d)
}
export const recGuards = {
  walls: [
    ...railings.map((line, i): NonNullable<PlacePlan['walls']>[number] => [
      'rails-' + i,
      line,
      0.08,
      railingHigh,
    ]),
    ...thickets.map((edge, i) => guard(edge, i, 'shrubs')),
  ],
  solids: [
    ...stems('plum', plums),
    ['shelter-back', piece(0, -deep / 2, wide, 0.08), high],
    ['shelter-near', piece(-wide / 2, -0.17, 0.1, deep - 0.35), high],
    ['shelter-far', piece(wide / 2, -0.17, 0.16, deep - 0.35), high],
    ['shelter-seat', piece(-0.3, -deep / 2 + 0.3, wide - 1.2, 0.26), 0.55],
    ['bin', plot(bin.at, bin.yaw, 0.56, 0.56), 1.2],
    ...boards.map(({ at, yaw }, i) => ['board-' + i, plot(at, yaw, 1.02, 0.12), 2.2]),
    ...gateEnds.map((at, i) => ['pier-' + i, plot(at, intoPark, 0.3, 0.3), 1.7]),
    // The open leaves.
    ...gateEnds.map((at, i) => {
      const s = i ? -1 : 1,
        [c, n] = [Math.cos(intoPark), Math.sin(intoPark)]
      const [u, v] = [s * 0.06, 1]
      return ['leaf-' + i, plot([at[0] + u * c + v * n, at[1] - u * n + v * c], intoPark, 0.06, 1.75), 1.2]
    }),
  ] as NonNullable<PlacePlan['solids']>,
}
