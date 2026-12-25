import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Kimberley Road from Hamilton Road to the boathouses. The homes are in
// streets/w3994644.ts on the east side and streets/w3994643.ts on the west.
//
// The road is about 8.1 m wide between its kerbs and lies up to 1 m further east
// than its mapped line. The kerbs are read from the bare ground of the Environment
// Agency 1 m height survey of 11 December 2019 and fitted to the mapped fronts. The
// parked cars stand within a metre or two of where that survey caught them, with room
// to cross before every pair of doors. Trees that were bare then are placed after the
// photographs named in places/kimberleyRoad.ts.

const axis: Vec2[] = [
  [873, -1162.7],
  [867.6, -1090.7],
  [840.2, -899.4],
  [837.8, -890.6],
]
const legs = axis.slice(1).map((b, i) => {
  const [x, z] = axis[i],
    d = Math.hypot(b[0] - x, b[1] - z)
  return { x, z, d, u: (b[0] - x) / d, v: (b[1] - z) / d }
})
/** Metres along the mapped line from Hamilton Road, then metres to its east. Negative is west. */
export function at(s: number, east: number): Vec2 {
  let i = 0,
    from = 0
  while (i < legs.length - 1 && s > from + legs[i].d) from += legs[i++].d
  const { x, z, d, u, v } = legs[i]
  // Turn slowly through each bend, so that the kerbs keep their distance.
  const turn = (j: number, t: number) => {
    const next = legs[j]
    return next ? [u + (next.u - u) * t, v + (next.v - v) * t] : [u, v]
  }
  const back = Math.max(0, 4 - (s - from)) / 8,
    on = Math.max(0, 4 - (from + d - s)) / 8
  const [p, q] = back ? turn(i - 1, back) : turn(i + 1, on)
  const l = Math.hypot(p, q)
  return [x + u * (s - from) + (q / l) * east, z + v * (s - from) - (p / l) * east]
}

/** Distance from the mapped line by station, straight between the entries. */
type Edge = [s: number, off: number][]
export const lineAt = (edge: Edge, s: number) => {
  const i = Math.max(
    1,
    edge.findIndex(([t]) => t >= s)
  )
  const [a, p] = edge[i - 1],
    [b, q] = edge[i]
  return p + ((q - p) * (Math.min(b, Math.max(a, s)) - a)) / (b - a)
}
/** Kerbs, and the garden walls behind the pavements. */
export const edges = {
  east: [
    [0, 5],
    [72, 4.85],
    [126, 4.8],
    [165, 5],
    [192, 4.2],
    [276, 4.15],
  ],
  west: [
    [0, -3],
    [72, -3.15],
    [126, -3.2],
    [168, -3.1],
    [190, -4],
    [276, -4.1],
  ],
  eastWall: [
    [0, 7.1],
    [58, 7.1],
    [70, 6.8],
    [126, 6.8],
    [128, 6.95],
    [174, 7],
    [190, 6.15],
    [276, 6.15],
  ],
  westWall: [
    [0, -5.05],
    [168, -5.05],
    [186, -5.45],
    [207, -5.45],
    [210, -6.1],
    [276, -6.1],
  ],
} satisfies Record<string, Edge>

export type Parked = { at: Vec2; towards: Vec2; paint: number; scale: number }
/** Cars at one kerb. Those on the west face south and those on the east north, but for a few. */
const row = (side: 1 | -1, cars: [s: number, paint: number, turned?: true][]): Parked[] =>
  cars.map(([s, paint, turned]) => {
    const kerb = lineAt(side > 0 ? edges.east : edges.west, s),
      a = at(s - 1, 0),
      b = at(s + 1, 0),
      d = Math.hypot(b[0] - a[0], b[1] - a[1]) * (side < 0 === !turned ? 1 : -1)
    return {
      at: at(s, kerb - side * 1.08),
      towards: [(b[0] - a[0]) / d, (b[1] - a[1]) / d],
      paint,
      scale: 1 - (paint % 3) * 0.058,
    }
  })
