import type { Vec2 } from '../../geo'
import { landingOf, risersOf, wideOf, tread, type Stoop } from './maidsRowPlan'
import type { PlacePlan } from './places'
import { frameAt, type Frame } from './solidSpans'

// 39 to 71 Maids' Causeway and 1 to 10 Brunswick Walk. Each front has its own frame: metres
// from its left end as seen from the street, then metres out. This file holds no drawing
// code, because the route planner reads the steps, porches, garden walls and railings below.
// Party walls follow the stacks and steps of the roofs in the 2022 height survey of the
// Environment Agency and the photographs named in the models, about 0.4 m either way.

type Line = { a: Vec2; b: Vec2; w: number }
const line = (a: Vec2, b: Vec2): Line => ({ a, b, w: Math.hypot(b[0] - a[0], b[1] - a[1]) })
const on = ([x, z]: Vec2, [u, v]: Vec2, d: number): Vec2 => {
  const w = Math.hypot(u - x, v - z)
  return [x + ((u - x) * d) / w, z + ((v - z) * d) / w]
}
const bend: Vec2 = [888.3, -445],
  start: Vec2 = [846.7, -440.7],
  end: Vec2 = [909.7, -449.8],
  joint = on(start, bend, 36),
  after = on(bend, end, 1.8)
/**
 * The mapped front of 39 to 53 bends between Nos 49 and 51. No 49 is flat in the
 * photographs, so it stands on a straight line which cuts that corner by 16 cm.
 */
export const rows = {
  low: line(start, joint),
  n49: line(joint, after),
  tall: line(after, end),
  east: line([914.2, -450.7], [964.4, -461]),
  walk: line([819.8, -536.4], [815, -470.3]),
}
export type RowName = keyof typeof rows
export const frameOfRow = (name: RowName): Frame => {
  const { a, b } = rows[name]
  return frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
}

/** Front doors at the head of stone steps: along the front, and height over the garden. */
export type Step = Omit<Stoop, 'at'> & { at: RowName }
export const steps = {
  no41: { at: 'low', x: 9.15, high: 1.45 },
  no43: { at: 'low', x: 16.2, high: 1.45 },
  no45: { at: 'low', x: 23.2, high: 1.45 },
  no47: { at: 'low', x: 30.2, high: 1.45 },
  no49: { at: 'n49', x: 5.75, high: 0.74 },
  no51: { at: 'tall', x: 5.45, high: 0.74 },
  no53: { at: 'tall', x: 17.6, high: 0.74 },
  no57: { at: 'east', x: 5.6, high: 0.93 },
  no59: { at: 'east', x: 10.7, high: 0.93 },
  no61: { at: 'east', x: 16.3, high: 0.93 },
  no63: { at: 'east', x: 22.5, high: 0.93 },
  no65: { at: 'east', x: 28.45, high: 0.93 },
  no67: { at: 'east', x: 34.15, high: 0.93 },
  no69: { at: 'east', x: 40.35, high: 0.93 },
} satisfies Record<string, Step>
export type StepName = keyof typeof steps
export const flights = Object.entries(steps) as [StepName, Step][]
const asStoop = (s: Step) => s as unknown as Stoop
/** How far a flight comes forward from the wall, and its width. */
export const outOf = (s: Step) => landingOf(asStoop(s)) + (risersOf(asStoop(s)) - 1) * tread
export const wide = (s: Step) => wideOf(asStoop(s))

/** The middle of the road, w36884541. The garden walls stand this far behind it, along the pavement. */
const road: Vec2[] = [
  [844.7, -429.4],
  [891, -436.1],
  [915.4, -440.3],
  [977.4, -452.6],
]
export const wallLine = 5.05
const away = ([x, z]: Vec2) =>
  Math.min(
    ...road.slice(1).map((b, i) => {
      const a = road[i],
        [p, q] = [b[0] - a[0], b[1] - a[1]],
        t = Math.max(0, Math.min(1, ((x - a[0]) * p + (z - a[1]) * q) / (p * p + q * q)))
      return Math.hypot(x - a[0] - t * p, z - a[1] - t * q)
    })
  )
/** Metres from a front to the garden wall, straight out from a place along it. */
export function reach(name: RowName, x: number) {
  if (name === 'walk') return walkWall
  const at = frameOfRow(name)
  let v = 0
  while (v < 9 && away(at(x, v)) > wallLine) v += 0.02
  return v
}

