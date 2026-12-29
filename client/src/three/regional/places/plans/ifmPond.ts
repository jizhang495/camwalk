import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, plot, type Quad } from '../../yardPlan'

// The north bank of w336051827 and south elevation of r2192008, west to east.
// Keep the boards on the landward side of the water's edge.
export const bank: Vec2[] = [
  [-2088.4, -561.8],
  [-2081.5, -559.4],
  [-2073, -555.8],
  [-2057.6, -556.9],
]
const front: Vec2[] = [
  [-2092.8, -580.1],
  [-2040.5, -573.7],
]
export const lawn = (s: number, out: number) => offset(front, s, out)
// The landing faces across the bend and touches the bank at its corner.
const edge: Vec2[] = [bank[3], [-2051.6, -554]]
export const boards = (s: number, back: number) => offset(edge, s - 2, -back - 0.05)
export const deckYaw = Math.atan2(-2.9, 6)
export const benches = [2.4, 5.6].map((s) => boards(s, 1.8))
export const tables = [41.1, 46.1, 48.8].map((s) => lawn(s, 3.5))
export const tableYaw = Math.atan2(-6.4, 52.3)
export const saplings = [21.75, 24.25].map((s) => lawn(s, 3.7))

export default {
  bounds: [-2094, -581, -2039, -538],
  solids: [
    ...benches.map((p, i): [string, Quad, number] => ['bench-' + i, plot(p, deckYaw, 1.88, 0.46), 0.45]),
    ...tables.map((p, i): [string, Quad, number] => ['table-' + i, plot(p, tableYaw, 1.7, 1.5), 0.76]),
    ...saplings.map((p, i): [string, Quad, number] => ['tree-' + i, plot(p, 0, 0.18, 0.18), 3]),
  ],
} satisfies PlacePlan
