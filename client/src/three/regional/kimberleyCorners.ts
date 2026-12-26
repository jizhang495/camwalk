import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import { solidLine, solidPost, solidQuad, solidShrub, type Solid } from './solidSpans'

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
  shrubs?: Shrub[]
}
/** A free-standing shrub with its width and height. */
type Shrub = { at: Vec2; wide: number; high: number; tint?: string }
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
/** Bay of 57 Kimberley Road: middle, half its width at the wall and in front, and how far it stands out. */
export const shopBay = { u: 10.1, half: 1.58, front: 0.94, out: 0.78 }

/** Walls of 21 Aylestone Road. The two storeys start at `step` and `main`. */
export const workshopWalls = { west: 1.5, step: 5.5, east: 10.6, front: 1.5, main: 3.5, back: 9 }

/** Outline of 94 Kimberley Road. */
export const verandaWalls: Vec2[] = [
  [0, 0],
  [0, 21.22],
  [-15.83, 19.35],
  [-14.57, 11.86],
  [-7.01, 12.3],
  [-6.8, 0.13],
]
/** Its veranda along the living room: how far it stands out, and the four posts, measured on that wall. */
export const verandaRoof = (() => {
  const [a, b] = [verandaWalls[3], verandaWalls[4]],
    out = 1.55,
    long = Math.hypot(b[0] - a[0], b[1] - a[1])
  return {
    out,
    line: out - 0.1,
    posts: [0, 1, 2, 3].map((i) => 0.1 + ((long - 0.4) * i) / 3),
    /** A place this far along the wall and out from it, in the plan. */
    at: (x: number, z: number): Vec2 => {
      const [c, s] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
      return [a[0] + c * x + s * z, a[1] + s * x - c * z]
    },
  }
})()
/** Its store for bins, which takes the place of a length of the wall beside the drive. */
export const verandaStore = { u: -5.2, wide: 3, front: -1.4, back: -0.5 }

/** 92 Kimberley Road: west and east end of its south face, and the walls round the court. */
export const hartWalls = {
  west: [-6.92, 3.61] as Vec2,
  /** Brick box beside the door. */
  box: { q: 5.58, south: 3.18, north: 4.3 },
  door: 5.3,
  /** Living room behind its timber deck, which is `deck` deep. */
  room: { q: 4.5, from: 7.6, to: 12.7, deck: 1.85 },
  garage: 11.75,
  north: 17.95,
  far: 11.6,
}
/** Timber posts in that court and a blue strut: distance from the east wall and along it. */
export const hartStands = { posts: { q: 5.95, p: [4.35, 6.9] }, strut: [6.12, 7.95] as Vec2 }

/** Blocks of Midwinter Place: west corner of the front, back, length, and width of the roof before its eaves. */
export const midwinterBlocks = [
  { u: 1.9, v: 1.9, back: 13.35, long: 8, span: 8.1, annexe: true },
  { u: 18.13, v: -3.2, back: 9.88, long: 8.5, span: 10.4 },
  { u: 29.7, v: -4.3, back: 8.72, long: 8.5, span: 10.4 },
  { u: 41.43, v: -5.63, back: 6.98, long: 8.5, span: 10.4 },
]
/** Living room before the first block: length and depth, and the boxed window round its corner. */
export const midwinterAnnexe = { end: 7.2, depth: 2.6, window: { out: 0.45, u: 2.25, v: 1.5 } }
/** The second block, over the drive. */
export const midwinterGate = { west: 11.5, east: 16.25 }
/** Stairs in the gaps between the blocks: both walls, and where they start and end. */
export const gapStairs: { gap: Vec2; front: number; back: number }[] = [
  { gap: [9.9, midwinterGate.west], front: 3, back: 12.4 },
  { gap: [midwinterGate.east, 18.13], front: -1.9, back: 9.4 },
  { gap: [26.63, 29.7], front: -2.7, back: 8.9 },
  { gap: [38.2, 41.43], front: -3.8, back: 7.9 },
]
/** The flight to the first floor keeps to the right of a gap. */
export const gapLane = ([l, r]: Vec2): Vec2 => [Math.max(l + 0.32, r - 1.75), r - 0.03]
/** Stairs at both ends of the row: wall of the block, outer side of the two piers, front and back. */
export const endStairs: { wall: number; pier: number; v: Vec2 }[] = [
  { wall: 1.9, pier: -0.95, v: [3, 8.05] },
  { wall: 49.93, pier: 54.3, v: [-2.9, 2.35] },
]
/** Width of a pier, and the lane of the first flight beside the piers. */
export const endPier = 0.52
export const endLane = ({ wall, pier }: { wall: number; pier: number }): Vec2 => {
  const out = Math.sign(pier - wall)
  return [pier - out * 0.1, pier - out * 1.2].sort((a, b) => a - b) as Vec2
}

