import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Metres along the park end of w70091624 and back towards Stanley Avenue.
export const yaw = Math.atan2(16.49, 20.28)
const frame = frameAt([284.525, -3309.02], yaw)
export const at = (u: number, t: number) => frame(u, -t)
export const pergola: Vec2[] = [
  [-8.49, 10.86],
  [-8.49, 6.93],
  [-8.49, 3.09],
  [-8.49, -1.21],
  [-2.43, -1.21],
  [2.34, -1.21],
]

// Inner edge of the green w206275204. Fit the near corner and two open
// gateways to https://www.geograph.org.uk/photo/7578171 and the council's
// September 2026 park photo. Equipment positions are estimates from both.
export const park = [
  at(-13.498, -25.461),
  at(-9.084, -6.764),
  at(-18.147, -6.691),
  at(-30.86, -4.34),
  at(-33.57, -13.82),
  at(-31.62, -24.47),
  at(-22.473, -24.586),
]
export const seats = [at(-1.11, -4.24), at(5.54, -4.15)]
export const table = at(-9.933, 5.258)
export const lamp = at(2.76, -4.21)
export const bin = at(-3.19, -4.29)
export const climbing = at(-15.52, -22.01)
export const rope = at(-22.64, -19.93)
export const slide = at(-26.28, -10.04)
export const spinner = at(-13.28, -16.81)
export const roundabout = at(-19.36, -14.73)
export const rocker = at(-13.11, -8.31)
export const beam = at(-16.1, -10.15)
export const spring = at(-21.47, -8.77)
// Centre the opening on the short paved spur w206275199. Fold the
// yellow leaf against the rail, leaving the full footway clear.
const southGate = at(-21.73, -24.66)
const hinge = at(-19.33, -24.89)
const westGate = at(-31.46, -6.44)
export default {
  bounds: [256, -3326, 296, -3269],
  walls: [
    ['green', [hinge, park[0], park[1], park[2], park[3]], 0.078, 1.06],
    ['south', [westGate, park[4], park[5], park[6], southGate], 0.078, 1.06],
    ['short-gate', [hinge, at(-17.72, -25.25)], 0.072, 1.06],
    ['wide-gate', [park[3], at(-28.77, -4.925)], 0.072, 1.06],
  ],
  solids: [
    ...pergola.map(([x, t], i): [string, ReturnType<typeof plot>, number] => [
      'pergola-' + i,
      plot(at(x, t), yaw, 0.146, 0.146),
      2.96,
    ]),
    ...seats.map((p, i): [string, ReturnType<typeof plot>, number] => [
      'seat-' + i,
      plot(p, yaw, 2.42, 0.51),
      0.83,
    ]),
    ['canopy', plot(at(-8.48, 19.87), yaw, 0.102, 0.102), 2.98],
    ['canopy-end', plot(at(-8.48, 11.386), yaw, 0.102, 0.102), 2.98],
    ['planter', plot(at(-7.2, 0.72), yaw, 0.6, 1.035), 0.77],
    ['trough', plot(at(-7.21, 12.21), yaw, 0.62, 1.68), 0.47],
    ['notice', plot(at(-7.072, 6.95), yaw, 0.44, 1.3), 1.49],
    ['lamp', plot(lamp, yaw, 0.19, 0.19), 5.98],
    ['bin', plot(bin, yaw, 0.46, 0.47), 0.72],
    ['table', plot(table, yaw, 1.53, 2.74), 0.76],
    ['climb', plot(at(-15.52, -21.692), yaw, 1.63, 1.208), 2.98],
    ['ladder', plot(at(-16.141, -20.192), yaw + 0.053, 0.348, 3.73), 2.54],
    ['trapeze', plot(at(-17.51, -21.78), yaw, 0.662, 0.721), 2.88],
    ['ropes', plot(rope, yaw, 2.04, 1.69), 2.96],
    ['tread', plot(at(-20.886, -19.857), yaw, 1.74, 0.542), 1.97],
    ['net', plot(at(-22.938, -16.709), yaw, 0.616, 5.12), 2.2],
    ['slide', plot(slide, yaw, 2.44, 2.2), 2.71],
    ['ramp', plot(at(-26.786, -12.139), yaw, 1.04, 2.214), 1.2],
    ['spinner', plot(spinner, yaw, 0.62, 0.62), 1.89],
    ['roundabout', plot(roundabout, yaw, 2.13, 2.13), 0.48],
    ['rocker', plot(rocker, yaw, 2.17, 0.59), 0.73],
    ['beam', plot(beam, yaw, 2.76, 0.52), 1.61],
    ['spring', plot(spring, yaw, 0.93, 0.42), 0.63],
  ],
  trees: [
    [...at(-27.88, -3.946), 5.02, 4.23],
    [...at(-34.33, -4.927), 5.7, 4.44],
    [...at(-33.79, -18.41), 6.78, 5.29],
    [...at(-26.706, -25.82), 7.6, 6.58],
    [...at(-17.43, -24.64), 6.14, 5.42],
    [...at(5.751, -8.613), 6.826, 4.689],
  ],
} satisfies PlacePlan
