import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { bayRing, solidLine, solidPost, solidQuad, solidShrub, type Solid } from './solidSpans'

// Plots between Chesterton Road and Hamilton Road. Each plan starts at the left
// end of the front, seen from the street: u runs along it and v into the plot,
// in metres. Garden walls keep to the back of the public pavement in the
// photographs. This file holds no drawing code, because the route planner loads it.

/** Map ID and the edge of the outline which faces the street. */
const fronts = {
  /** 74 to 88 Chesterton Road, with the Ashley Hotel at the west end. */
  terrace: ['w166369145', 18],
  /** The Hamiltons, 90 Chesterton Road. */
  hamiltons: ['w166369116', 2],
  /** 94 Chesterton Road. */
  slated: ['w166369122', 6],
  /** 37 Pretoria Road. */
  dormer: ['w166374912', 1],
  /** 47 Hamilton Road, part of St Regis. */
  regis: ['w1022673931', 6],
  /** 49 and 51 Hamilton Road. */
  manea: ['w179632968', 0],
  /** Hamilton Court, 21 to 23 Hamilton Road. */
  court: ['w166369159', 0],
  /** 13 Hamilton Road. */
  juliet: ['w310988759', 0],
  /** The white house beside it. */
  cottage: ['w179649172', 0],
} as const
export type Site = keyof typeof fronts

/** Position on the map and turn of the front of a plot. */
export function place(site: Site) {
  const [id, edge] = fronts[site]
  const { points } = region.buildings.find((b) => b.id === id)!
  const [x, z] = points[edge],
    [s, t] = points[(edge + 1) % points.length]
  return { id, x, z, yaw: Math.atan2(z - t, s - x) }
}
export function onMap(site: Site) {
  const { x, z, yaw } = place(site)
  const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  return (u: number, v: number): Vec2 => [x + u * c - v * s, z - u * s - v * c]
}

export type Boundary = {
  /** `rail` is iron on a dwarf wall, `gate` the same iron down to the ground. */
  kind: 'hedge' | 'wall' | 'rail' | 'gate' | 'fence' | 'knee'
  line: Vec2[]
  high: number
  deep: number
  /** Height of the dwarf wall below a railing. */
  foot?: number
}
type Quad = [Vec2, Vec2, Vec2, Vec2]
type Plot = {
  boundaries: Boundary[]
  /** Parts of the house outside the outline on the map. */
  wings: { ring: Quad; high: number }[]
  /** Single posts and stems: place, size and height. */
  posts: [Vec2, number, number][]
  shrubs?: Shrub[]
}
/** A shrub by the place of its stem, its width and its height. */
export type Shrub = { at: Vec2; wide: number; high: number; tint?: string; seed?: number }
const hedge = (high: number, ...line: Vec2[]): Boundary => ({ kind: 'hedge', line, high, deep: 0.62 })
const wall = (high: number, ...line: Vec2[]): Boundary => ({ kind: 'wall', line, high, deep: 0.24 })
const rail = (high: number, foot: number, ...line: Vec2[]): Boundary => ({
  kind: 'rail',
  line,
  high,
  foot,
  deep: 0.24,
})
const gate = (high: number, ...line: Vec2[]): Boundary => ({ kind: 'gate', line, high, deep: 0.08 })
export const box = (u0: number, u1: number, v0: number, v1: number): Quad => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]

/** Canted bays of 49 and 51 Hamilton Road: their middles, half the width at the wall and in front, and depth. */
export const maneaBays = { at: [4.05, 9.35, 15.3], half: 1.55, front: 0.98, out: 0.78 }
/** The bay of 88 Chesterton Road, which has no garden wall before it. */
export const lucyBay = { at: [5.6], half: 1.9, front: 1.05, out: 0.9 }
/** The bays of 86 and 84, of 82 to 78, and the two of the hotel. */
export const tallBay = { at: [13.25], half: 1.7, front: 0.95, out: 0.85 }
export const stoneBay = { at: [18.75], half: 1.62, front: 0.95, out: 0.85 }
export const whiteBays = { at: [28.25, 33.65, 42.75], half: 1.63, front: 0.7, out: 0.85 }
export const hotelBays = { at: [50.65, 56], half: 1.6, front: 0.97, out: 0.75 }
const bays = ({ at, ...b }: typeof lucyBay) => at.map((x) => ({ ring: bayRing(x, b), high: 3 }))

