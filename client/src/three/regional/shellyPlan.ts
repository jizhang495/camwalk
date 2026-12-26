import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, solidLine, solidQuad, type Solid } from './solidSpans'

// Bays, planting beds, lean-tos and railings of Shelly Row, Albion Row and 18 to 24
// St Peter's Street. The painters, the walkers and the route planner read these figures.

type Line = [Vec2, Vec2]
type Quad = [Vec2, Vec2, Vec2, Vec2]
export type House = {
  /** Street front from left to right, and the rear wall from left to right as seen from behind. */
  front: Line
  rear: Line
  /** The bay stands at the left end, with the kitchen at the right. The next house is its mirror. */
  left: boolean
  /** Height of the ridge above the datum of the game. */
  ridge: number
  /** Gables that stand above the tiles. */
  cope?: ('left' | 'right')[]
  /** Nothing stands against the side with the bay. */
  free?: boolean
  stack?: 'left' | 'right'
  door: string
  /** Depth of the bay. */
  out?: number
  /** Tiled lean-to behind the kitchen: from the left end of the rear wall, width, depth. */
  lean?: [number, number, number]
  passage?: boolean
}
const white = '#e9e6dd'
// Ridges in pairs, 0.6 m higher from pair to pair, as in the Environment Agency survey.
export const houses: Record<string, House> = {
  w192253139: { front: [[-350.3, -892.5], [-345.7, -888]], rear: [[-340.1, -893.6], [-344.9, -898.3]], left: false, ridge: 20.2, cope: ['right'], free: true, door: '#4c3a30', lean: [3.8, 2.8, 2.4] }, // prettier-ignore
  w130065916: { front: [[-355.1, -897.3], [-350.3, -892.5]], rear: [[-344.9, -898.3], [-349.5, -902.9]], left: true, ridge: 20.2, stack: 'right', door: white, lean: [0.1, 2.8, 2.4] }, // prettier-ignore
  w192253138: { front: [[-360.4, -904.3], [-355.1, -897.3]], rear: [[-349.5, -902.9], [-353.8, -909.2]], left: true, ridge: 20.75, cope: ['right'], door: '#31473c', lean: [1.5, 2.8, 2.4], passage: true }, // prettier-ignore
  w130065919: { front: [[-364.7, -909.9], [-360.4, -904.3]], rear: [[-353.8, -909.2], [-357.7, -914.9]], left: false, ridge: 20.75, cope: ['left'], stack: 'right', door: '#4c3a30', lean: [3.95, 2.8, 2.4] }, // prettier-ignore
  w130065918: { front: [[-367.3, -916.3], [-363, -911.2]], rear: [[-357, -915.35], [-361.1, -920.9]], left: true, ridge: 21.35, cope: ['right'], door: white }, // prettier-ignore
  w130065911: { front: [[-371.5, -921.6], [-367.3, -916.3]], rear: [[-361.1, -920.9], [-364.6, -926.2]], left: false, ridge: 21.35, stack: 'right', door: '#6d2230', lean: [3.45, 2.8, 2.4] }, // prettier-ignore
  // The map has the corner of No. 7 only 0.2 m from the middle of the footway. It stands 0.45 m back here.
  w130065920: { front: [[-374.93, -927.45], [-371.5, -921.6]], rear: [[-364.6, -926.2], [-368.5, -931.9]], left: true, ridge: 21.9, cope: ['left', 'right'], free: true, stack: 'left', door: white, out: 0.25, lean: [0.1, 2.8, 2.4] }, // prettier-ignore
  // 2 Albion Row, with its garage behind the kitchen.
  w192260764: { front: [[-389.2, -876.3], [-383.9, -881.3]], rear: [[-389.5, -887.2], [-394.8, -882.1]], left: true, ridge: 19.1, cope: ['left'], free: true, stack: 'left', door: white, lean: [0.1, 3.3, 2.5] }, // prettier-ignore
}
const size = ([a, b]: Line) => Math.hypot(b[0] - a[0], b[1] - a[1])
const frame = (l: Line) => frameAt(l[0], yawOf(...l))

