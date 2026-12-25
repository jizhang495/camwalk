import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { walkHeight } from '../../walkHeight'
import { bend, beside, paint as onRoad, part, stationsOf, strip } from '../madingleyRoad'
import type { Place } from '../placePainters'

// De Freville Avenue and the mouths of Montague Road, Hamilton Road, Humberstone
// Road and Aylestone Road: rounded kerbs with double yellow lines and buff
// tactile paving, broken lines to give way, and parking bays in white.
//   https://www.geograph.org.uk/photo/8139863 (2 September 2025), Humberstone Road
//   https://www.geograph.org.uk/photo/6026772 (13 December 2015), bays of the avenue
//   https://www.geograph.org.uk/photo/3353970 (2 March 2013), bays of Montague Road
// Page 34 of the De Freville Conservation Area Appraisal of May 2020 has the
// corner of Aylestone Road. The other corners are taken to match. The kerbs
// follow the mapped widths. The real carriageways are wider, so the lengths of
// the bays and the places of the gullies are estimates.
const white = 'marking:#dcdad0',
  yellow = 'marking:#ccb15e',
  buff = 'tactile:#cdb68c',
  tar = 'asphalt:#c6c1b7',
  stone = 'stone:#b2ada3',
  iron = 'grate:#6d6c69'
const wide = 3.5,
  narrow = 2.95

const avenue: Vec2[] = [
  [978.1, -1248.4],
  [980.9, -1216.1],
  [977, -1174.9],
  [966.3, -1072.5],
  [953.5, -967.5],
  [940.8, -851.7],
]
type Side = 1 | -1
/** Side streets: the point on the avenue, a point along them and their side, 1 for the west. */
const mouths: { at: Vec2; to: Vec2; side: Side; lines?: boolean }[] = [
  { at: [977, -1174.9], to: [1080, -1162.73], side: -1 },
  { at: [977, -1174.9], to: [873, -1162.7], side: 1 },
  { at: [966.3, -1072.5], to: [1072.3, -1059.4], side: -1 },
  { at: [953.5, -967.5], to: [1058.6, -955.7], side: -1 },
  { at: [953.5, -967.5], to: [852, -980.9], side: 1 },
]
/** Bays along the avenue: side, then from and to in metres from its north end. */
const bays: [side: Side, from: number, to: number][] = [
  [1, 13, 61],
  [1, 87.5, 268.5],
  [1, 296.5, 391],
  [-1, 13, 61],
  [-1, 87.5, 108.5],
  [-1, 117, 163.5],
  [-1, 190.5, 268.5],
  [-1, 296.5, 364.5],
  [-1, 374, 391],
]
/** Bays along Humberstone Road and Montague Road from the avenue: street, side, from and to. */
const sideBays: [street: number, side: Side, from: number, to: number][] = [
  [2, -1, 15, 93],
  [2, 1, 15, 50],
  [2, 1, 55, 93],
  [0, -1, 45, 100],
]
const gullies: [side: Side, at: number][] = [
  [1, 20],
  [1, 58],
  [1, 98],
  [1, 141],
  [1, 199],
  [1, 246],
  [1, 304],
  [1, 352],
  [-1, 34],
  [-1, 90],
  [-1, 152],
  [-1, 194],
  [-1, 238],
  [-1, 300],
  [-1, 343],
  [-1, 386],
]

const unit = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => {
  const d = Math.hypot(u - x, v - z)
  return [(u - x) / d, (v - z) / d]
}
/** Where two lines meet, each given by a point and a direction. */
function meet([x, z]: Vec2, [a, b]: Vec2, [u, v]: Vec2, [c, d]: Vec2): Vec2 {
  const t = ((u - x) * d - (v - z) * c) / (a * d - b * c)
  return [x + a * t, z + b * t]
}
const step = ([x, z]: Vec2, [a, b]: Vec2, d: number): Vec2 => [x + a * d, z + b * d]
const back = ([a, b]: Vec2): Vec2 => [-a, -b]
/** To the right of a direction. */
const right = ([a, b]: Vec2): Vec2 => [-b, a]

/** Every line is cut into short lengths, so that it follows the ground. */
const fine = (line: Vec2[], pitch = 4) => {
  const end = stationsOf(line).at(-1)!
  return part(
    line,
    0,
    end,
    Array.from({ length: Math.floor(end / pitch) }, (_, i) => (i + 1) * pitch)
  )
}
const stripe = (k: Kit, line: Vec2[], offset: number, width: number, finish: string) =>
  strip(k, line, offset - width / 2, offset + width / 2, onRoad, onRoad, finish)

