import type { Vec2 } from '../../geo'
import { fronts, frame } from './orchardPlan'
import type { Corners } from './laidStreet'

// Party lines, bays and railed fronts of 17 to 31 Orchard Street, for the painter and the
// route planner. Metres run from the left end of each mapped front as seen from the street:
// edge 4 from Clarendon Street to the bend, edge 5 from there to the west. The party lines
// stand where the ridge steps in the 2022 height survey. The council appraisal of 2014
// gives the order of the houses.
export type Side = 4 | 5
export const party = {
  4: [0, 7.3, 11.7, 16.1, 20.3, 24.5, 28.6, 33.2, 38, 42.62],
  5: [0, 4.6, 8.9, 13, 16.6, 22, 27.5],
} as const
/** Bays: their middle, half their width, how far they reach out and how far the sides are cut. */
export type Bay = { side: Side; at: number; half: number; out: number; cut: number }
export const bays = {
  n21: { side: 4, at: 23.15, half: 1.02, out: 0.62, cut: 0.42 },
  n23: { side: 4, at: 31.7, half: 1.15, out: 0.72, cut: 0.48 },
  n24: { side: 4, at: 36.45, half: 1.12, out: 0.68, cut: 0.46 },
  n27: { side: 5, at: 7.3, half: 1.05, out: 0.45, cut: 0.45 },
} satisfies Record<string, Bay>
/** Railed or walled fronts, how far they reach out, and the way to the door between them. */
export type Front = {
  side: Side
  l: number
  r: number
  out: number
  high: number
  kind: 'spear' | 'wall' | 'green'
}
export const railed: Front[] = [
  { side: 4, l: 21.95, r: 24.4, out: 0.92, high: 1.05, kind: 'spear' },
  { side: 4, l: 30.35, r: 33.1, out: 0.98, high: 1.05, kind: 'spear' },
  { side: 4, l: 35.15, r: 37.9, out: 0.95, high: 1.08, kind: 'green' },
  { side: 4, l: 38.1, r: 40.2, out: 0.85, high: 0.45, kind: 'wall' },
  { side: 5, l: 0.6, r: 2.5, out: 1.05, high: 0.45, kind: 'wall' },
  { side: 5, l: 6.15, r: 8.75, out: 1.15, high: 0.95, kind: 'spear' },
  { side: 5, l: 10.45, r: 12.9, out: 1.2, high: 0.5, kind: 'wall' },
  { side: 5, l: 14.5, r: 16.5, out: 1.2, high: 0.5, kind: 'wall' },
  { side: 5, l: 16.7, r: 19.95, out: 1.25, high: 1.05, kind: 'spear' },
  { side: 5, l: 21.25, r: 25.45, out: 1.25, high: 1.05, kind: 'spear' },
]
/** Steps up to raised doors: the middle, half the width, the top above the pavement and the reach. */
export const steps = [
  { side: 5, at: 20.6, half: 0.62, top: 0.62, out: 1.2 },
  { side: 5, at: 26.1, half: 0.62, top: 0.62, out: 1.2 },
  { side: 4, at: 29.55, half: 0.6, top: 0.5, out: 0.95 },
] as const
const quad = (side: Side, l: number, r: number, out: number): Corners => {
  const at = frame(fronts, side)
  return [at(l, -0.05), at(r, -0.05), at(r, out), at(l, out)] as [Vec2, Vec2, Vec2, Vec2]
}
export const rowSolids: [string, Corners, number][] = [
  ...railed.map(({ side, l, r, out, high }, i): [string, Corners, number] => [
    'front-' + i,
    quad(side, l, r, out + 0.03),
    Math.max(high, 0.5),
  ]),
  ...steps.map(({ side, at, half, top, out }, i): [string, Corners, number] => [
    'steps-' + i,
    quad(side, at - half, at + half, out),
    top,
  ]),
]
