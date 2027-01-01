import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { bushes, guards, parked, plot, post, type Yard } from '../../yardPlan'

// All measurements start at the left end of the frontage as seen from outside.
// DTM/DSM roof strips and address points give the offsets from the older map.
// The doorway and sitting room are inset behind the integral store and bedroom.
export const span = 7.66,
  depth = 7.6
export const porch = { left: 1.05, right: 4.3, inset: 0.84 }
const southYaw = -3.075031
const south = frameAt([-1861.703, 2684.444], southYaw)
type Run = {
  id: string
  at: Vec2
  yaw: number
  count: number
  ridge: number
  first: number
}
export const rows = [
  { id: 'w179424799', at: south(0, 0), yaw: southYaw, count: 4, ridge: 4.68, first: 1 },
  {
    id: 'w179424799',
    at: south(4 * span, -3.78),
    yaw: southYaw,
    count: 3,
    ridge: 4.68,
    first: 5,
  },
  {
    id: 'w179424799',
    at: south(7 * span, -7.59),
    yaw: southYaw,
    count: 2,
    ridge: 4.68,
    first: 8,
  },
  {
    id: 'w179424814',
    at: [-1931.744, 2677.398],
    yaw: 1.323152,
    count: 8,
    ridge: 4.61,
    first: 10,
  },
  {
    id: 'w179424778',
    at: [-1909.741, 2624.683],
    yaw: -0.251653,
    count: 4,
    ridge: 4.69,
    first: 18,
  },
  {
    id: 'w179424769',
    at: [-1869.481, 2653.858],
    yaw: 1.327278,
    count: 3,
    ridge: 4.69,
    first: 22,
  },
] satisfies Run[]
export type Row = (typeof rows)[number]

const rowFrame = ({ at, yaw }: Run) => frameAt(at, yaw)
function bungalowWall(row: Run) {
  const line = rowFrame(row)
  const ring: Vec2[] = [line(0, 0)]
  for (let i = 0; i < row.count; i++) {
    const a = i * span + porch.left,
      b = i * span + porch.right
    ring.push(line(a, 0), line(a, -porch.inset), line(b, -porch.inset), line(b, 0))
  }
  const width = row.count * span
  ring.push(line(width, 0), line(width, -depth), line(0, -depth))
  return ring
}

// A higher two-storey section ends the eastern run. On the garden side
// there is a low single-storey extension and a narrower outbuilding.
const east = rowFrame(rows[5])
const southEnd: Vec2[] = [
  [-11.16, -0.14],
  [0, -0.14],
  [0, -7.03],
  [-0.36, -7.03],
  [-0.36, -12.04],
  [-0.76, -12.04],
  [-0.76, -18.22],
  [-3.36, -18.22],
  [-3.36, -12.04],
  [-3.83, -12.04],
  [-3.83, -7.03],
  [-11.16, -7.03],
]
// Keep the mapped through path on the east open. The back wall of the
// communal hall stays just inside the map edge, clear of w1159246127.
export const hallYaw = -1.813444
export const hallAt: Vec2 = [-1903.715, 2638.173]
const hall = frameAt(hallAt, hallYaw)
const hallOutline: Vec2[] = [
  [0.59, -0.33],
  [5.54, -0.33],
  [5.54, 1.23],
  [10.45, 1.23],
  [10.45, 3.51],
  [17.64, 3.51],
  [17.64, 1.24],
  [20.76, 1.24],
  [20.76, -3.21],
  [0.59, -3.21],
]
const situated = (line: Frame, pts: Vec2[]) => pts.flatMap(([x, z]) => line(x, z))

export const tabrumWalls = {
  w179424799: {
    corners: 12,
    ring: bungalowWall(rows[0]).flat(),
    parts: [bungalowWall(rows[1]).flat(), bungalowWall(rows[2]).flat()],
  },
  w179424814: { corners: 4, ring: bungalowWall(rows[3]).flat() },
  w179424778: { corners: 4, ring: bungalowWall(rows[4]).flat() },
  w179424769: { corners: 6, ring: bungalowWall(rows[5]).flat(), parts: [situated(east, southEnd)] },
  w179424777: { corners: 10, ring: situated(hall, hallOutline) },
}

const west = rowFrame(rows[3])
const paths: NonNullable<Yard['paving']> = []
const path = (line: Frame, l: number, r: number, from: number, to: number, finish = 'stone:#948c7c') =>
  paths.push({ ring: [line(l, from), line(r, from), line(r, to), line(l, to)], finish, y: 0.022 })

