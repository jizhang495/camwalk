import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// South along Victoria Avenue w31159939 from w27370197, then west
// towards the college. Fit to the four visible capped piers in Alan
// Murray-Rust's view of 26 December 2025, geograph.org.uk/photo/8221940.
// The spacing and continuation under the trees are estimates.
export const origin: Vec2 = [668.2, -600.3]
export const yaw = Math.atan2(-102.5, -7.6)
const at = frameAt(origin, yaw)
export const wall = 15.9
export const runs = [
  Array.from({ length: 4 }, (_, i) => -41.08 + i * 12.52),
  Array.from({ length: 11 }, (_, i) => 5.54 + i * 12.52),
]
// The two empty sign poles stand in the leaf bed, off the flags.
export const posts = [42.61, 43.37]
export const postLine = 15.34

// Low uneven planting just behind the rails. Station, setback, spread
// and height. Follow the thickets, leaving the drive and the approach
// from Jesus Lane open. The evergreen above the near bay is visible
// in December even though much of the plantation is then bare.
export const shrubs = [
  [-34.5, 18.5, 3.1, 2.4],
  [-30.3, 18.2, 3.6, 3.1],
  [-20.2, 18.1, 2.9, 1.7],
  [-14.5, 17.9, 2.6, 2.2],
  [-8.2, 18.6, 3.7, 3.5],
  [14.9, 17.3, 2.2, 2],
  [17.9, 17.1, 1.8, 1.75],
  [23.2, 17.5, 2.5, 2.1],
  [25.1, 17.4, 2.4, 2.88],
  [28.8, 17.2, 1.9, 1.45],
  [35.7, 17.4, 2.4, 1.55],
  [37.1, 19.4, 3.2, 2.5],
  [38.4, 18.05, 3.7, 4.06],
  [41.2, 17.6, 2.5, 2.9],
  [43.6, 17.1, 1.8, 1.75],
  [45.4, 18.9, 3.5, 2.1],
  [50.6, 18.5, 4.3, 3.87],
  [55.7, 17.8, 2.8, 2.76],
  [71.4, 18.3, 3.8, 2.65],
  [79.7, 18.6, 4, 3.1],
  [87.1, 18.3, 4.2, 2.6],
  [91.3, 18.5, 3.7, 3.5],
  [99.3, 18.9, 4.7, 2.5],
  [110.8, 18.3, 3.4, 2.3],
  [116.7, 17.8, 3.1, 2.7],
  [126.2, 18.5, 3.5, 2.4],
]

type Solid = NonNullable<PlacePlan['solids']>[number]
type Wall = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [637, -645, 660, -458],
  walls: runs.map(
    (line, i): Wall => ['rail-' + i, [at(line[0], wall), at(line[line.length - 1], wall)], 0.34, 2.33]
  ),
  solids: [
    ...runs.flat().map((s, i): Solid => ['pier-' + i, plot(at(s, wall), yaw, 0.68, 0.68), 2.74]),
    ...posts.map((s, i): Solid => ['post-' + i, post(at(s, postLine), 0.07), 1.56]),
    ...shrubs.map(([s, r, w, h], i): Solid => ['shrub-' + i, plot(at(s, r), yaw, w * 0.58, w * 0.58), h]),
  ],
  // EA 1 m first returns above terrain. Trunk positions under these
  // local peaks and crown spreads are inferred. Keep the mapped avenue
  // trees, particularly r305 beside the footpath, in their own layer.
  trees: [
    [652.087, -653.535, 20.268, 13.8],
    [660.997, -650.272, 15.806, 10.2],
    [650.823, -644.567, 19.169, 12.8],
    [652.617, -637.51, 17.117, 11.4],
    [661.322, -627.25, 16, 10],
    [650.266, -625.573, 15.353, 10.9],
    [650.913, -613.547, 8.352, 6.8],
    [645.567, -533.661, 7.825, 6.6],
    [638.423, -494.847, 11.372, 9.3],
    [638.953, -478.823, 7.309, 6.4],
  ],
} satisfies PlacePlan
