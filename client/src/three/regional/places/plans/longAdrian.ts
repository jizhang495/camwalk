import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// D06 B784-07, east from Adrian Way to the footway across Long Road.
// The playable edge follows this road axis. No change to that boundary.
const way = 'w52161483'
export const adrian = 'w1183791621'
export const first = Math.hypot(28.5, 3.7)
export const second = Math.hypot(38.1, 4.3)
export const wide = 4.54
export const yaw = Math.atan2(-13.9, 123.8)
export const at = frameAt([1572.4, 2791.8], yaw)
export const end = Math.hypot(13.9, 123.8)
// n10993139204. Keep the cycle slip w1392345970 beyond the stop line.
export const stop = Math.hypot(1692.24 - 1572.4, 2805.19 - 2791.8)
export const north = 4.703,
  south = 4.22
export const flare = 44.61
const kerb = (r: number, back: number): [number, number, number][] => [
  [0, 4, back],
  [flare, r, back],
  [stop, r, back],
  [end, 4, back],
]
export const signals = [at(stop - 0.72, -4.882), at(stop - 2.22, 7.17)]
export const lamps = [at(17.61, -8.54), at(57.93, -8.52), at(84.79, -8.63), at(111.42, 7.56), at(-26.64, -8.71)]
export const blue = at(5.4, 7.81)
export const entry = at(2.34, 7.44)
export const direction = at(64.09, -8.86)
export const legs = [at(64.09, -8.49), at(64.09, -9.23)]
export const pier = at(93.36, 8.2)
// Recessed hardwood gate between two swept wings. The service drive
// w222516965 is further east at s=98, beyond the brick pier.
export const frontage = [
  at(79.71, 8.2),
  at(83.07, 8.2),
  at(83.07, 10.64),
  at(87.25, 10.64),
  at(87.25, 8.2),
  at(91.24, 8.2),
  at(91.24, 9.93),
  at(93.36, 9.93),
  pier,
]
type Screen = { line: Vec2[]; depth: number; height: number; trim?: string }
// Leave gaps at No. 3 (w1562947910) and at the independently drawn drive of No. 1.
// The long clipped hedge on the north side changes to a taller loose belt before Hills Road.
export const screens: Screen[] = [
  {
    line: [at(-64.31, -9.93), at(-53.43, -9.63), at(-44.94, -9.68), at(-38.61, -9.85)],
    depth: 1.59,
    height: 3.08,
  },
  {
    line: [at(-31.23, -9.53), at(-24.48, -9.38), at(-17.18, -9.56)],
    depth: 1.26,
    height: 1.92,
    trim: '#435b2d',
  },
  { line: [at(-15.98, -9.43), at(-11.04, -9.47), at(-6.12, -9.46)], depth: 1.27, height: 2.42 },
  { line: [at(-42.37, 8.05), at(-54.43, 7.56), at(-64.76, 7.51)], depth: 1.45, height: 2.57 },
  { line: [at(-5.49, 8.43), at(-14.17, 8.61), at(-24.08, 8.22), at(-35.8, 8.22)], depth: 1.49, height: 2.28 },
  { line: [at(2.32, -9.72), at(11.38, -9.58), at(22.12, -9.61)], depth: 1.61, height: 2.69 },
  { line: [at(22.12, -9.61), at(31.89, -9.32), at(41.45, -9.18)], depth: 1.26, height: 1.95, trim: '#405b2d' },
  { line: [at(48.69, -9.34), at(60.73, -9.51), at(71.42, -9.31)], depth: 1.52, height: 1.79, trim: '#506c35' },
  { line: [at(71.42, -9.31), at(82.42, -9.63), at(94.78, -9.32)], depth: 1.85, height: 2.85 },
  {
    line: [at(94.78, -9.32), at(108.74, -9.46), at(115.55, -9.15), at(121.82, -9.19), at(123.9, -15.91)],
    depth: 1.78,
    height: 3.08,
  },
  { line: [at(31.65, 8.19), at(10.42, 8.57), at(6.97, 8.56)], depth: 1.48, height: 2.53 },
  { line: [at(58.17, 8.24), at(49.65, 8.64), at(31.65, 8.19)], depth: 1.47, height: 2.01, trim: '#4f6335' },
  { line: [at(79.84, 8.76), at(69.32, 8.69), at(58.17, 8.24)], depth: 1.55, height: 1.97, trim: '#3d592e' },
  { line: [at(94.83, 9.21), at(93.57, 9.41)], depth: 1.53, height: 2.15 },
  { line: [at(120.17, 8.97), at(113.68, 8.29), at(101.49, 8.48)], depth: 1.97, height: 2.78 },
]
export default {
  bounds: [1505, 2771, 1700, 2820],
  ways: [way, adrian],
  unraised: [way, adrian],
  kerbs: {
    [way]: { [-1]: kerb(north, 7.8), 1: kerb(south, 6.75) },
    [adrian]: {
      [-1]: [
        [0, 4, 7.8],
        [first, wide, 7.8],
        [first + second - 5, wide, 7.8],
        [first + second, 4, 7.8],
      ],
      1: [
        [0, 4, 6.75],
        [first + second, 4, 6.75],
      ],
    },
  },
  walls: [
    ...screens.map(({ line, depth, height }, i): NonNullable<PlacePlan['walls']>[number] => [
      'hedge-' + i,
      line,
      depth,
      height,
    ]),
    ['gate', frontage, 0.117, 1.95],
  ],
  solids: [
    ['board', post(blue, 0.092), 2.74],
    ['bollard', post(entry, 0.338), 1.041],
    ['brick', plot(pier, yaw, 0.46, 0.46), 1.86],
    ...signals.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['signal-' + i, post(p, 0.14), 4]),
    ...lamps.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, post(p, 0.16), 8.42]),
    ...legs.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['sign-' + i, post(p, 0.08), 3.62]),
  ],
  // EA 1m composite TL4555. Crowns estimated from the canopy and street views.
  trees: [
    [...at(-56.46, -14.23), 12.7, 10.23],
    [...at(-44.08, -15.68), 14.23, 12.06],
    [...at(-40.67, -12.45), 10.43, 8.65],
    [...at(-9.31, -13.24), 7.61, 6.23],
    [...at(-59.82, 11.63), 13.6, 9.43],
    [...at(-46.44, 10.58), 10.82, 7.38],
    [...at(-20.34, 10.13), 13.38, 11.48],
    [...at(-11.49, 10.31), 16.13, 13.41],
    [...at(7.53, -11.93), 8.96, 7.57],
    [...at(13.39, -12.44), 10.44, 8.39],
    [...at(18.18, -12.87), 8.65, 6.53],
    [...at(31.46, -10.8), 9.74, 6.92],
    [...at(46.42, -17.06), 11.19, 9.91],
    [...at(53.27, -19.71), 13.62, 11.25],
    [...at(61.88, -18.72), 10.1, 8.78],
    [...at(72.21, -19.56), 12.87, 9.08],
    [...at(53.58, -12.1), 8.2, 6.77],
    [...at(59.31, -11.18), 16.44, 11.34],
    [...at(67.19, -11.46), 11.49, 8.91],
    [...at(73.47, -13.75), 9.85, 7.37],
    [...at(82.2, -11.57), 7.16, 6.71],
    [...at(91.76, -11.62), 9.18, 6.51],
    [...at(104.27, -10.32), 9.68, 7.53],
    [...at(111.52, -12.89), 12.45, 7.96],
    [...at(116.61, -10.64), 9.71, 7.47],
    [...at(10.47, 11.93), 9.6, 8.37],
    [...at(27.53, 13.4), 10.42, 9.58],
    [...at(52.58, 11.13), 10.29, 9.91],
    [...at(61.94, 12.12), 8.81, 6.62],
    [...at(74.29, 12.76), 11.88, 8.56],
    [...at(80.23, 10.18), 15.76, 13.17],
    [...at(82.54, 9.26), 13.82, 9.64],
    [...at(87.81, 9.31), 15.53, 12.79],
    [...at(89.01, 11.47), 14.44, 9.94],
    [...at(94.31, 14.57), 14.26, 11.44],
    [...at(92.49, 10.54), 12.65, 8.21],
    [...at(103.1, 9.87), 10.82, 7.06],
    [...at(114.39, 10.32), 13.03, 9.44],
  ],
} satisfies PlacePlan