/** One corner of a side street. `along` leads away from it on the avenue, `out` on the side street. */
function corner(k: Kit, mouth: (typeof mouths)[number], along: Vec2, near: Side) {
  const out = unit(mouth.at, mouth.to)
  const west = right(along)[0] < 0 ? right(along) : back(right(along))
  const kerbA = step(mouth.at, mouth.side > 0 ? west : back(west), wide),
    kerbB = step(mouth.at, step([0, 0], right(out), near), narrow)
  const tip = meet(kerbA, along, kerbB, out)
  const radius = 3.1
  const line = bend([...step(tip, along, 9.5), 0, ...tip, radius, ...step(tip, out, 10), 0])
  // The square corner is on the side of the road, to the right of the line or to the left.
  const mid = line.length >> 1,
    turn = beside(line)(mid, 0.5)
  const from = (p: Vec2) => Math.hypot(p[0] - tip[0], p[1] - tip[1])
  const road = from(turn) < from(line[mid]) ? 1 : -1
  const curve = line.slice(1, -1)
  // Asphalt fills the square corner, with a dropped kerb round it.
  for (let i = 1; i < curve.length; i++) {
    const [p, q] = [curve[i - 1], curve[i]].map(([x, z]): [number, number, number] => [x, -0.007, z])
    const tri = [[tip[0], -0.007, tip[1]] as [number, number, number], p, q]
    const up = (p[0] - tip[0]) * (q[2] - tip[1]) - (p[2] - tip[1]) * (q[0] - tip[0]) < 0
    k.tri(tri[0], tri[up ? 1 : 2], tri[up ? 2 : 1], tar)
  }
  strip(k, curve, road > 0 ? -0.15 : 0, road > 0 ? 0 : 0.15, 0.002, 0.002, stone)
  for (const inset of [0.24, 0.38]) stripe(k, fine(line), road * inset, 0.055, yellow)
  // Tactile paving in the line of the footway along the avenue.
  const inward = step([0, 0], right(out), near)
  tactile(k, step(step(tip, out, 1.5), inward, 0.35), out, inward, 4, 2)
}

/** Blister slabs of 0.4 m on the pavement as it lies: `m` slabs one way from the corner and `n` the other. */
function tactile(k: Kit, at: Vec2, u: Vec2, v: Vec2, m: number, n: number): void {
  // Keep the faces upwards.
  if (u[0] * v[1] > u[1] * v[0]) return tactile(k, at, v, u, n, m)
  const lie = (i: number, j: number): [number, number, number] => {
    const [x, z] = step(step(at, u, i * 0.4), v, j * 0.4)
    return [x, walkHeight(x, z) - terrainHeight(x, z) + 0.012, z]
  }
  const [o, p, q, r]: Vec2[] = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ]
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      const [a, b, c, d] = [lie(i, j), lie(i + 1, j), lie(i + 1, j + 1), lie(i, j + 1)]
      k.tri(a, b, c, buff, [o, p, q])
      k.tri(a, c, d, buff, [o, q, r])
    }
}

function mouthPaint(k: Kit, mouth: (typeof mouths)[number]) {
  const out = unit(mouth.at, mouth.to)
  const along = unit(mouth.at, avenue[avenue.findIndex((p) => p[0] === mouth.at[0]) + 1])
  // Broken lines at the kerb line of the avenue, double on the way out of the side street.
  const lie = (d: number, s: number): Vec2 => step(step(mouth.at, out, d), along, s)
  // Traffic keeps left, so the way out is on the left of `back(out)`.
  const leave = Math.sign(right(out)[0] * along[0] + right(out)[1] * along[1]) as Side
  const dashes = (d: number, from: number, to: number, width: number) => {
    for (let s = from; s < to - 0.3; s += 0.9)
      stripe(k, [lie(d, s * leave), lie(d, (s + 0.6) * leave)], 0, width, white)
  }
  dashes(wide + 0.25, 0.1, narrow - 0.1, 0.18)
  dashes(wide + 0.58, 0.1, narrow - 0.1, 0.18)
  dashes(wide + 0.1, -narrow + 0.2, -0.1, 0.1)
  for (const [a, b] of [
    [5, 9],
    [11, 15],
    [17, 21],
  ])
    stripe(k, [step(mouth.at, out, a), step(mouth.at, out, b)], 0, 0.1, white)
}

/** A bay: one line at the edge of the running lane and a tick at each end. */
function bay(k: Kit, line: Vec2[], side: Side, from: number, to: number, half: number) {
  const length = fine(part(line, from, to))
  const edge = half - 1.98
  stripe(k, length, side * edge, 0.05, white)
  const at = beside(length)
  for (const i of [0, length.length - 1])
    stripe(k, [at(i, side * (edge - 0.025)), at(i, side * (half - 0.03))], 0, 0.05, white)
}

function* paint(k: Kit) {
  for (const mouth of mouths) {
    const i = avenue.findIndex((p) => p[0] === mouth.at[0])
    const out = unit(mouth.at, mouth.to)
    terrain(k, () => {
      for (const next of [avenue[i - 1], avenue[i + 1]]) {
        const along = unit(mouth.at, next)
        const near = Math.sign(right(out)[0] * along[0] + right(out)[1] * along[1]) as Side
        corner(k, mouth, along, near)
      }
      mouthPaint(k, mouth)
    })
    yield
  }
  terrain(k, () => {
    for (const [side, from, to] of bays) bay(k, avenue, side, from, to, wide)
    for (const [street, side, from, to] of sideBays)
      bay(k, [mouths[street].at, mouths[street].to], side, from, to, narrow)
  })
  yield
  terrain(k, () => {
    for (const [side, s] of gullies) {
      const [a, b] = part(avenue, s - 0.24, s + 0.24)
      strip(k, [a, b], side * (wide - 0.25) - 0.19, side * (wide - 0.25) + 0.19, onRoad, onRoad, iron)
    }
    for (const s of [46, 104, 166, 231, 289, 338]) {
      const [a, b] = part(avenue, s - 0.31, s + 0.31)
      strip(k, [a, b], 0.42, 1.04, onRoad, onRoad, 'metal:#77746f')
    }
  })
}
export default { paint } satisfies Place