// Brunswick Walk, from its north end: two white houses of 10 m each, then eight of 5 m.
export const walkWall = 1.5
export const white = [
  { l: 0, door: 4.95 },
  { l: 10.15, door: 4.95 },
]
export const small = Array.from({ length: 8 }, (_, i) => ({ l: 20.3 + i * 5, w: i < 7 ? 5 : 11 }))
/** Lattice porches with lead roofs. `foot` is the height of their floor over the garden. */
export const porch = { half: 1.03, out: 0.9, foot: 0.44, steps: 2, going: 0.26 }
/** Two low steps before the doors of Nos 1 to 8. */
export const doorsteps = small.slice(0, 7).map(({ l }) => ({ x: l + 3.85, half: 0.62, out: 0.62 }))
/** The high screen wall before No 1, with a green door. */
export const screen = { from: 56.4, to: 66.1, high: 2.45, door: [62.6, 63.55] as Vec2 }

type Kind = 'rails' | 'hedge' | 'wall' | 'bare'
/** What stands along the pavement: railings, a hedge behind a dwarf wall, or a wall alone. */
type Fence = { at: RowName; from: number; to: number; kind: Kind; gates: number[] }
const gate = 0.56
export const fences: Fence[] = [
  { at: 'low', from: 0.25, to: 8, kind: 'rails', gates: [7.35] },
  { at: 'low', from: 8, to: 15.1, kind: 'rails', gates: [steps.no41.x] },
  { at: 'low', from: 15.1, to: 22.1, kind: 'rails', gates: [steps.no43.x] },
  { at: 'low', from: 22.1, to: 29.1, kind: 'hedge', gates: [steps.no45.x] },
  { at: 'low', from: 29.1, to: 36, kind: 'hedge', gates: [steps.no47.x] },
  { at: 'n49', from: 0, to: 7.5, kind: 'rails', gates: [steps.no49.x] },
  { at: 'tall', from: 0.1, to: 6.65, kind: 'rails', gates: [steps.no51.x] },
  { at: 'tall', from: 6.65, to: 19.4, kind: 'wall', gates: [steps.no53.x] },
  { at: 'east', from: 1.1, to: 4.6, kind: 'hedge', gates: [] },
  { at: 'east', from: 4.6, to: 9.6, kind: 'hedge', gates: [steps.no57.x] },
  { at: 'east', from: 9.6, to: 15.2, kind: 'hedge', gates: [steps.no59.x] },
  { at: 'east', from: 15.2, to: 21.5, kind: 'hedge', gates: [steps.no61.x] },
  { at: 'east', from: 21.5, to: 27.4, kind: 'wall', gates: [steps.no63.x] },
  { at: 'east', from: 27.4, to: 32.9, kind: 'rails', gates: [steps.no65.x] },
  { at: 'east', from: 32.9, to: 39.1, kind: 'hedge', gates: [steps.no67.x] },
  { at: 'east', from: 39.1, to: 45.4, kind: 'wall', gates: [steps.no69.x] },
  { at: 'east', from: 45.4, to: 50.9, kind: 'rails', gates: [] },
]
export const tall: Record<Kind, number> = { rails: 1.15, hedge: 1.35, wall: 0.72, bare: 0.4 }
export type Run = { kind: Kind; line: [Vec2, Vec2]; high: number; at: RowName }
/** Straight pieces of the fences between their gates. */
export const runs: Run[] = fences.flatMap(({ at, from, to, kind, gates }) => {
  const f = frameOfRow(at),
    p = (x: number): Vec2 => f(x, reach(at, x)),
    stops = [from, ...gates.flatMap((x) => [x - gate, x + gate]), to]
  return Array.from({ length: stops.length / 2 }, (_, i) => [stops[2 * i], stops[2 * i + 1]])
    .filter(([a, b]) => b - a > 0.25)
    .map(([a, b]) => ({ at, kind, line: [p(a), p(b)] as [Vec2, Vec2], high: tall[kind] }))
})
/** Railings, hedges or walls between two gardens, from the house to the pavement. */
export const sides: { at: RowName; x: number; kind: Kind; high: number }[] = [
  { at: 'low', x: 0.25, kind: 'hedge', high: 1.3 },
  { at: 'low', x: 8, kind: 'hedge', high: 1.25 },
  { at: 'low', x: 15.1, kind: 'rails', high: 1 },
  { at: 'low', x: 22.1, kind: 'rails', high: 1 },
  { at: 'low', x: 29.1, kind: 'hedge', high: 1.2 },
  { at: 'low', x: 35.95, kind: 'hedge', high: 1.2 },
  { at: 'tall', x: 0.05, kind: 'wall', high: 0.9 },
  { at: 'tall', x: 6.65, kind: 'wall', high: 0.9 },
  { at: 'tall', x: 19.4, kind: 'wall', high: 0.9 },
  { at: 'east', x: 1.1, kind: 'hedge', high: 1.35 },
  { at: 'east', x: 4.6, kind: 'hedge', high: 1.35 },
  { at: 'east', x: 9.6, kind: 'hedge', high: 1.3 },
  { at: 'east', x: 15.2, kind: 'hedge', high: 1.3 },
  { at: 'east', x: 21.5, kind: 'rails', high: 1 },
  { at: 'east', x: 27.4, kind: 'rails', high: 1 },
  { at: 'east', x: 32.9, kind: 'wall', high: 0.9 },
  { at: 'east', x: 39.1, kind: 'wall', high: 0.9 },
  { at: 'east', x: 45.4, kind: 'wall', high: 0.8 },
  { at: 'east', x: 50.9, kind: 'wall', high: 1.1 },
]
export const sideLine = ({ at, x }: (typeof sides)[number]): [Vec2, Vec2] => {
  const f = frameOfRow(at)
  return [f(x, 0.1), f(x, reach(at, x) - 0.14)]
}

