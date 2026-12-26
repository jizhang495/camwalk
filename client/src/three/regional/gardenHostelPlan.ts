import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { solidLine, type Solid } from './solidSpans'

// Walls and hedges around Garden Hostel of King's College, off West Road. The
// painter in blocks/w26194150.ts and the route planner both read these lines.
// The hedges are seen in the architects' undated photograph of the finished
// building. Lines and heights come from the Environment Agency 1 m survey.
// https://find-an-architect.architecture.com/owers-warwick-architects/cambridge/kings-college-garden-hostel

/** Clipped hedges on the east and south sides of the car park. */
export const hedges: Vec2[][] = [
  [
    [-543.7, -19.4],
    [-544.2, -4],
    [-545, 17.7],
  ],
  [
    [-578, 18.8],
    [-545.4, 19.6],
    [-538.6, 20.6],
  ],
]
export const hedgeSize = { h: 2.65, d: 1.15 }

/** Garden walls north of the car park, w133762464 on the map. The brick is an estimate. */
export const gardenWalls: { line: Vec2[]; h: number }[] = [
  {
    line: [
      [-579.4, -6.9],
      [-571.9, -7.2],
      [-570.1, -8.6],
      [-569.3, -11],
      [-570.6, -48.7],
    ],
    h: 1.9,
  },
  {
    line: [
      [-541.3, -48.7],
      [-542.6, -30],
      [-543.5, -20.2],
    ],
    h: 2.8,
  },
]

/** Low wall of the south terrace, with steps at both ends of the long piece. */
export const terraceWalls: Vec2[][] = [
  [
    [-566.2, 41.15],
    [-539.4, 40.35],
  ],
  [
    [-536.4, 41.1],
    [-529.4, 40.95],
  ],
]
export const terraceSteps: Vec2[] = [
  [-567.7, 41.2],
  [-537.9, 40.55],
]
export const terraceHeight = 0.72

/** The timber front bends out and round to the north pier here, up to 0.7 m outside the outline. */
export const noseKnots: Vec2[] = [
  [-521.6, -6.6],
  [-520.95, -8],
  [-520.4, -9.2],
  [-520.2, -10.1],
  [-520.45, -10.95],
  [-521.05, -11.55],
  [-521.75, -11.8],
]
const outline = region.buildings.find((b) => b.id === 'w26194150')?.points ?? [],
  [from, to] = [outline[11], outline[13]]

export const gardenHostelEdges: Solid[] = [
  ...(from && to ? solidLine('garden-hostel-nose', [from, ...noseKnots, to], 0.16, 2.8) : []),
  ...hedges.flatMap((line, i) => solidLine('garden-hostel-hedge-' + i, line, hedgeSize.d, hedgeSize.h)),
  ...gardenWalls.flatMap(({ line, h }, i) => solidLine('garden-hostel-wall-' + i, line, 0.3, h)),
  ...terraceWalls.flatMap((line, i) => solidLine('garden-hostel-terrace-' + i, line, 0.34, terraceHeight)),
]