/** Bay beside its brick pier: along the front from the end where the pier stands, then out. */
export const bay = { wide: 1.86, pier: 0.12, freePier: 0.24, out: 0.5 }
export const bayFoot = (x: number, turn: number, out: number, free: boolean): Quad => {
  const pier = free ? bay.freePier : bay.pier,
    at = (u: number, v: number): Vec2 => [x + turn * u, v]
  return [at(0, 0), at(0, out + 0.08), at(pier + bay.wide - 0.8 * out, out), at(pier + bay.wide, 0)]
}
/** Lean-to behind a house: inner left, outer left, outer right and inner right corner as seen from behind. */
export const leanRing = ({ rear, lean }: House): Quad | undefined => {
  if (!lean) return
  const at = frame(rear),
    [l, w, d] = lean
  return [at(l, 0), at(l, d), at(l + w, d), at(l + w, 0)]
}
/** No. 5 has its lean-to inside the mapped outline. */
export const leanFive: Quad = [
  [-357, -915.35],
  [-354.8, -916.7],
  [-357.1, -919.7],
  [-359.1, -918.2],
]

/** 26 to 29 Shelly Row: front, ends of the houses along it, their ridges, and the bays on it. */
export const long = {
  id: 'w192260759',
  front: [[-373, -891.6], [-390.5, -928.2]] as Line, // prettier-ignore
  parts: [
    { from: 0, to: 12.5, ridge: 20.1 },
    { from: 12.5, to: 19.1, ridge: 20.45 },
    { from: 19.1, to: 30.2, ridge: 21 },
    { from: 30.2, to: 40.57, ridge: 21.55 },
  ],
  /** Party line of the bay, and the way it stands from there. */
  bays: [
    [12.5, -1],
    [12.5, 1],
    [30.2, -1],
    [30.2, 1],
  ] as [number, 1 | -1][],
}

/** The mapped footway before Nos. 1 to 7. Beds and railings leave it 1.9 m. */
export const footway: Vec2[] = [
  [-382.6, -942.9],
  [-376.4, -928.9],
  [-366.1, -908.7],
  [-359.8, -897],
  [-355.7, -892],
  [-348.4, -885.8],
  [-345, -884.3],
]
const apart = ([x, z]: Vec2) =>
  Math.min(
    ...footway.slice(1).map((q, i) => {
      const p = footway[i],
        [u, v] = [q[0] - p[0], q[1] - p[1]],
        t = Math.max(0, Math.min(1, ((x - p[0]) * u + (z - p[1]) * v) / (u * u + v * v)))
      return Math.hypot(x - p[0] - t * u, z - p[1] - t * v)
    })
  )
// Low brick beds between the doors, each from house to house.
const runs: [string, number, number][][] = [
  [['w130065920', 5.35, 99], ['w130065911', 0, 2.1]],
  [['w130065911', 3.45, 99], ['w130065918', 0, 3.25]],
  [['w130065918', 4.6, 99]],
  [['w130065919', 0.1, 2.4]],
  [['w130065919', 3.8, 99], ['w192253138', 0, 2.35]],
  [['w130065916', 0.1, 3.25]],
  [['w130065916', 4.6, 99], ['w192253139', 0, 1.8]],
  [['w192253139', 3.2, 99]],
] // prettier-ignore
export type Bed = { id: string; inner: Vec2[]; outer: Vec2[] }
export const beds: Bed[] = runs
  .map((run) => {
    const inner: Vec2[] = [],
      outer: Vec2[] = []
    for (const [id, from, to] of run) {
      const { front } = houses[id],
        at = frame(front),
        end = Math.min(to, size(front)),
        n = Math.max(1, Math.round((end - from) / 0.6))
      for (let i = inner.length ? 1 : 0; i <= n; i++) {
        const x = from + ((end - from) * i) / n
        let out = 1.45
        while (out > 0.1 && apart(at(x, out)) < 0.92) out -= 0.05
        if (out < 0.3) continue
        inner.push(at(x, 0))
        outer.push(at(x, out))
      }
    }
    return { id: run[0][0], inner, outer }
  })
  .filter((b) => b.inner.length > 2)
export const bedHigh = 0.36

/** Iron rail on the street side of the footway, open at the steps and the crossing. */
const beside = (from: number, to: number, out: number): Vec2[] => {
  const line: Vec2[] = []
  let gone = 0
  for (let i = 1; i < footway.length; i++) {
    const [p, q] = [footway[i - 1], footway[i]],
      d = size([p, q]),
      at = (t: number): Vec2 => [
        p[0] + ((q[0] - p[0]) * t + (q[1] - p[1]) * -out) / d,
        p[1] + ((q[1] - p[1]) * t + (q[0] - p[0]) * out) / d,
      ]
    if (gone + d > from && gone < to) {
      if (!line.length) line.push(at(from - gone))
      line.push(at(Math.min(d, to - gone)))
    }
    gone += d
  }
  return line
}
export const rails: Vec2[][] = [beside(1.2, 13.4, 1.04), beside(17.2, 26, 1.04)]
export const railHigh = 0.95

