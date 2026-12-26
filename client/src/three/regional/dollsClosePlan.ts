import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { frameAt, frameOf, solidLine, type Solid } from './solidSpans'

// The south and east sides of Doll's Close, which Charles Humfrey laid out from
// 1815: 2 to 17 Willow Walk, 1 to 5 Fair Street and the former hostel, with the
// carriage arch between them. This file holds no drawing code, because the
// route planner loads it first. Positions follow the map and the 2022 height survey.

/** Willow Walk: metres from the west end of the terrace, then out to the pavement. */
export const willow = {
  w: 83.87,
  homes: 16,
  deep: 7.3,
  west: { w: 5.26, deep: 10 },
  east: { w: 5.02, deep: 9.62 },
}
export const willowHouse = willow.w / willow.homes
export const willowAt = frameAt([693.3, -357.8], Math.atan2(363.1 - 357.8, 777 - 693.3))

/** Fair Street: metres north from the corner of Willow Walk, then out to the street. */
export const fairYaw = Math.atan2(415.3 - 365.3, 795.8 - 798.6)
export const fairAt = frameAt([798.6, -365.3], fairYaw)
export const fair = {
  /** The hostel ends at the arch, and No 5 begins behind it. */
  hostel: 16.35,
  houses: 19.5,
  end: 50.08,
  deep: 7.2,
  /** The room over the arch stands back between its neighbours. */
  arch: { back: 0.4, deep: 5.1, wide: 3 },
  wing: 6.15,
  /** Party walls of Nos 5 to 1, which their chimneys show in the survey. */
  parties: [19.5, 24.65, 29.8, 34.95, 40.1, 50.08],
}
/** Front of No 18 and the south return of the hostel, from the west. */
export const south = { tall: 9.75, link: 11.35, deep: 6.6 }

const hostelRing: Vec2[] = [
  [777.5, -363.8],
  [798.6, -365.3],
  fairAt(fair.hostel, 0),
  fairAt(fair.hostel, -fair.wing),
  [791.9, -371.7],
  [777, -370.6],
]
/** The ground floor stands open between the hostel and No 5. */
/** The four houses of Short Street stand on one line. The map gives each corner to 0.1 m only,
 * so walls set out from each outline would gape at the back. */
export const shortRow = {
  from: [670.2, -370.6] as Vec2,
  to: [672.7, -355] as Vec2,
  parties: {
    w303098377: [0, 3.946],
    w303098378: [3.946, 7.891],
    w303098379: [7.891, 11.754],
    w303098380: [11.754, 15.799],
  } as Record<string, Vec2>,
}
export const dollsCloseRings: [string, Vec2[]][] = [
  // 1B Willow Walk ends 1.35 m short of its outline, where the gate to No 2 stands.
  [
    'w172306876',
    [
      [688.3, -357.3],
      [691.26, -357.58],
      [690.32, -367.63],
      [687.5, -367.4],
    ],
  ],
  ['w137027729', hostelRing],
  [
    'w137027737',
    [
      fairAt(fair.houses, 0),
      fairAt(fair.end, 0),
      fairAt(fair.end, -fair.deep),
      fairAt(fair.houses, -fair.deep),
    ],
  ],
]
const through = terrainHeight(...fairAt((fair.hostel + fair.houses) / 2, 0))
export const dollsCloseCeilings = [
  {
    roof: [
      fairAt(fair.hostel, -fair.arch.back),
      fairAt(fair.houses, -fair.arch.back),
      fairAt(fair.houses, -fair.arch.deep),
      fairAt(fair.hostel, -fair.arch.deep),
    ],
    low: through + 3,
    high: through + 6.8,
  },
]

/** Side gates between the new houses and No 2, and beside 1 Willow Walk. Both are shut. */
export const gates = {
  no2: [
    [691.24, -357.66],
    [693.3, -357.87],
  ] as [Vec2, Vec2],
  no1: [
    [681.7, -357.2],
    [684.5, -357.55],
  ] as [Vec2, Vec2],
}
export const gateHigh = 2.35
export const gateAt = (name: keyof typeof gates) => frameOf(...gates[name])

/** Garden walls on both sides of the service lane between Short Street and the arch. */
const lane: Vec2[] = [
  [677.8, -374],
  [682.4, -374.6],
  [700.1, -376.9],
  [793.9, -382.7],
]
export function beside(x: number, out: number): Vec2 {
  const i = lane.findIndex(([u], i) => i > 0 && (x < u || i === lane.length - 1)),
    [a, b] = [lane[i - 1], lane[i]],
    t = (x - a[0]) / (b[0] - a[0]),
    d = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [x - ((b[1] - a[1]) / d) * out, a[1] + t * (b[1] - a[1]) + ((b[0] - a[0]) / d) * out]
}
export type LaneWall = { line: [Vec2, Vec2]; high: number; tone: 0 | 1 }
export const laneWalls: LaneWall[] = []
export type LaneGate = { at: Vec2; yaw: number; w: number; high: number; tint: string }
export const laneGates: LaneGate[] = []
const boards = ['#51604f', '#5b4f42', '#3f4d59', '#6a5a47', '#47564e', '#62564c']
const laneYaw = Math.atan2(382.7 - 376.9, 793.9 - 700.1)
function side(from: number, to: number, out: number, high: number, doors: [x: number, w: number][]) {
  let start = from
  const wall = (end: number) => {
    if (end - start > 0.3)
      laneWalls.push({
        line: [beside(start, out), beside(end, out)],
        high,
        tone: laneWalls.length % 3 === 1 ? 1 : 0,
      })
  }
  for (const [x, w] of doors) {
    wall(x - w / 2)
    laneGates.push({
      at: beside(x, out),
      yaw: laneYaw + (out > 0 ? Math.PI : 0),
      w,
      high: high - 0.12,
      tint: boards[laneGates.length % boards.length],
    })
    start = x + w / 2
  }
  wall(to)
}
// South side: the yards of Willow Walk, with doors to the gardens and three pairs of wider gates.
side(680.4, 791.3, 1.75, 2.05, [
  [690.2, 0.95],
  [699.4, 0.95],
  [706.6, 0.95],
  [715.2, 0.95],
  [724.4, 2.3],
  [731.5, 0.95],
  [741.9, 0.95],
  [749.6, 0.95],
  [757.8, 2.3],
  [765.5, 0.95],
  [774.2, 0.95],
  [784.6, 2.4],
])
// North side: the gardens of the villas on Maids' Causeway. Between the two parts
// stands the building behind Nos 14 and 16.
side(687.4, 752.9, -1.75, 2.1, [
  [696.8, 0.95],
  [710.4, 2.4],
  [724.9, 0.95],
  [738.3, 0.95],
])
side(768.3, 790.2, -1.75, 2.1, [[780.9, 0.95]])
export const laneSolids: Solid[] = [
  ...laneWalls.flatMap(({ line, high }, i) => solidLine('lane-' + i, line, 0.24, high, 8)),
  ...laneGates.flatMap(({ at: [x, z], yaw, w, high }, i) => {
    const [c, s] = [(Math.cos(yaw) * w) / 2, (Math.sin(yaw) * w) / 2]
    return solidLine(
      'lane-gate-' + i,
      [
        [x - c, z + s],
        [x + c, z - s],
      ],
      0.14,
      high
    )
  }),
]
export const dollsCloseSolids: Solid[] = [
  ...laneSolids,
  ...Object.entries(gates).flatMap(([name, line]) => solidLine('gate-' + name, line, 0.24, gateHigh)),
].map((s) => ({ ...s, id: 'dolls-close-' + s.id }))
