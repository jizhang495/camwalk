import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The two public level-crossing nodes are 6.1 m apart along w58739416.
// Use the two surveyed tangents so the footways remain clear of every post.
export const origin: Vec2 = [2689.1, -1886.5]
export const landings = [
  { station: -16, approach: -1, yaw: Math.atan2(25.3, 34.8) },
  { station: 10, approach: 1, yaw: Math.atan2(21.7, 34.9) },
]
export const lights = [
  // Tall floodlights repeated in the 2021 and 2024 photographs.
  { position: [2694.35, -1881.28] as Vec2, height: 12.4 },
  { position: [2676.49, -1869.92] as Vec2, height: 9.9 },
]
export const warning: Vec2 = [2728.94, -1905.38]
export const masts: Vec2[] = [
  [2694.4, -1895.52],
  [2685.5, -1896.55],
]

// Start on the far side of the existing footway. The first few metres of
// w1087774881 enclose the wired yard, perpendicular to the carriageway.
export const returnWire: Vec2[] = [
  [2693.36, -1883.47],
  [2694.76, -1881.21],
]

// Fit the northeast hedge to Sutton 7920747 while keeping a clear approach
// to the garage. The two crowns match the EA 1 m returns on TL4560.
// The current broadleaf height and the conifer form are estimates.
export const verge: Vec2[] = [
  [2697.31, -1897.63],
  [2706.39, -1903.39],
  [2715.91, -1909.48],
]

// The private screen follows the gap between the roadside corners of
// w1328231246 and w1328231245, behind the level crossing warning.
export const screen: Vec2[] = [
  [2718.9, -1897.07],
  [2728.98, -1903.46],
]
export const pole: Vec2 = [2731.86, -1906.64]

const walls: NonNullable<PlacePlan['walls']> = [
  ['return', returnWire, 0.07, 1.96],
  ['hedge', verge, 0.76, 1.65],
  ['screen', screen, 0.1, 1.89],
]
function post(name: string, [x, z]: Vec2, width: number, height: number) {
  walls.push([
    name,
    [
      [x - width / 2, z],
      [x + width / 2, z],
    ],
    width,
    height,
  ])
}
export const units = landings.flatMap(({ station, approach, yaw }) => {
  const at = frameAt(origin, yaw)
  return [-1, 1].map((side) => ({
    signal: at(station + approach * 1.1, side * 4.74),
    barrier: at(station, side * 4.94),
    face: yaw + (approach * Math.PI) / 2,
    inward: approach * side,
  }))
})
units.forEach(({ signal, barrier }, i) => {
  post('signal' + i, signal, 0.14, 3.94)
  post('barrier' + i, barrier, 0.42, 5.72)
})
post('warning', warning, 0.13, 3.9)
post('pole', pole, 0.228, 8.08)
lights.forEach(({ position, height }, i) => post('flood' + i, position, 0.18, height))
masts.forEach((p, i) => post('mast' + i, p, 0.2, 7.8))

// D08 B177-U1. The EA TL4560 ridge just beyond the crossing runs
// along Fen Road. Move the inferred garage 2 m back to clear the wider
// game pavement. Its closed door faces the gap beyond the hedge.
// https://www.geograph.org.uk/photo/7920747 (John Sutton, 11 November 2024)
export const garage = {
  at: frameAt(origin, landings[1].yaw)(29.35, -7.4),
  yaw: landings[1].yaw,
  length: 6.04,
  width: 4.14,
  ridge: 4.49,
}

export default {
  bounds: [2666, -1914, 2735, -1853],
  walls,
  solids: [['garage', plot(garage.at, garage.yaw, garage.length, garage.width), garage.ridge]],
  trees: [
    [2671.65, -1884.08, 13.15, 8.1, 'Cedrus'],
    [2706.16, -1906.41, 12.38, 9.26],
  ],
} satisfies PlacePlan
