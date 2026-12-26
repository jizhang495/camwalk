import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// The walled front garden of Little Trinity, 16 Jesus Lane, and the posts on
// the pavement as far as No. 22. Walkers and routes go round everything listed
// here, and littleTrinityGarden.ts draws it from the same figures.
//
// U runs along the front from its west corner and V out towards the street, in
// metres. The survey of 1959 gives the shape of the walls. Sizes are read from
// three frontal photographs taken in 2008, 2011 and 2025.
// https://capturingcambridge.org/centre/jesus-lane/16-jesus-lane-little-trinity/ (plan of 1959)
// https://www.geograph.org.uk/photo/744477 (22 March 2008)
// https://www.geograph.org.uk/photo/2533115 (3 June 2011)
// https://www.geograph.org.uk/photo/8224257 (26 December 2025)
const corners = (id: string) => region.buildings.find((f) => f.id === id)!.points
const [west, east] = corners('w112080980')
export const houseTurn = yawOf(west, east)
/** Map position of a point in the frame of the house. */
export const inGarden = frameAt(west, houseTurn)

/** Door, path and gate share one axis. */
export const axisU = 6.95
export const frontV = 22.2
/** Half the clear width between the two lengths of low wall. */
export const gateHalf = 0.75
export const frontPiers: Vec2[] = [
  [1.9, frontV],
  [12, frontV],
]
/** The garden widens behind the second pair of piers in two quarter circles. */
export const innerPiers: Vec2[] = [
  [1.9, 10.75],
  [12, 10.75],
]
export const pierSize = 0.7
/** Tops of the side walls, the low front wall, its railings and the pier caps. */
export const tops = { wall: 2.95, low: 0.78, rail: 2.35, front: 3.5, inner: 3.25, yard: 2.6 }
export const wallDepth = 0.36

const arc = (cx: number, cv: number, r: number, from: number, to: number): Vec2[] =>
  Array.from({ length: 6 }, (_, i) => {
    const t = from + ((to - from) * i) / 5
    return [cx + r * Math.cos(t), cv + r * Math.sin(t)]
  })
/** Centre lines, from the street back to the corners of the house. */
export const gardenWalls: { line: Vec2[]; height: number }[] = [
  {
    line: [
      [1.74, frontV - 0.3],
      [1.74, 11.05],
    ],
    height: tops.wall,
  },
  { line: [...arc(1.6, 9.35, 1.4, Math.PI / 2, Math.PI), [0.2, 0.12]], height: tops.wall },
  {
    line: [
      [12.14, frontV - 0.3],
      [12.14, 11.05],
    ],
    height: tops.wall,
  },
  { line: [...arc(12.3, 9.35, 1.4, Math.PI / 2, 0), [13.7, 8.6]], height: tops.wall },
  // Behind No. 18 a lower wall screens the kitchen yard.
  {
    line: [
      [13.7, 8.6],
      [13.7, 0.12],
    ],
    height: tops.yard,
  },
]
/** The two lengths of low wall that carry the railings. */
export const lowWalls: [number, number][] = [
  [frontPiers[0][0] + pierSize / 2, axisU - gateHalf],
  [axisU + gateHalf, frontPiers[1][0] - pierSize / 2],
]

/** Two upright trees on the lawn. */
export const lawnTrees: Vec2[] = [
  [3.95, 13.6],
  [10, 13.4],
]
/** Two broad trees in the bed between the west wall and Park Street. */
export const streetBedTrees: Vec2[] = [
  [0.72, 14.6],
  [-0.42, 5.2],
]
/** Yews outside the west wall: U, V, height and radius. */
export const wallYews: [number, number, number, number][] = [
  [0.15, 9.9, 4.5, 0.62],
  [-0.35, 8.6, 3.7, 0.58],
]
/** Low yew hedge along the same bed, with its height and width. */
export const bedHedge = {
  line: [
    [-0.45, 11.9],
    [-0.42, 18.4],
  ] as [Vec2, Vec2],
  high: 0.5,
  wide: 0.7,
}
/** Clipped hedge below the west windows, from U to U. */
export const frontHedge: [number, number] = [1.1, 5.75]

// The mapped footway ends about where the terrace begins. Metres along the
// front of Nos. 19 to 22 and out from it.
// https://capturingcambridge.org/centre/jesus-lane/22-jesus-lane/ (22 March 2020)
// https://www.geograph.org.uk/photo/7438441 (23 March 2023)
const terrace = corners('w103654296')
export const bend = Math.hypot(terrace[1][0] - terrace[0][0], terrace[1][1] - terrace[0][1])
/** Map position of a station along the bent front. */
export function onFront(s: number, out: number): Vec2 {
  const [a, b, from] = s < bend ? [terrace[0], terrace[1], 0] : [terrace[1], terrace[2], bend]
  return frameAt(a, yawOf(a, b))(s - from, out)
}
export const lampStation = 27.55
export const lampPost = onFront(lampStation, 0.5)
/** Two lit bollards on the refuge at the bend, set along the mapped lane. */
export const refuge: { at: Vec2; yaw: number } = {
  at: [258.2, -514.3],
  yaw: yawOf([247.2, -512.4], [259.9, -514.6]),
}
export const bollards = [-0.85, 0.85].map((u) => frameAt(refuge.at, refuge.yaw)(u, 0))

export const littleTrinitySolids: Solid[] = [
  ...gardenWalls.flatMap(({ line, height }, i) =>
    solidLine(
      'wall-' + i,
      line.map(([u, v]) => inGarden(u, v)),
      wallDepth,
      height
    )
  ),
  ...lowWalls.map(([a, b], i) => solidBox('low-' + i, inGarden, (a + b) / 2, frontV, b - a, 0.34, tops.rail)),
  solidBox('gate', inGarden, axisU, frontV, 2 * gateHalf, 0.14, tops.rail),
  ...[...frontPiers, ...innerPiers].map(([u, v], i) =>
    solidPost('pier-' + i, inGarden(u, v), pierSize, i < 2 ? tops.front : tops.inner, houseTurn)
  ),
  ...[...lawnTrees, ...streetBedTrees].map(([u, v], i) => solidPost('tree-' + i, inGarden(u, v), 0.34, 3)),
  ...wallYews.map(([u, v, h, r], i) => solidPost('yew-' + i, inGarden(u, v), r * 1.6, h, houseTurn)),
  ...solidLine(
    'bed-hedge',
    bedHedge.line.map(([u, v]) => inGarden(u, v)),
    bedHedge.wide,
    bedHedge.high
  ),
  solidPost('lamp', lampPost, 0.2, 3),
  ...bollards.map((at, i) => solidPost('bollard-' + i, at, 0.32, 1.05, refuge.yaw)),
].map((s) => ({ ...s, id: 'little-trinity-' + s.id }))
