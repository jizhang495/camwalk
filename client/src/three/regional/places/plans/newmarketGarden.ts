import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// The completed garden sits inside the newer paths w1454174561,
// w1454174562 and w1454174565. Keep its two seats and both sides of the coffeehouse door clear.
// https://www.railpen.com/news/2025/starbucks-opens-redesigned-coffeehouse-at-railpens-cambridge-retail-park/
export const yaw = Math.atan2(-11.3, 10)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (x: number, z: number): Vec2 => [1908.8 + x * c + z * s, -654.3 - x * s + z * c]
export const benches = [
  [0.103, 9.439, -0.478],
  [6.32, 9.979, 0.439],
] as const
export const tables = [2.126, 7.06, 9.161, 11.179, 13.189]
export const lamp = at(3.731, 9.251)
export const saplings: Vec2[] = [at(0.856, 7.124), at(0.648, 4.966), at(5.642, 7.513), at(10.223, 5.982)]

type Solid = [string, Quad, number]
export default {
  bounds: [1899, -655, 1919, -637],
  trees: saplings.map(([x, z], i): [number, number, number, number, string] => [
    x,
    z,
    i === 0 ? 5.039 : 4.087,
    i === 1 ? 1.311 : 1.742,
    'Betula',
  ]),
  solids: [
    ['light', post(lamp, 0.119), 3.235],
    ...benches.map(([x, z, a], i): Solid => ['seat-' + i, plot(at(x, z), yaw + a, 2.297, 0.509), 0.493]),
    ...tables.map((x, i): Solid => ['table-' + i, plot(at(x, 0.422), yaw, 1.715, 0.457), 0.773]),
  ],
} satisfies PlacePlan
