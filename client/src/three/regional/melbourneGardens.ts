import type { Vec2 } from '../../geo'
import { houses, mainDepth, rearRooms, rowAt, rowLong, rowYaw } from './melbourneRowPlan'
import { blockRail, blockRailAt, collegeAt } from './parksideCollegePlan'
import { tallAt } from './parksideRowPlan'
import { parked, type Edge, type Yard } from './yardPlan'

// Front gardens, walls and rails along the footpath of Melbourne Place, and the gateway of the
// college drive on Parkside. Figures only, no drawing. Seen in:
//   https://www.geograph.org.uk/photo/1257487 and /1257490 (17 February 2009), hedges, dwarf walls,
//     piers, dark rails on the college side, grey lamps, five bollards at the Parkside end
//   https://www.geograph.org.uk/photo/3986410 (15 March 2014), clipped hedge and magnolia
//   https://www.geograph.org.uk/photo/6654796 (14 April 2019), rails between pale piers
//   https://www.geograph.org.uk/photo/7873700 (28 July 2023), walls and gate of No. 2
//   https://www.geograph.org.uk/photo/6445752 (27 October 2018), brick wall near Parkside
//   https://www.geograph.org.uk/photo/6027811 (29 August 2018) and /5781321, the college gateway
// Which house has which hedge or shrub is an estimate away from those views.
const brick = 'stock:#bdb6a2',
  old = 'stock:#a59f94',
  cap = 'stone:#bdb5a3'
const edges: NonNullable<Yard['edges']> = [],
  shrubs: NonNullable<Yard['shrubs']> = [],
  paving: NonNullable<Yard['paving']> = []

/** Middle of the footpath, measured out from the row. */
export const pathAt = (s: number) => 7.82 - 0.00966 * s
/** Paving beside the path lies just under the edge of its slabs, where feet stay on the ground. */
const beside = -0.02
/** Half the width of its slabs. */
export const pathHalf = 1.5
/** Garden walls stand just clear of the slabs. */
const front = (s: number) => pathAt(s) - pathHalf - 0.16

export type Pier = { at: Vec2; yaw: number; high: number; size: number; tint: string; ball?: boolean }
export const piers: Pier[] = []
const pier = (s: number, high = 1.2) =>
  piers.push({ at: rowAt(s, front(s)), yaw: rowYaw, high, size: 0.36, tint: brick })

/** Half the free width at a garden gate, which stands open. */
const gap = 0.55
/** Open gate leaves, folded back into the gardens. */
export const leaves: { from: Vec2; to: Vec2 }[] = []
type Garden = { wall: Edge['kind']; hedge?: number; tint?: string }
const gardens: Record<number, Garden> = {
  16: { wall: 'wall', hedge: 1.75, tint: '#46663a' },
  15: { wall: 'rails' },
  14: { wall: 'wall', hedge: 1.9, tint: '#557a3f' },
  13: { wall: 'rails', hedge: 1.6, tint: '#4f7038' },
  12: { wall: 'wall' },
  11: { wall: 'rails', hedge: 1.65, tint: '#4a6b3c' },
  10: { wall: 'wall', hedge: 1.6, tint: '#4d6c39' },
  9: { wall: 'rails', hedge: 1.75, tint: '#46603c' },
  8: { wall: 'wall', hedge: 1.35, tint: '#7f9a6a' },
  7: { wall: 'wall', hedge: 1.75, tint: '#48643a' },
  6: { wall: 'rails' },
  5: { wall: 'wall', hedge: 1.6, tint: '#5a7a42' },
  4: { wall: 'rails', hedge: 1.5, tint: '#4d6c39' },
  3: { wall: 'wall' },
  2: { wall: 'wall' },
  1: { wall: 'wall', hedge: 1.6, tint: '#4a6b3c' },
}
const greens = ['#4c6d3b', '#5d7f45', '#6f8a45', '#4f7038', '#7d9552']
houses.forEach(({ no, l, r, door }, i) => {
  const d = l + door.at,
    g = gardens[no]
  for (const s of [d - gap - 0.18, d + gap + 0.18]) pier(s)
  const line = (a: number, b: number, back = 0): Vec2[] => [
    rowAt(a, front(a) - back),
    rowAt(b, front(b) - back),
  ]
  for (const [a, b] of [
    [l + (i ? 0.02 : 0.1), d - gap - 0.36],
    [d + gap + 0.36, r - 0.02],
  ]) {
    if (b - a < 0.12) continue
    edges.push({
      kind: g.wall,
      line: line(a, b),
      height: g.wall === 'rails' ? 1.25 : 0.85,
      tint: brick,
      coping: cap,
    })
    if (g.hedge && b - a > 1)
      edges.push({
        kind: 'hedge',
        line: line(a + 0.15, b - 0.1, 0.52),
        height: g.hedge,
        depth: 0.7,
        tint: g.tint!,
      })
  }
  leaves.push({ from: rowAt(d - gap, front(d) - 0.05), to: rowAt(d - gap + 0.06, front(d) - 1) })
  // Slabs from the gate to the foot of the steps.
  paving.push({
    ring: [
      rowAt(d - 0.6, 0),
      rowAt(d + 0.6, 0),
      rowAt(d + 0.52, front(d) + 0.2),
      rowAt(d - 0.52, front(d) + 0.2),
    ],
    finish: 'flags:#bcb5a7',
    y: beside,
  })
  // Low wall between neighbours.
  if (i)
    edges.push({
      kind: 'wall',
      line: [rowAt(l, 0.12), rowAt(l, front(l) - 0.12)],
      height: 0.95,
      tint: old,
      depth: 0.2,
      coping: cap,
    })
  const w = r - d - 1.2
  shrubs.push(
    [...rowAt(d + 1 + w * 0.35, 1.15), 0.9 + (no % 3) * 0.12, greens[no % 5]],
    [...rowAt(d + 1 + w * 0.7, 2.9), 1.15 + (no % 4) * 0.13, greens[(no + 2) % 5]]
  )
  if (no % 2) shrubs.push([...rowAt(d + 1.1 + w * 0.2, 3.6), 1, greens[(no + 3) % 5]])
})
// The two ends of the row.
for (const [s, to] of [
  [0.13, 0.5],
  [rowLong - 0.1, 0.1],
])
  edges.push({
    kind: 'wall',
    line: [rowAt(s, to), rowAt(s, front(s) + 0.1)],
    height: 1.2,
    tint: old,
    coping: cap,
  })

