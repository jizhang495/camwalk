import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'
import { frameAt, type Frame } from './solidSpans'

// 24 to 62 Maids' Causeway on the south side and 27 to 33 on the north, in the frame of
// each mapped front: metres from its left end as seen from the street, then metres out.
// This file holds no drawing code, because the route planner reads the steps, garden
// walls and railings below. Party walls follow the stacks and steps of the roofs in the
// 2022 height survey of the Environment Agency, about 0.3 m either way.

export type Front = { edge: number; a: Vec2; b: Vec2; w: number }
const front = (edge: number, a: Vec2, b: Vec2): Front => ({ edge, a, b, w: Math.hypot(b[0] - a[0], b[1] - a[1]) })
export const frameOfFront = ({ a, b }: { a: Vec2; b: Vec2 }): Frame => frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
/** Mapped fronts. The south side runs from east to west and the north side from west to east. */
export const fronts = {
  n24: front(6, [812.1, -415.2], [802, -414.6]),
  n26: front(2, [823.6, -415.7], [812.1, -415.2]),
  n30: front(2, [830.4, -413.7], [823.7, -413.2]),
  west: front(21, [850, -415.1], [830.4, -413.7]),
  east: front(20, [892.4, -420.3], [850, -415.1]),
  n52: front(4, [900.4, -426.7], [893.5, -425.4]),
  n54: front(4, [907.8, -427.7], [900.8, -426.3]),
  n56: front(4, [913.5, -428.9], [907.8, -427.7]),
  n58: front(4, [933.9, -432.8], [913.5, -428.9]),
  n27: front(0, [815.4, -438.3], [821, -438.6]),
  n29: front(0, [821, -438.6], [825.5, -438.7]),
  n31: front(0, [826.7, -439.6], [832.2, -440]),
  n33: front(0, [832.2, -440], [839.1, -440.6]),
}
export type FrontName = keyof typeof fronts

/** Front doors at the head of stone steps: along the front, height over the garden, width of the flight. */
export type Stoop = { at: FrontName; x: number; high: number; wide?: number }
export const landing = 0.92,
  tread = 0.27,
  riser = 0.186
export const stoops = {
  no24: { at: 'n24', x: 1.35, high: 1.12 },
  no26: { at: 'n26', x: 7.1, high: 1.12 },
  no28: { at: 'n26', x: 4.45, high: 1.12 },
  no30: { at: 'n30', x: 5.45, high: 0.93 },
  no32: { at: 'west', x: 18.45, high: 1.3 },
  no34: { at: 'west', x: 12.0, high: 1.3 },
  no36: { at: 'west', x: 5.65, high: 1.3 },
  no38: { at: 'east', x: 41.8, high: 1.3 },
  no40: { at: 'east', x: 34.6, high: 1.3 },
  no42: { at: 'east', x: 28.85, high: 1.3 },
  no44: { at: 'east', x: 22.75, high: 1.3 },
  no46: { at: 'east', x: 16.75, high: 1.3 },
  no48: { at: 'east', x: 6.1, high: 1.3 },
  no50: { at: 'east', x: 4.55, high: 1.3 },
  no52: { at: 'n52', x: 5.3, high: 0.37 },
  no54: { at: 'n54', x: 5.6, high: 0.37 },
  no56: { at: 'n56', x: 1.15, high: 0.37 },
  no58: { at: 'n58', x: 19.6, high: 0.74 },
  no60: { at: 'n58', x: 12.6, high: 0.74 },
  no62: { at: 'n58', x: 5.75, high: 0.74 },
} satisfies Record<string, Stoop>
export type StoopName = keyof typeof stoops
export const flights = Object.entries(stoops) as [StoopName, Stoop][]
/** Number of steps, and how far the flight comes forward. */
export const risersOf = ({ high }: Stoop) => Math.max(1, Math.round(high / riser))
export const landingOf = ({ high }: Stoop) => (high > 1 ? landing : high > 0.5 ? 0.6 : 0.5)
export const outOf = (s: Stoop) => landingOf(s) + (risersOf(s) - 1) * tread

/** Canted bays with stone fronts, whole height from the garden. */
export const bays = {
  no28: { at: 'n26', x: 1.55, half: 1.3, front: 0.78, out: 0.95, high: 7.7 },
  no30: { at: 'n30', x: 2.25, half: 1.3, front: 0.85, out: 0.8, high: 4.3 },
} satisfies Record<string, { at: FrontName; x: number; half: number; front: number; out: number; high: number }>