/** Depth of a tread before the front doors. */
export const tread = 0.29
/** Door steps along the terrace: middle, width, depth of the landing at the door and number of steps. */
const terraceSteps: [number, number, number, number][] = [
  [1.55, 1.5, 0.5, 3],
  [9, 1.5, 0.42, 5],
  ...[22.78, 24.62, 37.28, 39.12].map((u): [number, number, number, number] => [u, 1.46, 0.42, 5]),
  [46.7, 1.5, 0.35, 5],
]

/** Rear walls of 78 to 84 and of 86 and 88, and their wings into the yards. */
export const terraceBacks = {
  rear: 10.5,
  lucyRear: 10.4,
  wings: {
    shared: { u: [34.2, 42.8], v: [10.5, 16.3] },
    sharedEnd: { u: [34.2, 38], v: [16.3, 19.7] },
    82: { u: [23.3, 27.5], v: [10.5, 20.7] },
    84: { u: [20.5, 23.3], v: [10.5, 13.5] },
    '84End': { u: [20.5, 23.3], v: [13.5, 20.6] },
    86: { u: [12.4, 16.2], v: [10.4, 15.6] },
    88: { u: [0, 4.75], v: [10.4, 14.7] },
  } satisfies Record<string, { u: Vec2; v: Vec2 }>,
}
/** Walls of the Ashley Hotel round its porch, its chimney breast and the rooms on the garden. */
export const hotel = {
  left: 45.4,
  corner: 58.8,
  porch: 60.4,
  west: 61.6,
  near: 5.2,
  join: 7.9,
  yard: 10.6,
  rear: 14.2,
  /** Chimney breast on the side: its middle from `join`, half its width and its depth. */
  breast: { x: 2.85, half: 0.92, out: 0.42 },
  /** Flat-roofed room, small gable and scullery: along the front, and how far back they reach. */
  room: { u: [55, 57.6] as Vec2, v: 15.6 },
  gable: { u: [50.2, 52.8] as Vec2, v: 12.5 },
  scullery: { u: [45.7, 48.2] as Vec2, v: 12.7 },
  gardenBay: { at: 58.7, half: 1.55, front: 0.95, out: 0.95 },
  /** Middle and radius of the spiral fire escape. */
  spiral: { u: 51.3, v: 13.75, r: 0.95 },
  /** Name board behind the front wall. */
  board: { u: 54.6, v: -4.6, half: 1.15 },
}
const gardenBay = bayRing(hotel.gardenBay.at, hotel.gardenBay).map(
  ([u, v]): Vec2 => [u, hotel.rear - v]
) as Quad

/**
 * 47 Hamilton Road: its ends and rear wall, the front planes left and right of the slab under each
 * gable, and the recess with the entrance between the second gable and the third.
 */
export const regisWalls = {
  west: -7.92,
  east: 18.76,
  rear: 12.44,
  gables: [
    { from: -7.92, to: -2.2, slab: [-5.55, -4.4] as Vec2, left: 1.28, right: 0.82 },
    { from: -2.2, to: 4.6, slab: [0.55, 1.75] as Vec2, left: 0.42, right: 0 },
    { from: 7.9, to: 13.3, slab: [10.2, 11.35] as Vec2, left: 0.2, right: 0.2 },
    { from: 13.3, to: 18.76, slab: [15.85, 16.95] as Vec2, left: 0.2, right: 0.95 },
  ],
  recess: { u: [4.6, 7.9] as Vec2, v: 2.1 },
}

/** 94 Chesterton Road: ends, front and foot of the garden slope, and the two stores behind it. */
export const slatedWalls = {
  left: 0.8,
  right: 13.35,
  front: 0.8,
  foot: 15.1,
  stores: [
    [1.1, 5, 18.3],
    [9.9, 13.35, 17.8],
  ],
}
/** 37 Pretoria Road: the wall beside the garage stands back between two brick returns. */
export const dormerWall = { side: 4.45, set: 0.55, end: 12.28, pier: 0.24, rear: 9.5 }

/**
 * 13 Hamilton Road: corners of its plan, and the open parking bay under its front with the depth and
 * height of the bay, its rear corners and the near ends of its side walls.
 */
