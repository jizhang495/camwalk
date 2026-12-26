import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import {
  bushes,
  buttresses,
  courtWall,
  lodgeAt,
  lodgeRing,
  lodgeRooms,
  lodgeSteps,
  lodgeWalk,
  lodgeWall,
  terrace,
} from './crippsLodgePlan'
import type { OpenFloor } from './homePlan'
import type { Floor } from './placeFloors'
import { solidLine, solidPost, type Solid } from './solidSpans'

// Plan of the Cripps Building at St John's College (Powell and Moya, 1964 to
// 1967), which zigzags for 250 m from the Cam to the Bin Brook on open ground.
// Nothing in this file draws, so that navigation can read the open cloister.
//
// The bays, the piers and the rooms below the first floor come from the plans
// in DASH 10, "Housing the Student" (TU Delft, 2014), laid over the mapped
// outline of each arm, where they agree within about 0.2 m. The levels come from
// the 2022 surface and a level photograph of the south front.
// https://journals.open.tudelft.nl/dash/article/view/4905
// https://c20society.org.uk/botm/cripps-building-st-johns-college-cambridge/

/** The cloister, in metres above the Cam. Every other level of the building is relative to it. */
export const cloister = 2.2
/** Underside of the first floor, and three storeys above it. A fourth lies below at the river sides. */
export const soffit = 2.25,
  storey = 2.72,
  below = soffit - storey
export const levels = { eaves: soffit + 3 * storey, beam: 11.05, top: 11.65, pier: 11.75, deck: 10.95 }
/** How far a window seat stands out from the face of the piers. */
export const seatOut = 1.27

// ---------------------------------------------------------------- Elevations

/** One upright or opening of an elevation, from its left to its right end in metres. */
export type Bay = {
  /**
   * - pier: full height, from the ground to the roof beam
   * - light: a study window with a narrow light beside its mullion
   * - bath: ribbed lead under three small lights
   * - slot: a deep glazed gap in front of a stair or passage
   * - box: a projecting glazed window seat
   * - lead: three stacked panels of lead between the floors
   * - wall: plain stone
   */
  kind: 'pier' | 'light' | 'bath' | 'slot' | 'box' | 'lead' | 'wall'
  from: number
  to: number
  /** Position of the concrete mullion. */
  mid?: number
  /** Depth behind the piers, where it is more than usual. */
  back?: number
}
const pier = (u: number, w = 1.3): Bay => ({ kind: 'pier', from: u - w / 2, to: u + w / 2 })
const light = (from: number, to: number, mid?: number, back?: number): Bay => ({
  kind: 'light',
  from,
  to,
  mid,
  back,
})
const box = (from: number, to: number, mid: number): Bay => ({ kind: 'box', from, to, mid })
const slot = (from: number, to: number, back = 1.5): Bay => ({ kind: 'slot', from, to, back })
const bath = (from: number, to: number): Bay => ({ kind: 'bath', from, to })
const lead = (from: number, to: number, back = 0.8): Bay => ({ kind: 'lead', from, to, back })
const wall = (from: number, to: number, back = 0): Bay => ({ kind: 'wall', from, to, back })

/** A straight piece. U runs along it from the viewer's left at the front, V towards that viewer. */
export type Arm = {
  site: string
  origin: Vec2
  dir: Vec2
  /** V at the face of the piers of both long sides. */
  front: number
  back: number
  fronts: Bay[]
  backs: Bay[]
  /** Stretches of U with rooms at the ground, where the outer side has a fourth storey. */
  rooms?: { side: 'front' | 'back'; from: number; to: number }
  /** Floors behind the elevations. */
  body: Rect[]
  /** Full height corner piers. */
  posts: Rect[]
}
export type Rect = [u0: number, u1: number, v0: number, v1: number]

const west = 'w158932420',
  east = 'w158932407',
  lodge = 'w158913936'