/** Dwarf walls along Brunswick Walk, open at the steps of each door. */
export const dwarfs: Vec2[] = (() => {
  const doors = [...white.map((h) => h.l + h.door), ...doorsteps.map((d) => d.x)],
    stops = [0.15, ...doors.flatMap((x) => [x - 0.72, x + 0.72]), screen.from]
  return Array.from({ length: stops.length / 2 }, (_, i): Vec2 => [stops[2 * i], stops[2 * i + 1]])
})()
export const dwarfHigh = 0.42
/** Black posts and three rails beside the grass, with a gap where a path crosses. */
export const common = { out: 3.85, high: 0.92, spans: [[-1.4, 31.4], [33.6, 66.4]] as Vec2[] } // prettier-ignore

export const shrubs: [name: RowName, x: number, out: number, size: number, tint: string][] = [
  ['low', 1.6, 1.5, 1.25, '#4f7038'],
  ['low', 3.7, 3.4, 1, '#6f8a45'],
  ['low', 5.7, 1.6, 1.5, '#53763a'],
  ['low', 12.4, 2.2, 0.75, '#4f7038'],
  ['low', 19.8, 1.8, 0.95, '#7a5146'],
  ['low', 21.2, 3.2, 1.05, '#5d7f45'],
  ['low', 26.8, 3.4, 0.95, '#8a5a3c'],
  ['low', 28.1, 1.6, 0.9, '#a9a24c'],
  ['low', 33.6, 2.6, 1.05, '#53763a'],
  ['n49', 1.1, 1.6, 0.95, '#4f7038'],
  ['n49', 3.4, 3.2, 1, '#6f8a45'],
  ['tall', 1.9, 1.7, 1.1, '#5d7f45'],
  ['tall', 3.2, 3.3, 0.8, '#3f6030'],
  ['tall', 9.4, 2.2, 1, '#8c3f3a'],
  ['tall', 13.8, 2.6, 1.05, '#53763a'],
  ['east', 2.8, 2.6, 1.35, '#3f6030'],
  ['east', 7.6, 2.9, 1.3, '#5d7f45'],
  ['east', 13.2, 2.8, 1.35, '#a9a24c'],
  ['east', 19, 3, 1.35, '#8a5a3c'],
  ['east', 25.4, 3, 1.5, '#4f7038'],
  ['east', 31.2, 2.8, 0.95, '#7a6a48'],
  ['east', 36.8, 2.7, 1.4, '#53763a'],
  ['east', 43.6, 2.7, 0.8, '#6f8a45'],
  ['east', 47.1, 2.3, 1.15, '#53763a'],
  ['east', 49.6, 2.4, 0.9, '#5d7f45'],
  ['walk', 1.2, 0.75, 0.6, '#53763a'],
  ['walk', 7.6, 0.75, 0.7, '#7a5146'],
  ['walk', 12.4, 0.75, 0.65, '#5d7f45'],
  ['walk', 17.9, 0.75, 0.8, '#53763a'],
  ['walk', 21.6, 0.75, 0.75, '#6f8a45'],
  ['walk', 27, 0.75, 0.85, '#4f7038'],
  ['walk', 31.4, 0.75, 0.7, '#5d7f45'],
  ['walk', 36.8, 0.75, 0.8, '#53763a'],
  ['walk', 42.2, 0.75, 0.7, '#6f8a45'],
  ['walk', 46.6, 0.75, 0.85, '#4f7038'],
]
export const shrubAt = ([name, x, out]: (typeof shrubs)[number]) => frameOfRow(name)(x, out)

