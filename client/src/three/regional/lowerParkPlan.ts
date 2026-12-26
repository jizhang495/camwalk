import type { Vec2 } from '../../geo'
import { terrainHeight } from '@camwalk/shared'
import { frameAt, solidLine, solidPost, solidQuad, type Frame, type Solid } from './solidSpans'

// 19 to 43 Lower Park Street, the curved terrace which Jesus College built for its servants in the
// early 19th century: where every home, door and passage is, and what stands on the lawn in front.
// lowerPark.ts draws it, and walkers and routes go round it. This file holds no drawing code,
// because the route planner loads it first.
//
// Listed: https://historicengland.org.uk/listing/the-list/list-entry/1268378. Its text puts the
// windows right of the doors. The photographs show them on the left, all along the row:
// - from the west: https://www.geograph.org.uk/photo/7493563 (26 May 2023) and 5712024
//   (12 November 2017). Sizes of doors and windows were read from the first.
// - the curve and 43: https://www.geograph.org.uk/photo/5906404 (25 August 2018)
// - 38 to 42 straight on, across the Green: https://www.geograph.org.uk/photo/7661614 (30 November 2023)
// - 43 and 44 from the east: https://www.geograph.org.uk/photo/7493582 (26 May 2023)
// - the backs: https://www.geograph.org.uk/photo/744253 (22 March 2008) and 4420663 (9 April 2015)
// - the bollards and the kerb wall: https://www.geograph.org.uk/photo/5906381 (25 August 2018)
// Eaves and ridge are from the Environment Agency 1 m height survey of 2022.

/** Party walls at the front and at the back, from the west. 43 stands beyond the last ones. */
export const frontLine: Vec2[] = [
  [144.6, -633.8],
  [152.4, -636.7],
  [160.1, -639.6],
  [167.9, -642.6],
  [171.8, -644],
  [179.5, -647],
  [187.3, -649.9],
  [195, -652.8],
  [202.8, -655.8],
  [206.6, -657.2],
  [210.1, -658.9],
  [217.1, -662.3],
  [220.5, -664],
  [224.4, -666.7],
  [231.1, -672],
  [234.6, -674.8],
]
export const backLine: Vec2[] = [
  [147, -627.5],
  [154.8, -630.4],
  [162.5, -633.3],
  [170.3, -636.3],
  [174.1, -637.7],
  [181.9, -640.7],
  [189.7, -643.6],
  [197.4, -646.5],
  [205.2, -649.5],
  [209, -650.9],
  [212.7, -652.8],
  [220, -656.4],
  [223.6, -658.2],
  [228.4, -661.8],
  [234.9, -667],
  [238.6, -669.9],
]
/** Outlines between those party walls, with their house numbers from the west. */
export const stretches: { id: string; homes: number[] }[] = [
  { id: 'w100417628', homes: [19, 20] },
  { id: 'w100417624', homes: [21, 22] },
  { id: 'w100417621', homes: [23, 24] },
  { id: 'w100417619', homes: [25] },
  { id: 'w100417615', homes: [26, 27] },
  { id: 'w100417611', homes: [28, 29] },
  { id: 'w100417609', homes: [30, 31] },
  { id: 'w100417605', homes: [32, 33] },
  // One outline with a bend in it.
  { id: 'w100417603', homes: [34] },
  { id: 'w100417603', homes: [35] },
  { id: 'w100417636', homes: [36, 37] },
  { id: 'w100417631', homes: [38] },
  { id: 'w100417584', homes: [39] },
  { id: 'w100417644', homes: [40, 41] },
  { id: 'w100417642', homes: [42] },
]
export const tallId = 'w100417590'
/** Front of 43, from its left end, and the gable towards 42. */
export const tall = {
  front: [
    [239.3, -678.8],
    [234.6, -674.8],
  ] as [Vec2, Vec2],
  door: 5,
  window: 1.75,
}

