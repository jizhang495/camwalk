import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { OpenFloor } from './homePlan'
import { frameAt, solidBox, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

// Plan of the Rosalind Franklin Building of Newnham College, w26987100, of
// the cycle store beside it, w160959057, and of the walls, gates and planting
// around them and the Precincts. Nothing here draws, so walkers and routes
// can read it. Sources and estimates stand in blocks/w26987100.ts.
export const franklinId = 'w26987100'
const a: Vec2 = [-531.6, 420.5],
  b: Vec2 = [-535, 484.1]
/** The garden front from its north corner. U runs south along it, V out of it. */
export const garden = { at: a, yaw: Math.atan2(a[1] - b[1], b[0] - a[0]) }
export const inPlan = frameAt(garden.at, garden.yaw)
export const long = 63.7,
  deep = 11.92,
  houses = 5,
  house = long / houses
/** Each house has a balcony between two bays of brick. */
export const bay = { from: 4.15, wide: 4.45, back: 1.2 }
/** The lobby behind the undercroft, and the way through the middle house, from the start of a balcony. */
export const lobby = { from: 1.3, to: 3.7, back: 3.6, high: 2.45 }
export const through = 2
/** Middle of the windows, from the walls between the houses. */
export const column = 2.07
/** The gable walls stand back beside a mass that is this wide on both sides of the ridge. */
export const gable = { half: 3.67, back: 0.5 }

const bays = Array.from({ length: houses }, (_, i) => {
  const from = i * house + bay.from
  return { from, to: from + bay.wide, l: from + lobby.from, r: from + lobby.to }
})
export const balconies = bays
const recess = ({ from, to, l, r }: (typeof bays)[number]): Vec2[] => [
  [from, 0],
  [from, -bay.back],
  [l, -bay.back],
  [l, -lobby.back],
  [r, -lobby.back],
  [r, -bay.back],
  [to, -bay.back],
  [to, 0],
]
const way = bays[through],
  middle = deep / 2
const map = (ring: Vec2[]) => ring.map(([u, v]) => inPlan(u, v))
/** The ground floor on both sides of the way through. */
export const franklinGround: OpenFloor = {
  solid: [
    map([
      [0, 0],
      ...bays.slice(0, through).flatMap(recess),
      ...recess(way).slice(0, 3),
      [way.l, -deep],
      [gable.back, -deep],
      [gable.back, -middle - gable.half],
      [0, -middle - gable.half],
    ]),
    map([
      [way.r, -deep],
      ...recess(way).slice(5),
      ...bays.slice(through + 1).flatMap(recess),
      [long - gable.back, 0],
      [long - gable.back, gable.half - middle],
      [long, gable.half - middle],
      [long, -middle - gable.half],
      [long - gable.back, -middle - gable.half],
      [long - gable.back, -deep],
    ]),
  ],
  ceilings: [],
  walks: [
    map([
      [(way.l + way.r) / 2, 1.6],
      [(way.l + way.r) / 2, -deep - 1],
    ]),
  ],
}
/** First floor over the undercrofts, the lobbies and the way through. */
export const franklinCeilings = bays.flatMap(({ from, to, l, r }, i) => {
  const floor = terrainHeight(...inPlan((from + to) / 2, -1))
  const plate = (u0: number, u1: number, v0: number, v1: number) => ({
    roof: map([
      [u0, v0],
      [u1, v0],
      [u1, v1],
      [u0, v1],
    ]),
    low: floor + lobby.high,
    high: floor + 8,
  })
  return [plate(from, to, 0, -bay.back), plate(l, r, -bay.back, i === through ? -deep : -lobby.back)]
})
/** White posts of the balconies: distance along the front and out of it. */
export const posts: Vec2[] = bays.flatMap(({ from, to }): Vec2[] => [
  [from + 0.07, -0.06],
  [from + 0.62, 0.08],
  [to - 0.62, 0.08],
  [to - 0.07, -0.06],
])

/** Brick wall on the line of the north gable, with a gate on the garden path. */
export const northWall = { height: 2.4, depth: 0.33, gate: [1.28, 2.72] as Vec2, to: 3.75 }
const north = (out: number): Vec2 => inPlan(0.165, out)
export const northWalls: [Vec2, Vec2][] = [
  [north(-0.6), north(northWall.gate[0])],
  [north(northWall.gate[1]), north(northWall.to)],
]
/** The gate stands open against the wall behind it. */
export const northLeaf: [Vec2, Vec2] = [
  inPlan(0.34, northWall.gate[1] + 0.05),
  inPlan(1.7, northWall.gate[1] + 0.12),
]

/** Back of the pavement on Newnham Walk. */
const walk = (x: number): Vec2 => [x, 485.25 + (3.1 * (x + 506.6)) / 65.4]
export const walkWall = { height: 2.3, depth: 0.34 }
export const walkWalls: [Vec2, Vec2] = [walk(-506.3), walk(-441.3)]
/** Brick piers beside the gate to the Precincts and at the east end of the wall. */
export const piers: Vec2[] = [walk(-511), walk(-506.6), walk(-441)]
export const pier = { width: 0.5, height: 2.45 }
export const driveLeaves: [Vec2, Vec2][] = [
  [
    [-510.7, 484.75],
    [-510.6, 483.05],
  ],
  [
    [-506.8, 484.95],
    [-506.7, 483.25],
  ],
]
/** Railings between the building and the cycle store, with an open gate on the mapped path. */
export const railing = 1.9
export const rails: [Vec2, Vec2][] = [
  [
    [-521.2, 484.72],
    [-517.35, 484.75],
  ],
]
export const railLeaf: [Vec2, Vec2] = [
  [-521.2, 484.62],
  [-521.05, 483.2],
]

/** Shrubs between the lane and the cycle store: place, width and height. */
export const shrubs: [x: number, z: number, w: number, h: number][] = [
  ...[426, 430.6, 434.8, 439.5, 444, 449.6, 454.4, 458.7, 463.6, 468, 472.8, 477].map(
    (z, i): [number, number, number, number] => [
      -517.1 - (z - 421) * 0.0637 + 1.35,
      z,
      1.35 + 0.35 * Math.sin(i * 2.3),
      1.25 + 0.45 * Math.cos(i * 1.7),
    ]
  ),
  // Behind the wall on Newnham Walk.
  [-501.8, 482.2, 3, 3.3],
  [-498.1, 482.6, 2.6, 2.9],
  [-494.6, 482, 3.8, 4.7],
  [-490.6, 482.5, 3.4, 4],
  [-486.6, 482.2, 4, 5],
  [-482.4, 482.7, 3.4, 4.1],
  [-478.4, 482.4, 3.8, 4.6],
  [-473, 482.6, 3.6, 4.2],
  [-466.2, 483, 3.4, 3.6],
  [-458.4, 483.4, 3.6, 4.1],
  [-450, 484, 3.2, 3.4],
]
export const storeId = 'w160959057'
const storeEnds: [Vec2, Vec2] = [
  [-513.4, 421.1],
  [-517.3, 484.7],
]
/** The cycle store from its north-west corner: U runs south along its open side, V out of it. */
export const storePlan = frameAt(
  storeEnds[0],
  Math.atan2(storeEnds[0][1] - storeEnds[1][1], storeEnds[1][0] - storeEnds[0][0])
)
/** Length, distance in to the screen behind the stands, and the stands: along the front and in from it. */
export const storeRun = { long: 63.71, inner: 1.95, posts: 19, stand: 1 }
const bayStep = (storeRun.long - 0.12) / (storeRun.posts - 1)
export const storePosts = Array.from({ length: storeRun.posts }, (_, i) => 0.06 + i * bayStep)
export const hoops = storePosts.slice(0, -1).flatMap((x) => [x + 0.28 * bayStep, x + 0.72 * bayStep])
/** Hoops with a bicycle beside them. */
export const parked = [2, 9, 20]
/** The closed part of the store, behind its stands. */
export const storeRing: Vec2[] = [
  [-511.5, 485.1],
  [-507.6, 421.5],
  storePlan(0, -storeRun.inner),
  storePlan(storeRun.long, -storeRun.inner),
]

/**
 * Cars of visitors along the laurel hedge and before the building, after the view of
 * 28 May 2014. The mapped path w771118845 passes between them.
 * https://www.geograph.org.uk/photo/5011544
 */
export const cars: { at: Vec2; yaw: number; paint: number }[] = [
  { at: [-510.2, 411.4], yaw: 0.03, paint: 4 },
  { at: [-510.5, 417.4], yaw: 3.17, paint: 3 },
  { at: [-523.6, 412.6], yaw: 1.6, paint: 1 },
  { at: [-529.8, 415.2], yaw: 1.55, paint: 6 },
  // In the bays on the north side of Newnham Walk, where the views of 8 April 2007 and
  // 28 May 2014 show single cars. They keep off the drives. They are not in the `parking` of the
  // street, whose rows have to leave both pavements open to its end: the mapped line of Newnham Walk
  // runs up to the wall of Pfeiffer Arch, and its last 5 m leave too little pavement on either side.
  // https://www.geograph.org.uk/photo/783067
  // https://www.geograph.org.uk/photo/4055276
  ...[
    [47.6, 6],
    [54.3, 3],
    [71, 4],
    [85.4, 0],
    [92, 2],
  ].map(([s, paint]) => ({
    at: [-404.5 - 0.99843 * s + 0.0561 * 1.9, 495.5 - 0.0561 * s - 0.99843 * 1.9] as Vec2,
    yaw: 1.5147,
    paint,
  })),
]
/** Lamp on a post before the north gable, and low lights along the garden path. */
export const lamp: Vec2 = [-535.1, 417.7]
export const lights: Vec2[] = [2.2, 17.2, 29.2, 42.6, 55.4].map((u) => inPlan(u, 1.32))

export const franklinSolids: Solid[] = [
  ...posts.map(([u, v], i) => solidPost('franklin-post-' + i, inPlan(u, v), 0.12, 2.6, garden.yaw)),
  ...northWalls.flatMap((line, i) => solidLine('franklin-north-' + i, line, northWall.depth, northWall.height)),
  ...solidLine('franklin-north-leaf', northLeaf, 0.08, 2),
  ...solidLine('franklin-walk', walkWalls, walkWall.depth, walkWall.height),
  ...piers.map((p, i) => solidPost('franklin-pier-' + i, p, pier.width, pier.height)),
  ...driveLeaves.flatMap((line, i) => solidLine('franklin-drive-' + i, line, 0.1, 2)),
  ...rails.flatMap((line, i) => solidLine('franklin-rail-' + i, line, 0.08, railing)),
  ...solidLine('franklin-rail-leaf', railLeaf, 0.08, railing),
  ...shrubs.flatMap(([x, z, w, h], i) => solidShrub('franklin-shrub-' + i, [x, z], w, h)),
  ...[0.06, storeRun.long - 0.06].flatMap((u, i) =>
    solidLine('franklin-store-end-' + i, [storePlan(u, 0), storePlan(u, -storeRun.inner)], 0.12, 2.6)
  ),
  ...storePosts.map((u, i) => solidPost('franklin-store-post-' + i, storePlan(u, -0.1), 0.1, 2.6)),
  ...hoops.map((u, i) =>
    solidBox(
      'franklin-hoop-' + i,
      storePlan,
      u,
      -storeRun.stand,
      ...((parked.includes(i) ? [0.5, 1.7] : [0.1, 0.8]) as Vec2),
      0.85
    )
  ),
  ...cars.map(({ at, yaw }, i) => solidBox('franklin-car-' + i, frameAt(at, yaw), 0, 0, 1.8, 4.4, 1.45)),
  solidPost('franklin-lamp', lamp, 0.12, 3),
  ...lights.map((p, i) => solidPost('franklin-light-' + i, p, 0.13, 1)),
]
