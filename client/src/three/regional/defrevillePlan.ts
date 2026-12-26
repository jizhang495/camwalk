import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { solidBox, solidLine, solidPost, solidQuad, solidShrub, type Solid } from './solidSpans'

// Plots of the corner villas on De Freville Avenue. Each plan starts at the left
// end of the front on the avenue, seen from the road: u runs along it and v into
// the plot, in metres. Garden walls keep 7.5 m from the axis of the avenue and
// about 6 m from those of the side streets, measured in the survey of 2022 and
// given as fifty feet between the walls in the conservation area appraisal.
// This file holds no drawing code, because the route planner loads it.

/** Map ID and the edge of the outline which faces the avenue. */
const fronts = {
  corner: ['w161576950', 6],
  allendale: ['w161576961', 4],
  georges: ['w161576969', 4],
  pair: ['w161580414', 0],
  mervyn: ['w161576943', 2],
  kingsford: ['w161576986', 10],
  briarcroft: ['w161580450', 0],
} as const
export type Villa = keyof typeof fronts

/** Position on the map and turn of the front of a plot. */
export function place(villa: Villa) {
  const [id, edge] = fronts[villa]
  const { points } = region.buildings.find((b) => b.id === id)!
  const [x, z] = points[edge],
    [s, t] = points[(edge + 1) % points.length]
  return { id, x, z, yaw: Math.atan2(z - t, s - x) }
}
export function onMap(villa: Villa) {
  const { x, z, yaw } = place(villa)
  const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  return (u: number, v: number): Vec2 => [x + u * c - v * s, z - u * s - v * c]
}

export type Boundary = {
  kind: 'hedge' | 'wall' | 'fence' | 'boards'
  line: Vec2[]
  high: number
  deep: number
}
/** Place, size and height. */
type Post = [Vec2, number, number]
type Plot = {
  boundaries: Boundary[]
  /** Parts of the house outside the outline on the map. */
  wings: { ring: Quad; high: number }[]
  /** Single posts and stems. */
  posts: Post[]
  /** Free-standing shrubs with their width and height. */
  shrubs: { at: Vec2; wide: number; high: number; tint?: string }[]
  /** Street name at the kerb of the side street, along v. It faces the way u runs, or back if turned. */
  name?: { at: Vec2; text: string; turned?: boolean }
}
const hedge = (high: number, ...line: Vec2[]): Boundary => ({ kind: 'hedge', line, high, deep: 0.62 })
const wall = (high: number, ...line: Vec2[]): Boundary => ({ kind: 'wall', line, high, deep: 0.24 })
/** Close-boarded, over head height. */
const fence = (...line: Vec2[]): Boundary => ({ kind: 'fence', line, high: 1.8, deep: 0.1 })
/** The low brown boards round No. 56. */
const boards = (...line: Vec2[]): Boundary => ({ kind: 'boards', line, high: 0.92, deep: 0.1 })
type Quad = [Vec2, Vec2, Vec2, Vec2]
const box = (u0: number, u1: number, v0: number, v1: number): Quad => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]

/** A splayed bay before a wall which looks towards the avenue: its middle, half its width, its front and its depth. */
const splayed = (u: number, v: number, half: number, front: number, out: number): Quad => [
  [u - half, v],
  [u - front, v - out],
  [u + front, v - out],
  [u + half, v],
]

/**
 * Front of 38 to 44: the wall of the gables, the wall at the back of the two porches between them, and
 * both porches. The first has a brick wall across `shut` of its width.
 */
export const cornerFront = {
  face: 0.65,
  inner: 1.9,
  bay: { half: 1.62, front: 1.06, out: 0.64 },
  shut: 0.44,
  porches: [
    [4.5, 6.85],
    [15.05, 17.4],
  ] as Vec2[],
}
/** Garden room and porch of 38 on Humberstone Road. X runs from the back of the house at v = 10.3 to the avenue. */
export const cornerVeranda = {
  back: 10.3,
  out: 1.35,
  room: [0.05, 0.55, 3.9],
  right: 6.72,
  posts: [5.28, 6.65],
  line: 1.28,
}
/**
 * Walls of 18: width and front of the main house, its back, the back of the wing behind it and the wing's inner
 * wall, and the back of the low rooms beside that. Its bay is as wide as `bay.half` to both sides of `bay.u`.
 */
