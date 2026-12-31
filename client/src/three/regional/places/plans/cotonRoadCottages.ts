import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The slate-roofed row is well behind the neighbouring thatch.
// Respect the front paths and the hedge at the backs of the footway.
export const at = frameAt([-1677.5, 2579.2], Math.atan2(1.6, -15.3))
export const hedge = [
  [at(0.373, 0.194), at(0.421, 10.118), at(1.757, 10.137)],
  [at(2.967, 10.158), at(5.421, 10.219)],
  [at(6.489, 10.252), at(6.971, 10.256)],
  [at(8.106, 10.285), at(13.823, 10.374), at(13.866, 3.432), at(15.081, 2.685), at(15.141, 0.285)],
]
export const cross = [at(3.226, 0.491), at(3.244, 10.151)]
export const partition = [at(6.719, 0.687), at(6.733, 10.243)]
export const gates = [
  [hedge[0][2], hedge[1][0]],
  [hedge[1][1], hedge[2][0]],
  [hedge[2][1], hedge[3][0]],
]
export const tree = at(8.352, 2.996)
export default {
  bounds: [-1694, 2565, -1675, 2581],
  walls: [
    ...hedge.map((line, i): [string, Vec2[], number, number] => [
      'bed' + i,
      line,
      0.541,
      i === 3 ? 1.636 : i === 1 ? 1.149 : 1.372,
    ]),
    ['east', cross, 0.409, 1.566],
    ['west', partition, 0.423, 1.139],
    ...gates.map((line, i): [string, Vec2[], number, number] => ['gate' + i, line, 0.085, 0.876]),
  ],
  trees: [[...tree, 5.833, 5.196]],
} satisfies PlacePlan