/** Way through the second block of Midwinter Place: its two side walls and its ends. */
export const gateway = { from: 11.88, to: 15.98, front: -1.36, back: 11.58 }

const annexeWindow = midwinterAnnexe.window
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

const store = {
  l: verandaStore.u - verandaStore.wide / 2,
  r: verandaStore.u + verandaStore.wide / 2,
}
/** Beds of Midwinter Place. */
function midwinterShrubs(): Shrub[] {
  const greens = ['#6f7f3f', '#4f6b3a', '#9da33c', '#6b7d52', '#7e6a45', '#58743c', '#3f5536', '#48603c']
  const list: Shrub[] = [
    { at: [3.4, -1.5], wide: 1.5, high: 1.5, tint: '#5f8a35' },
    { at: [5.4, -1.7], wide: 1.6, high: 1.15, tint: '#a8a02f' },
    { at: [7.4, 0.2], wide: 1.4, high: 1.2, tint: '#74903d' },
    { at: [9.4, -0.6], wide: 1.5, high: 1.05, tint: '#b3a531' },
  ]
  midwinterBlocks.slice(1).forEach(({ u, v }, i) => {
    // The beds are full in the photograph, with dark evergreens between lighter shrubs.
    for (let j = 0; j < 9; j++) {
      const t = i * 9 + j
      list.push({
        at: [u + 1.1 + j * 0.98, v - 0.72 - (j % 2) * 0.62],
        wide: 1.05 + ((t * 0.37) % 0.6),
        high: j === 8 && i === 0 ? 2.3 : 0.7 + ((t * 0.53) % 0.85),
        tint: greens[(t * 5) % 8],
      })
    }
  })
  return list
}

