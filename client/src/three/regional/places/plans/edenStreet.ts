import type { Vec2 } from '../../../../geo'
import { boards, laneWall } from '../../edenBackwayPlan'
import { yards } from '../../edenYards'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'
import { bushes, guards } from '../../yardPlan'

// Eden Street between Elm Street and the paved end at Fitzroy Street, with the garden walls
// and forecourts of the saw-tooth houses on the Backway.
//
// The lane has tarmac, a stone channel and double yellow lines in these photographs:
//   https://www.geograph.org.uk/photo/5868817 (10 August 2018)
//   https://www.geograph.org.uk/photo/1217739 (17 February 2009)
//
// The mapped line runs 1.7 to 2.6 m from 64 to 73, which stand on the pavement, and 5.5 to
// 7.3 m from 1 to 42 opposite, which have front gardens. So the road lies west of that line
// in the south. Fronts are measured. The kerbs are read from photographs to about 0.3 m:
//   https://www.geograph.org.uk/photo/8199633 (23 November 2025), east side
//   https://www.geograph.org.uk/photo/7305661 (7 October 2022), both kerbs and yellow lines
//   https://www.geograph.org.uk/photo/6079860 (5 March 2019), green stinkpipe by No. 26
const line: Vec2[] = [
  [827.9, -126.4],
  [880.1, -224.7],
  [898.4, -270.6],
]
export const street = 'w165503471'
export const on = wayFrame(line)
/** Metres along the way, to the kerb and to the back of the pavement, on the west (-1) and east side. */
export const kerbs: Record<-1 | 1, Edge> = {
  [-1]: [
    [0, 3.6, 5.15],
    [4.6, 3.6, 5.15],
    [92, 2.5, 3.95],
    [111.3, 3.05, 4.6],
    [160.7, 3.05, 4.6],
  ],
  1: [
    [0, 0.65, 1.66],
    [6.9, 0.7, 1.72],
    [27.7, 1.25, 2.32],
    [28.6, 1.4, 2.6],
    [57, 1.3, 2.4],
    [69.25, 1.2, 2.3],
    // past the corner of the white house: to its door, then to the front gardens
    [69.3, 1.21, 4.9],
    [70.7, 1.36, 4.9],
    [70.75, 1.36, 3.6],
    [73.5, 1.65, 3.6],
    [108, 2.1, 3.6],
    [122, 2.75, 4.43],
    [160.7, 2.75, 4.43],
  ],
}
/** Elm Street comes in from the west. The house at the corner opposite stands on the pavement. */
export const mouths: Record<-1 | 1, Vec2[]> = { [-1]: [[0, 4.4]], 1: [] }
/** Double yellow lines on the side of the front gardens and at both ends opposite. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 4.6, 159],
  [1, 0.4, 10],
  [1, 150, 159],
]
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 10.5, 66],
  [1, 73, 118],
]
export const pipe = on(98.8, -3.98).at
export { boards, laneWall }

const backway: Vec2[] = [
  [802.6, -144.7],
  [831.9, -200.3],
  [841.6, -216.8],
  [853.3, -239.6],
  [856.4, -246.7],
]
const along = wayFrame(backway)
/** Strips across a way from one distance to another, for level paving in short pieces. */
const strips = (on: typeof along, stops: number[], left: (s: number) => number, right: (s: number) => number) =>
  stops.slice(1).map((b, i): Vec2[] => {
    const a = stops[i]
    return [on(a, left(a)).at, on(b, left(b)).at, on(b, right(b)).at, on(a, right(a)).at]
  })
/** Value at a distance along the lane, on a line through the given places. */
const between = (line: Vec2[]) => (s: number) => {
  const i = Math.min(line.length - 1, Math.max(1, line.findIndex((p) => p[0] >= s))),
    [a, b] = [line[i - 1], line[i]],
    t = Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0])))
  return a[1] + (b[1] - a[1]) * t
}
/**
 * The mapped line is not the middle of the lane. The back rooms of Portland Place stand 0.5 to 1 m
 * west of it and the garden walls of 1 to 42 stand 2.3 to 2.6 m east of it.
 */
const teeth = between([[29, -0.48], [59.2, -0.99]]),
  court = between([[76, -1.23], [106.4, -2.2]]),
  gardens = between([[40, 2.29], [62, 2.65], [66, 2.65], [80, 2.29], [88, 2.42], [105, 2.42], [108, 2.29], [116, 2.21]]),
  middle = between([[62, 0.86], [76, 0.62], [106, 0.08]])
const reach = [4.5, 12, 20, 28, 36, 44, 52, 60, 62.8, 70, 76, 81.9, 88, 95, 101, 107.4, 114.6]
const doubled = (stops: number[], at: (s: number) => number) =>
  [0, 0.13].flatMap((d) => strips(along, stops, (s) => at(s) + d - 0.025, (s) => at(s) + d + 0.025))
/** Tarmac of the lane from wall to wall, the drain along its middle and its double yellow lines. */
export const lane = {
  ground: strips(along, reach, () => -2.3, (s) => gardens(s) + 0.08),
  channel: strips(along, reach, (s) => middle(s) - 0.14, (s) => middle(s) + 0.14),
  yellow: [
    ...doubled([29.2, 36, 44, 52, 59], (s) => teeth(s) + 0.26),
    ...doubled([77, 81.9, 88, 95, 101, 106], (s) => court(s) + 0.16),
    ...doubled(reach.slice(1), (s) => gardens(s) - 0.4),
  ],
}
/** Pavement in front of 50 to 52, which stand farther back than the kerbs reach, and along the wall with the door of the white house. */
export const frontage: Vec2[][] = [
  [on(69, 2.2).at, on(69.5, 2.2).at, on(69.5, 4.9).at, on(69, 4.9).at],
  [on(122.6, 4.3).at, on(141.2, 4.3).at, [897.6, -248.1], [894.7, -243.7], [893.8, -240], [892.6, -240.4], [890.4, -233]],
]

export default {
  bounds: [802, -277, 903, -123],
  ways: [street],
  kerbs: { [street]: kerbs },
  walls: [
    ['lane-wall', laneWall, 0.24, 1.9],
    ...boards.map((b, i): [string, Vec2[], number, number] => ['garden-boards-' + i, b, 0.12, 1.8]),
  ],
  solids: [
    ...guards(yards).solids,
    ...bushes(yards),
    [
      'stinkpipe',
      [
        [pipe[0] - 0.12, pipe[1] - 0.12],
        [pipe[0] + 0.12, pipe[1] - 0.12],
        [pipe[0] + 0.12, pipe[1] + 0.12],
        [pipe[0] - 0.12, pipe[1] + 0.12],
      ],
      6,
    ],
  ],
} satisfies PlacePlan