/** The raised footway, w1120315922, from the crossing at Fair Street to No 62. */
const line: Vec2[] = [
  [800.4, -419.8],
  [849.8, -423.6],
  [892.1, -428.6],
  [931.8, -437.2],
]
/** A point beside the mapped line at map X, metres to the south of it. */
export function besideWay(x: number, south: number): Vec2 {
  let i = 1
  while (i < line.length - 1 && x > line[i][0]) i++
  const [a, b] = [line[i - 1], line[i]],
    d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return [x - v * south, a[1] + ((x - a[0]) * v) / u + u * south]
}
/** The gardens end this far behind the mapped line. East of No 50 the footway is narrower. */
export const gardenLine = (x: number) => (x > 892 ? 1.25 : 1.75)
/** Metres from a front to the garden wall, straight out from a place along it. */
export function reach(name: FrontName, x: number) {
  const at = frameOfFront(fronts[name])
  let v = 0
  while (v < 9) {
    const [px, pz] = at(x, v),
      south = gardenLine(px)
    if (pz <= besideWay(px, south)[1]) break
    v += 0.02
  }
  return v
}
const gate = 0.58
/** What stands on the garden line of each house: spear railings on a dwarf wall, a brick wall, or a hedge behind a low wall. */
export type Fence = { at: FrontName; from: number; to: number; kind: 'rails' | 'wall' | 'hedge'; gates: number[] }
export const fences: Fence[] = [
  { at: 'n24', from: 0.1, to: 9.7, kind: 'wall', gates: [stoops.no24.x] },
  { at: 'n26', from: 6, to: 11.4, kind: 'wall', gates: [stoops.no26.x] },
  { at: 'n26', from: 0.1, to: 6, kind: 'rails', gates: [stoops.no28.x] },
  { at: 'n30', from: 0, to: 6.6, kind: 'rails', gates: [stoops.no30.x] },
  { at: 'west', from: 13.2, to: 19.6, kind: 'wall', gates: [stoops.no32.x] },
  { at: 'west', from: 6.7, to: 13.2, kind: 'rails', gates: [stoops.no34.x] },
  { at: 'west', from: 0, to: 6.7, kind: 'hedge', gates: [stoops.no36.x] },
  { at: 'east', from: 35.8, to: 42.7, kind: 'rails', gates: [stoops.no38.x] },
  { at: 'east', from: 30.1, to: 35.8, kind: 'rails', gates: [stoops.no40.x] },
  { at: 'east', from: 23.8, to: 30.1, kind: 'wall', gates: [stoops.no42.x] },
  { at: 'east', from: 11.5, to: 23.8, kind: 'rails', gates: [stoops.no44.x, stoops.no46.x] },
  { at: 'east', from: 1, to: 11.5, kind: 'rails', gates: [5.32] },
  { at: 'n52', from: 0.1, to: 6.6, kind: 'wall', gates: [stoops.no52.x] },
  { at: 'n54', from: 0.1, to: 7, kind: 'wall', gates: [stoops.no54.x] },
  { at: 'n56', from: 0.1, to: 5.7, kind: 'wall', gates: [stoops.no56.x] },
  { at: 'n58', from: 0.2, to: 20.6, kind: 'rails', gates: [stoops.no58.x, stoops.no60.x, stoops.no62.x] },
]
export const high = { rails: 1.12, wall: 0.92, hedge: 1.25 }
export type Run = { kind: Fence['kind']; line: [Vec2, Vec2]; high: number }
/** Straight pieces of the fences between their gates. */
export const runs: Run[] = fences.flatMap(({ at, from, to, kind, gates }) => {
  const f = frameOfFront(fronts[at]),
    p = (x: number): Vec2 => f(x, reach(at, x)),
    stops = [from, ...[...gates].sort((a, b) => a - b).flatMap((x) => [x - gate, x + gate]), to]
  return Array.from({ length: stops.length / 2 }, (_, i) => [stops[2 * i], stops[2 * i + 1]])
    .filter(([a, b]) => b - a > 0.25)
    .map(([a, b]) => ({ kind, line: [p(a), p(b)] as [Vec2, Vec2], high: high[kind] }))
})
/** Low railings or hedges between two gardens, from the house to the garden line. */
export const sides: { at: FrontName; x: number; kind: 'rails' | 'hedge' | 'wall'; skew?: number; high: number }[] = [
  { at: 'n24', x: 9.7, kind: 'wall', high: 0.92 },
  { at: 'n24', x: 0, kind: 'wall', high: 0.8 },
  { at: 'n26', x: 5.85, kind: 'rails', high: 0.95 },
  { at: 'n30', x: 6.66, kind: 'hedge', high: 1.1 },
  { at: 'west', x: 19.5, kind: 'hedge', high: 1.15 },
  { at: 'west', x: 13.3, kind: 'rails', high: 0.95 },
  { at: 'west', x: 6.65, kind: 'hedge', high: 1.05 },
  { at: 'east', x: 42.6, kind: 'hedge', high: 1.2 },
  { at: 'east', x: 35.7, kind: 'rails', high: 0.95 },
  { at: 'east', x: 30, kind: 'wall', high: 0.7 },
  { at: 'east', x: 23.7, kind: 'hedge', high: 1.05 },
  { at: 'east', x: 17.6, kind: 'rails', high: 0.95 },
  { at: 'east', x: 11.45, kind: 'rails', high: 0.95 },
  { at: 'east', x: 0.12, kind: 'wall', high: 1.1, skew: 0.88 },
  { at: 'n52', x: 6.75, kind: 'wall', high: 0.92, skew: -0.15 },
  { at: 'n54', x: 7.05, kind: 'wall', high: 0.92 },
  { at: 'n56', x: 5.75, kind: 'wall', high: 0.92 },
  { at: 'n58', x: 20.7, kind: 'wall', high: 0.92 },
  { at: 'n58', x: 13.5, kind: 'rails', high: 0.95 },
  { at: 'n58', x: 6.9, kind: 'rails', high: 0.95 },
  { at: 'n58', x: 0.1, kind: 'rails', high: 1.05 },
]
export const sideLine = ({ at, x, skew = 0 }: (typeof sides)[number]): [Vec2, Vec2] => {
  const f = frameOfFront(fronts[at])
  return [f(x, 0.08), f(x + skew, reach(at, x + skew) - 0.12)]
}

