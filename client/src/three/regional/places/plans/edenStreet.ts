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
    [0, 1.6, 4.43],
    [6.6, 0.75, 4.43],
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
/** Elm Street and the paved end leave no kerb. */
export const mouths: Record<-1 | 1, Vec2[]> = { [-1]: [[0, 4.4]], 1: [[0, 4.4]] }
/** Double yellow lines on the side of the front gardens and at both ends opposite. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 4.6, 159],
  [1, 4.6, 10],
  [1, 150, 159],
]
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 10.5, 66],
  [1, 73, 118],
]
export const pipe = on(97, -3.72).at
export { boards, laneWall }

export default {
  bounds: [805, -279, 912, -118],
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
