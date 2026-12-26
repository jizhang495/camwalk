import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { absolute, terrain, type Kit } from '../../kit'
import { length } from '../../streetPlan'
import { homePlans, toWorld } from '../homePlan'
import { paintRings } from '../kimberleyDoors'
import { parkedCar } from '../parking'
import { along, hedge, lampColumn, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { at, board, cars, edges, lamps, lineAt, plates, plotHedge, poles, vent } from './plans/kimberleyRoad'

// Kimberley Road: tarmac pavements with thin concrete kerbs, parking bays with
// broken lines on both sides, timber poles with fans of wires and the green vent
// pipe of the sewer. Seen in:
//   https://www.geograph.org.uk/photo/6535208 (13 July 2020), looking north from 40
//   https://www.geograph.org.uk/photo/4839844 (25 February 2016), looking north from 52
//   https://www.geograph.org.uk/photo/6447175 (19 April 2020), the vent before 24 and 26
// The road south of Aylestone Road was not seen in any of them. Its lines, lamps
// and poles are estimates.
const road = 'asphalt:#a7a49e',
  path = 'asphalt:#97928c',
  stone = 'stone:#d6d2c8',
  yellow = 'marking:#cfae4f',
  white = 'marking:#dfddd3',
  timber = ['#6b5744', '#5f4e3e', '#75604b'],
  iron = '#33363a',
  wire = '#34373a',
  /** Pale green paint of the vent, weathered to cream. */
  green = '#c3c9b4'

type Edge = (typeof edges)[keyof typeof edges]
/** Points along one line of the road, moved outwards by some metres. */
function line(edge: Edge, from: number, to: number, out = 0): Vec2[] {
  const n = Math.max(1, Math.ceil((to - from) / 6)),
    side = Math.sign(edge[0][1])
  return Array.from({ length: n + 1 }, (_, i) => {
    const s = from + ((to - from) * i) / n
    return at(s, lineAt(edge, s) + side * out)
  })
}
/** A thin course on the carriageway. */
const course = (k: Kit, points: Vec2[], wide: number, finish: string) =>
  along(k, points, 6, (size) => k.box(0, -0.008, 0, size + 0.01, 0.006, wide, finish))

// The road bends round the end wall of 90 towards the boathouses.
const bend: Vec2[] = [
  [843.25, -893.2],
  [843.6, -890.7],
  [844.6, -888.9],
]
const bendWall: Vec2[] = [[846, -887.9], [845.2, -889], at(271.7, 7.5), at(271.6, 6.6), at(267.8, 6.6)]
type Side = { kerb: Vec2[]; back: Vec2[] }
const sides: Side[] = [
  { kerb: line(edges.east, 2, 180.1), back: line(edges.eastWall, 1.5, 180.1).reverse() },
  { kerb: line(edges.west, 3.7, 180.25), back: line(edges.westWall, 4.1, 180.3).reverse() },
  {
    kerb: [...line(edges.east, 186, 268), ...bend],
    back: [...bendWall, ...line(edges.eastWall, 186, 267.7).reverse()],
  },
  { kerb: line(edges.west, 186.1, 262.7), back: line(edges.westWall, 186.1, 262.9).reverse() },
]
/** Double yellow lines, then the parking bays, by station. */
const noWaiting: [Edge, number, number][] = [
  [edges.east, 3.5, 11.6],
  [edges.west, 5, 12.9],
  [edges.east, 160, 178],
  [edges.west, 144, 178],
  [edges.east, 188.5, 193.4],
  [edges.west, 188.5, 198.4],
  [edges.east, 259.4, 268],
  [edges.west, 240.6, 260],
]
const bays: [Edge, number, number][] = [
  [edges.east, 12.2, 159.4],
  [edges.west, 13.5, 143.4],
  [edges.east, 194, 258.8],
  [edges.west, 199, 240],
]

function* paint(k: Kit) {
  for (const [from, to] of [
    [1.4, 72],
    [72, 180],
    [180, 268],
  ]) {
    const n = Math.ceil((to - from) / 24)
    for (let i = 0; i < n; i++) {
      const s = from + ((to - from) * i) / n,
        t = from + ((to - from) * (i + 1)) / n
      pave(k, [...line(edges.east, s, t), ...line(edges.west, s, t).reverse()], -0.014, road)
      yield
    }
  }
  // Forecourt between the two boathouses at the mouth of Banhams Close.
  pave(
    k,
    [
      at(268, lineAt(edges.east, 268)),
      ...bend,
      [837.2, -887.4],
      [836.1, -888.9],
      [830.2, -895.3],
      [835.4, -896.6],
      at(268, lineAt(edges.west, 268)),
    ],
    -0.016,
    road
  )
  for (const { kerb, back } of sides) {
    pave(k, [...kerb, ...back], 0.012, path)
    yield
    along(k, kerb, 0.95, (size) => k.box(0, -0.04, 0, size - 0.008, 0.11, 0.13, stone))
    yield
  }
  for (const [edge, from, to] of noWaiting)
    for (const inset of [0.26, 0.4]) course(k, line(edge, from, to, -inset), 0.055, yellow)
  yield
  for (const [edge, from, to] of bays) {
    const n = Math.round((to - from) / 1.25),
      size = (to - from) / n
    for (let i = 0; i < n; i++)
      course(k, line(edge, from + (i + 0.25) * size, from + (i + 0.75) * size, -2.02), 0.06, white)
    for (const s of [from, to])
      course(k, [...line(edge, s, s, -0.1).slice(0, 1), at(s, across(edge, s))], 0.06, white)
    yield
  }
  for (const p of lamps) lampColumn(k, ...p, Math.PI / 2, 5.1)
  pipe(k)
  signs(k)
  paintRings(k)
  hedge(k, plotHedge, 1.4, 0.6)
  for (const [s, east, size, tint] of planting) shrub(k, ...at(s, east), size, tint)
  yield
  for (const [i, p] of poles.entries()) {
    terrain(k, () => k.at(p[0], 0, p[1], 0.1, () => pole(k, i)))
    absolute(k, () => wires(k, i))
    yield
  }
  for (const { at: centre, towards, paint: tint, scale } of cars) {
    parkedCar(k, {
      centre,
      yaw: Math.atan2(towards[0], towards[1]),
      scale,
      height: tint % 2 ? 1.05 : 0.982,
      paint: tint,
    })
    yield
  }
}
const across = (edge: Edge, s: number) => {
  const off = lineAt(edge, s)
  return off - Math.sign(off) * 2.05
}

// Bushes behind the front walls, after the photographs of April and July 2020.
const planting: [s: number, east: number, size: number, tint: string][] = [
  [72, 7.55, 1.2, '#5d7f45'],
  [77.6, 7.5, 1.7, '#4f7038'],
  [80.2, 7.5, 1.6, '#5d7f45'],
  [100.6, 7.5, 1.2, '#5d7f45'],
  [106.4, 7.5, 1.4, '#6f8a45'],
  [112.4, 7.5, 1.6, '#7f9a48'],
  [114.2, 7.5, 1.5, '#8fa24c'],
]

/** Slack line in straight pieces. */
type P3 = [number, number, number]
function hung(k: Kit, a: P3, b: P3, thick: number) {
  const long = Math.hypot(b[0] - a[0], b[2] - a[2]),
    n = Math.max(2, Math.round(long / 9))
  const point = (i: number): P3 => {
    const t = i / n
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t - 4 * t * (1 - t) * long * 0.016,
      a[2] + (b[2] - a[2]) * t,
    ]
  }
  for (let i = 0; i < n; i++) k.rod(...point(i), ...point(i + 1), thick, wire, 3)
}

