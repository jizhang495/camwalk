import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { bayRing, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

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
}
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
const bays = ({ at, ...b }: typeof lucyBay) => at.map((x) => ({ ring: bayRing(x, b), high: 3 }))

/** Walls of The Hamiltons: ends, the pale bay from `bay` to the right, front and rear. */
export const hamiltonsBlock = { left: 3.05, right: 21.8, bay: 17.75, front: 1.2, step: 0.42, rear: 17.6 }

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
      ...bays(lucyBay),
    ],
    posts: [
      [[31.6, -3.9], 0.3, 3],
      [[47.8, -3.5], 1.2, 2.1],
      [[51.1, -3.6], 1.3, 2.2],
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
    wings: [{ ring: box(5.1, 7.9, -6.5, -3.9), high: 2.2 }],
    posts: [],
  },
  slated: { boundaries: [], wings: [], posts: [] },
  dormer: {
    boundaries: [
      wall(1.15, [-0.12, 0.1], [-0.12, -4.7]),
      wall(0.62, [5.7, -1.8], [5.7, -4.7], [12.1, -4.7]),
      hedge(2.3, [6.4, -3.9], [11.8, -3.9]),
    ],
    wings: [],
    posts: [],
  },
  regis: { boundaries: [], wings: [], posts: [] },
  manea: {
    boundaries: [wall(0.72, [9.6, -4.9], [17.9, -4.9]), wall(0.72, [9.3, -4.9], [9.3, -1.6])],
    wings: bays(maneaBays),
    posts: [],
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
  },
  juliet: { boundaries: [], wings: [], posts: [] },
  cottage: {
    boundaries: [],
    // Slatted store for bins in front of the house.
    wings: [{ ring: box(-0.9, 2.3, -2.3, -1.4), high: 1.3 }],
    posts: [],
  },
}

export const hamiltonSolids: Solid[] = (Object.keys(plots) as Site[]).flatMap((site) => {
  const at = onMap(site),
    { boundaries, wings, posts } = plots[site]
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
  ]
})

/** The Hamiltons fill less than the outline on the map, so walkers keep to the walls as drawn. */
export const hamiltonsRing = (() => {
  const { left, right, bay, front, step, rear } = hamiltonsBlock,
    at = onMap('hamiltons')
  return [
    at(left, front),
    at(bay, front),
    at(bay, front - step),
    at(right, front - step),
    at(right, rear),
    at(left, rear),
  ]
})()
