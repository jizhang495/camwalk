// Cycles, bins and bollards along the loop road of St Matthew's Gardens. Figures only, because the
// route planner loads this file. places/matthewsLoop.ts draws them.
//
// Seen in photographs:
// - cycles at the railings and bins of 103 to 109: https://www.rightmove.co.uk/properties/150469961 (October 2024)
// - the same before 68 to 80: https://www.rightmove.co.uk/properties/159955655 (June 2025)
// - bollards and cycles before 1 to 25: https://www.rightmove.co.uk/properties/174888791 (April 2026)
// - bollards before 113 to 127: https://www.rightmove.co.uk/properties/157035671 (January 2025)
// - bins before 153: https://www.geograph.org.uk/photo/8287672 (3 April 2026)
// - bollards in the passage: https://www.geograph.org.uk/photo/8287946 (3 April 2026)
// - yellow lines on the side of the houses: https://www.geograph.org.uk/photo/7354497 (2 December 2022) and
//   https://www.geograph.org.uk/photo/8287697 (3 April 2026)
// Cycles and bins move from day to day. Each one here stands as those in the pictures do.
import type { Vec2 } from '../../../../geo'
import type { Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'

/** Parallel to the railings, on their outer side. */
export const cycles: Thing[] = [
  { at: [1703.15, -352.47], yaw: -1.24, kind: 1 },
  { at: [1706.45, -342.97], yaw: 1.9, kind: 2 },
  { at: [1708.05, -338.27], yaw: 1.9, kind: 4 },
  { at: [1696.57, -371.35], yaw: -1.22, kind: 3 },
  { at: [1620.18, -346.57], yaw: 1.9, kind: 5 },
  { at: [1623.38, -337.07], yaw: 5.04, kind: 0 },
  { at: [1728.28, -280.17], yaw: 1.89, kind: 2 },
  { at: [1720.08, -303.86], yaw: -1.24, kind: 3 },
  { at: [1726.18, -258.03], yaw: 5.04, kind: 6 },
  { at: [1683.21, -381.92], yaw: 1.91, kind: 1 },
  { at: [1684.91, -377.1], yaw: 5.04, kind: 4 },
]
/** Beside the store doors, between the railings of two houses. */
export const bins: Thing[] = [
  { at: [1705.12, -349.08], yaw: -1.24, kind: 1 },
  { at: [1706.78, -344.4], yaw: -1.23, kind: 0 },
  { at: [1700.19, -363.28], yaw: -1.25, kind: 2 },
  { at: [1683.76, -378.04], yaw: 1.91, kind: 1 },
  { at: [1685.41, -373.22], yaw: 1.9, kind: 2 },
  { at: [1629.06, -381.76], yaw: 0.45, kind: 0 },
  { at: [1633.64, -384.04], yaw: 0.46, kind: 1 },
  { at: [1664.45, -398.9], yaw: 0.47, kind: 2 },
  { at: [1727.62, -283.99], yaw: -1.25, kind: 1 },
  { at: [1732.49, -269.88], yaw: -1.24, kind: 2 },
  // Before 153, and at the corner by 163
  { at: [1736.15, -259.5], yaw: -1.24, kind: 1 },
  { at: [1735.94, -260.12], yaw: -1.26, kind: 1 },
  { at: [1735.73, -260.74], yaw: -1.22, kind: 0 },
  { at: [1739.6, -236.3], yaw: -2.8, kind: 1 },
  { at: [1722.72, -298.19], yaw: -1.25, kind: 0 },
  { at: [1619.91, -345.29], yaw: 1.9, kind: 0 },
  { at: [1722.58, -266.22], yaw: 1.9, kind: 1 },
  { at: [1665.41, -246.64], yaw: -1.22, kind: 2 },
  { at: [1686.36, -216.36], yaw: -2.8, kind: 0 },
  { at: [1718.7, -227.52], yaw: -2.8, kind: 1 },
]
export const bollards: Vec2[] = [
  [1712.79, -320.93],
  [1710.36, -327.91],
  [1625.99, -333.67],
  [1628.47, -326.59],
  [1630.95, -319.52],
  [1630.66, -298.82],
  [1632.82, -292.69],
  [1740.03, -240.89],
  [1739.01, -239.06],
  [1753.23, -233.56],
  [1752.21, -231.72],
]

type Quad = [Vec2, Vec2, Vec2, Vec2]
const box = ({ at: [x, z], yaw }: Thing, long: number, deep: number): Quad => {
  const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  const at = (u: number, v: number): Vec2 => [x + u * c + v * s, z - u * s + v * c]
  return [at(-long, -deep), at(long, -deep), at(long, deep), at(-long, deep)]
}
export default {
  bounds: [1604.5, -401.5, 1756, -215],
  solids: [
    ...cycles.map((thing, i): [string, Quad, number] => ['cycle-' + i, box(thing, 0.8, 0.13), 0.95]),
    ...bins.map((thing, i): [string, Quad, number] => ['bin-' + i, box(thing, 0.27, 0.32), 1.05]),
    ...bollards.map((at, i): [string, Quad, number] => [
      'bollard-' + i,
      box({ at, yaw: 0, kind: 0 }, 0.1, 0.1),
      1,
    ]),
  ],
} satisfies PlacePlan