/** The iron gate and lantern pier between No 71 and No 73, in the frame of the row. */
export const lampPier: Vec2 = [51.35, 0]

type Solids = NonNullable<PlacePlan['solids']>
const quad = (at: Frame, l: number, r: number, near: number, far: number): [Vec2, Vec2, Vec2, Vec2] => [
  at(l, near),
  at(r, near),
  at(r, far),
  at(l, far),
]
/** Steps at the side doors of Nos 39, 55 and 71: left, right, near and far in the frame of the row. */
export const sideSteps: [name: string, at: RowName, span: [number, number, number, number], high: number][] = [
  ['no39', 'low', [-1.14, 0.05, -3.7, -5.1], 0.42],
  ['no55', 'east', [-0.63, 0.05, -4.5, -5.95], 0.46],
  ['no71', 'east', [rows.east.w - 0.05, rows.east.w + outOf({ at: 'east', x: 0, high: 0.75 }), -5.5, -6.9], 1.6],
]
export const solids: Solids = [
  ...sideSteps.map(([name, at, [l, r, near, far], high]): Solids[number] => [
    'side-steps-' + name,
    quad(frameOfRow(at), l, r, near, far),
    high,
  ]),
  ...flights.map(([name, s]): Solids[number] => {
    const at = frameOfRow(s.at),
      half = wide(s) / 2 + 0.04
    return ['steps-' + name, quad(at, s.x - half, s.x + half, outOf(s), -0.05), s.high + 0.9]
  }),
  ...white.map(({ l, door }, i): Solids[number] => [
    'porch-' + i,
    quad(frameOfRow('walk'), l + door - porch.half, l + door + porch.half, porch.out, -0.05),
    3.1,
  ]),
  ...white.map(({ l, door }, i): Solids[number] => [
    'porch-steps-' + i,
    quad(frameOfRow('walk'), l + door - 0.7, l + door + 0.7, porch.out + porch.steps * porch.going, porch.out),
    0.3,
  ]),
  ...doorsteps.map(({ x, half, out }, i): Solids[number] => [
    'walk-steps-' + i,
    quad(frameOfRow('walk'), x - half, x + half, out, -0.05),
    0.3,
  ]),
  ...shrubs
    .filter((s) => s[3] > 0.94)
    .map((s, i): Solids[number] => {
      const [u, v] = shrubAt(s),
        r = 0.4 * s[3]
      return ['shrub-' + i, [[u - r, v - r], [u + r, v - r], [u + r, v + r], [u - r, v + r]], 0.95 * s[3]] // prettier-ignore
    }),
]
const walkAt = frameOfRow('walk')
export const screenLines: Vec2[][] = [
  [walkAt(screen.from, 0.05), walkAt(screen.from, walkWall), walkAt(screen.door[0], walkWall)],
  [walkAt(screen.door[1], walkWall), walkAt(screen.to, walkWall), walkAt(screen.to, 0.05)],
]
export const commonLines: Vec2[][] = common.spans.map(([l, r]) => [walkAt(l, common.out), walkAt(r, common.out)])
export const walls: NonNullable<PlacePlan['walls']> = [
  ...runs.map(({ kind, line, high }, i): [string, Vec2[], number, number] => [
    'front-' + i,
    line,
    kind === 'hedge' ? 0.55 : 0.3,
    high,
  ]),
  ...sides.map((s, i): [string, Vec2[], number, number] => [
    'side-' + i,
    sideLine(s),
    s.kind === 'hedge' ? 0.5 : s.kind === 'wall' ? 0.24 : 0.1,
    s.high,
  ]),
]
/** Solid lines beside Brunswick Walk. */
export const walkWalls: NonNullable<PlacePlan['walls']> = [
  ...dwarfs.map(([l, r], i): [string, Vec2[], number, number] => [
    'dwarf-' + i,
    [walkAt(l, walkWall), walkAt(r, walkWall)],
    0.26,
    dwarfHigh,
  ]),
  ...screenLines.map((l, i): [string, Vec2[], number, number] => ['screen-' + i, l, 0.26, screen.high]),
  ['screen-door', [walkAt(screen.door[0], walkWall), walkAt(screen.door[1], walkWall)], 0.12, 2.1],
  ...commonLines.map((l, i): [string, Vec2[], number, number] => ['common-' + i, l, 0.12, common.high]),
]