export const plots: Record<Site, Plot> = {
  shop: {
    boundaries: [
      // The wall of 55 runs on past the bay and returns beside the door of 57.
      wall(0.82, [12.7, -2.84], [8.15, -2.78], [8.15, -0.5]),
      // Garden behind the shop, along Aylestone Road.
      wall(1.75, [shopSouth, 7.95], [0.5, 7.95], [0.5, 17.4]),
    ],
    wings: [
      {
        ring: [
          [shopBay.u - shopBay.half, 0],
          [shopBay.u - shopBay.front, -shopBay.out],
          [shopBay.u + shopBay.front, -shopBay.out],
          [shopBay.u + shopBay.half, 0],
        ],
        high: 5.8,
      },
    ],
    shrubs: [
      { at: [8.95, -1.9], wide: 1.1, high: 1.1, tint: '#6d5b4a' },
      { at: [10.1, -2], wide: 1.5, high: 1.35, tint: '#9fb23f' },
      { at: [11.4, -1.9], wide: 1.2, high: 0.95, tint: '#7f8f45' },
    ],
  },
  midwinter: {
    boundaries: [boards(1.62, [-2.15, 1.6], [-2.15, 15.4]), hedge(0.62, [1.5, -3.2], [6, -3.95], [10.4, -4.6])],
    // The boxed window hangs at the height of a hand.
    wings: [
      { ring: box(-annexeWindow.out, 0, -annexeWindow.out, annexeWindow.v), high: 2.4 },
      { ring: box(0, annexeWindow.u, -annexeWindow.out, 0), high: 2.4 },
    ],
    posts: bollards.map((p) => [p, 0.42, 0.85]),
    shrubs: midwinterShrubs(),
  },
  hart: {
    boundaries: [
      // In front of the south face, with a gap for the path to the door.
      wall(1.15, [-3.1, 1.66], [-6.7, 3.54], [-6.5, 4.1]),
      wall(1.72, [-7.25, 5.3], [-7.6, 5.42]),
      slats(1.65, [-7.6, 5.42], [-10.2, 6.25]),
      wall(1.75, [-10.2, 6.25], [-12.35, 7.7], [-12.2, 12.8]),
    ],
    posts: [
      ...hartPosts.map((p): [Vec2, number, number] => [p, 0.13, 0.95]),
      ...hartStands.posts.p.map((p): [Vec2, number, number] => [[-hartStands.posts.q, p], 0.13, 2.4]),
      [[-hartStands.strut[0], hartStands.strut[1]], 0.11, 2.4],
    ],
    shrubs: [
      { at: [-10.9, 7.9], wide: 2, high: 3.1, tint: '#4f6b35' },
      { at: [-7, 11.7], wide: 0.9, high: 1.1, tint: '#5f7d45' },
      { at: [-7.2, 7.9], wide: 0.9, high: 0.8, tint: '#6d8654' },
      { at: [-11.2, 10.9], wide: 1.2, high: 1.6, tint: '#4c6b3a' },
      { at: [-7.5, 12.3], wide: 0.7, high: 0.9, tint: '#7d9455' },
    ],
  },
  veranda: {
    boundaries: [
      wall(1.2, [-0.2, -1.1], [store.r, -1.02]),
      wall(1.2, [store.l, -0.96], [-6.95, -0.95]),
      slats(1.5, [-7.3, -0.95], [-9.6, 0.9]),
      wall(1.2, [-9.6, 0.9], [-11.4, 2.3]),
    ],
    wings: [{ ring: box(store.l, store.r, verandaStore.front, verandaStore.back), high: 1.4 }],
    posts: verandaRoof.posts.map((x) => [verandaRoof.at(x, verandaRoof.line), 0.09, 2.7]),
    shrubs: [
      { at: [-12.7, 6.1], wide: 1.3, high: 1.4, tint: '#58753c' },
      { at: [-12.6, 8.2], wide: 1.1, high: 1, tint: '#75904e' },
      { at: [-12.7, 10.3], wide: 1.2, high: 1.7, tint: '#4d6b39' },
      { at: [-1.4, -0.6], wide: 1.1, high: 0.8, tint: '#7d9455' },
      { at: [-2.8, -0.6], wide: 1, high: 0.7, tint: '#64803f' },
    ],
  },
  studio: { boundaries: [boards(1.75, [6.7, 0.3], [11.4, 0.45])] },
  garages: {
    boundaries: [boards(1.75, [-3.4, 0.4], [-0.3, 0.4])],
    shrubs: [
      { at: [8.6, -0.35], wide: 1.7, high: 0.6, tint: '#6d8a3f' },
      { at: [6.4, -0.3], wide: 1.3, high: 0.35, tint: '#7f9a48' },
      { at: [-1, -0.9], wide: 2, high: 1.9, tint: '#6a8a3c' },
    ],
  },
  clad: {
    boundaries: [
      hedge(0.95, [-6.4, -6.9], [-1.6, -7]),
      hedge(0.95, [1.4, -7], [4, -7.05]),
      hedge(0.95, [8.7, -7.15], [12, -7.2]),
    ],
    shrubs: [
      { at: [-4.2, 0], wide: 1.3, high: 0.9, tint: '#6f8a48' },
      { at: [-2.6, -0.1], wide: 1.1, high: 0.7, tint: '#8c9a4c' },
      { at: [2.6, -0.1], wide: 1.4, high: 1, tint: '#56733a' },
    ],
  },
  workshop: {
    boundaries: [
      // From the garden wall of the corner house of Pretoria Road to the gate at the side.
      wall(1.7, [-0.6, -0.1], [1.3, -0.1]),
      slats(1.7, [1.3, -0.1], [1.35, 1.5]),
      wall(0.7, [4.3, -5.15], [10.2, -5.35]),
    ],
    shrubs: [
      { at: [8.6, 0.7], wide: 1.3, high: 1, tint: '#6d8748' },
      { at: [9.8, 0.5], wide: 1, high: 1.5, tint: '#4f6d3a' },
      { at: [3.2, 0.8], wide: 1.2, high: 0.7, tint: '#8a9a50' },
    ],
  },
}

