import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { column, inside } from '../../poundHillPlan'
import { parked, plot, type Vehicle } from '../../yardPlan'

// Pound Hill above The Punter: the walls round the old school, the garden of School
// House, the upper part of the cobbled lane, the car park of the college and the front
// gardens of the terrace on Haymarket Road. The painter in places/poundHill.ts lists the
// photographs. Lines were read from views from the air, to about 0.5 m.
type Frame = (u: number, out: number) => Vec2
const frame =
  ([x, z]: Vec2, [c, s]: Vec2): Frame =>
  (u, out) => [x + u * c - out * s, z + u * s + out * c]
/** Metres along the forecourt front of the school from School House, then out to Pound Hill. */
export const school = frame([-333.7, -766.9], [0.7994, 0.6008])
/** Metres along the college range from its east end, then out over the car park. */
export const range = frame([-356.9, -765.3], [-0.7863, -0.6178])
/** Metres along the terrace from its end on Pound Hill, then out to Haymarket Road. */
export const terrace = frame([-363.6, -797.9], [-0.7619, -0.6476])

/** Tall wall of the forecourt: place and height, from School House to the range of the pub. */
export const forecourtWall: [at: Vec2, high: number][] = [
  [school(1.35, 2.86), 2.1],
  [school(11, 4.45), 1.95],
  [school(21.4, 6.05), 2.1],
  [school(30.4, 6.45), 2.2],
  [school(33.6, 6.6), 3.35],
  [school(36.1, 6.7), 3.35],
]
/** Boarded door in the gap between School House and that wall. */
export const sideDoor: Vec2[] = [school(0.1, 2.62), school(1.35, 2.86)]

/** Garden wall of School House from the corner of the house, with the green gate after two metres. */
export const gate: Vec2[] = [school(-9.45, 1.2), school(-10.45, 0.98)]
export const gardenWalls: [line: Vec2[], high: number][] = [
  [[school(-7.5, 2.05), school(-9.2, 1.27)], 1.55],
  [[school(-10.7, 0.92), school(-14.5, 0.1), school(-20.1, -2.3), school(-24.1, -5.9), school(-26, -9.6), school(-26.1, -11)], 1.75],
  [[school(-25.9, -11.25), school(-7.55, -11.25)], 1.9],
]
/** Lane side of the yard behind the later block, up to the range of the pub. */
export const yardWall: Vec2[] = [school(20.75, -11.25), school(38.1, -10.1)]
export const wallThick = 0.34
export const lanePier: Vec2 = school(-25.95, -11.1)

/** Cobbles beside the walls and flags beyond them, joined to the lower part of the lane. */
export const lanePaving = {
  cobbles: [school(-26.3, -11.2), school(-7.3, -11.2), school(20.55, -11.2), school(34.4, -10.6), school(34.6, -12.6), school(-33, -12.7), school(-32, -10.9)],
  flags: [ school(34.6, -12.6), school(34.8, -14), school(-27.6, -14), school(-29.4, -17), school(-33.5, -17), school(-33, -12.7)],
}
export const bollard: Vec2 = school(-28.6, -13.75)
export const lamps: [at: Vec2, yaw: number][] = [
  [school(-7.75, -11.62), 2.5],
  [school(23.2, 8.05), 2.1],
]

/** Clipped hedge on the island between the car park and the road. */
export const island: Vec2[] = [
  [-358.25, -780.7],
  [-359, -785.4],
]
export const cars: Vehicle[] = [
  [2.2, 0],
  [12.4, 4],
  [17.1, 2],
  [19.8, 1],
].map(([u, paint]) => parked(range(u, 3), range(u, 0), paint, 0.96))
/** Metres down Pound Hill along the college wall from its gate, then out to the road. */
const collegeWall = frame([-345.2, -755.55], [0.773, 0.634])
const beside = (u: number, out: number, paint: number, scale = 0.96) =>
  parked(outward(u, out), outward(u + 9, out), paint, scale)