/** 18 to 24 St Peter's Street: the ground floor behind the balconies and the two bows. */
export const zinc = {
  id: 'w147549439',
  front: [[-354.5, -870.2], [-365.5, -881.5]] as Line, // prettier-ignore
  /** Ends of the rendered blocks, sides and depth of the carriage way, line of the bows. */
  l: 4.72,
  r: 12.4,
  way: [6.85, 10.05] as Vec2,
  back: -2.4,
  bow: -0.45,
  brick: -0.16,
  corner: 14.85,
}
const turnAt =
  (x: number, z: number, r: number, side: number) =>
  (deg: number): Vec2 => {
    const t = (deg * Math.PI) / 180
    return [x + side * r * Math.sin(t), z + r * Math.cos(t)]
  }
const swell = 1.6
/** The bows, from the block to the carriage way. The second step has the windows. */
export const bowSteps = [0, 10, 42, 58, 74, 90]
export const bowLeft: Vec2[] = [[zinc.l, zinc.bow], ...bowSteps.map(turnAt(zinc.way[0] - swell, zinc.bow - swell, swell, 1)), [zinc.way[0], zinc.back]] // prettier-ignore
export const bowRight: Vec2[] = [[zinc.r, zinc.bow], ...bowSteps.map(turnAt(zinc.way[1] + swell, zinc.bow - swell, swell, -1)), [zinc.way[1], zinc.back]].reverse() as Vec2[] // prettier-ignore
/** Rounded corner to Albion Row, set back by IN. */
export const roundCorner = (back: number): Vec2[] => [0, 22.5, 45, 67.5, 90].map(turnAt(zinc.corner, -0.95, 0.95 + back, 1)) // prettier-ignore
const street = frame(zinc.front)
export const shellyRings: [string, Vec2[]][] = [
  ['w130065920', [...houses.w130065920.front, ...houses.w130065920.rear]],
  [
    zinc.id,
    [
      ...([[0, zinc.brick], [zinc.l, zinc.brick], ...bowLeft, ...bowRight, [zinc.r, zinc.brick], ...roundCorner(zinc.brick)] as Vec2[]).map((p) => street(...p)), // prettier-ignore
      [-370.4, -877],
      [-380, -867.6],
      [-373.6, -860.5],
      [-363.8, -869.3],
      [-359.5, -864.5],
    ],
  ],
]

const quad = (l: Line, ring: Quad) => ring.map((p) => frame(l)(...p)) as Quad
/** Rails beside the door of No. 7: along its front, half their distance, and their length. */
export const handrail = { id: 'w130065920', x: 3.95, half: 0.62, out: 0.4 }
export const shellyEdges: Solid[] = [
  ...[-1, 1].map((t) => solidBox('shelly-handrail' + t, frame(houses[handrail.id].front), handrail.x + t * handrail.half, handrail.out / 2, 0.07, handrail.out, 0.95)), // prettier-ignore
  ...Object.entries(houses).flatMap(([id, h]) => {
    const out = h.out ?? bay.out,
      ring = quad(h.front, bayFoot(h.left ? 0 : size(h.front), h.left ? 1 : -1, out, !!h.free)),
      lean = leanRing(h)
    return [
      ...(out > 0.2 ? [solidQuad('shelly-bay-' + id, ring, 3)] : []),
      ...(lean ? [solidQuad('shelly-lean-' + id, lean, 2.4)] : []),
    ]
  }),
  ...long.bays.map(([x, turn], i) => solidQuad('shelly-long-bay-' + i, quad(long.front, bayFoot(x, turn, bay.out, false)), 3)), // prettier-ignore
  ...beds.flatMap(({ inner, outer }, i) =>
    inner.slice(1).map((p, j) => solidQuad(`shelly-bed-${i}-${j}`, [inner[j], p, outer[j + 1], outer[j]], 1))
  ),
  ...rails.flatMap((line, i) => solidLine('shelly-rail-' + i, line, 0.07, railHigh, 2.4)),
]