export const kimberleyCornerSolids: Solid[] = (Object.keys(plots) as Site[]).flatMap((site) => {
  const at = onMap(site),
    { boundaries, wings = [], posts = [], shrubs = [] } = plots[site],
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
    ...shrubs.flatMap(({ at: [u, v], wide, high }, i) => solidShrub(`${id}-shrub-${i}`, at(u, v), wide, high)),
  ]
})

/** Walls of 92 with the box beside its door and the deck. The court is open up to them. */
function hartRing(): Vec2[] {
  const { west, box, door, room, garage, north, far } = hartWalls
  // The south face between the box and the glass beside it is open at this place.
  const turn: Vec2 = [-box.q, (box.q * west[1]) / -west[0]]
  return [
    [0, 0],
    [0, north],
    [-far, north + 0.3],
    [-garage, room.to],
    [-room.q - room.deck, room.to],
    [-room.q - room.deck, room.from],
    [-door, room.from],
    [-door, box.north],
    [-box.q, box.north],
    turn,
  ]
}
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
    ['workshop', box(workshopWalls.west, workshopWalls.east, workshopWalls.front, workshopWalls.back)],
    ['hart', hartRing()],
  ] satisfies [Site, Vec2[]][]
).map(([site, ring]) => {
  const at = onMap(site)
  return [place(site).id, ring.map(([u, v]) => at(u, v))]
})

const midwinter = region.buildings.find((b) => b.id === fronts.midwinter[0])!
/**
 * The second block of Midwinter Place stands over a drive to the houses behind, and the stairs beside
 * the blocks are open below their landings. So the parts on the ground are the blocks, the piers and
 * the lower half of each first flight. The outline of the map also has empty ground at both ends.
 */
export const midwinterGround: OpenFloor = (() => {
  const at = onMap('midwinter'),
    { from, to, front, back } = gateway,
    { end, depth } = midwinterAnnexe
  const map = (ring: Vec2[]) => ring.map(([u, v]) => at(u, v))
  // From here on people can stand under a flight.
  const room = 2.65
  const [first, ...others] = midwinterBlocks.map(({ u, v, back, long }) => box(u, u + long, v, back))
  const [a, b, c, d] = first
  return {
    solid: [
      // The living room stands in front of the first block.
      [[0, 0], [end, 0], [end, a[1]], b, c, d, [a[0], depth], [0, depth]] satisfies Vec2[],
      ...others,
      box(midwinterGate.west, from, front, back),
      box(to, midwinterGate.east, front, back),
      ...gapStairs.map((s) => box(...gapLane(s.gap), s.front, s.front + room)),
      ...endStairs.flatMap(({ wall, pier, v: [v0, v1] }) => {
        const [l, r] = [pier, pier - Math.sign(pier - wall) * endPier].sort((p, q) => p - q)
        return [
          box(l, r, v0, v0 + endPier),
          box(l, r, v1 - endPier, v1),
          box(...endLane({ wall, pier }), v0 + 0.7, v1 - 2.3),
        ]
      }),
    ].map(map),
    ceilings: [
      box(from, to, front, back),
      ...gapStairs.map(({ gap, front, back }) => box(...gap, front + room, back - 0.5)),
      ...endStairs.map(({ wall, pier, v }) =>
        box(Math.min(wall, pier), Math.max(wall, pier), v[1] - 1.75, v[1])
      ),
    ].map(map),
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