const tall = 8.3,
  ring = tall - 0.4
/** Where a wire leaves the ring of a pole. */
const head = ([x, z]: Vec2, to: Vec2): P3 => {
  const d = length([x, z], to)
  return [x + ((to[0] - x) / d) * 0.24, terrainHeight(x, z) + ring + 0.05, z + ((to[1] - z) / d) * 0.24]
}
function pole(k: Kit, i: number) {
  k.cyl(0, tall / 2 - 0.1, 0, 0.098, 0.14, tall + 0.2, timber[i % timber.length], 10)
  k.cyl(0, tall + 0.02, 0, 0.1, 0.105, 0.05, iron, 10)
  for (let j = 0; j < 9; j++)
    k.rod(0, 3.2 + j * 0.42, 0, j % 2 ? 0.27 : -0.27, 3.2 + j * 0.42, 0, 0.011, iron, 5)
  k.box(0.02, 1.7, -0.13, 0.12, 0.09, 0.02, '#d9d7cf')
  k.cyl(0, ring, 0, 0.17, 0.17, 0.035, iron, 10)
  for (let j = 0; j < 4; j++) {
    const u = Math.cos((j * Math.PI) / 2),
      v = Math.sin((j * Math.PI) / 2)
    k.rod(u * 0.1, ring, v * 0.1, u * 0.27, ring + 0.02, v * 0.27, 0.014, iron, 5)
    k.cyl(u * 0.27, ring + 0.06, v * 0.27, 0.036, 0.045, 0.12, iron, 7)
  }
  k.box(-0.13, ring - 0.36, 0, 0.09, 0.34, 0.13, iron)
}
/** One wire to the open corner of each home nearby, and one on to the next pole. */
function wires(k: Kit, i: number) {
  const [x, z] = poles[i],
    reach = 27
  for (const p of homePlans.near({ west: x - reach, east: x + reach, north: z - reach, south: z + reach })) {
    if (p.way.id !== 'w3994644') continue
    const home = toWorld(p.frame, [p.side > 0 ? p.wide - 0.3 : 0.3, -0.04])
    const nearer = poles.some((q, j) => j !== i && length(q, home) < length(poles[i], home))
    if (nearer || length(poles[i], home) > reach) continue
    hung(k, head(poles[i], home), [home[0], p.datum + p.eaves - 0.16, home[1]], 0.006)
  }
  const next = poles[i + 1]
  if (next) hung(k, head(poles[i], next), head(next, poles[i]), 0.008)
}

