import { rng } from '../art/pixel'
import type { Vec2 } from '../geo'
import { littleMaryTree } from '../geo/centreTrees'
import { absolute, rigid, type Kit } from './kit'
import { foliage, leafCard, leafSprays } from './plants'

// Little St Mary's from Trumpington Street. N Chadwick, 16 July 2023,
// https://www.geograph.org.uk/photo/7780818 (CC BY-SA 2.0).
// Positions of the low boughs, rail heights and paper sizes are estimates.
type Point = [number, number, number]
const notices = [
  ['#fbf9fa', '#918595', '#eee5da'],
  ['#9c4744', '#ffe5c6', '#294542'],
  ['#374369', '#fbf6ef', '#fcce69'],
  ['#554450', '#f8eddf', '#bd8380'],
  ['#252635', '#e3dfd3', '#fcfcfc'],
  ['#518464', '#feefc5', '#f4bc55'],
  ['#ffbd58', '#693741', '#fff1bc'],
  ['#b7d6fa', '#343e59', '#fcf7ea'],
  ['#e7e4ed', '#4e5675', '#887796'],
  ['#e07c78', '#632533', '#fff3da'],
  ['#bccf64', '#383633', '#fff4d1'],
  ['#5fb4b6', '#304052', '#efdbc8'],
]
// The near end has a white sheet followed by darker notices. Farther
// along the rail the paper gets lighter and there are short bare runs.
const bays = [
  [0, 1, 2, 3, 4, -1],
  [9, -1, 7, 3, 8, 10],
  [4, 9, 1, 3, 4, -1],
  [5, 3, 1, 7, 10, 0],
  [3, 8, 11, 6, 7, 1],
  [4, 7, 9, 2, 8, 3],
  [1, -1, 8, 4, 7, 3],
  [-1, 8, 4, -1, 1, 7],
  [3, 4, -1, -1, 6, 8],
  [-1, 1, 3, 7, 8, -1],
]
const lower: Partial<Record<number, number>> = { 2: 5, 8: 8, 10: 0, 13: 6, 18: 6 }

// Abstract blocks of print on paper tied to the bars. No event names or dates.
function notice(k: Kit, x: number, y: number, style: number, below: boolean, random: () => number) {
  const z = below ? -0.051 : -0.025
  const width = (below ? 0.179 : 0.218) + random() * 0.077
  const h = width * (1.24 + random() * 0.31)
  const tilt = (random() - 0.5) * 0.096
  const [paper, ink, accent] = notices[style]
  const corner = (u: number, v: number, face = z + 0.004): Point => [x + u + tilt * v, y - v + tilt * u, face]
  function panel(top: number, bottom: number, w: number, tint: string, face = z + 0.004) {
    const l = w * width * 0.5
    const a = corner(-l, top * h, face)
    const b = corner(-l, bottom * h, face)
    const c = corner(l, bottom * h, face)
    k.tri(a, b, c, tint)
    k.tri(a, c, corner(l, top * h, face), tint)
  }
  panel(0, 1, 1, paper, z)
  if (style === 0) return
  if (style === 4 || style === 6 || style === 10) {
    panel(0.06, 0.09, 0.52, ink)
    panel(0.31, 0.39, 0.71, accent)
    panel(0.43, 0.49, 0.45, accent)
    panel(0.56, 0.59, 0.84, ink)
    panel(0.77, 0.79, 0.6, ink)
  } else if (style === 1 || style === 5 || style === 9) {
    const a = corner(-0.47 * width, 0.48 * h)
    const b = corner(0.47 * width, 0.72 * h)
    k.tri(a, corner(-0.47 * width, 0.72 * h), b, accent)
    k.tri(a, b, corner(0.2 * width, 0.08 * h), ink)
    panel(0.8, 0.85, 0.68, ink)
  } else {
    const middle = 0.36 + random() * 0.22
    panel(0.07, 0.11, 0.68, ink)
    panel(0.19, middle, 0.54 + random() * 0.42, accent)
    panel(middle + 0.09, middle + 0.12, 0.75, ink)
    panel(middle + 0.2, middle + 0.23, 0.58, ink)
  }
  panel(0.91, 0.935, 0.4 + 0.4 * random(), ink)
}

const iron = 'enamel:#303532'
function upright(k: Kit, x: number, y: number, standard: boolean) {
  const w = standard ? 0.045 : 0.022
  const r = standard ? 0.054 : 0.035
  k.box(x, y + 1.046, -0.063, w, 1.05, w, iron)
  k.cyl(x, y + 1.585, -0.063, r, w * 0.6, 0.061, iron, 5)
  k.cyl(x, y + 1.652, -0.063, 0.004, r, 0.073, iron, 5)
  if (standard) k.box(x, y + 1.48, -0.063, 0.087, 0.087, 0.077, iron)
}

