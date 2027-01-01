import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, plot, type Quad, type Yard } from '../../yardPlan'

// w3752659, Abbey Leisure Complex. Local X follows the cladding from its
// west corner. Positive Z points out towards Pool Way across w126619755.
// https://www.geograph.org.uk/photo/8390484
// https://www.geograph.org.uk/photo/8251721
export const yaw = Math.atan2(14, 15.8)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (x: number, z: number): Vec2 => [2552.2 + c * x + s * z, -564 - s * x + c * z]

export const axis = 8.505
export const mastX = [axis - 1.85, axis + 1.85]
export const mastZ = 3.156
export const stair = -1.7
export const racks = [-10.18, -5.35]
export const hoops = [12.16, 13.33, 14.5, 15.67, 16.84, 18.01, 19.18, 20.35]
export const bins = [21.43, 22.8]
export const lamp = at(1.696, 18.958)
export const bollards = [at(1.23, 18.21), at(3.23, 18.26), at(2.82, 19.8), at(11.45, 17.25)]

// Keep clear of the three mapped parking aisles including the diagonal
// west of the island (w126619780). Park along the lines in the August view.
const cars = [
  parked(at(3.79, 7.58), at(6, 7.58), 4, 1.02),
  parked(at(-6.91, 8.74), at(-4, 8.74), 2),
  parked(at(18.47, 15.09), at(21, 15.09), 3, 0.98),
]

// Canopy positions and spreads estimated from the EA 1 m composite and
// the two 2026 views. Keep trunks inside the brook banks, off the aisles.
const trees: NonNullable<PlacePlan['trees']> = [
  [...at(-12.49, -1.2), 12.36, 11.46],
  [...at(-11.51, 6.06), 10.9, 8.41],
  [...at(-7.62, 14.81), 11.72, 7.94],
  [...at(-11.17, 19.05), 8.4, 5.35],
  [...at(23.05, -9.03), 14.78, 11.92],
  [...at(23.19, -3.58), 15.93, 11.53],
  [...at(23.66, 3.99), 13.56, 10.31],
  [...at(22.21, 8.02), 11.52, 9.13],
  [...at(21.89, 12.44), 15.48, 9.62],
  [...at(21.83, 17.87), 14.71, 8.65],
]

const shrubs: NonNullable<Yard['shrubs']> = [
  [...at(-7.12, 15.84), 2.43, '#4e6430'],
  [...at(-6.41, 17.3), 1.76, '#495831'],
  [...at(-6.09, 18.97), 1.19, '#546c39'],
  [...at(-5.15, 18.91), 0.91, '#42572a'],
  [...at(23.22, -2.49), 3.74, '#43592a'],
  [...at(23.85, -0.6), 3.29, '#576e31'],
  [...at(23.79, 5.32), 3.94, '#496431'],
  [...at(23.16, 8.17), 3.56, '#496234'],
]
for (let i = 0; i < 20; i++) {
  const u = i < 10 ? -12.54 + i * 0.24 : 24.75 - (i - 10) * 0.34
  shrubs.push([...at(u, 1.95 * (i % 10) + 1.25), 1.31 + (i % 4) * 0.24, i % 3 ? '#436339' : '#536f3a'])
}
export const yard = { cars, shrubs }

type Solid = [string, Quad, number]
export default {
  bounds: [2534, -588, 2586, -535],
  trees,
  solids: [
    ...guards(yard).solids,
    ...bushes(yard),
    ...mastX.map((x, i): Solid => ['mast-' + i, plot(at(x, mastZ), yaw, 0.18, 0.18), 16.7]),
    ['steps', plot(at(stair, -5.385), yaw, 1.39, 4.53), 4.13],
    ...racks.map((x, i): Solid => ['racks-' + i, plot(at(x, -3.43), yaw, 2.07, 6.34), 1.65]),
    ...hoops.map((x, i): Solid => ['hoop-' + i, plot(at(x, 1.43), yaw, 0.52, 1.78), 1.06]),
    ...bins.map((x, i): Solid => ['bin-' + i, plot(at(x, 2.47), yaw - 0.08, 1.28, 1.04), 1.26]),
    ...bollards.map((p, i): Solid => ['bollard-' + i, plot(p, yaw, 0.157, 0.157), 1.04]),
    ['lamp', plot(lamp, yaw, 0.116, 0.116), 4.66],
  ],
} satisfies PlacePlan
