import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Along the tile-hung southern wall. U runs to the junction.
// The road frontage is oblique to it. Keep the fence and gravel
// behind the track laid after the Geograph view was taken.
export const yaw = Math.atan2(-0.8, 8.2)
const frame = frameAt([1871.7, -2603.7], yaw)
export const corner = (u: number, v: number) => frame(u, -v)
const f = corner
export const screens = [
  [f(2.069, -6.916), f(5.891, -10.086)],
  [f(5.891, -10.086), f(8.232, -12.023)],
  [f(8.232, -12.023), f(9.208, -12.897)],
]
export const palings = [f(5.031, -17.798), f(6.757, -15.788)]
export const short = [screens[2][1], f(10.132, -11.379)]
export const pier = f(10.264, -11.224)
export const gate = [f(10.441, -11.021), f(12.73, -8.384)]
export const gap = [gate[1], f(14.383, -5.937), f(16.631, -2.433), f(17.116, 5.405)]
export const privet = [f(8.273, 7.211), f(15.797, 7.221), f(17.114, 7.267)]
export const heights = [2.128, 1.787, 1.566]

// The white flat roof against w876586032 is separate from the
// house in the photograph. Follow its outline in EA TL4560.
export const garage = { yaw: Math.atan2(4.9, 5.3), width: 3.114, depth: 6.637, high: 2.608 }
export const bay = frameAt([1870.8, -2594.5], garage.yaw)
export const coniferAt = f(4.699, -15.637)
const walls: NonNullable<PlacePlan['walls']> = [
  ['palings', palings, 0.107, 1.56],
  ['short', short, 0.107, 1.432],
  ['gate', gate, 0.042, 1.12],
  ['boundary', gap, 0.107, 1.277],
  ['privet', privet, 0.745, 1.336],
]
for (const [i, line] of screens.entries()) walls.push(['fence-' + i, line, 0.1, heights[i]])
export default {
  bounds: [1865, -2617, 1902, -2584],
  walls,
  solids: [
    ['pier', plot(pier, 0.76, 0.483, 0.471), 1.57],
    [
      'garage',
      plot(bay(garage.width / 2, -garage.depth / 2), garage.yaw, garage.width, garage.depth),
      garage.high,
    ],
    ['evergreen', plot(coniferAt, yaw, 0.828, 0.815), 5.059],
  ],
  trees: [
    [...f(13.471, 5.458), 9.253, 5.74],
    [...f(24.948, 6.637), 5.32, 3.559],
  ],
} satisfies PlacePlan