export const arms = {
  /** From the link to the Cam. */
  river: {
    site: east,
    origin: [-152.5, -572],
    dir: [0.9675, 0.253],
    front: 0.15,
    back: -9.75,
    fronts: [
      light(1.45, 5.4),
      pier(6.05),
      light(6.7, 10.6, 7.22),
      pier(11.25),
      slot(11.9, 13.3),
      pier(13.95),
      light(14.6, 18.2, 17.82),
      pier(18.85),
      box(19.42, 24.1, 20.65),
      pier(24.3),
      light(24.95, 28.8, 28.41),
      pier(29.45),
      light(30.1, 32.95),
    ],
    backs: [
      slot(6.8, 7.7),
      pier(8.35),
      bath(9, 11.9),
      pier(12.5, 1.2),
      bath(13.1, 16),
      pier(16.65),
      slot(17.3, 18.2),
      pier(18.85),
      box(19.42, 24.1, 20.65),
      pier(24.2),
      light(24.85, 26.55, 25.8),
      pier(27.2),
      slot(27.85, 28.7),
      pier(29.35),
      light(30, 32.95),
    ],
    // It starts behind the last window of the link, as the garden arm does behind the brook arm.
    body: [[0.8, 32.6, -8.1, -1.5]],
    posts: [
      [32.95, 34.35, -1.65, 0.15],
      [32.95, 34.35, -9.75, -7.95],
    ],
  },
  /** From the long range down to the river arm. */
  link: {
    site: east,
    origin: [-147, -591.5],
    dir: [-0.2597, 0.9657],
    front: 0.21,
    back: -6.6,
    fronts: [
      lead(0.9, 4.6),
      pier(5.5, 1.8),
      light(6.4, 10.1, 8.6),
      pier(11, 1.8),
      box(11.9, 16.5, 13.3),
      pier(16.6, 0.6),
      light(16.9, 18.4),
    ],
    backs: [
      light(-7.8, -5.3),
      box(-5.3, -0.6, -1.95),
      pier(-0.1, 1.5),
      light(0.65, 4.7, 2.5),
      pier(5.55, 1.7),
      light(6.4, 10.15, undefined, 0.9),
    ],
    body: [[-7.6, 19.5, -4.9, -1.5]],
    posts: [
      [18.4, 20.2, -1.2, 0.21],
      [10.15, 12, -6.6, -5.2],
    ],
  },
  /** Between the punt pool and Upper River Court. */
  long: {
    site: east,
    origin: [-187.5, -601.3],
    dir: [0.9677, 0.2523],
    front: 0.15,
    back: -9.65,
    fronts: [
      pier(-4.2),
      light(-3.55, 0.45, 0),
      pier(1.1),
      light(1.75, 5.35, 2.19),
      pier(6),
      slot(6.65, 8.15),
      pier(8.8),
      light(9.45, 13.1, 12.68),
      pier(13.75),
      box(14.11, 18.77, 15.47),
      pier(19.09),
      light(19.75, 23.7, 21.72),
      pier(24.34),
      box(24.66, 29.32, 27.92),
      pier(29.67),
      light(30.3, 33.95, 30.72),
      pier(34.6),
      slot(35.25, 36.75),
      pier(37.4),
      light(38.05, 41.7, 41.21),
      pier(42.35),
    ],
    backs: [
      light(-6.1, -4.8),
      pier(-4.2),
      box(-3.9, 0.75, -0.6),
      pier(1.05),
      slot(1.7, 2.6),
      pier(3.25),
      bath(3.9, 6.8),
      pier(7.4, 1.2),
      bath(8, 10.9),
      pier(11.55),
      slot(12.2, 13.05),
      pier(13.7),
      box(14.11, 18.77, 15.47),
      pier(19.09),
      light(19.75, 23.7, 21.72),
      pier(24.34),
      box(24.66, 29.32, 27.92),
      pier(29.65),
      slot(30.3, 31.15),
      pier(31.8),
      bath(32.45, 35.4),
      pier(36, 1.2),
      bath(36.6, 39.5),
      pier(40.15),
      slot(40.8, 41.65),
      pier(42.3),
      box(42.7, 47.3, 43.97),
    ],
    rooms: { side: 'back', from: 2.6, to: 48.3 },
    body: [[-5.8, 46.8, -8, -1.5]],
    posts: [
      [-7.5, -6.1, -9.65, -7.85],
      [46.85, 48.3, -9.65, -7.8],
    ],
  },
  /** Beside Fisher Building, with the main stair of the cloister at its end. */
  middle: {
    site: east,
    origin: [-223.8, -604.5],
    dir: [0.9647, 0.2633],
    front: -0.02,
    back: -9.8,
    fronts: [
      light(-2.9, 0, undefined, 1.6),
      pier(0.5, 1.1),
      light(1.05, 5.15, 3.05),
      pier(5.75, 1.2),
      box(6.05, 10.65, 9.25),
      pier(10.95),
      light(11.6, 15.25, 12.03),
      pier(15.9),
      slot(16.55, 17.95),
      pier(18.6),
      light(19.25, 22.85, 22.44),
      pier(23.5),
      box(23.85, 28.45, 25.22),
      pier(28.7),
      light(29.35, 30.6),
    ],
    backs: [
      light(-0.4, 5.05, 3.05),
      pier(5.7),
      box(6, 10.6, 9.2),
      pier(10.95),
      slot(11.6, 12.5),
      pier(13.1, 1.2),
      bath(13.7, 16.6),
      pier(17.2, 1.2),
      bath(17.8, 20.7),
      pier(21.3, 1.2),
      light(21.9, 25.7, 23, 1.7),
      pier(26.3, 1.2),
      light(26.9, 28.4),
    ],
    rooms: { side: 'front', from: -2.9, to: 21.4 },
    body: [
      [0.4, 21.5, -8.2, -1.6],
      [21.4, 30.2, -7.4, -1.6],
      [-4.4, 0.5, -8.2, -2.5],
    ],
    posts: [[30.6, 31.95, -1.85, -0.02]],
  },
  /** Between Merton Court and the Bin Brook. */
  brook: {
    site: west,
    origin: [-256.2, -576.8],
    dir: [0.6999, -0.7142],
    front: 0.2,
    back: -9.65,
    fronts: [
      light(1.4, 4.4, 1.9, 1.5),
      pier(5.05),
      light(5.7, 9.45, 6.14),
      pier(10.1),
      slot(10.75, 12.15),
      pier(12.8),
      light(13.45, 17.2, 16.75),
      pier(17.85),
      box(18.2, 22.85, 19.57),
      pier(23.15),
      light(23.8, 27.85, 25.8),
      pier(28.5),
      box(28.85, 33.45, 32.1),
      pier(33.85),
      light(34.5, 38.2, 34.92),
      pier(38.85),
      slot(39.5, 40.95),
      pier(41.6),
    ],
    backs: [
      wall(8.6, 10.8, 1.8),
      pier(11.45),
      bath(12.1, 15),
      pier(15.65),
      slot(16.3, 17.2),
      pier(17.85),
      box(18.2, 22.85, 19.57),
      pier(23.15),
      light(23.8, 27.85, 25.8),
      pier(28.5),
      box(28.85, 33.45, 32.1),
      pier(33.75),
      slot(34.4, 35.35),
      pier(36),
      bath(36.65, 39.6),
      pier(40.2, 1.2),
      bath(40.8, 43.7),
      pier(44.35),
      slot(45, 45.9),
      pier(46.55),
      box(46.8, 51.45, 48.4),
    ],
    body: [
      [0.6, 4.6, -8.6, -1.9],
      [4.4, 50.8, -8, -1.5],
    ],
    posts: [
      [-0.2, 1.4, -2.75, -1.3],
      [50.7, 52.1, -9.65, -8.2],
      [50.7, 52.1, -1.5, 0],
    ],
  },
  /** Between Merton Court and the Scholars' Garden. U runs from the brook to Queens' Road. */
  garden: {
    site: west,
    origin: [-257.7, -592.8],
    dir: [-0.7132, -0.701],
    front: -0.7,
    back: -10.5,
    fronts: [
      light(-5.1, -0.9, -2.95),
      pier(-0.25),
      box(0.05, 4.7, 3.3),
      pier(5),
      slot(5.65, 6.5),
      pier(7.15),
      bath(7.8, 10.75),
      pier(11.35, 1.2),
      bath(11.95, 14.85),
      pier(15.5),
      slot(16.15, 17),
      pier(17.65),
      box(18.05, 22.65, 19.4),
      pier(22.95),
      light(23.6, 27.55, 25.6),
      pier(28.2),
      box(28.5, 33.2, 31.8),
      pier(33.5),
      slot(34.15, 35),
      pier(35.65),
      bath(36.3, 39.25),
      pier(39.85, 1.2),
      bath(40.45, 43.35),
      pier(44),
      slot(44.65, 45.5),
      pier(46.15),
      box(46.5, 51.15, 47.93),
      pier(51.45),
      light(52.1, 53.85, undefined, 0.95),
    ],
    backs: [
      box(-10.5, -5.9, -7.4),
      pier(-5.6),
      light(-4.95, -0.9, -2.95),
      pier(-0.25),
      box(0.05, 4.7, 3.3),
      pier(5),
      light(5.65, 9.35, 6.1),
      pier(10),
      slot(10.65, 12),
      pier(12.65),
      light(13.3, 17, 16.6),
      pier(17.65),
      box(18.05, 22.65, 19.4),
      pier(22.95),
      light(23.6, 27.55, 25.6),
      pier(28.2),
      box(28.5, 33.2, 31.8),
      pier(33.5),
      light(34.15, 37.8, 34.55),
      pier(38.45),
      slot(39.1, 40.55),
      pier(41.2),
      light(41.85, 45.5, 45.1),
      pier(46.15),
      box(46.5, 51.15, 47.93),
      pier(51.45),
      light(52.1, 53.85, undefined, 0.95),
    ],
    rooms: { side: 'back', from: -6.2, to: 54 },
    body: [[-10.3, 53.3, -8.9, -2.3]],
    posts: [],
  },
} satisfies Record<string, Arm>
export type ArmName = keyof typeof arms