/** Fluted foot with two mouldings under a tapering pipe, open at the top. */
function pipe(k: Kit) {
  terrain(k, () =>
    k.at(vent[0], 0, vent[1], 0, () => {
      k.cyl(0, 0.05, 0, 0.27, 0.29, 0.22, green, 16)
      k.cyl(0, 0.2, 0, 0.22, 0.27, 0.1, green, 16)
      k.cyl(0, 0.75, 0, 0.175, 0.19, 1.1, green, 16)
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2,
          [u, v] = [Math.cos(a), Math.sin(a)]
        k.rod(u * 0.19, 0.26, v * 0.19, u * 0.176, 1.22, v * 0.176, 0.026, green, 5)
      }
      k.cyl(0, 1.3, 0, 0.215, 0.2, 0.1, green, 16)
      k.cyl(0, 1.39, 0, 0.15, 0.2, 0.09, green, 16)
      k.cyl(0, 1.62, 0, 0.13, 0.14, 0.42, green, 14)
      k.cyl(0, 1.84, 0, 0.145, 0.145, 0.05, green, 14)
      k.cyl(0, 5.1, 0, 0.095, 0.122, 6.5, green, 14)
      k.cyl(0, 8.3, 0, 0.112, 0.112, 0.08, green, 14)
      k.cyl(0, 8.345, 0, 0.08, 0.08, 0.012, '#26282a', 12)
    })
  )
}

/** The blue board and the plate at the bay. Their words cannot be read in the photographs. */
function signs(k: Kit) {
  const post = ([x, z]: Vec2, turn: number, draw: () => void) => terrain(k, () => k.at(x, 0, z, turn, draw))
  post(board, 0.14, () => {
    k.cyl(0, 1.45, 0, 0.038, 0.038, 2.95, '#3a3d3f', 8)
    k.box(0, 2.62, 0.045, 0.62, 0.78, 0.014, '#e6e6e0')
    k.box(0, 2.62, 0.054, 0.57, 0.73, 0.006, '#2c59a8')
    k.cyl(0, 2.68, 0.058, 0.2, 0.2, 0.006, '#e6e6e0', 20, Math.PI / 2)
    k.cyl(0, 2.68, 0.062, 0.165, 0.165, 0.006, '#2c59a8', 20, Math.PI / 2)
  })
  for (const [i, place] of plates.entries())
    post(place, (i ? 1 : -1) * (Math.PI / 2) + 0.1, () => {
      k.cyl(0, 1.15, 0, 0.032, 0.032, 2.3, '#26282a', 8)
      k.box(0, 2.05, 0.04, 0.3, 0.42, 0.012, '#e6e6e0')
      k.box(0, 2.16, 0.048, 0.22, 0.14, 0.006, '#2c59a8')
    })
}

export default { paint } satisfies Place