export const julietWalls = {
  corners: [
    [0, 0],
    [6.1, 0],
    [4.83, 9.18],
    [-1.28, 8.57],
  ] as Quad,
  bay: 2.6,
  under: 2.6,
  back: [
    [-0.39, 2.6],
    [5.74, 2.6],
  ] as [Vec2, Vec2],
  /** Inner face of the wall towards the white house, round its pier to the street. */
  inner: [
    [5.62, 2.6],
    [5.91, 0.5],
    [5.55, 0.5],
    [5.62, 0],
  ] as Vec2[],
  pier: [
    [0, 0],
    [0.42, 0],
    [0.345, 0.5],
    [-0.075, 0.5],
  ] as Quad,
}

/** Walls of The Hamiltons: ends, the pale bay from `bay` to the right, front and rear. */
export const hamiltonsBlock = { left: 3.05, right: 21.8, bay: 17.75, front: 1.2, step: 0.42, rear: 17.6 }
/** Its boarded screen along the garden: middle, width and distance from the rear wall. */
export const hamiltonsScreen = { u: 6.25, w: 5.4, out: 1.35 }
/** Roofs on steel posts behind the screens at the pavement, and the gate of the first. */
export const hamiltonsStores = {
  spans: [
    [5.1, 7.9],
    [13.2, 15.5],
  ] as Vec2[],
  near: -6.5,
  far: -3.9,
  gate: { u: 7, w: 1.7, v: -6.55 },
}
/** Places of the posts of a store. */
export const storePosts = ([a, b]: Vec2): Vec2[] =>
  [a + 0.1, b - 0.1].flatMap((u) => [hamiltonsStores.near + 0.2, hamiltonsStores.far].map((v): Vec2 => [u, v]))

/** Front line of the gardens along Chesterton Road. */
export const garden = -5.6