/** Map position of a point of an arm. */
export const spot = ({ origin: [x, z], dir: [c, s] }: Arm, u: number, v: number): Vec2 => [
  x + u * c - v * s,
  z + u * s + v * c,
]
const at = (name: ArmName, u: number, v: number) => spot(arms[name], u, v)

/** The short ends: a frame by its left end and its right end, seen from outside. */
export type End = { site: string; from: Vec2; to: Vec2; bays: Bay[]; rooms?: boolean }
export const ends: End[] = [
  // Over the Cam, two rooms share one wide window seat.
  {
    site: east,
    from: at('river', 34.35, 0.15),
    to: at('river', 34.35, -9.75),
    bays: [box(1.4, 8.4, 5.85)],
  },
  // West end of the long range, over the entrance from Merton Court.
  {
    site: east,
    from: at('long', -7.5, -9.65),
    to: at('long', -7.5, 0.15),
    bays: [light(1.8, 6.4, 5.35)],
  },
  // East end of the middle range, now behind Fisher Building.
  {
    site: east,
    from: at('middle', 31.95, -0.02),
    to: at('middle', 31.95, -9.8),
    bays: [light(1.85, 6.4, undefined, 0.8)],
  },
  // Above the porters' lodge.
  {
    site: west,
    from: at('brook', 52.1, 0.2),
    to: at('brook', 52.1, -9.65),
    bays: [light(1.7, 8.4, 6)],
  },
  // Three panels of lead close the end towards Queens' Road.
  {
    site: west,
    from: at('garden', 54.1, -1.65),
    to: at('garden', 54.1, -9.55),
    bays: [lead(0, 7.9, 0)],
  },
]

// ---------------------------------------------------------------- Roof

