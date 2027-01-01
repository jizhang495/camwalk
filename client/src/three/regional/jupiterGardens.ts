import type { Vec2 } from '../../geo'
import { bend, corner, east, gable, west, type Plot } from './jupiterPlots'
import { offset, parallel, type Edge, type Yard } from './yardPlan'

const paving: NonNullable<Yard['paving']> = []
const edges: Edge[] = []
const shrubs: NonNullable<Yard['shrubs']> = []
const bins: NonNullable<Yard['bins']> = []
const drive = 'herringbone:#c0b7a6'
const brick = 'gault:#c8ae80:#dec7a1'
const soil = 'aggregate:#74614f'

// The field photograph shows the permanent hedge in place of the
// high temporary hoarding on the right of the older view.
function hedge(line: Vec2[], height: number, depth: number, tint: string) {
  edges.push({ kind: 'leaves', line, height, depth, tint, sprays: 2.8 })
}

// The mapped junction with the service road and the continuation
// of w1166026705 are left clear at either end of the field hedge.
const westEnd: Vec2[] = [
  [-1000.1, 4247.3],
  [-987.8, 4263.9],
]
const lane: Vec2[] = [westEnd[1], [-971.5, 4282.5], [-949.5, 4300.1]]
const tail: Vec2[] = [lane[2], [-906.7, 4327.1]]
export const trees: [number, number, number, number][] = [
  [...offset(westEnd, 7.924, 5.449), 7.121, 2.118],
  [...offset(westEnd, 11.386, 5.712), 6.687, 2.393],
]
function approach() {
  hedge(parallel(westEnd, 1.311, 9.063, 5.398), 2.804, 1.764, '#657136')
  hedge(parallel(westEnd, 9.488, 16.231, 5.732), 3.468, 2.099, '#77803e')
  for (let i = 0; i < 5; i++)
    shrubs.push([...offset(lane, 5.73 + i * 0.729, 4.993), 0.864 - 0.042 * (i % 3), '#8c8a43'])
  hedge(parallel(lane, 12.951, 20.66, 5.272), 2.94, 1.861, '#72813e')
  hedge(parallel(lane, 21.1, 36.98, 5.398), 3.648, 2.054, '#626d3b')
  // The pavement swings past the field on a mitre before the bend.
  hedge(
    [offset(lane, 37.341, 5.24), offset(lane, 45, 6.15), offset(lane, 52.34, 6.92)],
    3.212,
    1.887,
    '#80823f'
  )
  hedge(parallel(tail, 1.286, 17.622, 5.636), 3.518, 1.762, '#687040')
  hedge(parallel(tail, 18.04, 32.155, 5.586), 3.168, 1.739, '#798343')
  hedge(parallel(tail, 32.741, 45.836, 5.461), 2.628, 1.669, '#65713c')
}
function patch(p: Plot, l: number, r: number, a: number, b: number, finish: string, y = -0.033) {
  const { at } = p
  paving.push({ ring: [at(l, a), at(r, a), at(r, b), at(l, b)], finish, y })
}
function fence(a: Vec2, b: Vec2, height = 1.806) {
  edges.push({ kind: 'board', line: [a, b], height, tint: '#85735e' })
}
function wall(a: Vec2, b: Vec2, height = 1.784) {
  edges.push({ kind: 'wall', line: [a, b], height, tint: brick, coping: 'castConcrete:#d1bc99' })
}

// Slim beds line the uninterrupted pavement, with a paved break at
// each doorway. Low, mostly grey-green planting is visible by No. 8.
function frontage(p: Plot, right: boolean, depth: number) {
  const half = p.w / 2
  patch(p, -half, half, -0.136, depth + 0.12, drive)
  const l = right ? -half + 0.209 : 0.118
  const r = right ? -0.097 : half - 0.218
  patch(p, l, r, 0.033, depth - 0.138, soil, -0.016)
  for (let i = 0; i < 3; i++) {
    const x = l + ((i + 0.5) * (r - l)) / 3
    shrubs.push([
      ...p.at(x, depth * (i === 1 ? 0.537 : 0.411)),
      0.569 + i * 0.105,
      i === 0 ? '#788379' : '#738248',
    ])
  }
  const x = right ? half - 0.306 : -half + 0.306
  shrubs.push([...p.at(x, depth * 0.476), 0.533, '#61733c'])
  patch(p, -half + 0.101, half - 0.126, -p.d + 0.047, -p.d - (p === bend[0] ? 0.762 : 1.493), 'flags:#b5ad9a')
}

function driveways(plots: Plot[]) {
  for (let i = 1; i < plots.length; i++) {
    const a = plots[i - 1],
      b = plots[i],
      x = a.w / 2,
      z = -b.w / 2
    paving.push({
      ring: [a.at(x, 0.884), b.at(z, 0.884), b.at(z, -6.306), a.at(x, -6.306)],
      finish: drive,
      y: -0.034,
    })
    fence(a.at(x, -6.287), b.at(z, -6.287))
    if (i === 2 || i === 4) bins.push([...a.at(x + 0.534, -5.774), a.yaw, '#464e43'])
  }
}
function ends() {
  const p = gable,
    t = corner
  frontage(p, true, 3.211)
  frontage(t, true, 1.324)
  patch(p, -8.958, -p.w / 2, -5.906, 3.222, drive)
  patch(p, p.w / 2, 9.532, -6.193, 3.222, drive)
  wall(p.at(-8.841, 3.109), p.at(-8.841, -5.87))
  wall(p.at(-8.841, -5.87), p.at(-4.973, -5.87))
  wall(p.at(p.w / 2, -6.143), p.at(9.436, -6.143))
  wall(p.at(9.436, -6.143), p.at(9.436, 1.623))
  fence(p.at(-4.973, -5.87), p.at(-p.w / 2, -5.87))
  for (let i = 0; i < 5; i++)
    shrubs.push([
      ...p.at(3.28 + i * 0.673, 1.346 + 0.508 * (i % 2)),
      0.653 + 0.117 * (i % 3),
      i % 2 ? '#829940' : '#778147',
    ])
  patch(t, -6.191, -t.w / 2, -5.937, 1.387, drive)
  wall(t.at(-6.141, -5.816), t.at(-t.w / 2, -5.816))
}

// Pair of gates opposite the house beside the bend. The short
// apron stops at the back edge of Jupiter Way's pavement.
paving.push({
  ring: [
    [-939.5, 4276],
    [-935.9, 4271.1],
    [-934.052, 4272.458],
    [-937.652, 4277.358],
  ],
  finish: drive,
})
approach()
ends()
driveways(west)
const all = [...bend, ...east]
driveways(all)
for (const [i, p] of west.entries()) {
  if (!i) {
    patch(p, -p.w / 2, p.w / 2, -0.136, 1.169, soil)
    for (let j = 0; j < 8; j++)
      shrubs.push([...p.at(-2.306 + 0.651 * j, 0.529), 0.732 + 0.092 * (j % 2), '#748347'])
  } else frontage(p, i % 2 === 0, i < 2 ? 1.043 : 1.342)
}
for (const [i, p] of all.entries()) frontage(p, i % 2 === 0, 0.421)
for (const [p, dir] of [
  [west[4], 1],
  [bend[0], -1],
  [east[2], 1],
] as const) {
  const a = (dir * p.w) / 2
  wall(p.at(a, -4.919), p.at(a + dir * 0.76, -4.919))
  wall(p.at(a + dir * 0.76, -4.919), p.at(a + dir * 0.76, -14.081))
}
export const yards: Yard = { edges, paving, shrubs, bins }