export const plots: Record<Site, Plot> = {
  terrace: {
    boundaries: [
      // 88 has an open forecourt. The wall of 86 is an estimate.
      wall(0.62, [7.6, garden], [8.9, garden]),
      gate(1.05, [8.9, garden], [10.1, garden]),
      wall(0.62, [10.1, garden], [16.2, garden]),
      // 84: a privet hedge up to the open tiled path.
      hedge(1.75, [16.9, garden], [21.6, garden]),
      // 82, with its gate beside the wall between the two paths.
      gate(1.2, [23.9, garden], [25.4, garden]),
      rail(1.25, 0.45, [25.4, garden], [31, garden]),
      // 80 and 78.
      rail(1.25, 0.55, [31, garden], [36.4, garden]),
      gate(1.2, [36.4, garden], [38, garden]),
      rail(1.2, 0.4, [39.9, garden], [45.4, garden]),
      // The hotel. Its low wall turns the corner of the side road.
      gate(1.15, [45.4, garden], [46.7, garden]),
      wall(
        0.72,
        [46.7, garden],
        [58.2, garden],
        [60.4, garden + 0.75],
        [61.9, garden + 2.3],
        [62.6, garden + 4.4]
      ),
      wall(1.5, [62.95, 1], [63, 14.5]),
    ],
    // Raised walk behind the tall wall, and the walls which fall from the doors.
    wings: [
      { ring: box(58.8, 62.8, 1.1, 5.2), high: 0.95 },
      { ring: box(23.55, 23.85, garden, 0), high: 1.5 },
      { ring: box(38.05, 38.35, garden, 0), high: 1.5 },
      ...[lucyBay, tallBay, stoneBay, whiteBays, hotelBays].flatMap(bays),
      ...terraceSteps.map(([u, w, out, n]) => ({
        ring: box(u - w / 2, u + w / 2, -out - (n - 1) * tread, 0),
        high: 0.8,
      })),
      // Steps from the side road up to the raised walk.
      { ring: box(59.6, 62.2, 1.05 - 4 * tread, 1.1), high: 0.8 },
      { ring: gardenBay, high: 3 },
      {
        ring: box(
          hotel.board.u - hotel.board.half,
          hotel.board.u + hotel.board.half,
          hotel.board.v - 0.05,
          hotel.board.v + 0.05
        ),
        high: 1.7,
      },
    ],
    posts: [
      [[31.6, -3.9], 0.3, 3],
      [[hotel.spiral.u, hotel.spiral.v], 1.8 * hotel.spiral.r, 3],
    ],
    shrubs: [
      { at: [1.7, -3.2], wide: 2.2, high: 4.3, tint: '#33462b' },
      { at: [26.9, -2.1], wide: 0.9, high: 0.9, tint: '#a9b86a' },
      { at: [29.4, -4.2], wide: 2.2, high: 1.3, tint: '#56703c' },
      { at: [40.9, -4.5], wide: 1.7, high: 1.35, tint: '#a8b559' },
      { at: [42.8, -4.7], wide: 1.8, high: 1.1, tint: '#7f9a4c' },
      { at: [44.6, -4.4], wide: 1.8, high: 2.1, tint: '#7d8f4a' },
      // Clipped golden cypresses in front of the hotel.
      { at: [47.8, -3.5], wide: 1.9, high: 2.1, tint: '#9fb04a' },
      { at: [51.1, -3.6], wide: 2, high: 2.2, tint: '#9fb04a' },
      { at: [59.6, 16.4], wide: 1.6, high: 1.2, tint: '#6d8442' },
    ],
  },
  hamiltons: {
    boundaries: [
      wall(1.75, [5.1, -6.6], [6.1, -6.6]),
      wall(1.75, [7.95, -6.6], [10.3, -6.6]),
      wall(1.75, [13.2, -6.6], [15.5, -6.6]),
      hedge(2.5, [16.1, -6.3], [20.6, -6.3]),
      wall(1.3, [21.1, -6.6], [21.9, -6.6]),
    ],
    wings: [
      {
        ring: box(
          hamiltonsStores.gate.u - hamiltonsStores.gate.w / 2,
          hamiltonsStores.gate.u + hamiltonsStores.gate.w / 2,
          hamiltonsStores.gate.v - 0.06,
          hamiltonsStores.gate.v + 0.06
        ),
        high: 1.9,
      },
      {
        ring: box(
          hamiltonsScreen.u - hamiltonsScreen.w / 2,
          hamiltonsScreen.u + hamiltonsScreen.w / 2,
          hamiltonsBlock.rear + hamiltonsScreen.out - 0.06,
          hamiltonsBlock.rear + hamiltonsScreen.out + 0.06
        ),
        high: 2.4,
      },
    ],
    posts: hamiltonsStores.spans.flatMap(storePosts).map((at) => [at, 0.12, 2.2]),
    shrubs: [{ at: [9.4, -5.6], wide: 1.3, high: 2.3, tint: '#86a052' }],
  },
  slated: {
    boundaries: [],
    wings: [],
    posts: [],
    shrubs: [
      { at: [2.2, -0.6], wide: 1.6, high: 1.2, tint: '#5f7a3f' },
      { at: [11.3, -0.7], wide: 1.7, high: 1.3, tint: '#6b8047' },
      { at: [3.5, -7.6], wide: 2.2, high: 2.4, tint: '#4f6a34' },
    ],
  },
  dormer: {
    boundaries: [
      wall(1.15, [-0.12, 0.1], [-0.12, -4.7]),
      wall(0.62, [5.7, -1.8], [5.7, -4.7], [12.1, -4.7]),
      hedge(2.3, [6.4, -3.9], [11.8, -3.9]),
    ],
    wings: [],
    posts: [],
    shrubs: [
      { at: [8.2, -3.2], wide: 2.3, high: 2.2, tint: '#7fa045' },
      { at: [10.8, -3], wide: 2.1, high: 1.9, tint: '#6f8c3c' },
    ],
  },
  regis: {
    boundaries: [],
    wings: [],
    posts: [],
    // A row along the bed, open before the entrance.
    shrubs: Array.from({ length: 15 }, (_, i): Shrub => {
      const u = -6.6 + i * 1.72
      return {
        at: [u, -1.1 + (i % 3) * 0.18],
        wide: 0.75 + (i % 4) * 0.12,
        high: 0.75 + ((i * 7) % 5) * 0.13,
        tint: i % 3 ? '#4c6638' : '#6b8047',
        seed: i + 3,
      }
    }).filter(({ at: [u] }) => u < 4.2 || u > 8.3),
  },
  manea: {
    boundaries: [wall(0.72, [9.6, -4.9], [17.9, -4.9]), wall(0.72, [9.3, -4.9], [9.3, -1.6])],
    wings: bays(maneaBays),
    posts: [],
    shrubs: [
      { at: [4.7, -3.1], wide: 2.2, high: 2.5, tint: '#5b3a42' },
      { at: [7.6, -3.4], wide: 1.6, high: 2, tint: '#a9a24a' },
      { at: [10.6, -3.2], wide: 2.4, high: 2.2, tint: '#4d6636' },
      { at: [15.4, -3.4], wide: 2.6, high: 1.7, tint: '#5f7a40' },
    ],
  },
  court: {
    boundaries: [
      {
        kind: 'knee',
        line: [
          [5.6, -5.6],
          [13.6, -6.7],
        ],
        high: 0.62,
        deep: 0.12,
      },
    ],
    wings: [],
    posts: [],
    shrubs: [
      { at: [0.5, -1.2], wide: 1.3, high: 1.1, tint: '#a9b654' },
      { at: [2.4, -0.7], wide: 0.9, high: 0.8, tint: '#8da352' },
      { at: [4.8, -0.5], wide: 0.9, high: 2.7, tint: '#6b8847' },
      { at: [8.4, -0.9], wide: 1.5, high: 0.9, tint: '#7a6a45' },
      { at: [10, -1], wide: 1.3, high: 1, tint: '#5f8440' },
      { at: [11.4, -1], wide: 1.7, high: 1.05, tint: '#6b8f45' },
      { at: [13, -0.9], wide: 1.6, high: 0.95, tint: '#b3bb4e' },
    ],
  },
  juliet: {
    boundaries: [],
    wings: [{ ring: julietWalls.pier, high: julietWalls.under }],
    posts: [],
    shrubs: [{ at: [0.55, -0.6], wide: 0.6, high: 1, tint: '#5f7a40' }],
  },
  cottage: {
    boundaries: [],
    // Slatted store for bins in front of the house.
    wings: [{ ring: box(-0.9, 2.3, -2.3, -1.4), high: 1.3 }],
    posts: [],
    shrubs: [
      { at: [4.6, -0.7], wide: 1.2, high: 1.5, tint: '#5f7a40' },
      { at: [5.9, -0.4], wide: 1.4, high: 1.2, tint: '#6f8c4c' },
    ],
  },
}