/** A stair turret between two penthouses, by its middle and the side of the slot in front of it. */
export type Tower = {
  arm: ArmName
  u: number
  side: 'front' | 'back'
  left?: 'house' | 'lobby'
  right?: 'house' | 'lobby'
}
export const towers: Tower[] = [
  { arm: 'river', u: 12.6, side: 'front', left: 'lobby' },
  { arm: 'long', u: 7.41, side: 'front', left: 'house', right: 'house' },
  { arm: 'long', u: 36.02, side: 'front', left: 'house', right: 'house' },
  { arm: 'middle', u: 17.25, side: 'front', left: 'house', right: 'lobby' },
  { arm: 'brook', u: 11.45, side: 'front', right: 'house' },
  { arm: 'brook', u: 40.22, side: 'front', left: 'house', right: 'house' },
  { arm: 'garden', u: 11.35, side: 'back', left: 'house', right: 'house' },
  { arm: 'garden', u: 39.85, side: 'back', left: 'house', right: 'house' },
]

// ---------------------------------------------------------------- Ground floor

const mix = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t))
/** A level that runs straight from one station to the next. */
const profile =
  (...stations: Vec2[]) =>
  (u: number) => {
    const i = Math.max(
      1,
      stations.findIndex(([x]) => x >= u)
    )
    const [a, b] = u > stations.at(-1)![0] ? stations.slice(-2) : [stations[i - 1], stations[i]]
    return mix(a[1], b[1], (u - a[0]) / (b[0] - a[0]))
  }
// The paving is level in reality. The surveyed ground below it is not, so each arm
// has a fall of at most one in fifty that keeps the paving just clear of the grass.
const main = 1.82
export const paving: Record<ArmName, (u: number) => number> = {
  river: profile([0, 1.98], [11, 1.98], [12.5, 1.42], [15.6, 1.26], [18.7, 1.08], [22, 0.94], [34.4, 0.86]),
  link: profile([-3, main], [10, 1.98], [20.3, 1.98]),
  long: profile([-8, main], [2, main], [14, 1.94], [30, 1.94], [42, main]),
  middle: () => main,
  brook: () => main,
  garden: profile([-3.2, main], [0, 1.87], [17, 2.05], [34, 2.24], [46.4, 2.4], [51.5, 2.46], [54.2, 2.52]),
}
const toe = ([x, z]: Vec2) => terrainHeight(x, z) + 0.032

type Point = [number, number, number]
const lift = ([x, z]: Vec2, y: number): Point => [x, y, z]
/** Paving, steps and slopes by the building that draws them. */
export type Paved = { site: string; steps?: number; floor: Floor }
export const paved: Paved[] = []
/** Four corners in order round the piece. A closed edge starts at the corner of its number. */
function lay(site: string, ring: Point[], closed: number[] = [], steps?: number) {
  const area = ring.reduce((sum, [x, , z], i) => {
    const [u, , v] = ring[(i + 1) % 4]
    return sum + z * u - x * v
  }, 0)
  // Turn the ring anticlockwise from above. Edge i then becomes edge 2 - i.
  const turned = area > 0 ? ring : ring.slice().reverse()
  const shut = area > 0 ? closed : closed.map((i) => (6 - i) % 4)
  // The floor needs one open side, which becomes its edge from C to D.
  const open = [0, 1, 2, 3].findIndex((i) => !shut.includes((i + 2) % 4))
  const corners = [0, 1, 2, 3].map((i) => turned[(open + i) % 4]) as Floor['corners']
  const bit = (edge: number, value: number) => (shut.includes((open + edge) % 4) ? value : 0)
  paved.push({
    site,
    steps,
    floor: { way: site + '-cloister', corners, rails: bit(0, 4) | bit(1, 2) | bit(3, 1) },
  })
}

/** Paving of an arm between stations, with edges closed at the front or the back. */
function pave(name: ArmName, stations: number[], front: number, back: number, shut: ('front' | 'back')[] = []) {
  const level = paving[name]
  for (let i = 1; i < stations.length; i++) {
    const [a, b] = [stations[i - 1], stations[i]]
    lay(
      arms[name].site,
      [
        lift(at(name, a, front), level(a)),
        lift(at(name, b, front), level(b)),
        lift(at(name, b, back), level(b)),
        lift(at(name, a, back), level(a)),
      ],
      [...(shut.includes('front') ? [0] : []), ...(shut.includes('back') ? [2] : [])]
    )
  }
}
/** The slope from the paving to the grass, in pieces of about the given length. */
function apron(name: ArmName, from: number, to: number, side: 'front' | 'back', out = 1.7, piece = 5) {
  const edge = arms[name][side],
    s = side === 'front' ? 1 : -1
  const n = Math.max(1, Math.round((to - from) / piece))
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => from + ((to - from) * j) / n)
    const [p, q] = [at(name, a, edge + s * out), at(name, b, edge + s * out)]
    lay(arms[name].site, [
      lift(at(name, a, edge), paving[name](a)),
      lift(at(name, b, edge), paving[name](b)),
      lift(q, toe(q)),
      lift(p, toe(p)),
    ])
  }
}

/** Where the line V = v of one arm meets that of another. */
function meet(a: ArmName, v: number, b: ArmName, w: number): Vec2 {
  const [p, q] = [at(a, 0, v), at(b, 0, w)]
  const [c, s] = arms[a].dir,
    [d, t] = arms[b].dir
  const u = ((q[0] - p[0]) * t - (q[1] - p[1]) * d) / (c * t - s * d)
  return [p[0] + u * c, p[1] + u * s]
}

// Depth of the piers and the line of the walls behind the cloister.
const deep = 1.8
export const inner = { long: -3.45, middle: -6.4, garden: -4.7 }