const length = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** One wall seen from outside: u runs from its left end and v out of it. */
export type Wall = { a: Vec2; b: Vec2; at: Frame; yaw: number; wide: number }
export function wallOf(a: Vec2, b: Vec2): Wall {
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  return { a, b, at: frameAt(a, yaw), yaw, wide: length(a, b) }
}
/** Front and back of a stretch. The front is seen from the street, so it starts at the east end. */
export const frontOf = (i: number) => wallOf(frontLine[i + 1], frontLine[i])
export const backOf = (i: number) => wallOf(backLine[i], backLine[i + 1])

export type Home = {
  no: number
  id: string
  /** Stretch, and left and right end of the home on its front and on its back. */
  i: number
  from: number
  to: number
  /** Middle of the openings on the front, from the left end of the stretch. */
  window: number
  door: number
  passage?: number
  back: { from: number; to: number; window: number; door: number; passage?: number }
}
/** Clear width of the two passages between the street and the garden. */
export const passageWide = (no: number) => (no === 39 ? 1 : 0.88)
// Both passages lie at the west side of their home, where the others have blank brick.
const inset = (no: number) => (no === 39 ? 0.8 : 0.6)
export const homes: Home[] = stretches.flatMap(({ id, homes }, i) => {
  const front = frontOf(i),
    back = backOf(i),
    n = homes.length
  return homes.map((no, j) => {
    const w = front.wide / n,
      from = w * (n - 1 - j),
      to = from + w
    const wb = back.wide / n,
      start = wb * j
    const passage = no === 31 || no === 39
    return {
      no,
      id,
      i,
      from,
      to,
      window: from + (w < 4 ? 0.86 : 0.93),
      door: from + (w < 4 ? 2.28 : passage && w < 4.5 ? 2.35 : 2.5),
      passage: passage ? to - inset(no) : undefined,
      back: {
        from: start,
        to: start + wb,
        door: start + (no === 39 ? 2.4 : no === 31 ? 1.72 : 1.6),
        window: start + (no === 39 ? 4.1 : 3.15),
        passage: passage ? start + inset(no) : undefined,
      },
    }
  })
})
export const homeAt = (no: number) => homes.find((h) => h.no === no)!

/**
 * The two passages lie inside the outlines of their homes. Walkers keep to the part east of each
 * passage as the outline of the building, and the part west of it is a wall of its own.
 */
const ways = homes.flatMap((h) => {
  if (h.passage === undefined) return []
  const { i, id, passage, no } = h,
    [front, back, w] = [frontOf(i), backOf(i), passageWide(no) / 2]
  const [a, b] = [back.at(h.back.passage! - w, 0), back.at(h.back.passage! + w, 0)],
    [c, d] = [front.at(passage + w, 0), front.at(passage - w, 0)]
  return [
    {
      no,
      id,
      middle: [front.at(passage, 0), back.at(h.back.passage!, 0)] as [Vec2, Vec2],
      east: [b, backLine[i + 1], frontLine[i + 1], d],
      west: [backLine[i], a, c, frontLine[i]] as [Vec2, Vec2, Vec2, Vec2],
      roof: [a, b, d, c],
    },
  ]
})
export const passages = ways.map(({ no, middle }) => ({ no, middle }))
export const passageRings = ways.map(({ id, east }): [string, Vec2[]] => [id, east])
/** Bedrooms over the passages, as a ceiling for the camera. */
export const passageCeilings = ways.map(({ roof, middle: [p] }) => {
  const floor = terrainHeight(...p)
  return { roof, low: floor + 2.1, high: floor + 6.6 }
})