// Lanes across open grass. Each meets the nearest public path, including
// the path returning at an angle by the last of the three on Stulpfield.
for (const row of rows) {
  const line = rowFrame(row)
  for (let i = 0; i < row.count; i++) {
    const x = i * span + 3.81,
      no = row.first + i
    const reach =
      no < 10
        ? 8.06 + (no - 1) * 0.06 + (no > 4 ? 3.78 : 0) + (no > 7 ? 3.81 : 0)
        : no < 18
          ? x < 17
            ? 3.3 + 0.094 * x
            : 2.45
          : no < 22
            ? 5.2
            : 6.74 - x * 0.048
    const half = no === 7 ? 0.315 : 0.396
    path(line, x - half, x + half, -0.12, reach, no === 7 ? 'stone:#807461' : 'stone:#a39d8f')
  }
}
// Low screen by the return of the hall, old columns by the kerb.
export const posts = [west(23.37, 1.73), west(50.05, 2.18)]
const screen = [west(23.9, 13.35), west(28.85, 13.35)]
export const fence = south(6 * span + 0.19, -3.78)
export const latticeYaw = southYaw
export const hallTree = west(31.42, 13.34)
export const flowering = east(13.28, 9.25)
// The turning head extends beyond the end of the mapped road. The cross
// footpath remains clear along its far end. Keep the entrance to the hall.
path(west, 43.41, 50.1, 3.72, 11.36, 'asphalt:#807873')
path(west, 40.83, 46.27, 11.36, 17.623, 'asphalt:#847b72')
path(west, 43.28, 57.83, 2.16, 3.73, 'pavement:#9b9187')
path(hall, 4.22, 9.74, -0.21, 6.51, 'asphalt:#897f75')
path(east, -8.43, -7.51, -0.24, 7.42)

const plants: NonNullable<Yard['shrubs']> = [
  [...south(6 * span + 5.46, -2.74), 1.35, '#72673e'],
  [...south(6 * span + 6.52, -2.49), 1.66, '#625a34'],
  [...south(6 * span - 0.42, -2.74), 0.74, '#577236'],
  [...west(31.49, 0.87), 0.93, '#6e6736'],
  [...west(41.01, 0.78), 0.73, '#678235'],
  [...west(52.96, 0.94), 1.14, '#7b524c'],
  [...west(51.8, 1.46), 1.33, '#596736'],
  [...west(28.12, 13.63), 0.7, '#527341'],
  [...east(13.89, 0.54), 0.51, '#63662e'],
  [...east(20.89, 0.57), 0.43, '#7f853b'],
  [...east(22.22, 0.588), 1.015, '#674735'],
  [...east(15.12, 0.512), 1.032, '#694434'],
]
export const gardens: Yard = {
  paving: paths,
  shrubs: plants,
  edges: [
    { kind: 'wall', line: screen, height: 1.23, tint: '#914f3f', depth: 0.2 },
    {
      kind: 'board',
      line: [east(-11.33, -7.1), east(-11.33, -22.14), east(-0.28, -22.14), east(-0.28, -12.4)],
      height: 1.42,
      tint: '#745c47',
    },
  ],
  cars: [parked(west(42.76, 15.336), west(42.91, 17.43), 4, 0.944)],
  bins: [
    [...west(24.37, 0.65), rows[3].yaw, '#3a483e'],
    [...west(29.72, 0.7), rows[3].yaw, '#274b73'],
    [...west(30.49, 0.72), rows[3].yaw, '#434a4c'],
    [...west(37.16, 0.62), rows[3].yaw, '#274969'],
    [...west(37.93, 0.68), rows[3].yaw, '#4e5552'],
    [...west(44.52, 0.63), rows[3].yaw, '#2c4b44'],
  ],
}
const boundary = guards(gardens)
export default {
  bounds: [-1932, 2621, -1853, 2697],
  homes: Object.keys(tabrumWalls),
  trees: [
    [...hallTree, 7.744, 8.931],
    [...flowering, 9.422, 10.268, 'Prunus'],
    [...east(23.8, 2.4), 8.371, 5.826, 'Betula'],
  ],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(gardens),
    ['flowering-tree', post(flowering, 0.537), 2.69],
    ...posts.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, post(p, 0.145), 5.04]),
    ['lattice', plot(south(6 * span + 0.19, -2.36), southYaw, 0.064, 2.8), 0.78],
  ],
} satisfies PlacePlan