/** Cast-iron railings on the road side of the footway, with gaps where people cross. */
export const railLine = (x: number) => (x > 892 ? -2.1 : -1.4)
export const railHigh = 1.12
export const ironRails: Vec2[][] = (
  [
    [808.6, 829],
    [829, 843.2],
    [847, 868],
    [868, 889.6],
    [894.4, 912],
    [912, 930.6],
  ] as Vec2[]
).map(([a, b]) => [besideWay(a, railLine(a)), besideWay(b, railLine(b))])

/** Middle of the road, w36884541, whose raised pavement ends 4.43 m to the south of it. */
const road: Vec2[] = [
  [801.7, -428.3],
  [811.9, -428.3],
  [844.7, -429.4],
  [891, -436.1],
  [915.4, -440.3],
  [936, -443.8],
]
/** The cobbled slope reaches from the railings to the pavement of the road, measured from the footway. */
export function slopeEnd(x: number) {
  for (let d = 2.25; d < 3.6; d += 0.05) {
    const [u, v] = besideWay(x, -d)
    const away = Math.min(
      ...road.slice(1).map((b, i) => {
        const a = road[i],
          [p, q] = [b[0] - a[0], b[1] - a[1]],
          t = Math.max(0, Math.min(1, ((u - a[0]) * p + (v - a[1]) * q) / (p * p + q * q)))
        return Math.hypot(u - a[0] - t * p, v - a[1] - t * q)
      })
    )
    if (away < 4.4) return -d
  }
  return -3.6
}

/** North side: dwarf walls with railings that part the three forecourts. */
export const forecourts: { line: [Vec2, Vec2]; high: number; rails: boolean }[] = (() => {
  const [n29, n31, n33] = [fronts.n29, fronts.n31, fronts.n33].map(frameOfFront)
  return [
    { line: [n29(4.42, 0.25), n29(4.5, 4.4)], high: 1.15, rails: true },
    { line: [n33(0.5, 0.15), n31(6.1, 4.3)], high: 1.15, rails: true },
    { line: [n33(6.85, 0.15), n33(6.85, 4.1)], high: 0.6, rails: false },
  ]
})()
export const northHedges: Vec2[][] = (() => {
  const at = frameOfFront(fronts.n27)
  return [
    [at(0.2, 4.1), at(4.6, 4.2)],
    [at(4.6, 4.2), at(4.6, 0.7)],
  ]
})()
export const bins: [x: number, tint: string][] = [
  [4.35, '#26282b'],
  [4.97, '#25427f'],
  [5.59, '#4f7a2c'],
]

