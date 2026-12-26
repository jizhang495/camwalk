import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { OpenFloor } from './homePlan'
import type { Floor } from './placeFloors'
import { frameAt, solidBox, solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// The Raised Faculty Building on the Sidgwick Site and its podium, as walkers and
// routes meet them: the piers, the halls between them, the level court and the
// steps on all sides. The painters read the same figures. Nothing here draws.
//
// One building stands on the map as three outlines, all square to each other. The
// plan therefore has one frame: U runs east along the north front and V runs south,
// from the north-west corner. The mapped steps fit it to 0.2 m.
export const north = 'w26378136',
  east = 'w164110937',
  south = 'w164110938'
export const origin: Vec2 = [-612.6, 283.6],
  turn = Math.atan2(7.7, 73.5)
export const plan: Frame = frameAt(origin, turn)

/**
 * Level of the court and of the paving under the building, in metres above the Cam.
 * The survey has 0.6 m from the promenade up to the court, and so does this. The
 * terrain only rises by half of that, up to 4.99 m, so the paving lies over it.
 */
export const courtLevel = 5.02
/** The terrace south of the building is a little lower, as in the survey. */
export const terraceLevel = 4.94

/** Heights above the court. The roof is surveyed, the rest scaled from photographs. */
export const heights = { flat: 2.72, slabLow: 3.25, slabTop: 4.45, wallTop: 11.95, roof: 12.7 }

/**
 * Each wing has its own frame. X runs along the front from its left end and Z out of
 * it, so that the wing lies between Z = 0 and Z = -deep.
 */
export type Wing = { id: string; at: Vec2; yaw: number; long: number; deep: number; bays: number }
export const wings = {
  /** Front to the court. The east wing joins at the right end. */
  north: { id: north, at: [0.12, 9.08], yaw: 0, long: 73.9, deep: 9.08, bays: 18 },
  /** Front to the court, from north to south. */
  east: { id: east, at: [65.61, 9.08], yaw: 0.0205 - Math.PI / 2, long: 34.02, deep: 8.58, bays: 8 },
  /** Front to the terrace and the car park. */
  south: { id: south, at: [0.75, 51.9], yaw: 0, long: 74.2, deep: 8.83, bays: 18 },
} satisfies Record<string, Wing>
export const bay = ({ long, bays }: Wing) => long / bays
export const inWing = ({ at, yaw }: Wing): Frame => {
  const f = frameAt(at, yaw)
  return (x, z) => plan(...f(x, z))
}
/** Where the court fronts of the long wings meet the east wing. */
export const corner = { north: 65.49, south: 65.5 }

/**
 * Piers stand in pairs on the ribs of the floor slab, two window bays apart. The
 * numbers count bays from the left end. The rhythm is read from photographs.
 */
export const pier = { wide: 0.82, deep: 1.35, back: 1.25, chamfer: 0.17 }
export const piers: Record<keyof typeof wings, number[]> = {
  north: [1, 3, 5, 7, 9, 11, 13, 15, 17],
  east: [2, 4, 6],
  south: [2, 4, 6, 8, 10, 12, 14, 16, 17.55],
}
/** Middle of every pier in its wing. */
export const pierPlaces = (name: keyof typeof wings): Vec2[] =>
  piers[name].flatMap((n): Vec2[] => {
    const w = wings[name],
      x = n * bay(w),
      z = pier.back + pier.deep / 2
    return [
      [x, -z],
      [x, z - w.deep],
    ]
  })
/** Corners of a pier. The two that face the middle of the wing are cut off. */
export function pierRing({ deep }: Wing, [x, z]: Vec2): Vec2[] {
  const s = z > -deep / 2 ? 1 : -1,
    { wide, chamfer: c } = pier,
    [a, d] = [wide / 2, pier.deep / 2]
  const ring: Vec2[] = [
    [-a, d],
    [a, d],
    [a, c - d],
    [a - c, -d],
    [c - a, -d],
    [-a, c - d],
  ]
  // Keep the corners anticlockwise from above on both sides.
  return (s > 0 ? ring : ring.map(([u, v]): Vec2 => [u, -v]).reverse()).map(([u, v]) => [x + u, z + v])
}

/** Rooms between the piers, as [left, right, back, front] in the frame of the wing. */
export type Room = [l: number, r: number, back: number, front: number]
export const rooms = {
  /** Black stair hall with two pairs of doors, from the photograph of 6 September 2000. */
  stairs: [9.35, 23.5, -4.4, -1],
  /** Glazed room at the west end of the south wing, on the photograph of 17 June 2000. */
  corner: [0.95, 5.5, -7.7, -1.15],
  /** Hall behind the north front with a grey door, September 2018. */
  hall: [44.4, 56.6, -8.05, -4.65],
  /** Reception in the middle of the site, glazed towards the court. */
  reception: [1.6, 16.4, -7.3, -2.75],
} satisfies Record<string, Room>
/** Concrete flight at the west end of the north wing, rising to the north. */
export const flight = { x: 1.95, wide: 1.2, foot: -2.3, head: -6.55, risers: 14 }

const quad = (at: Frame, [l, r, back, front]: Room): [Vec2, Vec2, Vec2, Vec2] => [
  at(l, front),
  at(r, front),
  at(r, back),
  at(l, back),
]
const pierRings = (name: keyof typeof wings) => {
  const at = inWing(wings[name])
  return pierPlaces(name).map((p) => pierRing(wings[name], p).map((q) => at(...q)))
}

/** The hexagonal hall beside the east wing, from the map, in the frame of the plan. */
export const hexagon: Vec2[] = [
  [74.25, 15],
  [78.35, 16.06],
  [81.7, 14.8],
  [81.8, 8.88],
  [78.2, 7.8],
  [74.15, 9.08],
]

/** What stays solid at ground level, and the ways through, for `openGround`. */
export const raisedOpen: Record<string, OpenFloor> = (() => {
  const { north: n, east: e, south: s } = wings
  const [atN, atE, atS] = [n, e, s].map(inWing)
  return {
    [north]: {
      solid: [
        ...pierRings('north'),
        quad(atN, rooms.hall),
        // There is head room under the top steps of the flight.
        quad(atN, [flight.x - flight.wide / 2, flight.x + flight.wide / 2, flight.head + 1.1, flight.foot]),
      ],
      ceilings: [],
      walks: [
        [atN(4 * bay(n), 2), atN(4 * bay(n), -n.deep - 2)],
        [atN(8 * bay(n), 2), atN(8 * bay(n), -n.deep - 2)],
        // All along the middle, between the two rows.
        [atN(3.6, -n.deep / 2), atN(43, -n.deep / 2)],
      ],
    },
    [east]: {
      solid: [...pierRings('east'), quad(atE, rooms.reception), hexagon.map((p) => plan(...p))],
      ceilings: [],
      walks: [[atE(32.2, 2.2), atE(32.2, -e.deep - 0.9)]],
    },
    [south]: {
      solid: [...pierRings('south'), quad(atS, rooms.stairs), quad(atS, rooms.corner)],
      ceilings: [],
      walks: [
        [atS(7 * bay(s), 2), atS(7 * bay(s), -s.deep - 2)],
        [atS(11 * bay(s), 2), atS(11 * bay(s), -s.deep - 2)],
        [atS(27, -s.deep / 2), atS(70, -s.deep / 2)],
      ],
    },
  }
})()
/** The storeys over the open ground, as ceilings for walkers and for the camera. */
export const raisedCeilings = Object.values(wings).map((w) => ({
  roof: quad(inWing(w), [0, w.long, -w.deep, 0]),
  low: courtLevel + heights.flat,
  high: courtLevel + heights.roof,
}))

// Outer edges of the podium in the frame of the plan, from the mapped steps. The
// ramp beside the Austin Robinson Building is the mapped way w132558177.
export const podium = {
  west: -0.35,
  east: 78.2,
  north: -5.75,
  /** The low wall on the east side stands in front of the east wing. */
  wall: 76.5,
  hexagon: 7.85,
}
export const ramp = { west: -2.62, east: podium.west, foot: -8.75, head: 0.3 }
/** Way down beside Lecture Block A, between the low wall and that building. */
export const passage = { west: podium.wall, east: 79.9, foot: 43.5, head: 51.9 }
/** One flight: the edge at its head from left to right as one looks down, and its depth. */
export type Steps = { a: Vec2; b: Vec2; run: number; risers: number; top: number }
export const treadsOf = ({ run, risers }: Steps) => run / (risers - 1)
export const stairs = {
  /** Five pale risers along the promenade, on the photograph of September 2018. */
  north: { a: [podium.east, podium.north], b: [podium.west, podium.north], run: 3, risers: 5, top: courtLevel },
  /** The same flight turns the corner and ends at the hexagonal hall. */
  corner: {
    a: [podium.east, podium.hexagon],
    b: [podium.east, podium.north],
    run: 2.9,
    risers: 5,
    top: courtLevel,
  },
  /** Below the east wing, towards the mapped path w132558157. */
  garden: { a: [podium.wall, 43.2], b: [podium.wall, 39.85], run: 2.4, risers: 4, top: courtLevel },
  west: { a: [-3.55, 71.5], b: [14.98, 71.5], run: 3.1, risers: 4, top: terraceLevel },
  south: { a: [37.35, 71.5], b: [76.66, 71.5], run: 3.1, risers: 4, top: terraceLevel },
  /** South of Lecture Block A, the mapped steps w132558181 and w132558151. */
  east: { a: [86.2, 67], b: [86.2, 58.8], run: 3.1, risers: 4, top: terraceLevel },
} satisfies Record<string, Steps>
/** Map position `s` metres along the head of a flight and `out` metres down it. */
export function onSteps({ a, b }: Steps, s: number, out: number): Vec2 {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return [a[0] + u * s - v * out, a[1] + v * s + u * out]
}
export const stepsLong = ({ a, b }: Steps) => Math.hypot(b[0] - a[0], b[1] - a[1])

const terrain = (u: number, v: number) => terrainHeight(...plan(u, v))
type Level = number | ((u: number, v: number) => number)
/** A piece of floor over [u, u] by [v, v], anticlockwise from above. */
function piece([l, r]: Vec2, [n, s]: Vec2, level: Level): Floor {
  const corners = (
    [
      [l, s],
      [r, s],
      [r, n],
      [l, n],
    ] as Vec2[]
  ).map(([u, v]) => {
    const [x, z] = plan(u, v)
    return [x, typeof level === 'number' ? level : level(u, v), z]
  }) as Floor['corners']
  return { way: 'raised-faculty-podium', corners, rails: 0 }
}
/** Slope below a flight in pieces, because the ground at its foot is not level. */
function slope(steps: Steps, mitre = 0): Floor[] {
  const w = stepsLong(steps),
    n = Math.ceil(w / 13),
    head = -0.12,
    foot = steps.run + 0.14
  const point = (s: number, out: number): [number, number, number] => {
    const [x, z] = plan(...onSteps(steps, s, out))
    return [x, out > 0 ? terrainHeight(x, z) + 0.012 : steps.top, z]
  }
  return Array.from({ length: n }, (_, i) => {
    const [s, t] = [(i * w) / n, ((i + 1) * w) / n]
    // At the turn of the north flight both slopes share one line down the corner.
    const [l, r] = [mitre > 0 && !i ? -foot : 0, mitre < 0 && i === n - 1 ? foot : 0]
    return {
      way: 'raised-faculty-steps',
      corners: [point(s + l, foot), point(t + r, foot), point(t, head), point(s, head)],
      rails: 0,
    }
  })
}
const { west: W, east: E, north: N, wall } = podium
const wingEnd = wings.south.at[1],
  wingStart = wingEnd - wings.south.deep
/** Every paved surface of the podium, listed in `placedFloors` in bridgeDecks.ts. */
export const raisedFloors: Floor[] = [
  piece([W, E], [N, podium.hexagon], courtLevel),
  piece([-4.9, W], [ramp.head, podium.hexagon], courtLevel),
  piece([-4.9, wall], [podium.hexagon, wingStart], courtLevel),
  // The fall of 8 cm to the terrace lies under the south wing.
  piece([-4.3, wall], [wingStart, wingEnd], (_, v) => (v === wingEnd ? terraceLevel : courtLevel)),
  piece([-4.2, passage.east], [wingEnd, 60.2], terraceLevel),
  piece([-4, 18.72], [60.2, 71.5], terraceLevel),
  piece([33.1, 76.8], [60.2, 71.5], terraceLevel),
  piece([76.8, 86.2], [60.2, 67.1], terraceLevel),
  piece([passage.east, 86.2], [58.4, 60.2], terraceLevel),
  piece([ramp.west, ramp.east], [ramp.foot, ramp.head], (u, v) =>
    v === ramp.head ? courtLevel : terrain(u, v) + 0.012
  ),
  piece([passage.west, passage.east], [passage.foot, passage.head], (u, v) =>
    v === passage.head ? terraceLevel : terrain(u, v) + 0.012
  ),
  ...slope(stairs.north, 1),
  ...slope(stairs.corner, -1),
  ...slope(stairs.garden),
  ...slope(stairs.west),
  ...slope(stairs.south),
  ...slope(stairs.east),
]

/** Low concrete walls where the podium has no steps. Their tops are level. */
export const parapet = { deep: 0.3, high: 0.5 }
export const lowWalls: [Vec2, Vec2][] = [
  [
    [W - parapet.deep / 2, ramp.foot],
    [W - parapet.deep / 2, -0.2],
  ],
  [
    [wall + parapet.deep / 2, 15.7],
    [wall + parapet.deep / 2, stairs.garden.b[1]],
  ],
  [
    [wall + parapet.deep / 2, stairs.garden.a[1]],
    [wall + parapet.deep / 2, wingEnd],
  ],
]

/** Lawn w132558203, squared to the building. */
export const lawn = { west: 9.6, east: 62.3, north: 12.1, south: 39.7 }
/**
 * The lighter tree before the east wing, by the survey and the photographs of 2017, with
 * height and crown radius. The broad tree in the west stands among the trees of the map.
 */
export const courtTree: { at: Vec2; high: number; crown: number } = { at: [51.8, 29.6], high: 9.6, crown: 3.2 }
/** Upright dark blue blocks on the lawn before the east wing, 2017. The artist was not traced. */
export const sculpture: { at: Vec2; w: number; d: number; h: number; yaw: number }[] = [
  { at: [59.1, 19.4], w: 0.62, d: 0.4, h: 1.75, yaw: 0.2 },
  { at: [59.5, 20.5], w: 0.46, d: 0.36, h: 1.45, yaw: -0.3 },
  { at: [59.9, 21.5], w: 0.5, d: 0.42, h: 2.3, yaw: 0.4 },
  { at: [59.4, 23.2], w: 0.7, d: 0.44, h: 2.15, yaw: -0.15 },
  { at: [59.7, 24.3], w: 0.48, d: 0.4, h: 1.65, yaw: 0.35 },
]
/** Backless seats in pairs on the setts between the piers, by wing. X, Z in its frame. */
export const seats: { wing: Wing; at: Vec2 }[] = (
  [
    [wings.north, 2],
    [wings.north, 6],
    [wings.north, 10],
    [wings.south, 9],
    [wings.south, 13],
  ] as [Wing, number][]
).flatMap(([wing, n]) => [-1.35, 1.35].map((x) => ({ wing, at: [n * bay(wing) + x, -1.9] as Vec2 })))
/** Garden benches with backs against the stair hall, in the frame of the south wing. */
export const hallBenches: Vec2[] = [
  [12.4, -0.6],
  [20.4, -0.6],
]
/** Bins by the piers, in the frame of the plan. */
export const bins: Vec2[] = [
  [58.4, 9.9],
  [30.8, 52.7],
]

const along = (w: Wing) => frameAt(plan(...w.at), turn + w.yaw)
export const raisedSolids: Solid[] = [
  // The walls stand on the lower ground beside the podium and rise above its floor.
  ...lowWalls
    .flatMap(([a, b], i) => solidLine('raised-wall-' + i, [plan(...a), plan(...b)], parapet.deep, 1))
    .map((w) => ({ ...w, height: courtLevel + parapet.high - terrainHeight(...w.centre) })),
  solidPost('raised-tree', plan(...courtTree.at), 0.4, 2, turn),
  ...sculpture.map(({ at, w, d, h, yaw }, i) =>
    solidBox('raised-sculpture-' + i, frameAt(plan(...at), turn + yaw), 0, 0, w, d, h)
  ),
  ...seats.map(({ wing, at }, i) => solidBox('raised-seat-' + i, along(wing), at[0], at[1], 1.8, 0.5, 0.46)),
  ...hallBenches.map(([x, z], i) => solidBox('raised-bench-' + i, along(wings.south), x, z, 1.7, 0.6, 0.9)),
  ...bins.map((p, i) => solidPost('raised-bin-' + i, plan(...p), 0.5, 0.95, turn)),
]
