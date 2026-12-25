import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plots of the corner shop, the newer houses and the workshops on Kimberley
// Road and Aylestone Road, and of Midwinter Place on Hamilton Road. In every
// plan u runs along the front from its left end, seen from the street, and v
// into the plot, in metres. This file holds no drawing code, because the route
// planner loads it.

/** Map ID, the two corners which set u, and a turn for a front that does not follow an edge. */
const fronts = {
  /** 57 and 59 Kimberley Road, the former shop. */
  shop: ['w36130112', 2, 3, 0],
  /** Midwinter Place, Hamilton Road. */
  midwinter: ['w885686566', 2, 3, 0],
  /** 92 Kimberley Road. V runs along its ridge, from the south-east corner. */
  hart: ['w1165393321', 2, 3, -Math.PI / 2],
  /** 94 Kimberley Road, in the same direction. */
  veranda: ['w1165393322', 2, 3, -Math.PI / 2],
  /** The Studio, Aylestone Road. */
  studio: ['w170216452', 1, 2, 0],
  /** The garages beside it. */
  garages: ['w1015929672', 1, 2, 0],
  /** 17 Aylestone Road. */
  clad: ['w312255974', 3, 0, 0],
  /** 21 Aylestone Road. */
  workshop: ['w166374888', 3, 0, 0],
} as const
export type Site = keyof typeof fronts

/** Position on the map and turn of the front of a plot. */
export function place(site: Site) {
  const [id, from, to, turn] = fronts[site]
  const { points } = region.buildings.find((b) => b.id === id)!
  const [x, z] = points[from],
    [s, t] = points[to]
  return { id, x, z, yaw: Math.atan2(z - t, s - x) + turn }
}
export function onMap(site: Site) {
  const { x, z, yaw } = place(site)
  const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  return (u: number, v: number): Vec2 => [x + u * c - v * s, z - u * s - v * c]
}

export type Boundary = {
  /** `boards` is a close fence, `slats` a gate or screen of upright laths. */
  kind: 'wall' | 'boards' | 'slats' | 'hedge'
  line: Vec2[]
  high: number
  deep: number
}
type Quad = [Vec2, Vec2, Vec2, Vec2]
type Plot = {
  boundaries: Boundary[]
  /** Parts of the house outside the outline on the map. */
  wings?: { ring: Quad; high: number }[]
  /** Posts and bollards: place, size and height. */
  posts?: [Vec2, number, number][]
}
const line =
  (kind: Boundary['kind'], deep: number) =>
  (high: number, ...points: Vec2[]): Boundary => ({ kind, line: points, high, deep })
const wall = line('wall', 0.24),
  boards = line('boards', 0.12),
  slats = line('slats', 0.1),
  hedge = line('hedge', 0.6)
export const box = (u0: number, u1: number, v0: number, v1: number): Quad => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]

/** The shop stands this far inside the south end of its outline. */
export const shopSouth = 3.2

/** Way through the second block of Midwinter Place: its two side walls and its ends. */
export const gateway = { from: 11.88, to: 15.98, front: -1.36, back: 11.58 }

/** Bollards beside the way, on both sides of the pavement edge. */
const bollards: Vec2[] = [
  [11.72, -1.8],
  [16.12, -1.8],
]

/** Blue posts in front of the wall of 92, along the line from its south corner to its west one. */
export const hartPosts: Vec2[] = [1, 2.25, 3.5, 4.7].map((s) => {
  // Half a metre in front of the wall.
  const [du, dv] = [-6.92 / 7.81, 3.61 / 7.81]
  return [du * s - dv * 0.5, dv * s + du * 0.5]
})

