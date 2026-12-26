import type { Vec2 } from '../../geo'
import { frameAt, solidLine, solidPost, type Solid } from './solidSpans'

// Plan of Christ Church, Newmarket Road. U runs east along the entrance front,
// V south from it. The mapped outline still shows the porch of 2006. Sizes come
// from the Environment Agency 1 m height survey of 11 December 2019, moved by
// 1.5 m and 1 m to fit the map, and are good to about half a metre.
export const churchId = 'w137145303'
export const origin: Vec2 = [1084.55, -442.45]
export const turn = 0.0989
export const churchPoint = frameAt(origin, turn)

export const aisle = { u: 9.3, from: 1.2, to: 26, wall: 8.1, bays: 6 },
  nave = { u: 4.5, north: 0.6, south: 28.8, wall: 13.7, ridge: 15.35 },
  vestry = { l: -5.8, r: 4.3, to: 30.4, top: 4.9 },
  /** Brick rooms on both sides of the glass porch, splayed at their outer ends. */
  wing = { inner: 4.9, front: -3.4, corner: 8, outer: 9.4, back: -1.8, top: 3.3 },
  glass = { half: 3.4, front: -4.9, top: 3.95 },
  buttress = { out: 0.5, wide: 0.72 }
const reach = aisle.u + buttress.out
/** The walls on the ground, with the buttresses taken as one line. */
export const churchRing: Vec2[] = (
  [
    [-reach, aisle.to],
    [-reach, aisle.from],
    [-wing.outer, aisle.from],
    [-wing.outer, wing.back],
    [-wing.corner, wing.front],
    [-wing.inner, wing.front],
    [-glass.half, glass.front],
    [glass.half, glass.front],
    [wing.inner, wing.front],
    [wing.corner, wing.front],
    [wing.outer, wing.back],
    [wing.outer, aisle.from],
    [reach, aisle.from],
    [reach, aisle.to],
    [5.7, aisle.to],
    [5.7, nave.south + 0.7],
    [vestry.r, nave.south + 0.7],
    [vestry.r, vestry.to],
    [vestry.l, vestry.to],
    [vestry.l, aisle.to],
  ] as Vec2[]
).map(([u, v]) => churchPoint(u, v))

/** Flint walls to Christchurch Street and Napier Street, and the railings to Newmarket Road. */
export const flintWalls: Vec2[][] = [
  [
    [1064.8, -408.3],
    [1062.1, -452],
  ],
  [
    [1106.65, -455.8],
    [1110.7, -431.6],
    [1113.4, -403],
  ],
]
export const flint = { high: 1.85, deep: 0.38 }
export const railLines: Vec2[][] = [
  [
    [-21.3, -11.75],
    [-9.6, -11.75],
  ],
  [
    [10.4, -11.75],
    [22.8, -11.75],
  ],
].map((line) => line.map(([u, v]) => churchPoint(u, v)))
export const rail = { high: 1.35, deep: 0.2 }
/** Brick piers at the street corners. */
export const piers: Vec2[] = [flintWalls[0][1], flintWalls[1][0]]
/** Headstones and chest tombs: along and across the church, width, depth and height. */
export const tombs: [u: number, v: number, w: number, d: number, h: number][] = [
  [-13.2, 4.5, 1.9, 0.9, 1.05],
  [-14.6, 9.5, 1.8, 0.85, 0.95],
  [13.6, 7, 1.9, 0.9, 1],
  [-12.6, 14.5, 0.7, 0.14, 1.1],
  [-14.2, 15.2, 0.65, 0.14, 1],
  [-12.9, 19, 0.7, 0.14, 1.2],
  [13.4, 13, 0.65, 0.14, 1.1],
  [14.6, 19.5, 0.7, 0.14, 1.05],
  [-4.4, 33.5, 0.7, 0.14, 1.15],
  [2.2, 33.8, 0.6, 0.3, 1.4],
  [-1.2, 34.4, 0.6, 0.14, 0.95],
]
export const christChurchSolids: Solid[] = [
  ...flintWalls.flatMap((line, i) => solidLine('christ-flint' + i, line, flint.deep, flint.high)),
  ...railLines.flatMap((line, i) => solidLine('christ-rail' + i, line, rail.deep, rail.high)),
  ...piers.map((p, i) => solidPost('christ-pier' + i, p, 0.62, 2.2, turn)),
  ...tombs.map(([u, v, w, d, h], i) => ({
    ...solidLine(
      'christ-tomb' + i,
      [churchPoint(u - w / 2, v), churchPoint(u + w / 2, v)],
      Math.max(d, 0.2),
      h
    )[0],
  })),
]
