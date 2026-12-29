import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres west along w3997893 from Grange Road, then north of its axis.
// The first leg runs from (-832.3, 305.9) to (-1000.6, 276.9).
export const drive = (s: number, r: number): Vec2 => [
  -832.3 - 0.985477 * s + 0.169809 * r,
  305.9 - 0.169809 * s - 0.985477 * r,
]

// N Chadwick, 20 May 2017, https://www.geograph.org.uk/photo/5525340.
// Estimate the two verges, inset gate and sign from the vanishing point
// and foot of the wall. Limit the timber fence to the part before King's
// Stephen Taylor Building w1302851209, built after the photograph.
export const wall = -3.48
export const leaf = wall - 0.22
export const notice = 11.76
export const near = [drive(7.7, wall), drive(27.6, wall)]
export const far = [drive(30.6, wall), drive(71.5, wall)]
export const fence = [drive(8.1, 5.52), drive(42.6, 5.15)]

export default {
  bounds: [-905, 287, -838, 314],
  walls: [
    ['south', near, 0.26, 2.2],
    ['gate', [near[1], drive(27.8, leaf), drive(30.4, leaf), far[0]], 0.2, 2.04],
    ['garden', far, 0.26, 2.2],
    ['boards', fence, 0.1, 1.58],
    ['notice', [drive(notice, 3.32), drive(notice, 4.5)], 0.06, 0.96],
  ],
  // EA 1 m last returns, TL4055, 11 December 2019. Sparse winter
  // returns up to 13.1 and 12.6 m above the first two north stems.
  // Trunk positions and summer spread estimated from the 2017 view.
  // Keep the service road and the gap to the new residence clear.
  trees: [
    [...drive(24.7, 4.32), 13.1, 16.3],
    [...drive(35.1, 3.64), 12.6, 11.5],
    [...drive(50, 3.1), 10, 8.7],
    [...drive(39.6, -7.5), 16.8, 16.8],
    [...drive(48.3, -8.46), 18.5, 17.5],
    [...drive(63.4, -7.5), 11.8, 11.4],
    [...drive(77.5, -6.7), 8.5, 9],
    [...drive(88.7, -5.6), 15.7, 11.8],
    [...drive(98.1, 3.1), 13.9, 11],
  ],
} satisfies PlacePlan