export const mervynWalls = {
  wide: 7.76,
  face: 0.75,
  back: 11,
  end: 17.5,
  wing: 3.55,
  low: 17.3,
  bay: { u: 3.05, half: 1.8, front: 1.12, out: 0.78 },
}

/** Breasts of the outer stacks, which rise from the ground: left, right, front and back. */
export const cornerStacks = { north: [-0.42, 0.3, 2.02, 3.53], south: [21.28, 22.3, 2.05, 3.5] } as const

/** Brick porch of 36 in the angle of its two ranges: its right side and its front. */
export const allendalePorch = { end: 6.5, front: 0.72 }

/** Timber porch of 56: right side, posts of the open part, the door behind them, and the wall of the house. */
export const georgesPorch = { to: 6.95, open: 0.35, shut: 1.05, back: 2.4 }
/** Bays of 56: middle, half the width, half of the front, and depth. The low ones stand on the end walls. */
export const georgesBay = [1.75, 0.82, 0.86] as const
export const georgesLowBay = [1.35, 0.92, 0.7] as const
/** Feet of its two stacks: left, right, front and back. */
export const georgesStacks = [
  [8, 9.35, 2.12, 2.9],
  [9.2, 9.98, 9.7, 10.9],
] as const

/** Columns of the porch of 24 are this far to both sides of its middle and in front of the wall. */
export const kingsfordPorch = { u: 4.57, face: 0.7, half: 1.12, out: 1.25, inset: 0.14 }

/** Front of 89: the gabled part with its bay, and the wall to the right of it, which is set back. */
export const briarcroftFront = {
  gable: 5.7,
  face: 0.9,
  set: 1.6,
  bay: { u: 3.05, half: 1.8, out: 0.9 },
  rear: 10.4,
}
/** Its stack on the south side, and the glazed room at the back. */
export const briarcroftStack = { u: [-0.34, 0.45] as Vec2, v: [5.25, 6.75] as Vec2 }
export const briarcroftRoom: Vec2[] = [
  [-0.75, 9.8],
  [-0.75, 11.9],
  [0.35, 13.15],
  [2.75, 13.15],
]
/** Open leaf of the gate to the drive. It is turned in from the hedge. */
export const briarcroftLeaf = { hinge: [-11.25, -3.95] as Vec2, turn: Math.PI / 2 - 0.25, long: 2.08 }
/** The former motor house south of the drive. */
export const motorHouse = { a: -17.2, b: -10.8, near: 3.2, far: 9.8 }