export const shrubs: [name: FrontName, x: number, out: number, size: number, tint: string][] = [
  ['n24', 4.2, 1.1, 0.8, '#5d7f45'],
  ['n24', 7.4, 1.6, 0.9, '#4f7038'],
  ['n26', 9.8, 1.2, 0.8, '#6f8a45'],
  ['n30', 1.9, 3.3, 0.85, '#5d7f45'],
  ['n30', 3.6, 3.9, 0.7, '#7f9061'],
  ['west', 16.4, 1.7, 0.95, '#5d7f45'],
  ['west', 15.2, 4.2, 1.1, '#4f7038'],
  ['west', 9.4, 2.4, 0.9, '#6f8a45'],
  ['west', 8.2, 4.4, 0.8, '#4f7038'],
  ['west', 3.2, 2, 0.85, '#5d7f45'],
  ['east', 38.9, 1.6, 0.9, '#5d7f45'],
  ['east', 38.4, 4.1, 0.7, '#6f8a45'],
  ['east', 32.4, 1.7, 0.85, '#7c8f4a'],
  ['east', 31.6, 4.5, 0.7, '#4f7038'],
  ['east', 26, 2.2, 1.15, '#4f7038'],
  ['east', 25.1, 4.6, 0.95, '#a9a24c'],
  ['east', 26.9, 4.9, 0.85, '#a9a24c'],
  ['east', 20.4, 1.5, 1.2, '#4f7038'],
  ['east', 19.2, 3.9, 1.05, '#5d7f45'],
  ['east', 20.9, 4.7, 1, '#a9a24c'],
  ['east', 14.2, 1.7, 1.25, '#4f7038'],
  ['east', 13, 4.2, 1.1, '#6d8f4e'],
  ['east', 9, 1.5, 1.05, '#4f7038'],
  ['east', 8.4, 4.4, 0.95, '#6d8f4e'],
  ['east', 2.4, 1.4, 0.9, '#8d9a86'],
  ['east', 2.8, 4.4, 1.05, '#4f7038'],
  ['n58', 16.4, 1.1, 0.7, '#5d7f45'],
  ['n58', 9.6, 1, 0.75, '#4f7038'],
  ['n58', 2.6, 1.1, 0.8, '#6f8a45'],
]
export const shrubAt = ([name, x, out]: (typeof shrubs)[number]) => frameOfFront(fronts[name])(x, out)

type Solids = NonNullable<PlacePlan['solids']>
const quad = (at: Frame, l: number, r: number, near: number, far: number): [Vec2, Vec2, Vec2, Vec2] => [
  at(l, near),
  at(r, near),
  at(r, far),
  at(l, far),
]
export const wideOf = (s: Stoop) => s.wide ?? (s.high > 0.5 ? 1.36 : 1.3)
export const solids: Solids = [
  ...flights.map(([name, s]): Solids[number] => {
    const at = frameOfFront(fronts[s.at]),
      half = wideOf(s) / 2 + (s.high > 0.5 ? 0.04 : 0)
    return ['steps-' + name, quad(at, s.x - half, s.x + half, outOf(s), -0.05), Math.max(0.35, s.high + (s.high > 0.5 ? 0.9 : 0))]
  }),
  ...Object.entries(bays).map(([name, b]): Solids[number] => {
    const at = frameOfFront(fronts[b.at])
    return ['bay-' + name, [at(b.x - b.half, -0.05), at(b.x - b.front, b.out), at(b.x + b.front, b.out), at(b.x + b.half, -0.05)], b.high]
  }),
  ...bins.map(([x], i): Solids[number] => ['bin-' + i, quad(frameOfFront(fronts.n31), x - 0.27, x + 0.27, 0.85, 0.15), 1.05]),
  ...shrubs
    .filter((s) => s[3] > 0.94)
    .map((s, i): Solids[number] => {
      const [u, v] = shrubAt(s),
        r = 0.4 * s[3]
      return ['shrub-' + i, [[u - r, v - r], [u + r, v - r], [u + r, v + r], [u - r, v + r]], 0.95 * s[3]]
    }),
]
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
  ...ironRails.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.12, railHigh]),
  ...forecourts.map(({ line, high }, i): [string, Vec2[], number, number] => ['forecourt-' + i, line, 0.26, high]),
  ...northHedges.map((line, i): [string, Vec2[], number, number] => ['north-hedge-' + i, line, 0.6, 1.3]),
]
