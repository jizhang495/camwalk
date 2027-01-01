import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// U follows the Huntingdon Road façade of w695857783, V runs back
// towards the court. See w860503966.ts for the buildings. Keep the
// service road and footways clear of every planter, post and rail.
export const yaw = Math.atan2(35.2, 23)
const frame = frameAt([-474.4, -1032.6], yaw)
export const halls = (u: number, v: number) => frame(u, -v)
const f = halls

// The arrival corner in the September 2019 photograph. Keep the
// actual rise of the ground under the handrails and leave the paths
// between them continuous, even where the picture shows a few steps.
export const board = [f(-3.34, 0.996), f(-1.93, -0.967)]
export const ramp = [f(-1.9, -0.14), f(-1.9, 10.96), f(-2.91, 13.16)]
export const streetEdge = [f(7.95, -1.54), f(8.12, -2.48), f(18.42, -2.52)]
export const handrails = [
  [f(-3.77, 0.97), f(-3.77, 11.77)],
  [f(-5.57, 10.13), f(-5.57, 12.51)],
  [f(0.16, -1.66), f(4.68, -1.66)],
]
const benchEnds = [15.6, 19.9, 24.2]
export const seats = benchEnds.flatMap((v) => [
  [f(-5.83, v - 1), f(-2.53, v - 1)],
  [f(-2.53, v + 0.81), f(-5.83, v + 0.81)],
])
// Opposite the six courtyard bays of G. Clear openings at the glazed
// doors line up with the breaks in the second hedge, by the seating.
const hedgePairs = [
  [f(9.33, 17.92), f(9.33, 21.01)],
  [f(9.33, 23.56), f(9.33, 26.61)],
  [f(9.33, 29.17), f(9.33, 31.85)],
  [f(11.02, 17.92), f(11.02, 21.01)],
  [f(11.02, 23.56), f(11.02, 26.61)],
  [f(11.02, 29.17), f(11.02, 31.85)],
]
const crossBeds = [
  [f(11.12, 13.74), f(14.34, 13.74)],
  [f(17.25, 13.74), f(20.34, 13.74)],
  [f(23.37, 13.74), f(26.51, 13.74)],
  [f(11.12, 15.41), f(14.34, 15.41)],
  [f(17.25, 15.41), f(20.34, 15.41)],
  [f(23.37, 15.41), f(26.51, 15.41)],
]
export const lamps = [f(12.14, 31.78), f(13.28, 16.42)]
export const sapling = f(15.44, 22.06)
export const tables = [f(10.27, 23.19), f(20.9, 14.51)]
export const clipped = [...hedgePairs, ...crossBeds]
export const hedgeHeight = (i: number) => (i % 6 < 3 ? 1.23 : 0.628)
export const hedgeDepth = (i: number) => (i % 6 < 3 ? 0.628 : 0.847)
const walls: NonNullable<PlacePlan['walls']> = [
  ['hall-board', board, 0.086, 2.12],
  ['railings', ramp, 0.242, 1.16],
  ['street-railings', streetEdge, 0.234, 1.502],
]
handrails.forEach((line, i) => walls.push(['handrail-' + i, line, 0.062, 0.915]))
seats.forEach((line, i) => walls.push(['seat-' + i, line, 0.467, 0.472]))
clipped.forEach((line, i) => walls.push(['privet-' + i, line, hedgeDepth(i), hedgeHeight(i)]))
const solids: NonNullable<PlacePlan['solids']> = []
lamps.forEach((p, i) => solids.push(['court-lamp-' + i, plot(p, yaw, 0.135, 0.135), 4.863]))
tables.forEach((p, i) => solids.push(['table-' + i, plot(p, yaw, 0.883, 0.883), 0.612]))

export default {
  bounds: [-522, -1099, -443, -1004],
  walls,
  solids,
  trees: [[...sapling, 5.66, 3.48]],
} satisfies PlacePlan