// River arm: a landing beside the link, a few steps, then a lower walk to the Cam.
pave('river', [0, 5.4], 0.15, -9.75)
pave('river', [5.4, 11], 0.15, -9.75, ['front', 'back'])
/** The low platform of an open stair, with the way that its flight climbs. */
export const flights: { arm: ArmName; rect: Rect; up: -1 | 1 }[] = [
  { arm: 'river', rect: [10.5, 15, -5.6, -3.4], up: 1 },
  { arm: 'brook', rect: [8.8, 13.2, -6.1, -3.9], up: -1 },
  { arm: 'brook', rect: [37.5, 41.9, -6.1, -3.9], up: -1 },
]
/**
 * The straight part of an open stair: it climbs from `start` to `end` over the half of the
 * platform with the lower V, up to a half landing with standing room below it.
 */
export function flightOf({ arm, rect: [u0, u1, v0, v1], up }: (typeof flights)[number]) {
  const start = up > 0 ? u0 : u1,
    foot = paving[arm](start) - cloister + 0.51
  const tread = 0.28,
    riser = 0.168,
    count = Math.round((soffit - 0.5 - foot) / riser)
  return { start, end: start + up * count * tread, near: (v0 + v1) / 2, foot, count, tread, riser }
}
for (const [front, back, side] of [
  [0.15, -3.4, 'front'],
  [-5.6, -9.75, 'back'],
] as const) {
  const { river } = paving
  lay(
    east,
    [
      lift(at('river', 11, front), river(11)),
      lift(at('river', 12.5, front), river(12.5)),
      lift(at('river', 12.5, back), river(12.5)),
      lift(at('river', 11, back), river(11)),
    ],
    [side === 'front' ? 0 : 2],
    4
  )
  pave('river', [12.5, 15], front, back, [side])
}
pave('river', [15, 18.7, 22, 30.1], 0.15, -9.75, ['front', 'back'])
pave('river', [30.1, 34.35], 0.15, -9.75, ['back'])
apron('river', 30.1, 32.95, 'front')
{
  const [a, b] = [at('river', 34.35, -1.65), at('river', 34.35, -7.95)]
  const [c, d] = [at('river', 36, -7.95), at('river', 36, -1.65)]
  const y = paving.river(34.35)
  lay(east, [lift(a, y), lift(b, y), lift(c, toe(c)), lift(d, toe(d))])
}
// Link and long range. Hedges and beams close most bays, and the wide ones stay open.
pave('link', [-3.05, 5], 0.21, -6.6, ['back'])
{
  // The end of the link lies on the back line of the river arm.
  const { link } = paving
  lay(
    east,
    [
      lift(at('link', 5, 0.21), link(5)),
      lift(meet('river', -9.75, 'link', 0.21), link(10)),
      lift(meet('river', -9.75, 'link', -6.6), link(10)),
      lift(at('link', 5, -6.6), link(5)),
    ],
    [2]
  )
}
// The ground swells here, and short pieces keep clear of it.
apron('link', 6.4, 18.4, 'front', 1.7, 2.6)
{
  const [a, b] = [meet('long', 0.15, 'link', 0.21), meet('long', inner.long, 'link', 0.21)]
  lay(east, [
    lift(at('long', 38, 0.15), paving.long(38)),
    lift(a, main),
    lift(b, main),
    lift(at('long', 38, inner.long), paving.long(38)),
  ])
}
pave('long', [-7.5, 1.7], 0.15, inner.long)
pave('long', [1.7, 8, 14.4], 0.15, inner.long, ['front'])
pave('long', [14.4, 18.4], 0.15, inner.long)
pave('long', [18.4, 25], 0.15, inner.long, ['front'])
pave('long', [25, 29], 0.15, inner.long)
pave('long', [29, 38], 0.15, inner.long, ['front'])
pave('long', [-7.5, -3.8], inner.long, -9.65, ['back'])
// The passage behind it is level with the yard on the plan. The surveyed ground there is lower, so steps lead down.
{
  const [a, b] = [at('long', -9.9, inner.long), at('long', -9.9, -7.85)]
  const foot = Math.max(toe(a), toe(b))
  lay(
    east,
    [
      lift(at('long', -7.5, inner.long), main),
      lift(at('long', -7.5, -7.85), main),
      lift(b, foot),
      lift(a, foot),
    ],
    [1, 3],
    7
  )
}
// Down to the cloister of the Fisher Building, and to the gap behind it.
apron('long', -3.97, 0.45, 'front', 2.9)
// The beds and terraces of River Court meet the rest of this side, as in riverCourtPlan.ts.
// Middle range: the walk behind it, the hall at its east end and the steps to the service yard.
{
  const [a, b] = [meet('middle', inner.middle, 'brook', 0.2), meet('middle', -9.8, 'brook', 0.2)]
  lay(
    east,
    [
      lift(a, main),
      lift(at('middle', 5, inner.middle), main),
      lift(at('middle', 5, -9.8), main),
      lift(b, main),
    ],
    [2]
  )
}
pave('middle', [5, 13, 21.4], inner.middle, -9.8, ['back'])
pave('middle', [21.4, 21.9], -6.24, -9.8, ['back'])
pave('middle', [21.9, 25.7], -6.24, -9.8)
// The last piece ends on the line where the long range starts.
lay(
  east,
  [
    lift(at('middle', 25.7, -6.24), main),
    lift(at('long', -7.5, 0.15), main),
    lift(at('long', -7.5, inner.long), main),
    lift(at('middle', 25.7, -9.8), main),
  ],
  [2]
)
// The hall at the east end meets the long range along the front line of that range.
{
  const [a, b, c] = [21.4, 28.3, 31.95].map((u) => lift(at('middle', u, -0.02), main))
  const [d, e] = [-7.5, -3.97].map((u) => lift(at('long', u, 0.15), main))
  lay(east, [a, b, d, lift(at('middle', 21.4, -6.24), main)])
  lay(east, [b, c, e, d])
}
// The landing of the basement stair, in a recess beside the walk.
pave('middle', [19, 21.4], -5.2, inner.middle)
apron('middle', 24.1, 30.5, 'front', 1.2)
{
  const [a, b] = [at('middle', 21.9, -12), at('middle', 25.7, -12)]
  const foot = toe(at('middle', 23.8, -12.2))
  lay(
    east,
    [lift(at('middle', 21.9, -9.8), main), lift(at('middle', 25.7, -9.8), main), lift(b, foot), lift(a, foot)],
    [1, 3],
    7
  )
}
// Brook arm, open through its whole depth, with steps down at its garden end.
pave('brook', [0.7, 4.4], -1.3, -9.65, ['front'])
pave('brook', [4.4, 15, 28, 42.2], 0.2, -9.65, ['front'])
pave('brook', [42.2, 52.1], 0.2, -9.65)
apron('brook', 10.8, 50.7, 'back')
{
  const [a, b] = [at('brook', -0.9, -7.5), at('brook', -0.9, -2.85)]
  const foot = Math.max(toe(a), toe(b))
  lay(
    west,
    [lift(at('brook', 0.7, -7.5), main), lift(at('brook', 0.7, -2.85), main), lift(b, foot), lift(a, foot)],
    [1, 3],
    5
  )
}
// Garden arm along Merton Court.
{
  const [a, b] = [meet('garden', -0.7, 'brook', -9.65), meet('garden', inner.garden, 'brook', -9.65)]
  const { garden } = paving
  lay(west, [
    lift(a, main),
    lift(at('garden', 8, -0.7), garden(8)),
    lift(at('garden', 8, inner.garden), garden(8)),
    lift(b, main),
  ])
}
pave('garden', [8, 17, 25.5, 34, 40, 46.4, 54.1], -0.7, inner.garden)
apron('garden', -2.9, 53.9, 'front')
{
  const [a, b] = [at('garden', 55.8, -4.6), at('garden', 55.8, -0.8)]
  const y = paving.garden(54.1)
  lay(west, [
    lift(at('garden', 54.1, -0.8), y),
    lift(at('garden', 54.1, -4.6), y),
    lift(a, toe(a)),
    lift(b, toe(b)),
  ])
}
// Steps from the cloister through the lodge, down to the forecourt.
{
  const [head, foot] = lodgeSteps
  const at = (u: number, v: number, y: number) => lift(lodgeAt(u, v), y)
  const low = Math.max(...[3.7, 6.3].map((u) => toe(lodgeAt(u, 8.2))))
  lay(lodge, [at(-0.4, 5.2, main), at(head, 5.2, main), at(head, 7.85, main), at(-0.4, 7.85, main)], [0, 2])
  lay(lodge, [at(head, 5.2, main), at(foot, 5.2, low), at(foot, 7.85, low), at(head, 7.85, main)], [0, 2], 3)
  lay(lodge, [at(foot, 5.2, low), at(6.3, 5.2, low), at(6.3, 7.85, low), at(foot, 7.85, low)], [0, 1])
  const [a, b] = [lodgeAt(3.9, 9.4), lodgeAt(6.3, 9.4)]
  lay(lodge, [at(3.9, 7.85, low), at(6.3, 7.85, low), lift(b, toe(b)), lift(a, toe(a))])
}
// The flagged terrace of Merton Court lies just above the lawn.
for (let i = 0, n = 14; i < n; i++) {
  const [a, b] = [i, i + 1].map((j) => terrace.v[0] + ((terrace.v[1] - terrace.v[0]) * j) / n)
  lay(
    west,
    [
      [terrace.from, a],
      [terrace.to, a],
      [terrace.to, b],
      [terrace.from, b],
    ].map(([u, v]) => {
      const p = lodgeAt(u, v)
      return lift(p, terrainHeight(...p) + 0.07)
    })
  )
}
export const crippsFloors = paved.map(({ floor }) => floor)

