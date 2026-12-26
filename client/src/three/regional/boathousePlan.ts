import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// What a walker has to go round beside the boathouses between Victoria Bridge
// and Fort St George Bridge: outside stairs, a boat rack and low walls. Points
// are (u, v) in the plan of a front: along it from its left end, then into the
// building. The painters read the same figures. The fronts are written out here
// so that nothing has to search the map when the page opens.
const fronts = {
  christs: [
    [535.9, -1061.2],
    [553.5, -1061.2],
  ],
  margaret: [
    [585, -1044.1],
    [601.3, -1060.8],
  ],
  queens: [
    [608.1, -1046.1],
    [641.2, -1031],
  ],
  caius: [
    [687.5, -993.3],
    [701.7, -1000.6],
  ],
  peterhouse: [
    [736.2, -968.4],
    [749.3, -972.4],
  ],
  // Ferry House, 48 Pretoria Road and 28 Ferry Path stand close by.
  ferry: [
    [691.6, -952.5],
    [684.3, -957.9],
  ],
  tower: [
    [759, -946.3],
    [768.3, -942.5],
  ],
  hostel: [
    [708.8, -1025.6],
    [709, -1030.4],
  ],
} satisfies Record<string, [Vec2, Vec2]>
export type Front = keyof typeof fronts

/** Map positions from the plan of a front. */
export const planFrame = (id: Front): Frame => {
  const [a, b] = fronts[id]
  const at = frameAt(a as Vec2, yawOf(a as Vec2, b as Vec2))
  return (u, v) => at(u, -v)
}

export type Box = { u: number; v: number; w: number; d: number }
/** Stair from the balcony of Christ’s down to the slipway, from its foot to its head. */
export const christsStair = { foot: 22.6, head: 18.8, v: 0.75, wide: 1.3 }
/** Boats lie in this rack beside Victoria Bridge. */
export const margaretRack: Box = { u: -1.5, v: 5.4, w: 1.7, d: 9.4 }
/** Middle and radius of the two spiral stairs. */
export const queensSpiral = { u: 18.9, v: -2.15, r: 0.95 }
export const caiusSpiral = { u: -1.05, v: 10, r: 0.95 }
/** Low brick wall between the river path and the yard of the Caius boathouse. */
export const caiusWall: Vec2[] = [
  [-4.4, 12],
  [-0.95, 6.8],
]
/** Landing and stair at the end of the Peterhouse balcony, and the step along the west wall. */
export const peterStair = { from: 12.2, head: 13.95, foot: 16.75, v: 0.87, wide: 1.55 }
export const peterStep: Box = { u: -0.42, v: 3.15, w: 0.84, d: 7.3 }
/** Outer walls of the Peterhouse boathouse: the old part, then the two ranges of 1992 behind and beside it. */
export const peterWalls = { wide: 12.2, deep: 10.34, low: { l: -5.65, r: 6.5, front: 6.85, back: 23 } }
/** Picket fence before Ferry House with a hedge behind it, from l to r, and the place of its gate. */
export const ferryFence = { l: -0.3, r: 9.1, v: -1.25, gate: [3.5, 4.7] as Vec2 }
/** Old brick garden wall which goes on from the fence. */
export const ferryWall: [Vec2, Vec2] = [
  [9.1, -0.95],
  [15.5, 0.95],
]
/** Hedge on the river side of 48 Pretoria Road. */
export const towerHedge = { l: 0.6, r: 10.2, v: -1.9 }
/** Spear railings of 28 Ferry Path in two lengths beside the garden path, then a brick wall. */
export const hostelRails: [Vec2, Vec2][] = [
  [
    [-10.4, -5.1],
    [-5.9, -5.1],
  ],
  [
    [-4.6, -5.1],
    [-0.4, -5.1],
  ],
]
export const hostelWall: [Vec2, Vec2] = [
  [-0.4, -5.1],
  [4.75, -5.1],
]

/** White porch of 28 Ferry Path in the corner beside its front block: ends and front, up to the wall behind. */
export const hostelPorch = { l: -2.75, r: -0.32, f: 0.42, back: 2.3 }

/** The map has the Peterhouse boathouse 1.5 m wider than the survey of 2022, so walkers keep to its walls. */
export const peterRing = (() => {
  const {
      wide,
      deep,
      low: { l, r, front, back },
    } = peterWalls,
    at = planFrame('peterhouse')
  return [
    at(0, 0),
    at(wide, 0),
    at(wide, deep),
    at(r, deep),
    at(r, back),
    at(l, back),
    at(l, front),
    at(0, front),
  ]
})()

const box = (id: string, front: Front, { u, v, w, d }: Box, height: number) =>
  solidBox(id, planFrame(front), u, v, w, d, height)
const post = (id: string, front: Front, { u, v, r }: { u: number; v: number; r: number }) =>
  solidPost(id, planFrame(front)(u, v), 2 * r, 2, yawOf(...(fronts[front] as [Vec2, Vec2])))
const line = (id: string, front: Front, points: Vec2[], deep: number, height: number) =>
  solidLine(
    id,
    points.map(([u, v]) => planFrame(front)(u, v)),
    deep,
    height
  )

export const boathouseSolids: Solid[] = [
  box(
    'christs-stair',
    'christs',
    { u: (17.6 + christsStair.foot) / 2, v: christsStair.v, w: christsStair.foot - 17.6, d: christsStair.wide },
    2
  ),
  box('margaret-rack', 'margaret', margaretRack, 2),
  post('queens-spiral', 'queens', queensSpiral),
  post('caius-spiral', 'caius', caiusSpiral),
  ...line('caius-wall', 'caius', caiusWall, 0.24, 0.66),
  box(
    'peterhouse-stair',
    'peterhouse',
    {
      u: (peterStair.from + peterStair.foot) / 2,
      v: peterStair.v,
      w: peterStair.foot - peterStair.from,
      d: peterStair.wide,
    },
    2
  ),
  box('peterhouse-step', 'peterhouse', peterStep, 0.4),
  ...line(
    'ferry-fence',
    'ferry',
    [
      [ferryFence.l, ferryFence.v + 0.42],
      [ferryFence.r, ferryFence.v + 0.42],
    ],
    0.95,
    1.6
  ),
  ...line('ferry-wall', 'ferry', ferryWall, 0.24, 1.4),
  ...line(
    'tower-hedge',
    'tower',
    [
      [towerHedge.l, towerHedge.v],
      [towerHedge.r, towerHedge.v],
    ],
    0.9,
    1.2
  ),
  ...hostelRails.flatMap((r, i) => line('hostel-rail-' + i, 'hostel', r, 0.22, 1.3)),
  box(
    'hostel-porch',
    'hostel',
    {
      u: (hostelPorch.l + hostelPorch.r) / 2,
      v: (hostelPorch.f + hostelPorch.back) / 2,
      w: hostelPorch.r - hostelPorch.l,
      d: hostelPorch.back - hostelPorch.f,
    },
    2.4
  ),
  ...line('hostel-wall', 'hostel', hostelWall, 0.24, 1.2),
]
