import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Lodge Cottage, no. 11 on Trinity Hall's 2025 visitor map. Metres from
// the left end of the Huntingdon Road front of w103374553, then outwards.
// https://www.trinhall.cam.ac.uk/wp-content/uploads/2025/07/WychfieldVisitor2025-v1_Optimized.pdf
const u = 0.7835,
  v = 0.6214
export const yaw = Math.atan2(v, -u)
export const at = (x: number, out: number): Vec2 => [-855 - x * u + out * v, -1424.4 - x * v - out * u]
export const wall = [at(-0.23, 3.2), at(11.57, 3.2)]
export const flowers = [at(1.22, 3.61), at(4.31, 3.75), at(7.24, 3.69), at(11.26, 3.59)]
// The path w5236442 runs at x=-1.3, and the Huntingdon Road drive at
// about x=20. Retain both openings and the existing access restrictions.
export const east = [at(-3.5, 2.46), at(-8.8, 2.2), at(-14.1, 1.84)]
export const west = [at(14.19, 2.17), at(16.54, 2.04), at(17.56, 1.1)]

export default {
  homes: ['w103374553'],
  bounds: [-871, -1439, -840, -1414],
  walls: [
    ['garden', wall, 0.26, 1.29],
    ['flowers', flowers, 0.75, 1.08],
    ['east', east, 1.42, 1.81],
    ['west', west, 1.28, 1.67],
  ],
  // The 1 m EA last returns in TL4055 show dense crowns along Huntingdon
  // Road, especially between the footway entrance and Walter Christie
  // House. Heights, spacing and species are estimates.
  trees: [
    [...at(-3.62, 0.27), 9.12, 9.88, 'Taxus'],
    [...at(-10.46, 1.05), 11.76, 10.2],
    [...at(-15.23, -3.05), 8.4, 7.22, 'Quercus ilex'],
    [...at(-21.59, -0.62), 10.78, 9.7],
    [...at(-32.44, 1.17), 12.41, 10.46],
    [...at(12.38, -5.72), 7.96, 7.31, 'Quercus ilex'],
    [...at(14.83, 1.6), 12.4, 9.76],
  ],
} satisfies PlacePlan