// Keep the masonry towards the yard (−Z) and the bars plumb. The old
// straight boundary ends at the entrance to w356576062, before the hedge.
function rail(k: Kit, length: number) {
  const random = rng(7780818)
  const span = length / bays.length
  for (const [i, papers] of bays.entries()) {
    const a = i * span
    const l = k.ground(a, 0)
    const r = k.ground(a + span, 0)
    const tilt = Math.atan2(r - l, span)
    const w = Math.hypot(span, r - l)
    const base = (t: number) => l + (r - l) * t
    const mid = a + span * 0.5
    k.box(mid, base(0.5) + 0.176, -0.115, w, 0.592, 0.332, 'stock:#b8b8c1:#897f73:0.69', 0, 0, tilt)
    for (const t of [0.25, 0.75]) {
      k.box(a + span * t, base(t) + 0.515, -0.115, w / 2 - 0.005, 0.1, 0.392, 'honedStone:#848078', 0, 0, tilt)
    }
    k.box(mid, base(0.5) + 1.47, -0.063, w, 0.036, 0.074, iron, 0, 0, tilt)
    for (let j = 0; j < 14; j++) {
      const t = j / 14
      upright(k, a + span * t + (i === 0 && j === 0 ? 0.056 : 0), base(t), j === 0)
    }
    if (i === bays.length - 1) upright(k, length - 0.056, r, true)
    for (const [j, style] of papers.entries()) {
      if (style < 0) continue
      const t = (j + 0.5) / papers.length
      const x = a + span * t
      notice(k, x, base(t) + 1.492 + random(0.027), style, false, random)
      const extra = lower[i * papers.length + j]
      if (extra !== undefined) notice(k, x, base(t) + 0.988, extra, true, random)
    }
  }
}

// The two recorded trees supply the stems and high crowns. Follow the
// larger stem's slight eastward lean with ivy. Its low southern branches
// cross the right side of the glass, well inside the churchyard.
function lowerGrowth(k: Kit) {
  const random = rng(77808181)
  const { tints, light = 1 } = foliage('#4d683a')
  for (let i = 0; i < 216; i++) {
    const h = 0.28 + i * 0.027
    const angle = i * 2.4 + random(0.46)
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    const radius = 0.392 + random(0.087) - h * 0.018
    leafCard(
      k,
      (u, v) => [
        h * 0.073 + c * (radius + 0.19 * v) - s * u * 0.24,
        h + v * 0.71,
        s * (radius + 0.19 * v) + c * u * 0.24,
      ],
      tints[i % tints.length],
      [0.7 * light, light]
    )
  }
  const leaves = foliage('#799749')
  const young = foliage('#94ad5f')
  function bough(a: Point, b: Point, radius: number, spread: number) {
    k.rod(...a, ...b, radius, '#514536', 5)
    leafSprays(k, b, spread, radius < 0.027 ? young : leaves, random, Math.round(spread * 83))
  }
  // The southern tips droop across the sill. Stagger the smaller sprays
  // along forks so the left three lights remain visible through the tree.
  const fork: Point = [0.82, 4.48, 2.6]
  const tip: Point = [1.39, 4.76, 4.59]
  const low: Point = [1.77, 3.65, 5.63]
  bough([0.33, 4.86, 0], fork, 0.086, 1.24)
  bough(fork, tip, 0.054, 1.09)
  bough(tip, low, 0.037, 0.98)
  bough(low, [1.92, 3.96, 6.42], 0.019, 0.83)
  bough(low, [1.3, 2.67, 5.78], 0.025, 0.85)
  bough(tip, [1.52, 5.1, 5.72], 0.025, 0.76)
  const high: Point = [1.12, 6.65, 3.25]
  const spray: Point = [1.34, 6.01, 5.12]
  const upper: Point = [1.93, 7.54, 5.21]
  bough([0.44, 6.28, 0], high, 0.072, 1.22)
  bough(high, spray, 0.038, 1.05)
  bough(spray, [1.85, 6.51, 6.51], 0.018, 0.7)
  bough(high, upper, 0.041, 1.09)
  bough(upper, [2.12, 8.84, 6.76], 0.023, 0.77)
  bough(upper, [2.13, 7.35, 6.29], 0.022, 0.66)
}

export function littleMaryYard(k: Kit, start: Vec2, length: number, yaw: number) {
  absolute(k, () => k.at(start[0], 0, start[1], yaw, () => rail(k, length)))
  const [x, z] = littleMaryTree.point
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, 0, () => lowerGrowth(k)))
}