/** Axis of Lower Park Street, w45827771. */
export const axis: Vec2[] = [
  [143.7, -637],
  [164.7, -650.3],
  [176.2, -654.8],
  [187.2, -657.9],
  [207.9, -664.7],
  [219.7, -671.8],
  [242.9, -691.9],
]
/** From the axis to the back of the drawn pavement. */
export const pavement = 4.43
export function fromAxis(p: Vec2) {
  let d = Infinity
  for (let i = 1; i < axis.length; i++) {
    const [a, b] = [axis[i - 1], axis[i]],
      l = length(a, b) ** 2,
      t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l))
    d = Math.min(d, length(p, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]))
  }
  return d
}
/** How far out of a wall a place lies which is this far from the axis. Zero where the wall is nearer. */
export function outTo({ at }: Wall, u: number, distance: number) {
  let [low, high] = [0, 9]
  if (fromAxis(at(u, 0)) <= distance) return 0
  for (let i = 0; i < 24; i++) {
    const mid = (low + high) / 2
    if (fromAxis(at(u, mid)) > distance) low = mid
    else high = mid
  }
  return low
}
const place = (no: number, side: number, distance: number): Vec2 => {
  const h = homeAt(no),
    wall = frontOf(h.i),
    u = h.door + side
  return wall.at(u, outTo(wall, u, distance))
}

/** Low brick wall along the pavement, in pieces between the paths to 20, 21, 22 and 23. */
export const kerbWall = { d: 0.23, h: 0.35 }
export const kerbWalls: [Vec2, Vec2][] = [
  [place(20, -0.72, 4.66), place(21, 0.72, 4.66)],
  [place(21, -0.72, 4.66), place(22, 0.72, 4.66)],
  [place(22, -0.72, 4.66), place(23, 0.72, 4.66)],
]
const front43 = wallOf(...tall.front)
/** Black lamp posts on the edge of the lawn. */
export const lamps: Vec2[] = [
  place(23, -0.8, 4.62),
  place(41, -2.2, 4.62),
  front43.at(0.25, outTo(front43, 0.25, 4.62)),
]
/** Two trees on the lawn, 7 m high in the survey. */
export const trees: Vec2[] = [place(24, 1.45, 5.9), place(25, 1.3, 6)]
/** Picket fence before 43, from its west corner, with a hedge behind it and an opening at the door. */
export const fence = { out: 1.95, h: 1 }
export const fences: Vec2[][] = [
  [
    front43.at(front43.wide - 0.06, 0.12),
    front43.at(front43.wide - 0.06, fence.out),
    front43.at(tall.door + 0.58, fence.out),
  ],
  [front43.at(tall.door - 0.58, fence.out), front43.at(0, fence.out)],
]
export const hedge = { d: 0.55, h: 1.2 }
export const hedgeLine: Vec2[] = [
  front43.at(tall.door - 1, fence.out - 0.42),
  front43.at(0.05, fence.out - 0.42),
]

/**
 * Boarded fence between the gardens of the two terraces, from the wall on Park Street. It is seen in
 * photograph 744253, and the height survey shows parts of it as far as the trees.
 */
export const gardenFence: Vec2[] = [
  [148.05, -617.3],
  [158.5, -616.5],
  [175.6, -615],
]

/** Bollards across the end of Park Street, w27421491, from the wall of 19 to the west. */
export const bollards: Vec2[] = [3.6, 1.35, -0.9, -3.15].map((d) => [141.8 + d * 0.995, -629.6 + d * 0.096])

export const lowerParkSolids: Solid[] = [
  ...ways.map(({ no, west }) => solidQuad('passage-' + no, west, 6.5)),
  ...kerbWalls.flatMap((line, i) => solidLine('wall-' + i, line, kerbWall.d, kerbWall.h)),
  ...lamps.map((p, i) => solidPost('lamp-' + i, p, 0.24, 3)),
  ...trees.map((p, i) => solidPost('tree-' + i, p, 0.34, 3)),
  ...fences.flatMap((line, i) => solidLine('fence-' + i, line, 0.08, fence.h)),
  ...solidLine('garden-fence', gardenFence, 0.1, 1.75),
  ...solidLine('hedge', hedgeLine, hedge.d, hedge.h),
  ...bollards.map((p, i) => solidPost('bollard-' + i, p, 0.2, 1.1)),
].map((s) => ({ ...s, id: 'lower-park-' + s.id }))
