import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { carSolids } from '../../sturtonEdges'
import { post } from '../../yardPlan'

// Harrison Drive, looking east from w4235898[11]. The way runs in
// reverse. Measure east along segment 10, north towards the houses.
const yaw = Math.atan2(64, 190)
const along: Vec2 = [Math.cos(yaw), -Math.sin(yaw)]
const frame = frameAt([1055.5, 2032.8], yaw)
export const bay = (east: number, north: number) => frame(east, -north)

// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7172071.
// Leave the two approaches at stations 2.77 and 11.74 and the whole
// service lane west of Scholars Court. Keep the metal post off the walk.
export const bollard = bay(4.12, 4.84)
export const beds = [
  [-2.31, 1.46, 5.68, 1.27, 0.73],
  [4.09, 5.01, 5.74, 1.28, 0.59],
  [9.87, 10.63, 5.71, 1.51, 0.92],
  [12.91, 14.26, 5.36, 1.11, 0.79],
].map(([a, b, n, depth, height]) => ({
  line: [bay(a, n), bay(b, n)],
  depth,
  height,
}))

// The mapped terrace leaves only 1.9 m between the wall and the back
// of the walk. Stand the cars parallel in alternate garage aprons and
// leave the space opposite each pair of doors clear. The sedan astride
// the double yellows in the photograph is a transient obstruction.
export const cars = [
  [7.53, 5.76, 6, 0.89, 1.014],
  [22.24, 5.42, 2, 0.94, 1.04],
  [35.72, 5.42, 1, 0.91, 0.976],
  [49.15, 5.42, 6, 0.96, 0.992],
].map(([s, n, paint, scale, height], i) => ({
  centre: bay(s, n),
  along,
  yaw: yaw + (i % 2 ? Math.PI / 2 : -Math.PI / 2),
  paint,
  scale,
  height,
}))

export default {
  bounds: [1035, 2001, 1138, 2052],
  walls: beds.map(({ line, depth, height }, i): [string, Vec2[], number, number] => [
    'bed-' + i,
    line,
    depth,
    height,
  ]),
  solids: [...carSolids(cars), ['bollard', post(bollard, 0.145), 0.83]],
} satisfies PlacePlan