export const cars = [
  ...row(1, [
    [15, 4],
    [25.1, 1],
    [30.8, 2, true],
    [35.4, 6],
    [42.4, 3],
    [47.9, 4],
    [55, 2],
    [60.5, 0, true],
    [67.2, 3],
    [71.9, 1],
    [78.7, 3],
    [96.6, 6],
    [102.6, 2],
    [106.9, 0],
    [114, 2, true],
    [118.1, 4],
    [125, 1],
    [135.8, 4],
    [150, 5],
    [196.8, 4],
    [202.7, 6],
    [210, 2, true],
    [215.9, 3],
    [223, 1],
    [233.5, 4],
    [243.2, 0],
    [255, 2],
  ]),
  ...row(-1, [
    [15.8, 2],
    [27.4, 6],
    [33.9, 4],
    [40.4, 1, true],
    [47, 7],
    [59, 3],
    [70.6, 4],
    [77, 0],
    [83.4, 2, true],
    [90, 6],
    [96.6, 4],
    [103.2, 1],
    [109.8, 5],
    [116.4, 2],
    [131.2, 6],
    [137.8, 3],
    [202.8, 2],
    [219.6, 4],
    [235, 1],
  ]),
]

/** Timber poles on the east pavement. The first two are seen, the others follow at the same distance. */
export const poles: Vec2[] = [at(60, 5.2), at(113.2, 5.12), at(167.6, 5.3), at(226, 4.5)]
/** Lamps on the west pavement. The second and third are seen, the third in front of 35. */
export const lamps: Vec2[] = [at(8.4, -3.3), at(68.5, -3.45), at(113.5, -3.45), at(190.5, -4.3), at(248, -4.4)]
/** Cast-iron vent of the sewer, between 24 and 26. */
export const vent = at(81.6, 5.2)
/** Blue board and the plates of the parking bays, on posts at the kerb and beside the wall of 45. */
export const board = at(104.6, 5.12),
  plates = [at(73.6, 5.1), at(143, -4.85)]
/** Hedge across the plot between 50 and 52. */
export const plotHedge: Vec2[] = [at(152.2, 7.35), at(157.7, 7.4)]

type Corners = [Vec2, Vec2, Vec2, Vec2]
const box = ([x, z]: Vec2, half: number): Corners => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
const outline = ({ at: [x, z], towards: [u, v], scale }: Parked): Corners => {
  const corner = (along: number, across: number): Vec2 => [
    x + u * along * scale - v * across,
    z + v * along * scale + u * across,
  ]
  return [corner(-2.2, -0.9), corner(2.2, -0.9), corner(2.2, 0.9), corner(-2.2, 0.9)]
}
const post = (name: string, half: number, height: number) => (p: Vec2, i: number) =>
  [name + '-' + i, box(p, half), height] as [string, Corners, number]
const tree = (s: number, east: number, height: number, crown: number, genus?: string) => {
  const [x, z] = at(s, east)
  return [+x.toFixed(2), +z.toFixed(2), height, crown, genus] as [number, number, number, number, string?]
}

export default {
  bounds: [829, -1163, 882, -886],
  ways: ['w3994644'],
  unraised: ['w3994644'],
  // Front gardens, from north to south.
  trees: [
    tree(69.6, 7.7, 6, 4.4, 'Magnolia'),
    tree(78.9, 7.7, 3.4, 3),
    tree(117.4, 7.6, 5.9, 4),
    tree(142.4, 7.9, 9.8, 5.4),
    tree(157.4, 8.3, 4.6, 3),
    tree(156, 14.4, 4.3, 3.8),
    tree(174.6, 8.4, 4.9, 4.4),
    tree(74.3, -6.3, 7, 5),
    // In front of 37 in an agents' picture: https://www.rightmove.co.uk/properties/87867987
    tree(115.5, -6.2, 4.8, 3.8),
    tree(141.4, -6.3, 8.5, 5),
  ],
  walls: [['plot', plotHedge, 0.6, 1.4]],
  solids: [
    ...cars.map((car, i): [string, Corners, number] => ['car-' + i, outline(car), 1.45]),
    ...poles.map(post('pole', 0.14, 8)),
    ...lamps.map(post('lamp', 0.09, 5)),
    ...[vent].map(post('vent', 0.24, 8)),
    ...[board, ...plates].map(post('sign', 0.05, 3)),
  ],
} satisfies PlacePlan
