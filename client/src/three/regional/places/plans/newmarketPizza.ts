import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, type Quad } from '../../yardPlan'

// Two sides of the patio photographed by N Chadwick.
// https://www.geograph.org.uk/photo/5869601
// https://www.geograph.org.uk/photo/5600182
export const yaw = Math.atan2(21.9, -20.6)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (x: number, z: number): Vec2 => [1884.7 + x * c + z * s, -609.1 - x * s + z * c]
export const tables = [22.25, 24.34, 26.43, 28.52]
export const rail = [21.19, 29.432] as const
// The hedge turns towards the steps, clear of w1409279321. Keep
// w1409279322 and w1409279323 clear of chairs and railings.
export const hedges = [
  [35.61, -8.399, Math.PI / 2, 24.602],
  [35.6, 4.731, 0, 4.579],
] as const
type Solid = [string, Quad, number]
export default {
  bounds: [1844, -641, 1881, -616],
  solids: [
    ['rail', plot(at((rail[0] + rail[1]) / 2, 3.43), yaw, rail[1] - rail[0], 0.075), 1.017],
    ...tables.map((x, i): Solid => ['table-' + i, plot(at(x, 1.212), yaw, 1.653, 0.711), 0.846]),
    ...hedges.map(([x, z, a, w], i): Solid => ['hedge-' + i, plot(at(x, z), yaw + a, w, 1.296), 0.929]),
  ],
} satisfies PlacePlan
