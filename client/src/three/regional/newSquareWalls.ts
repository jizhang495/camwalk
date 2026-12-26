import type { Vec2 } from '../../geo'
import { doorOf, garden, house, terraceAt, villa, villaAt } from './newSquarePlan'
import type { Edge, Yard } from './yardPlan'

// Garden walls round 35 to 49 New Square, along Willow Walk and on Fair Street.
// Every gate stands open, so its gap stays free. Seen in:
//   https://www.geograph.org.uk/photo/5941808 (28 May 2018), rails and piers of the terrace
//   https://www.geograph.org.uk/photo/7957089 (12 January 2025), the same from the square
//   https://www.geograph.org.uk/photo/6815448 (23 April 2021), Fair Street
// The wall of No 49 comes from the photographs of its list entry (autumn 2022):
//   https://britishlistedbuildings.co.uk/101346207
// The walls of the back gardens on Willow Walk are estimates between the ends
// that these photographs show.
const gault = 'stock:#b9bcab',
  pale = 'stock:#cfc8b4',
  cap = 'stone:#bdb5a3'
export type Pier = { at: Vec2; yaw: number; w: number; high: number; ball?: boolean; tint: string }
/** One leaf, drawn folded back against its pier. */
export type Leaf = { at: Vec2; yaw: number; w: number; high: number; kind: 'iron' | 'boards'; tint: string; bow?: number }
export const piers: Pier[] = []
export const leaves: Leaf[] = []
const edges: Edge[] = [],
  shrubs: NonNullable<Yard['shrubs']> = [],
  bins: NonNullable<Yard['bins']> = []

const yawTerrace = Math.atan2(-328.5 + 305.6, 795.5 - 718.8)
const line = (u: number, v: number, U: number): Vec2[] => [terraceAt(u, v), terraceAt(U, v)]

// The terrace: a pier at each party wall and at both sides of each gate.
const gap = 0.56
for (let i = 0; i < 13; i++) {
  const l = i * house,
    r = l + house,
    door = doorOf(i)
  const stops: [number, number][] = door === undefined ? [[l, r]] : [[l, l + door - gap], [l + door + gap, r]]
  const pier = (u: number) =>
    piers.push({ at: terraceAt(u, garden), yaw: yawTerrace, w: 0.34, high: 1.06, tint: gault })
  pier(Math.min(l, 80.05))
  for (const [from, to] of stops) {
    // At the middle of the terrace the gate pier is also the party pier.
    const a = from === l ? from + 0.17 : from + 0.34,
      b = to === r ? to - 0.17 : to - 0.34
    if (from !== l) pier(from + 0.17)
    if (to !== r && to - l > 0.4) pier(to - 0.17)
    if (b - a > 0.12) edges.push({ kind: 'rails', line: line(a, garden, b), height: 1, tint: gault, coping: cap })
  }
  if (door !== undefined)
    leaves.push({
      at: terraceAt(l + door + gap - 0.02, garden - 0.62),
      yaw: yawTerrace - Math.PI / 2,
      w: 0.92,
      high: 0.95,
      kind: 'iron',
      tint: '#25282a',
    })
}
piers.push({ at: terraceAt(79.9, garden), yaw: yawTerrace, w: 0.34, high: 1.06, tint: gault })
// Planting that the photographs of 2018 and 2025 show behind the rails.
edges.push(
  { kind: 'hedge', line: line(3 * house + 2.4, 1.6, 4 * house - 0.4), height: 1.25, depth: 0.5, tint: '#4f6f3a' },
  { kind: 'hedge', line: line(42.6, 1.6, 46.4), height: 1.15, depth: 0.5, tint: '#5f7f41' },
  { kind: 'hedge', line: line(2 * house + 2.4, 1.55, 3 * house - 0.4), height: 1.35, depth: 0.55, tint: '#5a7a3c' },
  { kind: 'leaves', line: line(5 * house - 1.6, 1, 5 * house - 0.8), height: 2.3, depth: 0.8, tint: '#4a6340' },
  { kind: 'leaves', line: line(7 * house + 1.5, 1.15, 7 * house + 2.9), height: 1.8, depth: 0.9, tint: '#7f9445' },
  { kind: 'hedge', line: line(10 * house + 1.4, 1.55, 11 * house - 2.6), height: 1.2, depth: 0.5, tint: '#4f7038' }
)
for (const [u, v, size, tint] of [
  [house + 2.9, 1.15, 1.15, '#a8687f'],
  [0.9, 1.1, 1.2, '#4c6d3b'],
  [6 * house + 3.4, 1.15, 0.8, '#6d8a8a'],
  [9 * house + 1.4, 1.2, 0.8, '#6f8a45'],
  [11 * house + 1.6, 1.15, 0.9, '#4f7038'],
] as const)
  shrubs.push([...terraceAt(u, v), size, tint])
for (const [u, tint] of [
  [1 * house + 5.4, '#2c2f31'],
  [4 * house + 5.3, '#2c2f31'],
  [4 * house + 4.6, '#3a6b45'],
  [8 * house + 0.9, '#2c2f31'],
  [10 * house + 0.8, '#3d5f8c'],
] as const)
  bins.push([...terraceAt(u, 1.05), yawTerrace, tint])

// No 49: a wall with boards and beech behind it up to a tall gate, then a higher wall.
const front = 1.5,
  gate = -29.4,
  corner = terraceAt(-47.3, front),
  west: Vec2 = [673.2, -348.8]
