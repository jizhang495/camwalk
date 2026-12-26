import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { axes } from './quaysidePlan'

// Plan of the Tram Depot yard between Dover Street and East Road, and of the
// front of Garden Court on Adam and Eve Street. Nothing in this file draws
// anything, so that navigation can read it.
const points = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []
export const depotId = 'w148827006',
  shedId = 'w171285874',
  gardenId = 'w172029475'
const [d0, d1] = points(depotId),
  [s0, s1, s2, s3] = points(shedId),
  offices = points('w171285878'),
  garden = points(gardenId)

/** S runs along the yard front of the depot from Dover Street, D into the building. */
export const depot = axes(d0, d1)
/** S runs along East Road from the offices at 1 Dover Street, D into the shed. */
export const shed = axes(s0, s1)

// The map draws the Tram Shed 9 m wide and leaves 2.6 m for the gates. The 2019
// height survey shows its yard wall 6.6 m from the offices, and a view of 2016
// has gates about two thirds as wide as the front.
// https://www.geograph.org.uk/photo/4982748
export const shedWide = 6.6
export const shedRing: Vec2[] = [s0, shed.map([shedWide, 0]), shed.map([shedWide, shed.local(s2)[1]]), s3]

/** Iron posts of the veranda: metres along the front, and in front of it. */
export const verandaPosts = [2.6, 5.7, 8.8, 11.9, 15]
export const verandaOut = 3.2
export const verandaWall: Vec2[] = [
  depot.map([0.13, -0.02]),
  depot.map([0.68, -3.02]),
  depot.map([11.98, -3.02]),
]
export const verandaWallHigh = 0.86
/** Front porch: left, right and depth. */
export const porch = { l: 15.65, r: 17.75, out: 1.7 }
/** High-backed pine bench: left, right and distance from the wall. */
export const settle = { l: 5.3, r: 10.4, out: 1.35 }
/** Picnic tables on the yard and under the veranda. */
export const picnic: Vec2[] = [
  [13.7, -1.75],
  [22.3, -2.2],
  [27.2, -2.4],
]
/** Small steel tables. */
export const cafe: Vec2[] = [
  [3.7, -1.9],
  [6.6, -2.2],
  [9.4, -2.2],
]
/** Wall along Dover Street from the offices to the drive. */
export const doverWall: Vec2[] = [depot.local(offices[6]), [1.42, -7.7] as Vec2].map((q) => depot.map(q))
export const doverWallHigh = 0.8
export const birch = depot.map([4.6, -8.6])

/** Railings on East Road, from the shed to 183, with the open gateway between them. */
const start: Vec2 = [shedWide, 0.12],
  end: Vec2 = [11.25, -0.9],
  run = Math.hypot(end[0] - start[0], end[1] - start[1])
const onGate = (t: number) =>
  shed.map([start[0] + ((end[0] - start[0]) * t) / run, start[1] + ((end[1] - start[1]) * t) / run])
export const gate = { from: 1.5, to: 3.05, high: 2.25, arch: 3.5 }
export const railings: Vec2[][] = [
  [onGate(0.03), onGate(gate.from)],
  [onGate(gate.to), onGate(run - 0.03)],
]
export const gateway: [Vec2, Vec2] = [onGate(gate.from), onGate(gate.to)]
export const yardTree = shed.map([8.9, 4.4])

/** Outline of the paved yard in the depot's frame. It runs a little way under each building. */
export const yard: Vec2[] = (
  [
    [0.1, 0.1],
    [1.95, -11.6],
    [2.2, -12.1],
    [14.3, -11.1],
    [14.1, -9.4],
    [16.6, -9.3],
    [16, -22.3],
    [20.6, -22.6],
    [26.2, -23],
    [25.9, -6.5],
    [36.4, -6],
    [36.2, 0.1],
  ] as Vec2[]
).map(depot.map)

// Garden Court. The map leaves a notch between it and Adam & Eve Court. The
// height survey and photographs of 2021 show one unbroken front.
// https://www.geograph.org.uk/photo/6766239
export const court = axes(garden[11], garden[12])
/** Where the front begins at Adam & Eve Court, and the depth of the brick walls behind the bay towers. */
export const courtStart = -9.6,
  courtSet = 1.1
/** Left edges of the white bay towers. */
export const towers = [-4.4, 3.6, 11.6]
export const towerWide = 2.7
/** Open parking bay at street level. */
export const bay = { l: towers[1] + towerWide, r: towers[2] }
/** Depth of that bay behind the front wall. People can walk in. */
export const bayDeep = 4.1
export const gardenRing: Vec2[] = [
  ...garden.slice(0, 9),
  court.map([courtStart, 0]),
  court.map([bay.l, 0]),
  court.map([bay.l, courtSet + bayDeep]),
  court.map([bay.r, courtSet + bayDeep]),
  court.map([bay.r, 0]),
  garden[12],
]
/** Wall with grey railings south of Garden Court, after the gate at its corner. */
export const courtWall: [Vec2, Vec2] = [court.map([18.4, 0.15]), court.map([38, 0.15])]
export const courtGate: [Vec2, Vec2] = [court.map([17.05, 0.15]), court.map([18.25, 0.15])]
/** Paving from the front of Garden Court to the pavement of plans/adamEveStreet.ts, with the parking bay and the garden gate. */
export const courtPath: Vec2[] = (
  [
    [courtStart, 0.05],
    [courtStart, -2.1],
    [0, -2.2],
    [3.6, -2.35],
    [8.5, -2.65],
    [17, -3.1],
    [18.3, -3.1],
    [18.3, 0.05],
    [bay.r, 0.05],
    [bay.r, courtSet + 0.05],
    [bay.l, courtSet + 0.05],
    [bay.l, 0.05],
  ] as Vec2[]
).map(court.map)

// Paving round two corners of Dover Street, up to the mapped footways.
const adam = points('w172029474'),
  house = points('w171285875'),
  north = axes(adam[4], adam[5]),
  road = axes(house[0], house[1]),
  dover = axes(house[3], house[4])
export const adamPath: Vec2[] = [
  ...(
    [
      [0, -2],
      [8, -2],
      [10.5, -2.9],
    ] as Vec2[]
  ).map(north.map),
  [1021.5, -60.5],
  [1018.6, -60.6],
  [1015.6, -59.4],
  ...adam.slice(4, 9).reverse(),
]
export const doverPath: Vec2[] = [
  ...(
    [
      [0, -1],
      [11, -1.6],
      [23, -1.6],
      [25, -2],
      [27, -1.7],
    ] as Vec2[]
  ).map(road.map),
  dover.map([-2.8, -0.2]),
  ...house.slice(0, 4).reverse(),
]
export const courtWallHigh = 1.5,
  courtRailHigh = 2.7