// Yards behind the row. The 2022 height survey shows walls and sheds of 2 to 2.5 m some 15 to 16 m
// behind the fronts. Their brick and the lower walls between the yards are estimates.
const yardEnd = -15.6
edges.push({
  kind: 'wall',
  line: [rowAt(9.3, yardEnd), rowAt(48, yardEnd), rowAt(rowLong - 0.1, yardEnd)],
  height: 2.1,
  tint: old,
  coping: cap,
})
// The garages at the north end close the yards of 15 and 16.
edges.push({
  kind: 'wall',
  line: [rowAt(0.13, -5.2), rowAt(0.05, -14.75)],
  height: 2.1,
  tint: old,
  coping: cap,
})
for (const s of [...houses.slice(1).map((h) => h.l), rowLong - 0.1]) {
  const room = rearRooms.filter(([l, r]) => s > l - 0.12 && s < r + 0.12).map(([, , back]) => back)
  edges.push({
    kind: 'wall',
    line: [rowAt(s, -Math.max(mainDepth(s - 0.05), ...room) - 0.06), rowAt(s, s < 9 ? -14.75 : yardEnd + 0.15)],
    height: 1.65,
    tint: old,
    depth: 0.2,
    coping: cap,
  })
}

// College side: dark rails with greenery behind them, then an old brick wall near Parkside.
const across = (s: number, more = 0): Vec2 => rowAt(s, pathAt(s) + pathHalf + 0.18 + more)
export const collegeRails: Vec2[][] = [
  [blockRailAt(...blockRail[0]), across(-20.6), across(-8), across(6), across(22)],
  [across(22), across(38), across(54), across(70), across(89.8)],
]
for (const [a, b, high, tint] of [
  [-19, 3, 1.9, '#4a673a'],
  [4.5, 16.5, 2.3, '#54743d'],
  [26, 39, 2.1, '#48643a'],
  [41, 50, 1.7, '#5b7a40'],
  [55, 63, 2.4, '#4a673a'],
  [64.5, 88.5, 2, '#50703b'],
] as const)
  edges.push({
    kind: 'leaves',
    // From south to north, since most sprays grow on the right of the line, here towards the path.
    line: [across(b, 0.75), across((a + b) / 2, 0.7), across(a, 0.75)],
    height: high,
    tint,
    depth: 0.95,
    sprays: 11,
  })