export const plots: Record<Villa, Plot> = {
  corner: {
    boundaries: [
      hedge(1.6, [21.7, -4.55], [17.2, -4.55]),
      hedge(1.6, [15.3, -4.55], [6.7, -4.55]),
      hedge(1.6, [5.5, -4.55], [-2.5, -4.55], [-3.4, -3.65], [-3.4, 4.2]),
      // The low wall with its red coping runs in front of the hedge.
      wall(0.36, [15.2, -5.05], [6.8, -5.05]),
      wall(0.36, [5.4, -5.05], [-2.7, -5.05], [-3.9, -3.85], [-3.9, 4.2]),
      wall(0.55, [-3.5, 5.5], [-3.5, 12]),
      fence([-3.5, 12.1], [-3.5, 23.4]),
    ],
    wings: [],
    // Posts of the porches.
    posts: [
      ...cornerVeranda.posts.map((x): Post => [[-cornerVeranda.line, cornerVeranda.back - x], 0.14, 3]),
      ...cornerFront.porches.flatMap(([from, to], i): Post[] =>
        (i
          ? [from + 0.07, (from + to) / 2, to - 0.07]
          : [from + (to - from) * cornerFront.shut + 0.06, to - 0.07]
        ).map((u) => [[u, cornerFront.face + 0.09], 0.11, 3])
      ),
    ],
    shrubs: [
      { at: [-2.3, 7], wide: 1.6, high: 1.7, tint: '#5f6f3c' },
      { at: [-2.4, 9.2], wide: 1.9, high: 2, tint: '#6d7a45' },
      { at: [-1.9, 10.9], wide: 1.4, high: 1.4 },
      { at: [-2.1, 1.5], wide: 1.2, high: 1.5, tint: '#7c8f4c' },
    ],
    name: { at: [-4.3, -2.6], text: 'HUMBERSTONE ROAD', turned: true },
  },
  allendale: {
    boundaries: [wall(0.62, [0.5, -4], [12.1, -4], [13, -3.1], [13, 4.4]), fence([13, 5.4], [12.95, 14.4])],
    wings: [
      { ring: box(3.9, 8.7, 9.35, 14.2), high: 6 },
      { ring: box(4.6, allendalePorch.end, allendalePorch.front, 2.75), high: 3.5 },
    ],
    posts: [[[13.25, 4.9], 0.75, 1.3]],
    shrubs: [
      { at: [1, -1.1], wide: 1.3, high: 0.95, tint: '#56713a' },
      { at: [2.6, -1.3], wide: 1.4, high: 1 },
      { at: [6.9, -0.4], wide: 1.5, high: 1.35, tint: '#4b6a35' },
      { at: [7.6, 1.6], wide: 1.6, high: 2.4, tint: '#5f7a42' },
      { at: [9.4, 1.4], wide: 1.7, high: 2.2, tint: '#7c8440' },
      { at: [11.4, 4.2], wide: 2.2, high: 3.1, tint: '#6b7c3f' },
      { at: [11.5, 7.6], wide: 1.6, high: 2.2, tint: '#64793d' },
    ],
    name: { at: [13.4, -1.6], text: 'HUMBERSTONE ROAD' },
  },
  georges: {
    boundaries: [boards([2.1, -5], [12.6, -5], [13.5, -4.1], [13.5, 13.4])],
    wings: [
      { ring: box(1.4, 9.7, 8.55, 13), high: 5.4 },
      { ring: box(4.8, georgesPorch.to, georgesPorch.shut, georgesPorch.back + 0.05), high: 2.8 },
      { ring: splayed(2.415, 0.5, ...georgesBay), high: 6.1 },
      // On the gable to Aylestone Road, and on the back of the lower range.
      {
        ring: splayed(6.15, 0, ...georgesLowBay).map(([v, out]): Vec2 => [10.9 - out, v]) as Quad,
        high: 3.4,
      },
      {
        ring: splayed(6.45, 0, ...georgesLowBay).map(([u, out]): Vec2 => [u, 12.95 - out]) as Quad,
        high: 3.4,
      },
      // The stacks widen towards their feet.
      ...georgesStacks.map(([l, r, f, b]) => ({
        ring: box(l - 0.18, r + 0.18, f - 0.18, b + 0.18),
        high: 5.8,
      })),
    ],
    posts: [4.95, georgesPorch.to - 0.12].map((u): Post => [[u, georgesPorch.open + 0.08], 0.15, 2.7]),
    shrubs: [
      { at: [9, 0.2], wide: 3.2, high: 3.7, tint: '#5b7440' },
      { at: [11.9, 7], wide: 1.5, high: 2.5, tint: '#73803c' },
      { at: [12, 10.2], wide: 1.8, high: 3, tint: '#5e7a44' },
      { at: [0.6, -1.4], wide: 0.9, high: 0.7 },
    ],
    name: { at: [13.95, -2.4], text: 'AYLESTONE ROAD' },
  },
  pair: {
    boundaries: [
      wall(0.6, [-1, -5.9], [3.95, -5.9]),
      wall(0.6, [5.05, -5.9], [6.35, -5.9]),
      wall(0.6, [7.45, -5.9], [12.3, -5.9]),
    ],
    wings: [],
    posts: [],
    shrubs: [
      { at: [0.6, -4.9], wide: 1.5, high: 1.3, tint: '#5f7a42' },
      { at: [2.6, -5], wide: 1.7, high: 1.1, tint: '#4b6a35' },
      { at: [2.4, -1.5], wide: 1.2, high: 0.8, tint: '#6d8450' },
      { at: [8.9, -4.9], wide: 1.6, high: 1.2, tint: '#56713a' },
      { at: [10.8, -4.8], wide: 1.6, high: 1.5, tint: '#64793d' },
      { at: [9, -1.4], wide: 1.3, high: 0.9, tint: '#5d7440' },
    ],
  },
  mervyn: {
    boundaries: [
      hedge(1.7, [8.4, -5.6], [5.9, -5.6]),
      hedge(1.7, [4.7, -5.6], [-1.5, -5.6], [-2.4, -4.7], [-2.5, 5.6]),
      wall(0.6, [-2.55, 6.9], [-2.75, 11]),
      fence([-2.75, 11.1], [-2.95, 17.4]),
    ],
    wings: [],
    posts: [],
    shrubs: [
      { at: [0.6, -3.6], wide: 2.2, high: 2.8, tint: '#5c7440' },
      { at: [2.6, -4], wide: 1.9, high: 2.3, tint: '#4b6a35' },
      { at: [7.6, -3.6], wide: 2, high: 3.2, tint: '#6b7c3f' },
      { at: [-1.6, 9.2], wide: 1.2, high: 1.7, tint: '#64793d' },
      { at: [-1.7, 1.2], wide: 1.1, high: 1.3, tint: '#56713a' },
    ],
  },
  kingsford: {
    boundaries: [hedge(1.5, [-6.3, -5.5], [2.9, -5.5]), hedge(1.5, [7.1, -5.5], [22.4, -5.5])],
    wings: [
      // Back of the link to the north wing, which the map leaves out.
      { ring: box(-2.1, 0, 9.9, 12.4), high: 4.2 },
      // The two front columns of the porch.
      ...[-1, 1].map((s) => {
        const { u, face, half, out, inset } = kingsfordPorch
        const [x, y] = [u + s * (half - inset), face - out + inset]
        return { ring: box(x - 0.14, x + 0.14, y - 0.14, y + 0.14), high: 2.8 }
      }),
    ],
    // The deodar first, then the gate piers.
    posts: [
      [[11.42, -0.68], 0.8, 3],
      [[3.42, -5.5], 0.42, 1.5],
      [[6.58, -5.5], 0.42, 1.5],
    ],
    shrubs: [
      { at: [-4.6, -3.6], wide: 2.4, high: 2.4, tint: '#4b6a35' },
      { at: [1.2, -3.9], wide: 1.8, high: 1.6, tint: '#64793d' },
      { at: [16, -3.4], wide: 2.6, high: 2.8, tint: '#56713a' },
    ],
  },
  briarcroft: {
    boundaries: [hedge(1.25, [-6.7, -4.1], [11.6, -4.1])],
    wings: [{ ring: box(motorHouse.a, motorHouse.b, motorHouse.near, motorHouse.far), high: 2.8 }],
    posts: [
      [[-6.95, -4.1], 0.3, 1.5],
      [[-11.4, -4.1], 0.3, 1.5],
      [[-5.9, -2.7], 0.5, 3],
      [[-1.8, -2.3], 0.3, 3],
    ],
    shrubs: [
      { at: [-8.6, 9.6], wide: 2, high: 1.9, tint: '#4c6637' },
      { at: [-10, 10.8], wide: 2.4, high: 2.3, tint: '#5b7040' },
    ],
  },
}