/** West end of the rooms of the middle range, behind the window beside it. */
export const middleEnd = { u: -3.9, v: -2.25 }
/** The main stair winds up behind a round wall. Its foot lies in a recess beside the hall. */
export const winding = { u: 22.65, v: -4.75, r: 1.27, thick: 0.2, wall: 22.62, south: -1.9, east: 23.95 }
const turn = (part: number): Vec2 => {
  const a = Math.PI * (1 + part),
    r = winding.r + winding.thick / 2
  return [winding.u + r * Math.cos(a), winding.v + r * Math.sin(a)]
}

/** The stone rooms behind the cloister, with the round wall of the main stair. */
export const block: Vec2[] = [
  // A low wall closes the deep window at this end.
  [-2.9, -0.32],
  [0, -0.32],
  [0, -0.02],
  [winding.east, -0.02],
  [winding.east, winding.south],
  [winding.wall, winding.south],
  [winding.wall, winding.v],
  ...[1, 0.75, 0.5, 0.25].map(turn),
  [21.4, -5.2],
  [19, -5.2],
  [19, inner.middle],
  [middleEnd.u, inner.middle],
  [middleEnd.u, middleEnd.v],
  [-2.9, middleEnd.v],
]
const corners = ([a, b, c, d]: Rect): Vec2[] => [
  [a, d],
  [b, d],
  [b, c],
  [a, c],
]
const ring = (name: ArmName, points: Vec2[]) => points.map(([u, v]) => at(name, u, v))
/** Footings of the piers along the open sides, and the lowest window seats. */
function footings(name: ArmName) {
  const { fronts, backs, front, back, posts } = arms[name] as Arm
  const { rooms } = arms[name] as Arm
  const under = (side: 'front' | 'back', u: number) => rooms?.side === side && u > rooms.from && u < rooms.to
  const piers = (bays: Bay[], side: 'front' | 'back') =>
    bays
      // Beside the rooms only the last pier stands clear of their walls. It is not as deep.
      .filter(({ kind, from, to }) => kind === 'pier' && !(under(side, from) && under(side, to)))
      .map(({ from, to }): Rect => {
        const far = under(side, (from + to) / 2) ? 0.95 : deep
        return side === 'front' ? [from, to, front - far, front] : [from, to, back, back + far]
      })
  // Below the rooms the window seats stand on the ground.
  const seats = (bays: Bay[], side: 'front' | 'back') =>
    bays
      .filter(({ kind, from, to }) => kind === 'box' && under(side, (from + to) / 2))
      .map(
        ({ from, to }): Rect =>
          side === 'front' ? [from, to, front, front + seatOut] : [from, to, back - seatOut, back]
      )
  return [
    ...piers(fronts, 'front'),
    ...piers(backs, 'back'),
    ...posts,
    ...seats(fronts, 'front'),
    ...seats(backs, 'back'),
  ].map((r) => ring(name, corners(r)))
}
const solids: Record<string, Vec2[][]> = {
  [east]: [
    ...(['river', 'link', 'long', 'middle'] as const).flatMap(footings),
    ring('long', corners([-3.8, 48.3, -9.65, inner.long])),
    ring('middle', block),
  ],
  [west]: [
    ...(['brook', 'garden'] as const).flatMap(footings),
    ring('garden', [
      [-5.2, inner.garden],
      [54.1, inner.garden],
      [54.1, arms.garden.back],
      // People can step up to the glass in the two broad slots.
      ...arms.garden.backs
        .filter(({ kind, from, to }) => kind === 'slot' && to - from > 1.2)
        .reverse()
        .flatMap(({ from, to, back = 0 }): Vec2[] => [
          [to, arms.garden.back],
          [to, arms.garden.back + back],
          [from, arms.garden.back + back],
          [from, arms.garden.back],
        ]),
      [-5.2, arms.garden.back],
    ]),
  ],
  [lodge]: [...lodgeRooms, lodgeWall].map((span) => lodgeRing(span)),
}
for (const flight of flights) {
  const { arm, rect } = flight,
    { start, end, near } = flightOf(flight)
  solids[arms[arm].site].push(
    ring(arm, corners([rect[0], rect[1], near, rect[3]])),
    ring(arm, corners([Math.min(start, end), Math.max(start, end), rect[2], near]))
  )
}

