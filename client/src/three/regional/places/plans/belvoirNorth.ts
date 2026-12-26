import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The north end of Belvoir Road: the garage and the iron gate beside 1, the garden ends
// of Humberstone Road and the front garden of 6. The limes are in belvoirRoad.ts.
//
// Seen on agents' pictures, for looking only:
// https://www.rightmove.co.uk/properties/161813411 (May 2025) and
// https://www.rightmove.co.uk/properties/172959374 (March 2026): the garage of 1, its gate,
// the paths, the small tree before it and the red-brown wall
// https://www.rightmove.co.uk/properties/147046925 (spring 2024): the garden of 6
// The survey of the Environment Agency of 11 December 2019 gives the size of both garages,
// the walls, the fence, the hedge and the trees of the garden ends. How the walls and the
// garage beside 2 look is an estimate, and so is the picket fence as far as its height goes.

/** Points along the west and the east side, in metres from the line of the road. */
const start: Vec2 = [1072.3, -1059.4],
  run: Vec2 = [-0.131, 0.9914]
export const beside = (along: number, right: number): Vec2 => [
  start[0] + run[0] * along - run[1] * right,
  start[1] + run[1] * along + run[0] * right,
]
export type Garage = {
  /** Middle of the gable towards the road, and the way it looks. */
  at: Vec2
  yaw: number
  wide: number
  deep: number
  eaves: number
  ridge: number
}
const west = Math.atan2(0.9914, 0.131)
export const garages: Garage[] = [
  // North of 1, with a pier beside its doors.
  { at: beside(43.95, 10.2), yaw: west, wide: 6.1, deep: 10.4, eaves: 2.55, ridge: 3.95 },
  // North of 2.
  { at: beside(42.9, -10.35), yaw: west + Math.PI, wide: 5.4, deep: 5.7, eaves: 2.6, ridge: 3.95 },
]
export const corners = ({ at: [x, z], yaw, wide, deep }: Garage): [Vec2, Vec2, Vec2, Vec2] => {
  const [s, c] = [Math.sin(yaw), Math.cos(yaw)]
  const spot = (u: number, v: number): Vec2 => [x + c * u + s * v, z - s * u + c * v]
  return [spot(-wide / 2, 0), spot(wide / 2, 0), spot(wide / 2, -deep), spot(-wide / 2, -deep)]
}
/** Red-brown walls before 1 with the opening to its door, and down beside the slabs to the gate. */
export const front: Vec2[] = [beside(53.75, 5.75), beside(51.05, 5.75)]
export const flank: Vec2[] = [beside(49.5, 5.6), beside(49.5, 10.95)]
/** Iron gate between the front of 1 and the garage. */
export const gate: Vec2[] = [beside(49.35, 11), beside(47.05, 11)]
export const garden: { wall: Vec2[]; fence: Vec2[]; hedge: Vec2[] } = {
  wall: [
    [1058.5, -1031.8],
    [1062.5, -1032],
    [1061.3, -1022.4],
    [1057.3, -1020.9],
  ],
  fence: [
    [1074.7, -1032.4],
    [1073.8, -1024.5],
  ],
  hedge: [
    [1073.75, -1024],
    [1073, -1018.6],
  ],
}

/** 6 stands on this line, from the street along its north wall. U runs back from there, V to the north. */
export const line: [Vec2, Vec2] = [
  [1084.6, -997],
  [1105.5, -994.7],
]
const [dx, dz] = [20.9 / 21.026, 2.3 / 21.026]
export const six = (u: number, v: number): Vec2 => [line[0][0] + dx * u + dz * v, line[0][1] + dz * u - dx * v]
/** The garage of 6 is drawn with the house. It is 5.6 m long and not on the map. */
export const shelter = { west: -10.1, east: -4.5, south: -2.95, north: 0.05 }
export const picket: Vec2[] = [six(-14.5, -4.4), six(-14.5, -7.1)]
export const forsythia = six(-3.6, -8.25)

const { west: w, east: e, south: s, north: n } = shelter
export default {
  bounds: [1043, -1035, 1085, -986],
  trees: [
    // At the kerb before the garage of 1.
    [1063.6, -1021.2, 5.6, 4.6],
    [1077.9, -1025.7, 7, 5.6],
  ],
  walls: [
    ['gate', gate, 0.08, 1.9],
    ['front', front, 0.24, 0.8],
    ['flank', flank, 0.24, 0.8],
    ['corner-wall', garden.wall, 0.24, 1.2],
    ['fence', garden.fence, 0.12, 1.7],
    ['hedge', garden.hedge, 0.8, 1.3],
    ['picket', picket, 0.1, 1],
  ],
  solids: [
    ...garages.map((g, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['garage-' + i, corners(g), 3.3]),
    ['garage-6', [six(w, s), six(e, s), six(e, n), six(w, n)], 2.7],
  ],
} satisfies PlacePlan