/** Trees in the front gardens: plan point, height, clear stem, spread and girth. */
export const gardenTrees = {
  briarcroft: [
    // The bare lime and the birch of the agent's photographs. Heights are estimates.
    {
      at: [-5.9, -2.7] as Vec2,
      h: 14.5,
      clear: 2.9,
      r: 4.6,
      girth: 0.25,
      tints: ['#7f9c5c', '#6f8c4f', '#90ab68'],
      bark: '#6b6052',
      limbs: 18,
      sprays: 62,
      size: 0.8,
    },
    {
      at: [-1.8, -2.3] as Vec2,
      h: 9.5,
      clear: 3,
      r: 1.8,
      girth: 0.11,
      tints: ['#a3b56c', '#8fa45c', '#b5c27c'],
      bark: '#dad8cf',
      limbs: 12,
      sprays: 26,
      size: 0.45,
      weep: 0.5,
    },
  ],
}

/** Length of the boards with the street names. */
export const nameWide = 1.3
export const defrevilleSolids: Solid[] = (Object.keys(plots) as Villa[]).flatMap((villa) => {
  const at = onMap(villa),
    { boundaries, wings, posts, shrubs, name } = plots[villa]
  const id = 'defreville-' + villa
  const { hinge, turn, long } = briarcroftLeaf
  return [
    // The gate stands open, so it is no boundary.
    ...(villa === 'briarcroft'
      ? solidLine(
          id + '-gate',
          [at(...hinge), at(hinge[0] + Math.cos(turn) * long, hinge[1] + Math.sin(turn) * long)],
          0.08,
          1.3
        )
      : []),
    ...boundaries.flatMap(({ kind, line, high, deep }, i) =>
      solidLine(
        `${id}-${kind}-${i}`,
        line.map(([u, v]) => at(u, v)),
        deep,
        high
      )
    ),
    ...wings.map(({ ring, high }, i) =>
      solidQuad(`${id}-wing-${i}`, ring.map(([u, v]) => at(u, v)) as typeof ring, high)
    ),
    ...posts.map(([[u, v], size, high], i) =>
      solidPost(`${id}-post-${i}`, at(u, v), size, high, place(villa).yaw)
    ),
    ...(name ? [solidBox(id + '-name', at, ...name.at, 0.12, nameWide, 0.87)] : []),
    ...shrubs.flatMap(({ at: [u, v], wide, high }, i) => solidShrub(`${id}-shrub-${i}`, at(u, v), wide, high)),
  ]
})

