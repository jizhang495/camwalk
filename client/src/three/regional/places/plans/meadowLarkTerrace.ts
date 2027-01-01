import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// w150907263 edge 2. Keep an approach to the green door between the
// two groups of planters, and the covered porch clear of the cycle stand.
export const yaw = Math.atan2(13.8, 3.6)
export const east = (u: number, v: number): Vec2 => [
  -473.2 + u * Math.cos(yaw) + v * Math.sin(yaw),
  3297.7 - u * Math.sin(yaw) + v * Math.cos(yaw),
]
export const tables = [
  [2.13, 1.28, 0.927],
  [4.051, 1.28, 0.914],
  [5.95, 1.657, 1.029],
  [10.28, 1.881, 1.096],
  [13.593, 1.845, 1.239],
].map(([u, v, r]) => ({ at: east(u, v), r }))
export const boxes = [
  [1.623, 2.456],
  [2.68, 2.512],
  [3.79, 2.604],
  [4.961, 2.673],
  [6.214, 2.738],
  [7.712, 2.857],
  [10.14, 3.067],
  [11.426, 3.176],
  [12.891, 3.27],
  [14.513, 3.337],
  [15.04, 1.383],
].map(([u, v]) => east(u, v))
export const cycles = east(14.762, -4.308)
export const treePot = east(10.008, 0.287)
export const gate = [east(-2.46, -0.029), east(-0.01, -0.029)]
type Solid = [string, Quad, number]
export default {
  bounds: [-482, 3274, -451, 3303],
  // EA 2022 first returns behind the bar. Last returns reach ground more
  // than 12 m below these crowns. Stems and overlapping spreads are estimates.
  trees: [
    [-497.7, 3299.1, 14.24, 10],
    [-489.8, 3302.3, 15.81, 8.5],
    [-484.85, 3304.5, 14.83, 9],
  ],
  walls: [['gate', gate, 0.13, 2.018]],
  solids: [
    ...tables.map(({ at }, i): Solid => ['table-' + i, plot(at, yaw, 1.625, 0.724), 0.884]),
    ...boxes.map((at, i): Solid => ['herbs-' + i, plot(at, yaw, 0.895, 0.725), 0.565]),
    ...[6.415, 11.89].map((x, i): Solid => ['bay-' + i, plot(east(x, 0.191), yaw, 2.246, 0.359), 2.27]),
    ...[-1, 1].map((s, i): Solid => ['porch-' + i, post(east(14.836, -10.479 + s * 0.801), 0.134), 2.19]),
    ['pot', plot(treePot, yaw, 0.425, 0.416), 0.623],
    ['cycles', plot(cycles, yaw + 0.032, 1.007, 1.891), 0.952],
  ],
} satisfies PlacePlan
