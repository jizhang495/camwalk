import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'

// North-west from the junction of Harvey Road along w4235415. Keep
// the left pavement and both approaches to the flats on the right.
// Sebastian Ballard, 30 July 2008. https://www.geograph.org.uk/photo/971703
export const axis: Vec2[] = [
  [826.7, 571.5],
  [796.5, 522.1],
]
const on = wayFrame(axis)
export const at = (s: number, r: number) => on(s, r).at

export const corner = at(7.58, -4.46)
export const hinge = at(9.86, -4.45)
export const latch = at(11.21, -4.44)
export const wall = [at(8.04, -11.7), corner, hinge, latch, at(14.2, -4.42)]
export const returnWall = [at(17.5, -4.42), at(28.6, -4.42)]
export const privet = [at(8.89, -11.5), at(8.52, -5.42), at(11.83, -5.33)]
export const verge = [at(13.55, 4.11), at(9.32, 4.08), at(8.04, 4.51), at(8.1, 8.92)]
export const middle = [at(20.87, 4.12), at(17.12, 4.21)]
export const far = [at(28.36, 4.36), at(24.63, 4.08)]

export const nearStem = at(10.5, 4.35)
export const secondStem = at(17.15, 4.6)
export const sign = at(7.25, 3.66)
export const lamp = at(15.24, -2.75)
export const bin = at(29.48, 3.6)

// Occupancy and colours are illustrative. Keep the first car beyond the
// yellow lines and leave the break in the boundary clear.
const kerb: Edge = [
  [0, 2.5, 3.98],
  [58, 2.5, 3.98],
]
const vanAt = 11.9
export const cars = kerbCars(on, { [-1]: kerb, 1: kerb }, [
  [-1, vanAt, 4],
  [-1, 20.7, 6],
  [-1, 34.8, 1],
])
const vehicles = carSolids(cars)
// The light van uses the same running gear with a taller back and
// a projecting bumper. It ends 0.24 m beyond the painted lines.
const rear = vanAt - 2.2 * cars[0].scale
export const tail = at(rear, -1.45)
vehicles[0][1][0] = at(rear - 0.1, -2.355)
vehicles[0][1][3] = at(rear - 0.1, -0.545)
vehicles[0][2] = 1.75

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]

export default {
  bounds: [805, 540, 833, 572],
  walls: [
    ['corner', wall, 0.25, 0.86],
    ['rear', returnWall, 0.24, 1.38],
    ['privet', privet, 1.26, 3.16],
    ['verge', verge, 1.34, 1.26],
    ['middle', middle, 1.35, 1.41],
    ['far', far, 1.28, 1.31],
  ],
  solids: [
    ...vehicles,
    ['sign', square(sign, 0.055), 2.4],
    ['lamp', square(lamp, 0.085), 4.2],
    ['bin', square(bin, 0.3), 1.05],
  ],
  // EA last returns, 11 December 2019. The far west crowns reach 16.2
  // and 14.3 m. On the east side the winter grid misses most branches.
  // Estimate the two foreground stems and summer spreads from Ballard.
  trees: [
    [...nearStem, 11.2, 14.4],
    [...secondStem, 10.6, 14.9],
    [...at(36.55, 6.57), 5.7, 5.6],
    [800.12, 540.49, 16.2, 12.2],
    [797.26, 535.4, 14.3, 10.5],
  ],
} satisfies PlacePlan