/** Outlines of the lower walls where doors stand back from the outline on the map, or rooms before it. */
export const defrevilleRings: [string, Vec2[]][] = (
  [
    ['corner', 8, cornerRing],
    ['briarcroft', 4, briarcroftRing],
    ['mervyn', 4, mervynRing],
  ] as const
).flatMap(([villa, corners, ring]): [string, Vec2[]][] => {
  const { id } = place(villa),
    at = onMap(villa),
    { points } = region.buildings.find((b) => b.id === id)!
  // A resurvey of the map falls back to its own outline.
  if (points.length !== corners) return []
  return [[id, ring().map(([u, v]) => at(u, v))]]
})
/** 38 to 44, from the back of the garden room round the front to the low wings in the yard. */
function cornerRing(): Vec2[] {
  const { face, inner, bay, shut, porches } = cornerFront,
    { back, out, room } = cornerVeranda,
    [west, , front, rear] = cornerStacks.north,
    [, east, f, b] = cornerStacks.south
  const side = (x: number, u = 0): Vec2 => [u, back - x]
  const window = (from: number, to: number) => splayed((from + to) / 2, face, bay.half, bay.front, bay.out)
  const [[p, q], [r, s]] = porches
  const wall = p + (q - p) * shut
  return [
    side(room[0]),
    side(room[1], -out),
    side(room[2], -out),
    side(room[2]),
    [0, rear],
    [west, rear],
    [west, front],
    [0, front],
    [0, face],
    ...window(0, p),
    [p, face],
    [wall, face],
    [wall, inner],
    [q, inner],
    [q, face],
    // The two middle houses share a front.
    ...window(q, 10.95),
    ...window(10.95, r),
    [r, face],
    [r, inner],
    [s, inner],
    [s, face],
    ...window(s, 21.88),
    [21.88, face],
    [21.88, f],
    [east, f],
    [east, b],
    [21.88, b],
    [21.86, 18.33],
    [12.93, 18.33],
    [12.93, 10.28],
    [5.55, 10.28],
    [5.55, 23.7],
    [0, 23.7],
  ]
}
function mervynRing(): Vec2[] {
  const { wide, face, back, end, wing, low, bay } = mervynWalls
  return [
    [0, face],
    ...splayed(bay.u, face, bay.half, bay.front, bay.out),
    [wide, face],
    [wide, back],
    [6.85, back],
    [6.85, end],
    [wing, end],
    [wing, low],
    [0, low],
  ]
}
function briarcroftRing(): Vec2[] {
  const { gable, face, set, bay, rear } = briarcroftFront,
    { u, v } = briarcroftStack
  return [
    [0, face],
    [bay.u - bay.half, face],
    [bay.u - bay.half, face - bay.out],
    [bay.u + bay.half, face - bay.out],
    [bay.u + bay.half, face],
    [gable, face],
    [gable, set],
    [9.84, set],
    [9.84, 14.05],
    [2.75, 14.05],
    ...briarcroftRoom.slice().reverse(),
    [0, rear - 0.6],
    [0, v[1]],
    [u[0], v[1]],
    [u[0], v[0]],
    [0, v[0]],
  ]
}