/** The way through the whole building, and the ways into it from the courts. */
export const crippsWalks: Record<string, Vec2[][]> = {
  [east]: [
    [
      ...ring('middle', [
        [2.5, -7.2],
        [21.5, -7.2],
        [25, -7.6],
      ]),
      ...ring('long', [
        [-5, -2.6],
        [40.6, -2.6],
      ]),
      ...ring('link', [
        [0, -3.2],
        [11, -3.2],
      ]),
      ...ring('river', [
        [8, -6.8],
        [16, -6.8],
        [30, -4.9],
        [35.5, -4.9],
      ]),
    ],
    ring('river', [
      [3.4, 2.6],
      [3.4, -5.6],
    ]),
    ring('river', [
      [31.5, 2.6],
      [31.5, -4.9],
    ]),
    ring('link', [
      [13.1, 2.6],
      [13.1, -3.2],
    ]),
    ring('long', [
      [-1.9, 6],
      [-1.9, -2.6],
    ]),
    ring('long', [
      [16.4, 2.6],
      [16.4, -2.6],
    ]),
    ring('long', [
      [28.1, 2.6],
      [28.1, -2.6],
    ]),
    ring('middle', [
      [23.8, -13],
      [23.8, -7.6],
    ]),
    ring('long', [
      [-11.2, -5.7],
      [-5.6, -5.7],
      [-5.6, -2.6],
    ]),
  ],
  [west]: [
    [
      ...ring('garden', [
        [56.4, -3.6],
        [-3.5, -3.6],
      ]),
      ...ring('brook', [
        [6.8, -7],
        [43, -7],
        [47, -5.4],
      ]),
      ...ring('middle', [[2.5, -7.2]]),
    ],
    ring('brook', [
      [-1.6, -5.2],
      [2, -5.2],
      [6.8, -7],
    ]),
    ring('brook', [
      [20.5, -12],
      [20.5, -7],
    ]),
    ring('brook', [
      [31, -12],
      [31, -7],
    ]),
    ...[2.4, 20.3, 30.8, 48.8].map((u) =>
      ring('garden', [
        [u, 1.8],
        [u, -3.6],
      ])
    ),
    ring('brook', [
      [48.6, -12.5],
      [48.6, -5.9],
    ]),
  ],
  [lodge]: [lodgeWalk],
}
/** Ground floor of both map buildings for walkers, with no wall round the open cloister. */
export const crippsOpen = new Map<Feature, OpenFloor>(
  region.buildings.flatMap((site) =>
    site.id in solids ? [[site, { solid: solids[site.id], ceilings: [], walks: crippsWalks[site.id] }]] : []
  )
)
/** The storeys above it, as ceilings. */
export const crippsCeilings = (
  [
    ['river', 0, 34.35],
    ['link', -3, 20.2],
    ['long', -7.5, 48.3],
    ['middle', -0.3, 31.95],
    ['brook', 0, 52.1],
    ['garden', -11.6, 54.1],
  ] as const
).map(([name, from, to]) => ({
  roof: ring(name, corners([from, to, arms[name].back, arms[name].front])),
  low: cloister + soffit,
  high: cloister + levels.top,
}))
// The roof of the lodge covers the steps beside it.
crippsCeilings.push({ roof: lodgeRing([0.1, 6.3, 5.2, 8.2]), low: cloister + 2.44, high: cloister + 2.83 })

