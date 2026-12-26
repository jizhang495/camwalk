import type { Vec2 } from '../../../../geo'
import { boards, laneWall } from '../../edenBackwayPlan'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'

// Eden Street between Elm Street and the paved end at Fitzroy Street, with the garden walls
// and forecourts of the saw-tooth houses on the Backway.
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
    [69.3, 1.2, 2.3],
    [69.7, 1.6, 3.3],
    [108, 2.1, 3.5],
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
const reach = [4.5, 12, 20, 28, 36, 44, 52, 60, 62.8, 70, 76, 81.9]
/** Ground of the lane between the garden walls, and the drain along its middle. */
export const lane = {
  ground: strips(along, reach, () => -2.3, () => 2.4),
  channel: strips(along, reach, () => -0.14, () => 0.14),
}
/** Pavement in front of 50 to 52, which stand farther back than the kerbs reach. */
export const frontage: Vec2[][] = [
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
