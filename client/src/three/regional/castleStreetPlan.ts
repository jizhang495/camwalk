import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Railings and low walls of lower Castle Street: the Methodist church, the
// pair of houses above its car park, St Giles Court and No. 42. The painters
// and the route planner both read these lines. Gaps are gates and doorways.
// Lines follow the mapped fences w146202986 and w146202981 where there is one.
const origin: Vec2 = [-247.1, -829.5],
  c = -16.5 / Math.hypot(16.5, 18.9),
  s = 18.9 / Math.hypot(16.5, 18.9)
/** Metres along the church front from its left end, then out towards the street. */
export const churchPoint = (u: number, v: number): Vec2 => [
  origin[0] + u * c + v * s,
  origin[1] - u * s + v * c,
]
/**
 * Metres along the front, then back from the street. The side walls lean a few
 * degrees towards the car park, as on the map.
 */
export const churchPlan = (x: number, d: number): Vec2 => [x + (0.085 - 0.0009 * x) * d, -d]
const line = (...points: Vec2[]) => points.map(([u, v]) => churchPoint(u, v))

// Walls on the ground, in metres of the plan above.
export const hall = { l: 0.5, r: 9.4, mid: 4.95, back: 15, eaves: 3.9, ridge: 8.3, porch: 1.05 },
  nave = { l: 14.5, r: 24.85, mid: 18.9, back: 18.6, left: 5.9, right: 5.5, ridge: 10.6 },
  tower = { l: 21.9, r: 25.1, d: 3.2, band: 7.7, top: 11.45 },
  /** Low block beside the church front, and the glazed link at the back of the yard. */
  block = { l: 13.25, near: 0.3, far: 3.1 },
  link = 12,
  porch = { x: 18.6, w: 3.7, out: 0.62 }
/** Buttresses that stand in the yard or the car park: along the front, then back. */
export const yardPiers = {
  hall: [5.1, 8.7, 12.3].flatMap((d) => [d - 1.42, d + 1.42]),
  yard: [3.5, 6.55, 10],
  nave: Array.from({ length: 6 }, (_, i) => Math.min(nave.back - tower.d - 0.25, 2.14 + i * 2.72) + tower.d),
}
/** The map draws the yard as part of the church. Walkers follow the walls round it. */
export function churchRing(points: Vec2[]): Vec2[] {
  const at = (x: number, d: number) => churchPoint(...churchPlan(x, d))
  const p = porch
  return [
    ...points.slice(0, 5),
    at(0.2, hall.back),
    at(hall.l, 0),
    at(hall.r, 0),
    at(hall.r, 0.7),
    at(hall.r + hall.porch, 0.7),
    at(hall.r + hall.porch, 3.1),
    at(hall.r, 3.1),
    at(hall.r, link),
    at(nave.l, link),
    at(nave.l, block.far),
    at(block.l, block.far),
    at(block.l, block.near),
    at(nave.l, block.near),
    at(nave.l, 0),
    churchPoint(p.x - p.w / 2, 0),
    churchPoint(p.x - p.w / 2, p.out),
    churchPoint(p.x + p.w / 2, p.out),
    churchPoint(p.x + p.w / 2, 0),
    at(tower.r, 0),
    at(tower.r, tower.d),
    at(nave.r, tower.d),
    at(nave.r, nave.back),
    ...points.slice(8),
  ]
}
export const churchRails: Vec2[][] = [
  line([0.15, 0.2], [0.15, 1.15], [9.7, 1.15]),
  line([11.7, 1.15], [16.55, 1.15]),
  line([20.45, 1.15], [25.7, 1.15]),
]
export const railHeight = 1.32
/** Low wall with railings on top, beside the car park. */
export const churchKerb: Vec2[] = line([27.3, 1.3], [29.15, 1.43], [39.6, 1.85], [39.75, 0.35])
export const kerbHeight = 0.5

/** Walls before no. 37 and its neighbour. The gaps between them hold the steps. */
const start: Vec2 = [-271.9, -860.55],
  stop: Vec2 = [-277.35, -867.95],
  run = Math.hypot(stop[0] - start[0], stop[1] - start[1]),
  spot = (d: number): Vec2 => [
    start[0] + ((stop[0] - start[0]) * d) / run,
    start[1] + ((stop[1] - start[1]) * d) / run,
  ]
