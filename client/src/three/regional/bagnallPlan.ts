import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { solidLine, type Solid } from './solidSpans'

// Ground plan of Ruth Bagnall Court, four joined blocks of flats at the north end of Coleridge
// Road. U runs along the road from the north corner of the mapped outline, v into the plot, in
// metres. The map draws one straight front. The photographs named in bagnallCourt.ts and the
// height survey of 2019 show that the second block stands back and the two lower ones a little
// less. This file holds no drawing code, because the route planner loads it.

const origin: Vec2 = [2104.9, 807.4],
  end: Vec2 = [2087.1, 859.6]
const size = Math.hypot(end[0] - origin[0], end[1] - origin[1]),
  [c, s] = [(end[0] - origin[0]) / size, (end[1] - origin[1]) / size]
export const line: [Vec2, Vec2] = [origin, end]
export const place = ([u, v]: Vec2): Vec2 => [origin[0] + c * u + s * v, origin[1] + s * u - c * v]

export type Block = {
  id: string
  /** Ends along the road. */
  u: Vec2
  /** Front and back walls. */
  v: Vec2
  storeys: number
  /** Ground floor over the foundation, so that joined blocks share their levels. */
  lift: number
  /** Each window bay from its left end to its right, seen from the road. */
  bays: [Vec2, Vec2]
  /** How far the bays stand out over the ground floor. */
  out: number
  /** Middle of the small windows. */
  slits: Vec2
}
export const depth = 14.4
export const blocks: Record<'north' | 'high' | 'low' | 'south', Block> = {
  north: {
    id: 'w132702990',
    u: [1.4, 15.7],
    v: [0, depth],
    storeys: 4,
    lift: 0.14,
    bays: [
      [5.6, 8.4],
      [10.8, 13.55],
    ],
    out: 0,
    slits: [4.7, 14.35],
  },
  high: {
    id: 'w132702991',
    u: [15.7, 29.6],
    v: [1.5, depth],
    storeys: 4,
    lift: 0,
    bays: [
      [18.4, 21.25],
      [24.05, 26.9],
    ],
    out: 0,
    slits: [17.1, 28.2],
  },
  low: {
    id: 'w132703004',
    u: [29.6, 42.8],
    v: [0.9, 14.3],
    storeys: 3,
    lift: 0,
    bays: [
      [32.2, 34.9],
      [37.5, 40.2],
    ],
    out: 0.5,
    slits: [31, 41.45],
  },
  south: {
    id: 'w132703012',
    u: [42.8, 55.15],
    v: [0.9, 14.3],
    storeys: 3,
    lift: -0.05,
    bays: [
      [45.2, 47.8],
      [50.2, 52.8],
    ],
    out: 0.5,
    slits: [44.1, 53.95],
  },
}
/** Corner balconies at the north end, over a louvred store. */
export const nook = { u: 3, v: 3.5 }
/** Wing of three storeys behind the north block. */
export const wing = { u: [0, 12.6] as Vec2, v: [depth, 28.85] as Vec2 }

/** Railing, hedge and piers on the back of the pavement, with a gap before each shared door. */
export const front = {
  rail: -2.95,
  hedge: -2.5,
  deep: 0.62,
  high: 1.12,
  gate: 0.95,
  pier: 0.46,
  /** Low walls round the rooms on the ground floor, as distances from the brick. */
  wall: 1.45,
  wallHigh: 1.1,
}
const door = ({ bays }: Block) => (bays[0][1] + bays[1][0]) / 2
export const doors = Object.values(blocks).map(door)
/** Runs of the railing between the piers. */
export const runs: Vec2[] = [0.1, ...doors, 55.4].flatMap((u, i, all) =>
  i ? [[all[i - 1] + (i > 1 ? front.gate : 0), u - (i < all.length - 1 ? front.gate : 0)] as Vec2] : []
)
export const piers = [
  ...doors.flatMap((u) => [u - front.gate - front.pier / 2, u + front.gate + front.pier / 2]),
  55.4 + front.pier / 2,
]
/** Red brick wall beside the lane at the north end. */
export const redWall = { u: [-2.7, -0.5] as Vec2, v: -2.75, high: 1.5 }
/** Low walls before the bays: out from the brick at the door, along the front and back at the end. */
export const patios = Object.values(blocks).flatMap(({ u, v, bays, slits }): Vec2[][] => {
  const w = v[0] - front.wall
  const west = Math.max(u[0] + 0.35, slits[0] - 0.75),
    east = Math.min(u[1] - 0.35, slits[1] + 0.75)
  return [
    [
      [west, v[0] - 0.14],
      [west, w],
      [bays[0][1] - 0.15, w],
      [bays[0][1] - 0.15, v[0] - 0.14],
    ],
    [
      [bays[1][0] + 0.15, v[0] - 0.14],
      [bays[1][0] + 0.15, w],
      [east, w],
      [east, v[0] - 0.14],
    ],
  ]
})

const { north, high, low, south } = blocks
const quad = ({ u, v }: Block): Vec2[] => [
  [u[0], v[0]],
  [u[0], v[1]],
  [u[1], v[1]],
  [u[1], v[0]],
]
const plans: [string, Vec2[]][] = [
  [
    north.id,
    [
      [north.u[0], 0],
      [north.u[0], depth],
      [wing.u[0], depth],
      [wing.u[0], wing.v[1]],
      [wing.u[1], wing.v[1]],
      [wing.u[1], depth],
      [north.u[1], depth],
      [north.u[1], 0],
    ],
  ],
  [high.id, quad(high)],
  [low.id, quad(low)],
  [south.id, quad(south)],
]
const area = (ring: Vec2[]) =>
  ring.reduce((sum, [x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length]
    return sum + x * b - a * z
  }, 0)
/** Drawn walls, with the turn of the mapped outline. */
export const bagnallRings = plans.flatMap(([id, plan]): [string, Vec2[]][] => {
  const site = region.buildings.find((b) => b.id === id),
    ring = plan.map(place)
  if (!site) return []
  return [[id, area(ring) * area(site.points) < 0 ? ring.reverse() : ring]]
})
export const bagnallSolids: Solid[] = [
  ...runs.flatMap(([a, b], i) => [
    ...solidLine(
      'bagnall-front-' + i,
      [place([a + 0.02, front.rail + 0.34]), place([b - 0.02, front.rail + 0.34])],
      0.86,
      front.high + 0.1
    ),
  ]),
  ...piers.flatMap((u, i) =>
    solidLine(
      'bagnall-pier-' + i,
      [place([u - front.pier / 2, front.rail]), place([u + front.pier / 2, front.rail])],
      front.pier,
      1.4
    )
  ),
  ...patios.flatMap((run, i) => solidLine('bagnall-patio-' + i, run.map(place), 0.24, front.wallHigh + 0.1)),
  ...solidLine(
    'bagnall-lane-wall',
    redWall.u.map((u) => place([u, redWall.v])),
    0.24,
    redWall.high
  ),
]