edges.push(
  {
    kind: 'wall',
    line: [across(89.9), across(100), across(109.6)],
    height: 2.35,
    tint: 'stock:#a38f7c',
    coping: 'stock:#8f7f70',
    depth: 0.3,
  },
  // East side between No. 1 and York House.
  {
    kind: 'wall',
    line: [rowAt(rowLong + 0.15, front(86)), rowAt(97, front(97)), rowAt(108.4, 4.9)],
    height: 2.2,
    tint: 'stock:#a8a194',
    coping: 'stock:#8f8a80',
    depth: 0.3,
  }
)
export const lamps = [12, 48.5, 84].map((s) => ({ at: across(s, -0.12), yaw: rowYaw + Math.PI }))
/** The photographs show five. Four stand here, so that a walker can pass between them. */
export const bollards = [-2.3, -0.8, 0.8].map((v) => rowAt(122.6, pathAt(122.6) + v))
export const trees: [number, number, number, number, string?][] = [
  [...rowAt(8, 12.4), 11, 7.5, 'Acer'],
  [...rowAt(33, 12.6), 12, 8],
  [...rowAt(43.5, 12.2), 9, 6, 'Acer'],
  [...rowAt(58.5, 12.2), 11, 7],
  // In the gardens of 10, 5 and 4.
  [...rowAt(36.6, 4.2), 9.5, 6.5],
  [...rowAt(63.2, 3.9), 5.5, 4.2, 'Magnolia'],
  [...rowAt(69, 3.8), 5.2, 3.8, 'Acer'],
]

// Gateway of the college between 25 and 27 Parkside: tall brick walls, two piers and blue
// lattice gates that stand open against the walls.
export const gateway = { left: 24.35, right: 29, front: 0.9, high: 2.15, leaf: 2.05 }
const { left, right, high } = gateway
for (const [u, from, to] of [
  [left, 0.55, -25.4],
  [right, 0.55, -22.9],
])
  edges.push({
    kind: 'wall',
    line: [tallAt(u, from), tallAt(u, (from + to) / 2), tallAt(u, to)],
    height: high,
    tint: 'stock:#a19a8b',
    coping: 'stock:#8b857a',
    depth: 0.34,
  })
const yaw = Math.atan2(tallAt(0, 0)[1] - tallAt(1, 0)[1], tallAt(1, 0)[0] - tallAt(0, 0)[0])
for (const u of [left, right])
  piers.push({ at: tallAt(u, gateway.front), yaw, high: 2.55, size: 0.62, tint: 'stock:#a19a8b' })
/** Lattice leaves from their hinges into the drive, along the walls. */
export const gates = [
  { from: tallAt(left + 0.42, 0.5), to: tallAt(left + 0.36, 0.5 - gateway.leaf) },
  { from: tallAt(right - 0.42, 0.5), to: tallAt(right - 0.36, 0.5 - gateway.leaf) },
]
export const gateYaw = yaw
/** White boards of the college with a blue badge, one on the right pier and one on the rails of No. 25. */
export const boards: { at: Vec2; w: number; h: number; y: number }[] = [
  { at: tallAt(right + 0.02, gateway.front + 0.335), w: 0.56, h: 1.05, y: 1.55 },
  { at: tallAt(23.62, 3.02), w: 0.85, h: 1.25, y: 0.95 },
]
// Flags between the gateway and the pavement, then the tarmac yard before the south front.
for (const ring of [
  [
    [23.12, -0.7],
    [24.75, -0.7],
    [24.75, 3.1],
    [23.12, 3.1],
  ],
  [
    [28.5, 0.6],
    [29.9, 0.6],
    [29.9, 3.1],
    [28.5, 3.1],
  ],
] as Vec2[][])
  paving.push({ ring: ring.map(([u, v]) => tallAt(u, v)), finish: 'pavement:#cbc5b9', y: -0.041 })
paving.push({
  ring: (
    [
      [1.8, 4.8],
      [50.6, 4.8],
      [51.4, 14.4],
      [29.2, 14.4],
      [28.7, 35.6],
      [15.4, 35.6],
      [14, 29],
      [1.8, 24],
    ] as Vec2[]
  ).map(([u, v]) => collegeAt(u, v)),
  finish: 'asphalt:#a5a3a0',
  y: beside,
})
// Tarmac round the front and the north end of the block, up to the slabs of the path.
paving.push({
  ring: (
    [
      [-1, -0.05],
      [14.5, -0.05],
      [14.5, -8.6],
      [16.2, -9.4],
      [17, -3.7],
      [17.4, 2.5],
      [-1, 2.3],
    ] as Vec2[]
  ).map(([u, v]) => blockRailAt(u, v)),
  finish: 'asphalt:#a5a3a0',
  y: beside,
})
/** Cars seen beside the hall in 2018. Their places are estimates. */
const cars = [18.4, 21.1, 23.8, 29.2].map((v, i) =>
  parked(collegeAt(26, v), collegeAt(29, v), [3, 0, 5, 1][i], [1, 0.95, 1, 0.92][i])
)
for (const [u, v, size, tint] of [
  [31, 13.4, 1.1, 0],
  [33.2, 13.5, 0.9, 2],
  [35.6, 13.4, 1.2, 1],
  [38.4, 13.5, 1, 4],
] as const)
  shrubs.push([...collegeAt(u, v), size, greens[tint]])
export const melbourneYard: Yard = { edges, shrubs, paving, cars }