edges.push(
  { kind: 'wall', line: line(-47.3, front, gate - 1.05), height: 1.25, tint: gault, coping: cap },
  { kind: 'board', line: line(-47, front - 0.24, gate - 1.05), height: 2, tint: '#5b4a3b' },
  { kind: 'leaves', line: line(-46.4, front - 1, gate - 1.6), height: 2.9, depth: 1.1, tint: '#8a7446' },
  { kind: 'wall', line: line(gate + 1.05, front, -1.7), height: 1.75, tint: gault, coping: cap },
  { kind: 'wall', line: [west, corner], height: 1.9, tint: gault, coping: cap }
)
for (const s of [-1, 1])
  piers.push({
    at: terraceAt(gate + s * 0.98, front),
    yaw: yawTerrace,
    w: 0.46,
    high: 2.2,
    ball: true,
    tint: gault,
  })
leaves.push({
  at: terraceAt(gate + 0.72, front - 0.78),
  yaw: yawTerrace - Math.PI / 2,
  w: 1.3,
  high: 2.05,
  kind: 'boards',
  tint: '#23282a',
  bow: 0.25,
})

// The two ends of the wall on Short Street.
piers.push(
  { at: corner, yaw: yawTerrace, w: 0.32, high: 1.96, tint: gault },
  { at: west, yaw: 0, w: 0.34, high: 1.96, tint: gault }
)

// Willow Walk, south side.
const way = Math.atan2(351.75 - 350.6, 713 - 697.3)
const kerb = (x: number): number => -351.5 - ((x - 667.9) * 10.1) / 135.7 + 3.12
const along = (from: number, to: number): Vec2[] => [
  [from, kerb(from)],
  [to, kerb(to)],
]
edges.push(
  { kind: 'wall', line: [[673.35, -348.8], [676.9, kerb(676.9)]], height: 1.5, tint: gault, coping: cap },
  { kind: 'wall', line: along(697.5, 700.4), height: 2, tint: gault, coping: cap },
  { kind: 'wall', line: along(701.6, 713), height: 2, tint: gault, coping: cap },
  { kind: 'wall', line: along(732.9, 742), height: 2, tint: gault, coping: cap },
  { kind: 'wall', line: along(743.2, 755.4), height: 2, tint: gault, coping: cap },
  { kind: 'wall', line: along(756.6, 764.6), height: 2, tint: gault, coping: cap }
)
for (const x of [677.1, 680.6]) piers.push({ at: [x, kerb(x)], yaw: way, w: 0.4, high: 1.85, tint: gault })
for (const x of [764.8, 768.9]) piers.push({ at: [x, kerb(x)], yaw: way, w: 0.4, high: 2.05, tint: gault })
for (const x of [678.07, 679.63])
  leaves.push({ at: [x, kerb(x) + 0.02], yaw: way + Math.PI, w: 1.52, high: 1.7, kind: 'boards', tint: '#4b443c' })
for (const x of [701, 742.6, 756])
  leaves.push({ at: [x, kerb(x) + 0.02], yaw: way + Math.PI, w: 1.2, high: 1.95, kind: 'boards', tint: '#4e5a50' })

// Fair Street: pale brick with a boarded gate beside the homes and an open drive.
const fair = (t: number): Vec2 => [805.55 - 2.35 * t, -315.2 - 23.6 * t]
const sideways = Math.atan2(23.6, -2.35)
edges.push(
  { kind: 'wall', line: [fair(0.01), fair(0.3)], height: 1.9, tint: pale, coping: cap },
  { kind: 'wall', line: [fair(0.45), fair(0.93)], height: 1.9, tint: pale, coping: cap }
)
for (const t of [0.31, 0.44]) piers.push({ at: fair(t), yaw: sideways, w: 0.42, high: 2.15, tint: pale })
leaves.push({ at: fair(0.965), yaw: sideways + Math.PI, w: 1.45, high: 1.85, kind: 'boards', tint: '#5a5148' })

/** Boarded gates that are shut, as walls for the planner. The others stand folded back. */
export const shut: [string, Vec2[], number, number][] = leaves
  .filter(({ kind, bow }) => kind === 'boards' && !bow)
  .map(({ at: [x, z], yaw, w }, i) => [
    'gate-' + i,
    [
      [x - (Math.cos(yaw) * w) / 2, z + (Math.sin(yaw) * w) / 2],
      [x + (Math.cos(yaw) * w) / 2, z - (Math.sin(yaw) * w) / 2],
    ],
    0.1,
    1.9,
  ])
// Ways in behind the open gates: to the door of No 49, to the side door of No 48
// and off Fair Street. Their courses and finishes are estimates.
const entry = (villa.l + villa.r) / 2,
  gravel = 'aggregate:#b9ab92'
const paving: NonNullable<Yard['paving']> = [
  { ring: [terraceAt(gate - 0.7, 1.55), terraceAt(gate + 0.7, 1.55), villaAt(entry + 0.8, 1.2), villaAt(entry - 0.8, 1.2)], finish: gravel },
  { ring: [terraceAt(-1.62, 1.6), terraceAt(-0.45, 1.6), terraceAt(-0.45, -6), terraceAt(-1.62, -6)], finish: 'flags:#b9b1a1' },
  { ring: [fair(0.32), fair(0.43), [798.2, -325.9], [798.4, -322.4]], finish: gravel },
]
export const yard: Yard = { paving, edges, shrubs, bins }
/** Name plates: https://www.geograph.org.uk/photo/5941808 has the first, the list entry photographs the second. */
export const plates = {
  square: { at: terraceAt(-45.6, front + 0.36), yaw: yawTerrace },
  willow: { at: [675.9, -349.11] as Vec2, yaw: Math.atan2(-348.8 - kerb(676.9), 676.9 - 673.35) + Math.PI },
}