export const frontWalls: [Vec2, Vec2][] = [
  [spot(0), spot(0.75)],
  [spot(1.95), spot(7.05)],
  [spot(8.25), spot(run)],
]

/** The stone bays of the pair, from the wall and out into the garden. */
export const pairBay = { w: 2.3, d: 0.8, cant: 0.62, at: 1.45 }
const bayQuad = (id: string, a: Vec2, b: Vec2, x: number) => {
  const at = frameAt(a, yawOf(a, b)),
    { w, d, cant } = pairBay
  return solidQuad(
    id,
    [at(x - w / 2, 0), at(x - w / 2 + cant, d), at(x + w / 2 - cant, d), at(x + w / 2, 0)],
    6.5
  )
}
const pair: Vec2[] = [
  [-273.5, -859.3],
  [-276.4, -863.1],
  [-279.3, -866.8],
]

/** St Giles Court. Its front stands `set` behind the mapped line, over a planter. */
export const giles = { a: [-256.9, -863] as Vec2, b: [-239.5, -840.6] as Vec2, set: -0.55, out: 0.3, steps: 0.36, mid: 14.2 } // prettier-ignore
const court = frameAt(giles.a, yawOf(giles.a, giles.b))

/** Railings round the garden of no. 42, with its gate opposite the door. */
export const lodgeRails: Vec2[][] = [
  [
    [-249.43, -910.66],
    [-250.53, -912.44],
    [-255.25, -909.54],
  ],
  [
    [-256.19, -908.96],
    [-260.83, -906.1],
    [-259.73, -904.32],
  ],
]

const yaw = yawOf(origin, [-263.6, -848.4])
const stands = (key: string, x: number, places: number[]) =>
  places.map((d, i) => solidPost(`castle-church-${key}-${i}`, churchPoint(...churchPlan(x, d)), 0.5, 2.6, yaw))

/** The green of Bell's Court: a rail on posts, one willow and the laurels under it. */
export const greenRail: Vec2[] = [
  [-305.7, -879.2],
  [-291.8, -887.5],
  [-283.8, -876.2],
]
export const greenTree = { at: [-295.6, -877.4] as Vec2, girth: 0.42 }
export const greenShrubs: { at: Vec2; r: number; h: number }[] = [
  { at: [-286.4, -876], r: 1.0, h: 1.7 },
  { at: [-288.3, -876.2], r: 1.2, h: 2.0 },
  { at: [-290.5, -877.4], r: 1.0, h: 1.6 },
  { at: [-287.7, -878.6], r: 0.9, h: 1.4 },
]

export const castleStreetEdges: Solid[] = [
  ...solidLine('bells-court-rail', greenRail, 0.12, 1.0),
  solidPost('bells-court-willow', greenTree.at, 0.75, 3),
  ...greenShrubs.map(({ at, r, h }, i) => solidPost('bells-court-laurel-' + i, at, r * 1.5, h)),
  ...stands('hall', hall.r + 0.2, yardPiers.hall),
  ...stands('yard', nave.l - 0.33, yardPiers.yard),
  ...stands('nave', nave.r + 0.35, yardPiers.nave),
  bayQuad('castle-37-bay', pair[0], pair[1], 4.78 - pairBay.at),
  bayQuad('castle-39-bay', pair[1], pair[2], pairBay.at),
  ...[-1, 1].map((t) =>
    solidBox('castle-24-planter' + t, court, giles.mid + t * 6.95, giles.out / 2, 10, giles.out, 1.2)
  ),
  solidBox('castle-24-rear-bay', frameAt([-223.7, -861], yawOf([-223.7, -861], [-233.7, -873.8])), 12.55, 0.24, 2.5, 0.48, 8), // prettier-ignore
  solidBox('castle-24-steps', court, giles.mid, giles.steps / 2, 3.2, giles.steps, 1),
  ...frontWalls.flatMap((points, i) => solidLine('castle-37-wall-' + i, points, 0.3, 1.45)),
  ...lodgeRails.flatMap((points, i) => solidLine('castle-42-rail-' + i, points, 0.1, 1.1)),
  ...churchRails.flatMap((points, i) => solidLine('castle-church-rail-' + i, points, 0.1, railHeight)),
  ...solidLine('castle-church-kerb', churchKerb, 0.34, 1.35),
]