export const hamiltonSolids: Solid[] = (Object.keys(plots) as Site[]).flatMap((site) => {
  const at = onMap(site),
    { boundaries, wings, posts, shrubs = [] } = plots[site]
  const id = 'hamilton-' + site
  return [
    ...boundaries.flatMap(({ kind, line, high, deep }, i) =>
      solidLine(
        `${id}-${kind}-${i}`,
        line.map(([u, v]) => at(u, v)),
        deep,
        high
      )
    ),
    ...wings.map(({ ring, high }, i) =>
      solidQuad(`${id}-wing-${i}`, ring.map(([u, v]) => at(u, v)) as Quad, high)
    ),
    ...posts.map(([[u, v], size, high], i) =>
      solidPost(`${id}-post-${i}`, at(u, v), size, high, place(site).yaw)
    ),
    ...shrubs.flatMap(({ at: [u, v], wide, high }, i) => solidShrub(`${id}-shrub-${i}`, at(u, v), wide, high)),
  ]
})

/** Rear of a wing from its right end to its left, seen from the street behind. */
const round = ({ u, v: [near, far] }: { u: Vec2; v: Vec2 }): Vec2[] => [
  [u[1], near],
  [u[1], far],
  [u[0], far],
  [u[0], near],
]

/** The walls as drawn where they leave the outlines on the map. */
const rings: [Site, Vec2[]][] = [
  // The Hamiltons fill less than their outline.
  [
    'hamiltons',
    (() => {
      const { left, right, bay, front, step, rear } = hamiltonsBlock
      return [
        [left, front],
        [bay, front],
        [bay, front - step],
        [right, front - step],
        [right, rear],
        [left, rear],
      ]
    })(),
  ],
  // The porch, the chimney breast and the rear wings of 74 to 88 Chesterton Road.
  [
    'terrace',
    (() => {
      const { corner, porch, west, near, join, yard, rear, breast, room, gable, scullery, left } = hotel,
        { wings, rear: middle, lucyRear } = terraceBacks,
        [b0, b1] = [-1, 1].map((s) => join + breast.x + s * breast.half)
      return [
        [0, 0],
        [corner, 0],
        [corner, near],
        [porch, near],
        [porch, join],
        [west, join],
        [west, b0],
        [west + breast.out, b0],
        [west + breast.out, b1],
        [west, b1],
        [west, rear],
        ...round({ u: room.u, v: [rear, room.v] }),
        [gable.u[1], rear],
        [gable.u[1], gable.v],
        [gable.u[0], gable.v],
        [gable.u[0], yard],
        ...round({ u: scullery.u, v: [yard, scullery.v] }),
        [left, yard],
        [left, middle],
        [wings.shared.u[1], middle],
        [wings.shared.u[1], wings.shared.v[1]],
        [wings.sharedEnd.u[1], wings.shared.v[1]],
        [wings.sharedEnd.u[1], wings.sharedEnd.v[1]],
        [wings.shared.u[0], wings.sharedEnd.v[1]],
        [wings.shared.u[0], middle],
        [wings[82].u[1], middle],
        [wings[82].u[1], wings[82].v[1]],
        [wings[82].u[0], wings[82].v[1]],
        [wings[82].u[0], wings['84End'].v[1]],
        [wings[84].u[0], wings['84End'].v[1]],
        [wings[84].u[0], middle],
        [wings[86].u[1], middle],
        [wings[86].u[1], wings[86].v[1]],
        [wings[86].u[0], wings[86].v[1]],
        [wings[86].u[0], lucyRear],
        [wings[88].u[1], lucyRear],
        [wings[88].u[1], wings[88].v[1]],
        [wings[88].u[0], wings[88].v[1]],
      ]
    })(),
  ],
  // The entrance of 47 Hamilton Road stands back, and the east end reaches past the map.
  [
    'regis',
    (() => {
      const { west, east, rear, gables, recess } = regisWalls
      const front = gables.map(({ from, to, slab, left, right }): Vec2[] => {
        const near = Math.min(left, right)
        return [
          [from, left],
          [slab[0], left],
          [slab[0], near],
          [slab[1], near],
          [slab[1], right],
          [to, right],
        ]
      })
      return [
        ...front.slice(0, 2).flat(),
        [recess.u[0], recess.v],
        [recess.u[1], recess.v],
        ...front.slice(2).flat(),
        [east, rear],
        [west, rear],
      ]
    })(),
  ],
  // 94 Chesterton Road is narrower and shallower than its outline.
  [
    'slated',
    (() => {
      const { left, right, front, foot, stores } = slatedWalls
      return [
        [left, front],
        [right, front],
        [right, foot],
        ...stores
          .slice()
          .reverse()
          .flatMap(([a, b, far]) => round({ u: [a, b], v: [foot, far] })),
        [left, foot],
      ]
    })(),
  ],
  // The parking bay under 13 Hamilton Road is open to the street.
  [
    'juliet',
    [
      julietWalls.back[0],
      ...julietWalls.inner,
      julietWalls.corners[1],
      julietWalls.corners[2],
      julietWalls.corners[3],
    ],
  ],
  // The wall beside the garage of 37 Pretoria Road stands back.
  [
    'dormer',
    (() => {
      const { side, set, end, pier, rear } = dormerWall
      return [
        [0, 0],
        [side, 0],
        [side, set],
        [end - pier, set],
        [end - pier, 0],
        [end, 0],
        [end, rear],
        [0, rear],
      ]
    })(),
  ],
]
/** Walking outline by map ID. */
export const hamiltonRings = rings.map(([site, line]): [string, Vec2[]] => [
  fronts[site][0],
  line.map(([u, v]) => onMap(site)(u, v)),
])

/** The rooms over the parking bay of 13 Hamilton Road, as a ceiling for the camera. */
export const julietCeiling = (() => {
  const at = onMap('juliet'),
    { corners, back, under } = julietWalls
  const roof = [corners[0], corners[1], back[1], back[0]].map(([u, v]) => at(u, v))
  const floor = terrainHeight(...roof[0])
  return { roof, low: floor + under, high: floor + 5.7 }
})()
