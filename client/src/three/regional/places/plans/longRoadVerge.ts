import { yawOf } from '../../../roadPlan'
import type { PlacePlan } from '../../places'
import { offset, parallel, post } from '../../yardPlan'
import { walk } from './longRoadBusway'

// John Sutton, 26 May 2024, https://www.geograph.org.uk/photo/7782422
// Mr Ignavy, 2 April 2024, https://www.geograph.org.uk/photo/7741151
// Metres on w457227627 from the cycle link at Long Road. Leave breaks
// at the meadow paths w863771813 and w26816327. Lamp spacing estimated.
export const lamps = Array.from({ length: 10 }, (_, i) => {
  const u = 49 + 32 * i
  const at = offset(walk, u, -2.05)
  return { at, yaw: yawOf(at, offset(walk, u + 1, -2.05)) }
})
export const hedges = [
  [70, 91, -3.78, 1.82, 2.46],
  [93, 108, -4.25, 2.25, 1.58],
  [36, 77, 10.9, 2.42, 2.51],
  [77, 131, 11.25, 2.35, 2.37],
  [139, 172, 11.87, 2.46, 2.29],
  [175, 206, 11.2, 2.31, 2.32],
  [207, 235, 12.6, 2.03, 1.84],
].map(([a, b, r, depth, height]) => ({ line: parallel(walk, a, b, r), depth, height }))

// EA 1 m first returns show a 12–18 m high belt east of w89333401,
// dropping away 220 m from the junction. The young west plantings in
// the photographs break up an otherwise open meadow. Positions estimated.
type Tree = NonNullable<PlacePlan['trees']>[number]
const tree = (u: number, r: number, h: number, w: number): Tree => [...offset(walk, u, r), h, w]
const trees: Tree[] = [
  tree(76, -5.7, 7.8, 7.3),
  tree(87, -4.9, 6.8, 6.4),
  tree(95.5, -5.4, 7.6, 6.5),
  tree(106, -9.6, 6.1, 5.2),
  tree(122, -9.8, 9.2, 8.3),
  tree(131, -11.5, 10.1, 9.4),
  tree(139, -8.4, 8.6, 7.1),
  tree(151, -7.1, 8.8, 7.5),
  // Small trees in the meadow view, beyond the mature canopy.
  tree(222, -5.63, 2.67, 1.18),
  tree(231, -5.81, 2.31, 1.37),
  tree(226, 13.5, 7.4, 6.2),
  tree(230, 15.1, 6.7, 5.6),
  tree(233, 14.2, 5.2, 5.3),
  tree(241, 15.8, 4.7, 4.1),
  tree(340, -9.8, 14.4, 11.7),
  tree(349, -10.1, 17.1, 13.3),
]
for (const [i, h] of [
  14, 16, 14, 12, 11, 14, 13, 11, 14, 13, 12, 15, 13, 12, 15, 17, 16, 14, 11, 9, 6,
].entries()) {
  const u = 31 + 9.25 * i
  trees.push(tree(u, 14.5 + 1.15 * Math.sin(2.2 * i), h, h * 0.92))
  if (i % 2 === 0) trees.push(tree(u + 4.7, 21 + 1.58 * Math.sin(i), 16 + 1.82 * Math.cos(i), 14.7))
}

export default {
  bounds: [793, 2361, 875, 2658],
  solids: lamps.map(({ at }, i) => ['lamp-' + i, post(at, 0.17), 6]),
  walls: hedges.map(({ line, depth, height }, i) => ['hedge-' + i, line, depth, height]),
  trees,
} satisfies PlacePlan
