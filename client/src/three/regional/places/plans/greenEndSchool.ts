import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post, type Quad } from '../../yardPlan'

// D10 B225 and B262. Positive X follows w49061987 north. The road
// bends at the flush crossing n1413893761. Keep its line clear of the
// beacons and the school drive w127812303, eleven metres to the south.
const centre: Vec2 = [2034.3, -1961.3]
export const before = frameAt(centre, Math.atan2(58.9, 28.6))
export const after = frameAt(centre, Math.atan2(27.2, 16.1))
export const zebra = frameAt(centre, Math.atan2(86.1, 44.7))
export const beacons = [after(1.87, -4.28), before(-1.87, 4.28)]

// Button-operated crossing n21137423, next to the shops. The stops
// either side are n533791154 (shelter, seat, bin) and n533791199
// (flag and bin). Neither currently lists tactile paving.
export const yaw = Math.atan2(25.7, 24.9)
export const at = frameAt([1976.1, -1863.1], yaw)
export const lights = [at(-1.87, -4.34), at(-1.87, 4.34), at(1.87, -4.34), at(1.87, 4.34)]
export const turn = Math.atan2(6.8, 4.9)
export const stop = frameAt([1995.5, -1885.7], turn)
const opposite = frameAt([1976.1, -1863.1], Math.atan2(15.1, 15.3))
export const shelter = stop(1.94, 5.86)
export const flags = [stop(-0.6, 4.27), opposite(-17.12, -4.28)]
export const bins = [stop(4.62, 5.5), opposite(-15.34, -4.46)]

export default {
  bounds: [1960, -2020, 2073, -1853],
  solids: [
    ...beacons.map((p, i): [string, Quad, number] => ['beacon-' + i, post(p, 0.13), 3.14]),
    ...lights.map((p, i): [string, Quad, number] => ['light-' + i, post(p), 3.95]),
    ...flags.map((p, i): [string, Quad, number] => ['flag-' + i, post(p), 3]),
    ...bins.map((p, i): [string, Quad, number] => ['bin-' + i, plot(p, i ? yaw : turn, 0.47, 0.47), 1.08]),
    ['shelter-back', plot(stop(1.94, 6.15), turn, 3.2, 0.54), 2.34],
    ...[-1.56, 1.56].map((u, i): [string, Quad, number] => [
      'shelter-end-' + i,
      plot(stop(1.94 + u, 5.86), turn, 0.08, 1.12),
      2.34,
    ]),
  ],
  trees: [
    [...after(5.37, -7.32), 12.74, 8.19, 'Cupressus'],
    [...after(16.24, -8.3), 11.36, 7.46, 'Acer'],
    [...after(28.36, 7.24), 8.27, 5.91, 'Betula'],
  ],
} satisfies PlacePlan
