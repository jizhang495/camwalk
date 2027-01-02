import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post, type Quad } from '../../yardPlan'

// D10 B154 and B185, Green End Road. Positive X runs towards Nuffield
// Road. Keep the pedestrian line w1329764995 through the middle of the
// three crossings n6589581234, n8158385677, n12303111872 clear.
export const yaw = Math.atan2(-18.4, 11.1)
export const at = frameAt([2066.3, -2395.5], yaw)
export const beacons = [at(1.85, -3.32), at(-1.85, 3.32)]
export const trees = [at(3.49, -5.1), at(-10.78, -5.12), at(-25.2, -5.67)]
export const nuffield: Vec2 = [2129.9, -2262.8] // n21137437, clockwise

// The approach sign and trees in https://www.geograph.org.uk/photo/4958054
// stay on the verges beside the rebuilt cycle tracks. Street furniture
// positions and species are estimates after the realignment.
export const approachYaw = Math.atan2(10, -4)
const verge = frameAt(nuffield, approachYaw)
export const roundel = verge(5.63, 6.79)

// n533791312 (shelter, bench, no bin) and n533791260 (pole only) were
// surveyed 14 May 2026. Move both in from the NaPTAN points, which
// would put the supports on the segregated tracks.
export const turn = Math.atan2(-36.6, 15.7)
export const stop = frameAt([2106, -2324.3], turn)
export const shelter = stop(6.34, -4.71)
export const flags = [stop(8.56, -3.36), stop(-9.25, 4.23)]

export default {
  bounds: [2047, -2425, 2136, -2250],
  solids: [
    ['nuffield-roundel', post(roundel), 2.62],
    ...beacons.map((p, i): [string, Quad, number] => ['beacon-' + i, post(p, 0.13), 3.14]),
    ...flags.map((p, i): [string, Quad, number] => ['flag-' + i, post(p), 3]),
    ['shelter-back', plot(stop(6.34, -4.99), turn, 3.2, 0.54), 2.34],
    ...[-1.56, 1.56].map((u, i): [string, Quad, number] => [
      'shelter-end-' + i,
      plot(stop(6.34 + u, -4.71), turn, 0.08, 1.06),
      2.34,
    ]),
  ],
  trees: [
    [...verge(14.9, 10.92), 12.1, 8.08, 'Acer'],
    [...verge(17.36, -3.83), 5.45, 2.49, 'Betula'],
    [...trees[0], 7.84, 4.63, 'Acer'],
    [...trees[1], 8.71, 4.81, 'Acer'],
    [...trees[2], 7.12, 4.38, 'Betula'],
  ],
} satisfies PlacePlan