const outward = (u: number, out: number) => collegeWall(u, -out)
// Views from the air of 14 August 2025 show cars along the whole wall of the college and
// one beside the garden of School House. Most stand nose-on there. South of the gate they
// stand parallel here, since the map leaves less room before the pavement.
cars.push(
  parked(range(-1.5, 2.65), range(-1.5, 0), 3, 0.96),
  parked(range(-4.3, 2.65), range(-4.3, 0), 0, 0.94),
  parked(range(-8.4, 2.65), range(-8.4, 0), 5, 0.96),
  beside(4.6, 1.3, 1),
  beside(10.4, 1.3, 4, 0.94),
  beside(16, 1.3, 2),
  parked([-344.72, -769.9], [-350.2, -775.38], 1, 0.98)
)
/** Bays marked in white, by the lines between them. */
export const bays = [0.9, 3.4, 5.9, 8.4, 10.9, 13.5]
export const carSign: Vec2 = range(15.7, 0.65)
/** Wall between the yards behind the terrace and Pound Hill House. */
export const backWall: Vec2[] = [
  [-375.2, -791.3],
  [-378.6, -788.5],
]

/** Party lines of the five houses along the front, in metres from the end. */
export const parties = [0, 5.25, 10.22, 15.05, 20.52, 26.27]
/** Middle of each front door. Nos. 1 and 2 share one arch, and so do Nos. 3 and 4. */
export const doors = [4.8, 5.7, 14.6, 15.5, 24.72]
/** Middle of the broad window of each house. */
export const windows = [1.85, 8.2, 12.17, 18.2, 22.27]
/** Low front walls between the paths. The first house has a hedge instead. */
export const frontWalls: Vec2[][] = [
  [6.27, 14.03],
  [16.07, 24.1],
  [25.34, 26.25],
].map(([l, r]) => [terrace(l, 1.32), terrace(r, 1.32)])
export const frontHigh = 0.5
/** Loose light green shrubs before the first house, on both sides of its path. */
export const laurels: Vec2[][] = [
  [terrace(0.15, 0.78), terrace(1.85, 0.78)],
  [terrace(2.05, 0.78), terrace(3.65, 0.78)],
]
/** Pale street lamps on the line of the front walls. */
export const terraceLamps: Vec2[] = [terrace(0.12, 1.5), terrace(10.22, 1.45)]

const plan: PlacePlan = {
  bounds: [-385, -818, -296, -738],
  ways: ['w146623237', 'w1113776311'],
  trees: [
    [...school(-23.4, -9.2), 5.2, 4.2, 'Gleditsia'],
    [...school(-9.4, -9.6), 4.6, 2, 'Carpinus'],
    [...school(24.3, -8.4), 9, 6.5, 'Acer'],
  ],
  walls: [
    ...forecourtWall.slice(1).map(([b, high], i): NonNullable<PlacePlan['walls']>[number] => [
      'forecourt-' + i,
      [forecourtWall[i][0], b],
      wallThick,
      Math.min(high, forecourtWall[i][1]),
    ]),
    ['side-door', sideDoor, 0.12, 2],
    ...gardenWalls.map(([line, high], i): NonNullable<PlacePlan['walls']>[number] => ['garden-' + i, line, wallThick, high]),
    ['gate', gate, 0.1, 1.6],
    ['yard', yardWall, wallThick, 2],
    ['island', island, 2.2, 1.35],
    ['back', backWall, 0.24, 1.9],
    ...laurels.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['laurel-' + i, line, 0.9, 1.05]),
    ...frontWalls.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['front-' + i, line, 0.24, frontHigh]),
  ],
  solids: [
    ...gate.map((at, i): NonNullable<PlacePlan['solids']>[number] => ['gate-pier-' + i, plot(at, 0.22, 0.5, 0.5), 1.9]),
    ['lane-pier', plot(lanePier, -0.64, 0.5, 0.5), 2.2],
    ['bollard', plot(bollard, 0, 0.2, 0.2), 1],
    ...lamps.map(([at], i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, plot(at, 0, 0.18, 0.18), 5]),
    ...terraceLamps.map((at, i): NonNullable<PlacePlan['solids']>[number] => ['terrace-lamp-' + i, plot(at, 0, 0.16, 0.16), 5]),
    ['column', plot(inside(column.at, column.out + column.r), 0, 2 * column.r, 2 * column.r), 2.6],
    ['sign', plot(carSign, 0, 0.12, 0.12), 2.4],
    ...cars.map(({ at, yaw, scale }, i): NonNullable<PlacePlan['solids']>[number] => ['car-' + i, plot(at, yaw, 1.8, 4.4 * scale), 1.45]),
    ['stair', plot(school(17.3, 1.4), Math.atan2(-0.6008, 0.7994), 4.6, 1.1), 1.9],
  ],
}
export default plan