export const plots: Record<Site, Plot> = {
  shop: {
    boundaries: [
      // The wall of 55 runs on past the bay and returns beside the door of 57.
      wall(0.82, [12.7, -2.84], [8.15, -2.78], [8.15, -0.5]),
      // Garden behind the shop, along Aylestone Road.
      wall(1.75, [shopSouth, 7.95], [0.5, 7.95], [0.5, 17.4]),
    ],
  },
  midwinter: {
    boundaries: [boards(1.62, [-2.15, 1.6], [-2.15, 15.4]), hedge(0.62, [1.5, -3.2], [6, -3.95], [10.4, -4.6])],
    posts: bollards.map((p) => [p, 0.42, 0.85]),
  },
  hart: {
    boundaries: [
      // In front of the south face, with a gap for the path to the door.
      wall(1.15, [-3.1, 1.66], [-6.7, 3.54], [-6.5, 4.1]),
      wall(1.72, [-7.25, 5.3], [-7.6, 5.42]),
      slats(1.65, [-7.6, 5.42], [-10.2, 6.25]),
      wall(1.75, [-10.2, 6.25], [-12.35, 7.7], [-12.2, 12.8]),
    ],
    posts: hartPosts.map((p) => [p, 0.13, 0.95]),
  },
  veranda: {
    boundaries: [
      wall(1.2, [-0.2, -1.1], [-6.9, -0.95]),
      slats(1.5, [-7.3, -0.95], [-9.6, 0.9]),
      wall(1.2, [-9.6, 0.9], [-11.4, 2.3]),
    ],
  },
  studio: { boundaries: [boards(1.75, [6.7, 0.3], [11.4, 0.45])] },
  garages: { boundaries: [boards(1.75, [-3.4, 0.4], [-0.3, 0.4])] },
  clad: {
    boundaries: [
      hedge(0.95, [-6.4, -6.9], [-1.6, -7]),
      hedge(0.95, [1.4, -7], [4, -7.05]),
      hedge(0.95, [8.7, -7.15], [12, -7.2]),
    ],
  },
  workshop: {
    boundaries: [
      // From the garden wall of the corner house of Pretoria Road to the gate at the side.
      wall(1.7, [-0.6, -0.1], [1.3, -0.1]),
      slats(1.7, [1.3, -0.1], [1.35, 1.5]),
      wall(0.7, [4.3, -5.15], [10.2, -5.35]),
    ],
  },
}

export const kimberleyCornerSolids: Solid[] = (Object.keys(plots) as Site[]).flatMap((site) => {
  const at = onMap(site),
    { boundaries, wings = [], posts = [] } = plots[site],
    id = 'kimberley-' + site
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

/** Outlines of the lower walls where the map has them in another place. */
export const kimberleyRings: [string, Vec2[]][] = (
  [
    [
      'shop',
      [
        [4.89, 9.59],
        [shopSouth, 9.59],
        [shopSouth, 0],
        [12.73, 0],
        [12.57, 9.57],
        [9.45, 9.53],
        [9.4, 16.9],
        [4.86, 16.86],
      ],
    ],
    [
      'clad',
      [
        [4.1, 0.9],
        [4.1, 2],
        [10, 2],
        [10, 5],
        [4.1, 5],
        [4.1, 7.6],
        [-5, 7.6],
        [-5, 0.9],
      ],
    ],
  ] satisfies [Site, Vec2[]][]
).map(([site, ring]) => {
  const at = onMap(site)
  return [place(site).id, ring.map(([u, v]) => at(u, v))]
})

const midwinter = region.buildings.find((b) => b.id === fronts.midwinter[0])!
/** The second block of Midwinter Place stands over a drive to the houses behind. */
export const midwinterGround: OpenFloor = (() => {
  const at = onMap('midwinter'),
    { from, to, front, back } = gateway,
    p = midwinter.points
  const map = (ring: Vec2[]) => ring.map(([u, v]) => at(u, v))
  return {
    solid: [
      // West of the way: corners 23 to 27 and 0 to 4 of the outline.
      [
        ...p.slice(0, 5),
        ...map([
          [from, front],
          [from, back],
        ]),
        ...p.slice(23),
      ],
      [...map([[to, front]]), ...p.slice(5, 23), ...map([[to, back]])],
    ],
    ceilings: [map(box(from, to, front, back))],
    walks: [
      map([
        [14.4, -4.2],
        [14.2, front],
        [14.2, back],
        [14.6, 14],
      ]),
    ],
  }
})()
export const midwinterId = midwinter.id