/** Clipped hedges in front of the closed bays, by the start and end of each length. */
export const hedges: { arm: ArmName; from: number; to: number; v: number; height: number }[] = [
  // Beside Merton Court, between the ways in below the wide windows.
  { arm: 'brook', from: 23.8, to: 27.9, v: -9.95, height: 1.1 },
  { arm: 'brook', from: 34.6, to: 39.7, v: -10.2, height: 1.1 },
  { arm: 'brook', from: 40.9, to: 43.7, v: -9.95, height: 1.1 },
]
export const hedge = { depth: 0.85 }
/** Openings between the piers of one side at the ground. */
export function gaps(name: ArmName, side: 'front' | 'back', from: number, to: number) {
  const arm: Arm = arms[name],
    edge = arm[side]
  const stops = [
    ...(side === 'front' ? arm.fronts : arm.backs).filter((b) => b.kind === 'pier').map((b) => [b.from, b.to]),
    ...arm.posts
      .filter(([, , c, d]) => Math.min(Math.abs(c - edge), Math.abs(d - edge)) < 0.3)
      .map(([a, b]) => [a, b]),
  ].sort((a, b) => a[0] - b[0])
  const result: [number, number][] = []
  let at = from
  for (const [a, b] of [...stops, [to, to]]) {
    if (a > to + 0.01 || b < from) continue
    if (a - at > 0.5) result.push([at, a])
    at = Math.max(at, b)
  }
  return result
}
/** White beams at the height of a seat, which close the bays without a way in. */
export const beams: { arm: ArmName; side: 'front' | 'back'; from: number; to: number; slope: boolean }[] = [
  { arm: 'river', side: 'front', from: 5.4, to: 30.1, slope: true },
  { arm: 'river', side: 'back', from: 6.7, to: 34, slope: true },
  { arm: 'link', side: 'back', from: -2.9, to: 10.2, slope: true },
  { arm: 'middle', side: 'back', from: 0.8, to: 21.9, slope: false },
  { arm: 'middle', side: 'back', from: 25.7, to: 28.3, slope: false },
  { arm: 'brook', side: 'front', from: 4.4, to: 42.2, slope: true },
]
/**
 * Section of a beam: its middle inside the edge and above the paving, its depth and height. The
 * upper part of the stone slope outside it stands above a low bank as far out as `bank`.
 */
export const beam = { inset: 0.34, y: 0.56, d: 0.34, h: 0.5, bank: 0.2 }
/** Flower pot in the way in from Merton Court. */
export const pots: Vec2[] = [at('brook', 32.6, -10.6)]
export const crippsSolids: Solid[] = [
  ...hedges.flatMap(({ arm, from, to, v, height }, i) =>
    solidLine(
      'cripps-hedge-' + i,
      ring(arm, [
        [from, v],
        [to, v],
      ]),
      hedge.depth,
      height
    )
  ),
  ...pots.map((place, i) => solidPost('cripps-pot-' + i, place, 0.6, 0.5)),
  ...beams.flatMap(({ arm, side, from, to, slope }, i) => {
    const [back, front] = [beam.inset + beam.d / 2, slope ? beam.bank : beam.d / 2 - beam.inset]
    const v = arms[arm][side] + ((side === 'front' ? 1 : -1) * (front - back)) / 2
    return gaps(arm, side, from, to).flatMap(([a, b], j) =>
      solidLine(
        `cripps-beam-${i}-${j}`,
        ring(arm, [
          [a, v],
          [b, v],
        ]),
        front + back,
        beam.y + beam.h / 2
      )
    )
  }),
  ...solidLine(
    'merton-court-wall',
    [lodgeAt(courtWall.u, courtWall.from), lodgeAt(courtWall.u, courtWall.to)],
    courtWall.depth,
    2.5
  ),
  ...buttresses.map((v, i) =>
    solidPost('merton-court-buttress-' + i, lodgeAt(courtWall.u - 0.3, v), courtWall.buttress, 2, Math.PI / 4)
  ),
  ...bushes.map(({ v, width, height }, i) =>
    solidPost('merton-court-bush-' + i, lodgeAt(-0.38, v), width * 0.65, height)
  ),
]
