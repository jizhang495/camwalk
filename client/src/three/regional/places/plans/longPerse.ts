import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, post } from '../../yardPlan'

// D06 B784-07. Signed distances from the single crossing at n7592091615,
// following the bend in the carriageway. Negative offsets are north.
export const school = 'w24270501',
  villas = 'w52161482'
export const road: Vec2[] = [
  [1232.2, 2750.6],
  [1376.3, 2766.8],
  [1420.4, 2773.2],
  [1505.8, 2783.8],
]
export const first = Math.hypot(144.1, 16.2),
  second = Math.hypot(44.1, 6.4),
  third = Math.hypot(85.4, 10.6)
export const cross = first + 9.84
export const yaw = Math.atan2(-6.4, 44.1)
export const at = (s: number, r: number) => offset(road, cross + s, r)
export const heads = [at(-2.28, -6.43), at(2.48, 5.71)]
export const lamps = [
  at(-127.76, -8.249),
  at(-71.09, -8.11),
  at(-9.54, -8.08),
  at(16.12, -7.84),
  at(54.67, -7.89),
  at(99.65, -8.19),
]
export const cabinet = at(-6.87, -8.67)
// The villa plans already supply hedges on the two sides of the drive
// and the return beside the easternmost garden. Do not close the openings.
export const gardens = [
  [at(-43.32, -9.24), at(-35.71, -9.28), at(-25.93, -9.34)],
  [at(3.18, -9.05), at(9.67, -9.263), at(17.24, -9.29), at(22.03, -9.41)],
  [at(39.47, -9.16), at(48.73, -9.21), at(58.27, -9.64)],
  [at(75.16, -9.37), at(81.69, -9.73), at(90.48, -9.28)],
  [at(97.91, -9.68), at(106.43, -9.57), at(114.84, -9.52)],
]
// Retain a broad opening at the sports centre service road w1320050428.
export const belts = [
  [at(-152.37, -10.47), at(-135.32, -10.06), at(-121.57, -10.45), at(-98.9, -10.36)],
  [at(-98.9, -10.36), at(-80.16, -10.54), at(-66.19, -10.71), at(-54.32, -10.43)],
  [at(116.77, 7.97), at(106.61, 8.23), at(91.76, 8.34), at(79.55, 8.73)],
  [at(79.55, 8.73), at(60.94, 8.81), at(48.57, 8.61), at(35.91, 8.83)],
  [at(35.91, 8.83), at(27.1, 8.87), at(13.77, 8.57), at(4.09, 8.63)],
]
export const fence = [
  [at(-22.61, 7.66), at(-13.32, 7.76)],
  [at(-6.82, 7.83), at(-1.19, 7.74), at(3.42, 7.61)],
]
const kerbs = (d: number): Record<-1 | 1, [number, number, number][]> => ({
  [-1]: [
    [0, 4, 7.74],
    [d, 4, 7.74],
  ],
  1: [
    [0, 4, 6.83],
    [d, 4, 6.83],
  ],
})
type Wall = NonNullable<PlacePlan['walls']>[number]
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [1234, 2738, 1504, 2794],
  ways: [school, villas],
  unraised: [school, villas],
  kerbs: { [school]: kerbs(first), [villas]: kerbs(second + third) },
  walls: [
    ...gardens.map((line, i): Wall => ['garden-' + i, line, 1.43, i === 2 ? 2.23 : 1.83]),
    ...belts.map((line, i): Wall => ['belt-' + i, line, 1.86, i < 2 ? 2.21 : 2.46]),
    ...fence.map((line, i): Wall => ['fence-' + i, line, 0.124, 1.31]),
  ],
  solids: [
    ...heads.map((p, i): Solid => ['head-' + i, post(p, 0.14), 3.97]),
    ...lamps.map((p, i): Solid => ['lamp-' + i, post(p, 0.174), 8.42]),
    ['box', post(cabinet, 0.64), 0.92],
  ],
  // The screen by the former playing field pre-dates the sports centre.
  // EA 1m composite TL4555 is evidence for the larger trees only.
  trees: [
    [...at(-149.37, -12.91), 9.7, 7.71],
    [...at(-142.11, -11.76), 10.43, 7.56],
    [...at(-131.87, -11.84), 8.37, 6.12],
    [...at(-125.31, -11.75), 11.87, 7.72],
    [...at(-115.46, -11.23), 8.11, 6.83],
    [...at(-96.18, -11.73), 9.29, 7.34],
    [...at(-87.41, -11.16), 8.03, 6.12],
    [...at(-75.41, -12.03), 9.62, 7.41],
    [...at(-66.76, -11.47), 9.87, 7.74],
    [...at(-61.71, -12.09), 9.43, 7.82],
    [...at(-41.76, -12.75), 9.39, 6.77],
    [...at(-28.53, -11.19), 6.34, 5.16],
    [...at(-7.75, -10.51), 10.3, 7.36],
    [...at(0.74, -11.47), 14.72, 10.39],
    [...at(8.79, -10.91), 8.7, 6.3],
    [...at(19.81, -12.21), 11.26, 8.22],
    [...at(42.74, -12.92), 9.74, 8.13],
    [...at(54.18, -11.65), 11.91, 8.45],
    [...at(91.89, -15.42), 15.19, 11.76],
    [...at(103.72, -12.23), 10.78, 8.45],
    [...at(113.58, -12.27), 9.54, 7.29],
    [...at(-121.41, 13.35), 9.18, 7.33],
    [...at(-90.29, 10.94), 9.11, 7.85],
    [...at(-51.71, 9.17), 12.49, 9.64],
    [...at(-36.72, 9.68), 14.47, 10.61],
    [...at(-23.75, 12.48), 15.31, 11.81],
    [...at(-18.53, 12.78), 16.11, 12.76],
    [...at(-14.74, 10.52), 12.43, 9.87],
    [...at(-6.27, 10.73), 12.78, 11.16],
    [...at(10.17, 10.44), 9.35, 7.61],
    [...at(19.52, 9.64), 9.29, 7.28],
    [...at(33.12, 10.32), 12.31, 9.17],
    [...at(73.64, 10.25), 10.72, 8.74],
    [...at(81.89, 10.41), 13.47, 10.53],
    [...at(92.62, 9.88), 14.33, 11.27],
    [...at(104.18, 9.94), 11.29, 8.11],
    [...at(112.47, 10.33), 9.37, 7.74],
  ],
} satisfies PlacePlan
