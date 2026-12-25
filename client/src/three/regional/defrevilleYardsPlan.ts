import type { Vec2 } from '../../geo'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Garden of The Shrubbery, 3 Montague Road. No drawing code here, because the
// route planner loads the solids first. Figures are in the frame of the house:
// U along its front to the east, V away from the road, from the inner corner
// between the two ranges. The line of the boundary follows the road. Geograph
// 3353970 (2 March 2013) shows the fence, the hedge with its opening and the
// trees; their distances come from the 2019 survey.
export const corner: Vec2 = [1047.2, -1179.8],
  along: Vec2 = [0.99637, 0.08505]
export const onMap = (u: number, v: number): Vec2 => [
  corner[0] + along[0] * u + along[1] * v,
  corner[1] + along[1] * u - along[0] * v,
]
/** Garden side of the pavement. */
export const boundary = (u: number, back = 0): Vec2 => onMap(u, -7.2 - 0.032 * u + back)

/** Boarded lengths from the west, each with its height. */
export const boards: [from: number, to: number, high: number, tint: string][] = [
  [-15.3, -13.6, 2, '#7f5c40'],
  [-13.6, -6.2, 1.72, '#6e6354'],
]
/** Clipped hedge on a low wall, and the gate between its two lengths. */
export const hedges: [from: number, to: number][] = [
  [-6.1, -2.85],
  [-1.75, 7.9],
]
export const hedgeSize = { deep: 0.95, high: 1.85, wall: 0.36 }
export const gate: [from: number, to: number] = [-2.85, -1.75]
/** Pine beside the house, the dark evergreen in front and a holly behind the fence. */
export const trees: { at: Vec2; girth: number }[] = [
  { at: onMap(-5.5, 2.9), girth: 0.21 },
  { at: onMap(-7.3, -5.8), girth: 0.17 },
  { at: onMap(-9.4, -0.4), girth: 0.1 },
]

const shrubberyEdges: Solid[] = [
  ...boards.flatMap(([a, b, high], i) => solidLine('fence-' + i, [boundary(a), boundary(b)], 0.12, high)),
  ...hedges.flatMap(([a, b], i) =>
    solidLine('hedge-' + i, [boundary(a, 0.45), boundary(b, 0.45)], hedgeSize.deep, hedgeSize.high)
  ),
  ...solidLine(
    'gate',
    gate.map((u) => boundary(u, 0.2)),
    0.08,
    1.15
  ),
  ...trees.map(({ at, girth }, i) => solidPost('tree-' + i, at, 2.3 * girth, 2)),
  // The tree at the corner of the garage across the road.
  solidPost('garage-tree', [1030.55, -1160.68], 0.4, 2),
].map((s) => ({ ...s, id: 'shrubbery-' + s.id }))

/** The lower flight in both recesses of w191209734. The mapped path w882173865 runs on beside it. */
const lowerFlights: [Vec2, Vec2, Vec2, Vec2][] = [
  [
    [925.6, -834.4],
    [924.34, -834.86],
    [923.05, -831.33],
    [924.31, -830.87],
  ],
  [
    [918.33, -837.06],
    [917.48, -837.37],
    [916.19, -833.84],
    [917.03, -833.53],
  ],
]
/** What walkers go round at the buildings of this file. */
export const yardEdges: Solid[] = [
  ...shrubberyEdges,
  ...lowerFlights.map((ring, i) => solidQuad('beaulands-flight-' + i, ring, 1.3)),
]
