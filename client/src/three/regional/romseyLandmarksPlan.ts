import type { Vec2 } from '../../geo'
import { bayRing, frameAt, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// The church, the two clubs, the pub and the homes of Mill Road in Romsey that have a model of their
// own: where they stand and what reaches past the mapped outline. In each frame U runs along the
// front from its left end as seen from the street and D into the building, in metres.
// This file holds no drawing code, because the route planner loads it.
export type Front = { origin: Vec2; yaw: number }
const front = ([x, z]: Vec2, [u, v]: Vec2): Front => ({ origin: [x, z], yaw: Math.atan2(z - v, u - x) })
export const place = ({ origin, yaw }: Front, [u, d]: Vec2): Vec2 => frameAt(origin, yaw)(u, -d)
const placed = (f: Front, ring: Vec2[]) => ring.map((p) => place(f, p))

/** St Philip's from its south front, west end first. */
export const church = front([1930.5, 727.6], [1938, 730.6])
/** Unity Court from the corner of Catharine Street. */
export const unity = front([1893.2, 712.8], [1924, 725.3])
/** 272 Mill Road from its east corner. */
export const club = front([2047.2, 766.7], [2024.7, 765.1])
/** The hall behind it, from the corner next to Romsey House. */
export const hall = front([2043.1, 797], [2029.4, 795.9])
/** 274 Mill Road from its east corner. */
export const house = front([2067.2, 785.2], [2047.2, 782.2])
/** The Labour Club from its east corner. */
export const labour = front([2135, 769.8], [2106.5, 768.8])
/** 292 Mill Road. U is zero at the east side of the mapped bay, so the house runs from -4 to 8.3. */
export const pub = front([2207.5, 773.4], [2203.1, 772])
/** Millcroft Court along the north side of its west arm, from the inner corner. */
export const court = front([1943.1, 813.7], [1916.7, 802.1])
/** Fincham House from its south corner on Romsey Terrace. */
export const fincham = front([2001.9, 814.8], [2003, 807])

/** Café and lobby of 2012 before the nave, with the depth of each part before its front. */
export const cafe = {
  west: -5.9,
  glass: 2.2,
  gable: { u: [1.7, 5.3] as Vec2, front: 2.6 },
  lobby: { to: 5.9, front: 2.05 },
  door: { to: 7.12, front: 1.25 },
}
/** Rooms of two storeys between the nave and Unity Court. */
export const annexe = { u: -6.2, d: [4.2, 13.6] as Vec2 }
/** Porch and transepts on Thoday Street. */
export const porch = { d: [2.95, 5.95] as Vec2, out: 13.75 }
export const transepts = { d: [15.5, 19.5, 23.5], out: 12.95 }
export const nave = { w: 8.08, long: 33.04, aisle: [1.62, 30.38] as Vec2, east: 11.86, west: -3.42 }
export const buttress = { u: [6.2, 6.86] as Vec2, out: 0.7 }

export const churchRing: Vec2[] = [
  [cafe.west, -cafe.glass],
  [cafe.gable.u[0], -cafe.glass],
  [cafe.gable.u[0], -cafe.gable.front],
  [cafe.gable.u[1], -cafe.gable.front],
  [cafe.gable.u[1], -cafe.lobby.front],
  [cafe.lobby.to, -cafe.lobby.front],
  [cafe.lobby.to, -cafe.door.front],
  [cafe.door.to, -cafe.door.front],
  [cafe.door.to, 0],
  [nave.w, 0],
  [nave.w, nave.aisle[0]],
  [nave.east, nave.aisle[0]],
  [nave.east, porch.d[0]],
  [porch.out, porch.d[0]],
  [porch.out, porch.d[1]],
  [nave.east, porch.d[1]],
  [nave.east, transepts.d[0]],
  [transepts.out, transepts.d[0]],
  [transepts.out, transepts.d[2]],
  [nave.east, transepts.d[2]],
  [nave.east, nave.aisle[1]],
  [nave.w, nave.aisle[1]],
  [nave.w, nave.long],
  [0, nave.long],
  [0, nave.aisle[1]],
  [nave.west, nave.aisle[1]],
  [nave.west, annexe.d[1]],
  [annexe.u, annexe.d[1]],
  [annexe.u, annexe.d[0]],
  [cafe.west, annexe.d[0]],
]

/** Bar before the pub, which spreads its corners between the ends of the house. */
export const bar: Vec2[] = [
  [-3.45, 2],
  [-3.45, 0.75],
  [-1.95, -1.05],
  [6.35, -1.05],
  [7.75, 0.75],
  [7.75, 2],
]
export const pubHouse = { u: [-3.98, 8.34] as Vec2, d: [2, 10.45] as Vec2, wing: [-4, 2.96, 16.1] as const }
export const pubRing: Vec2[] = [
  [pubHouse.u[0], pubHouse.wing[2]],
  [pubHouse.u[0], pubHouse.d[0]],
  ...bar,
  [pubHouse.u[1], pubHouse.d[0]],
  [pubHouse.u[1], pubHouse.d[1]],
  [pubHouse.wing[1], pubHouse.d[1]],
  [pubHouse.wing[1], pubHouse.wing[2]],
]

/** Depth of the main wall of the Labour Club, of its bay and of the hall of 1932 behind the mapped front. */
export const labourFront = {
  hall: [0, 6.2] as Vec2,
  bay: [6.2, 11.9] as Vec2,
  wing: [11.9, 14.9] as Vec2,
  centre: [14.9, 23.6] as Vec2,
  corner: [23.6, 28.5] as Vec2,
  depth: { hall: 0.45, main: 0.9 },
}
/** Bay on Coleridge Road, along the west wall from its north end. */
export const labourBay = { x: 12.6, half: 2.35, front: 1.35, out: 0.85 }
const west = 28.5
export const labourRing: Vec2[] = [
  [-0.2, 17.4],
  [0, labourFront.depth.hall],
  [6.2, labourFront.depth.hall],
  [6.2, 0],
  [11.9, 0],
  [11.9, labourFront.depth.main],
  [west, labourFront.depth.main],
  // The bay follows the wall from north to south.
  ...bayRing(labourFront.depth.main + labourBay.x, labourBay).map(([d, out]): Vec2 => [west - out, d]),
  [west, 26.1],
  [19.4, 26.1],
  [19.4, 17.7],
]

/** Collision outlines that follow the drawn walls. */
export const romseyLandmarkRings: [id: string, ring: Vec2[]][] = [
  ['w133631854', placed(church, churchRing)],
  ['w134111534', placed(pub, pubRing)],
  ['w132703006', placed(labour, labourRing)],
]

/** Timber planters, a bin and cycle stands before the Co-op, [u, d, width, depth]. */
export const planters: [number, number, number, number][] = [
  [23.4, -3.15, 3.1, 0.95],
  [13.6, -3.3, 2.6, 0.95],
]
export const coopBins: Vec2[] = [[20.6, -1.35]]
export const coopStands: Vec2[] = [
  [16.7, -2.95],
  [17.6, -2.95],
  [18.5, -2.95],
]
/** Flagpole between the gables of the club. */
export const flagpole: Vec2 = [9.62, -0.17]
/** Steps before the hall of the Labour Club: half width, depth and height of each. */
export const hallSteps = { u: 3.1, half: 1.5, out: 0.95, rise: 0.17 }

/** Shrubs which grow before the front and along Coleridge Road, as [u, d, height, half width]. */
export const growth: [number, number, number, number][] = [
  [13.2, -0.3, 3.1, 1.05],
  [12.3, -0.9, 1.7, 0.8],
  [5.2, -0.7, 1.35, 0.7],
  [24.6, -0.5, 1.1, 0.65],
  [29.9, 3.2, 2.3, 1],
  [29.7, 5.2, 1.4, 0.75],
  [29.8, 9.3, 1.9, 0.85],
  [30.3, 18.3, 2.2, 1],
  [29.8, 21.6, 1.5, 0.8],
]
/** Railings round the parking of Fincham House. */
export const finchamRails: [Vec2, Vec2][] = [
  [
    [9.4, 0.3],
    [15.2, 0.3],
  ],
  [
    [15.2, 0.3],
    [15.2, 10.6],
  ],
]

const labourAt = (u: number, v: number) => place(labour, [u, -v])
const unityAt = (u: number, v: number) => place(unity, [u, -v])
export const romseyLandmarkSolids: Solid[] = [
  ...planters.map(([u, d, w, deep], i) => solidBox('unity-planter-' + i, unityAt, u, -d, w, deep, 0.62)),
  ...coopBins.map(([u, d], i) => solidBox('unity-bin-' + i, unityAt, u, -d, 1.15, 0.6, 1.1)),
  ...coopStands.map(([u, d], i) => solidBox('unity-stand-' + i, unityAt, u, -d, 0.07, 0.75, 0.8)),
  ...growth.map(([u, d, high, r], i) => solidBox('labour-shrub-' + i, labourAt, u, -d, 1.4 * r, 1.4 * r, high)),
  solidBox('labour-steps', labourAt, hallSteps.u, 0.1, 2.7, 1.1, 0.5),
  ...finchamRails.flatMap(([a, b], i) =>
    solidLine('fincham-rail-' + i, [place(fincham, a), place(fincham, b)], 0.08, 1.1)
  ),
  solidPost('salisbury-pole', place(club, flagpole), 0.14, 8, club.yaw),
]
