import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'

// D06 B784-07, Luard Road from the Luard Close filter towards Hills Road.
// Run east along the three stretches of w840595006. The last linked
// garden at the filter also faces w3291925. Positive depth is north,
// into the gardens. Leave both footways and the cycle link clear.
function north(origin: Vec2, yaw: number): Frame {
  const frame = frameAt(origin, yaw)
  return (u, depth) => frame(u, -depth)
}
export const west = north([1242, 2274.8], Math.atan2(4.3, 33.7))
export const bend = north([1275.7, 2270.5], Math.atan2(5.5, 25.2))
export const east = north([1300.9, 2265], Math.atan2(49.1, 114.8))

// Estimate the heights, divisions and gate widths from the street
// photographs, with breaks at each modelled front or garage door.
// https://www.j-architecture.com/_files/ugd/c3d746_354687f41cf44bfa97c18ea29f664774.pdf#page=9
export const walls: NonNullable<PlacePlan['walls']> = [
  // The pair of linked garages at 15 and 17 shares a wide opening.
  ['privet-0', [west(-21.16, 6.12), west(-16.74, 6.12)], 0.54, 0.88],
  ['privet-1', [west(-14.38, 6.12), west(-9.27, 6.12), west(-9.27, 19.1)], 0.54, 1.04],
  ['privet-2', [west(-9.25, 6.12), west(-3.16, 6.12)], 0.54, 1.28],
  ['privet-3', [west(-0.83, 6.12), west(2.8, 6.12)], 0.54, 1.18],
  ['privet-4', [west(9.74, 6.12), west(13.16, 6.12)], 0.54, 1.19],
  ['privet-5', [west(16.17, 6.12), west(22.7, 6.12), west(22.7, 16.2)], 0.54, 1.28],
  ['privet-6', [bend(-2.14, 6.39), bend(6.13, 6.39)], 0.54, 0.84],
  ['privet-7', [bend(10.37, 6.39), bend(17.36, 6.39), bend(17.36, 18.11)], 0.54, 1.22],
  // The red timbered house and the dormer roof beyond.
  ['privet-8', [east(-1.5, 6.52), east(4.84, 6.52)], 0.54, 0.86],
  ['privet-9', [east(8.27, 6.52), east(15.95, 6.52), east(15.95, 20.8)], 0.54, 1.35],
  ['privet-10', [east(15.94, 6.52), east(28.36, 6.52)], 0.54, 0.71],
  ['privet-11', [east(32.43, 6.52), east(41.86, 6.52), east(41.86, 16.8)], 0.54, 0.88],
  // No. 5 has a broad frontage and a lower wing at the east end.
  ['privet-12', [east(41.86, 6.52), east(54.66, 6.52)], 0.54, 1.32],
  ['privet-13', [east(58.92, 6.52), east(67.47, 6.52)], 0.54, 1.09],
  ['privet-14', [east(74.1, 6.52), east(77.72, 6.52), east(77.72, 14.7)], 0.54, 1.27],
  ['privet-15', [east(80.04, 6.08), east(87.22, 6.08)], 0.54, 0.81],
  ['privet-16', [east(91.45, 6.08), east(94.16, 6.08), east(94.16, 15.27)], 0.54, 1.08],
  ['privet-17', [east(94.18, 6.08), east(101.7, 6.08)], 0.54, 1.34],
  ['privet-18', [east(105.46, 6.08), east(110.52, 6.08)], 0.54, 0.92],
]

export default {
  bounds: [1214, 2208, 1401, 2276],
  walls,
  // EA 2022 composite, TL4555. Estimate stems inside the crowns and
  // allow for the small disagreement with the mapped building fronts.
  trees: [
    [...west(-5.15, 8.2), 9.51, 5.7],
    [...bend(1.26, 8.31), 5.48, 3.4],
    [...bend(12.13, 9.24), 7.91, 4.91],
    [...east(11.86, 9.75), 7.86, 4.88],
    [...east(40.14, 9.48), 6.23, 3.64],
    [...east(48.64, 11.85), 6.34, 4.79],
    [...east(95.74, 8.8), 7.03, 4.26],
  ],
} satisfies PlacePlan
