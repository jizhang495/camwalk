import type { PlacePlan } from '../../places'
import { frameAt, solidPost } from '../../solidSpans'

type Vec2 = [number, number]
/** Middle of Bateman Street from the garden buildings to the end of the school. */
const road: Vec2[] = [
  [416.7, 997],
  [474.3, 987.3],
  [513.3, 981.6],
  [527.4, 979.6],
  [610.3, 969.3],
]
/** Point beside the road at a map X, by metres south of its middle. */
export const south = (x: number, out: number): Vec2 => {
  const i = Math.max(
      1,
      road.findIndex((p) => p[0] >= x)
    ),
    [a, b] = [road[i - 1], road[i]]
  return [x, +(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]) + out).toFixed(2)]
}
const line = (from: number, to: number, out: number): Vec2[] => [
  south(from, out),
  ...road.filter(([x]) => x > from && x < to).map(([x]) => south(x, out)),
  south(to, out),
]
/** Low wall, open at the way in to the villas and at both doors of the long front. */
const runs: Vec2[] = [
  [421.5, 476.7],
  [480.9, 503.2],
  [508.1, 565.2],
]
export const wall = runs.map(([a, b]) => line(a, b, 5.1))
/** Clipped hedge behind the wall, high before the garden and low under the windows. */
export const screen = [line(422, 476.2, 5.75), line(481.4, 489, 5.75)]
export const border = line(508.8, 564.6, 5.6)
/** The hedge stays low at the east end in front of the hall entrance. */
export const hall = line(424, 462, -5.4)
export const hallEntrance = line(462, 474.2, -5.4)

// w148699123 runs south into Bateman Street. Positive X is east across its final segment.
export const exitYaw = Math.atan2(15.2, 89.2)
export const junction = frameAt([481.3, 986.1], exitYaw)
export const noEntryPosts = [junction(-3.2, -5.35), junction(3.2, -4.32)]
export const timberPosts = [
  ...[467.1, 469.6, 472, 474.6].map((x) => south(x, -4.77)),
  junction(-4.59, -6.93),
  junction(-4.59, -9.41),
]
export const returnHedge = [
  hallEntrance.at(-1)!,
  junction(-5.12, -5.45),
  junction(-5, -6.1),
  junction(-5, -9.66),
]
export const eastHedge = [junction(5.1, -4.45), junction(5.1, -10.95)]
export const gardenTree = junction(-7.24, -8.11)
export const eastTree = junction(6.02, -8.16)
export const shrubs = [junction(-15.1, -6.62), junction(-13.42, -6.73)]

const walls = (name: string, lines: Vec2[][], thick: number, high: number) =>
  lines.map((run, i): [string, Vec2[], number, number] => [name + '-' + i, run, thick, high])
export default {
  bounds: [420, 949, 567, 1004],
  walls: [
    ...walls('wall', wall, 0.24, 0.7),
    ...walls('screen', screen, 0.8, 1.7),
    ...walls('border', [border], 0.6, 1),
    ...walls('hall', [hall], 0.7, 1.4),
    ...walls('hall-entrance', [hallEntrance], 0.58, 0.62),
    ...walls('hall-return', [returnHedge], 0.58, 0.55),
    ...walls('east-hedge', [eastHedge], 0.78, 2.35),
  ],
  solids: [
    ...noEntryPosts.map((at, i) => solidPost('no-entry-' + i, at, 0.08, 2.94)),
    ...timberPosts.map((at, i) => solidPost('timber-' + i, at, 0.11, 0.7, exitYaw)),
    ...shrubs.map((at, i) => solidPost('shrub-' + i, at, 0.97, 1.4, exitYaw)),
    solidPost('tree-hall', gardenTree, 0.1, 2.9),
    solidPost('tree-east', eastTree, 0.29, 3.4),
  ].map(({ id, points, height }): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
    id,
    points as [Vec2, Vec2, Vec2, Vec2],
    height,
  ]),
} satisfies PlacePlan
