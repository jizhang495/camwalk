import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { leafDrift } from '../groveParts'
import { coat, panel } from '../homeFinish'
import type { Place } from '../placePainters'
import { origin, postLine, posts, runs, shrubs, wall, yaw } from './plans/jesusAvenue'

// Jesus College from the inner walk of Victoria Avenue, Alan Murray-Rust,
// 26 December 2025, https://www.geograph.org.uk/photo/8221940.
// Alternate low and high points, paired standards at thirds, stone
// ledges where the upper rails meet the brick piers.
const iron = 'enamel:#212528'
// About thirty courses from the plinth to the cap. The strongest red
// firing is above the rail seats, with quieter ochre stock below.
const course = (2.625 - 0.29) / 30
const gauge = { scale: 2 / (26 * course), drop: 0.29 }
const stock = { ...coat('gault:#ad914e:#c0af8b:0.55'), ...gauge }
const crown = coat('gault:#a4794c:#b6a686:0.71')
const fired = { ...crown, ...gauge, tint: crown.tint.replace('stock:', 'mixedStock:') }
// Smooth, weathered coping. The coarse chisel cuts would repeat across
// the full plinth and the narrow edges of the pier caps.
const stone = 'castConcrete:#aaa98b'
const cap = 'castConcrete:#79774f'
type Point = [number, number, number]

function pier(k: Kit, s: number) {
  rigid(k, k.ground(s, wall), () =>
    k.at(s, 0, wall, 0, () => {
      k.box(0, 0.07, 0, 0.7, 0.44, 0.7, stone)
      const seat = 0.29 + 24 * course
      for (let i = 0; i < 4; i++)
        k.at(0, 0, 0, (i * Math.PI) / 2, () => {
          const phase = s + i * 0.66
          panel(k, -0.33, 0.33, 0.29, seat, 0.33, stock, phase, 0.78, 1)
          panel(k, -0.33, 0.33, seat, 2.625, 0.33, fired, phase, 1, 0.86)
        })
      for (const side of [-1, 1]) {
        k.box(side * 0.384, 2.17, 0, 0.108, 0.056, 0.42, 'castConcrete:#635e4a')
        k.box(side * 0.405, 2.233, 0, 0.15, 0.072, 0.48, cap)
      }
      k.box(0, 2.64, 0, 0.728, 0.03, 0.728, 'castConcrete:#58533d')
      k.box(0, 2.6975, 0, 0.805, 0.085, 0.805, cap)
    })
  )
}

// Four square faces running into a point, without caps or seams
// inside the bottom rail. All three rails follow the fall of the plinth.
function spear(k: Kit, x: number, y: number, tall: boolean) {
  const a = tall ? 0.012 : 0.009
  const h = y + (tall ? 2.33 : 1.155)
  const tip: Point = [x, h, wall]
  const square = (level: number): Point[] => [
    [x - a, level, wall + a],
    [x + a, level, wall + a],
    [x + a, level, wall - a],
    [x - a, level, wall - a],
  ]
  const low = square(y + 0.365)
  const high = square(h - (tall ? 0.105 : 0.075))
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    k.tri(low[i], low[j], high[j], iron)
    k.tri(low[i], high[j], high[i], iron)
    k.tri(high[i], high[j], tip, iron)
  }
}

function field(k: Kit, a: number, b: number, standard: boolean) {
  const left = k.ground(a, wall)
  const right = k.ground(b, wall)
  const delta = right - left
  const span = Math.hypot(b - a, delta)
  const angle = Math.atan2(delta, b - a)
  rigid(k, left, () => {
    const rail = (y: number, h: number, w: number, finish: string) =>
      k.box((a + b) / 2, y + delta / 2, wall, span, h, w, finish, 0, 0, angle)
    rail(0.048, 0.41, 0.302, stone)
    rail(0.26, 0.014, 0.32, 'castConcrete:#554f41')
    rail(0.303, 0.072, 0.34, cap)
    rail(0.365, 0.054, 0.057, iron)
    rail(0.985, 0.023, 0.036, iron)
    rail(2.09, 0.027, 0.044, iron)
    for (let i = 1; i < 48; i++) spear(k, a + ((b - a) * i) / 48, (delta * i) / 48, i % 2 === 0)
    if (!standard) return
    // A stockier pair and splayed feet on the coping, all inside
    // the width of the stonework.
    for (const side of [-1, 1]) {
      const x = b + side * 0.03
      k.box(x, delta + 1.347, wall, 0.041, 2.02, 0.056, iron)
      k.rod(x, delta + 2.3, wall, x + side * 0.095, delta + 0.34, wall - 0.135, 0.018, iron, 5)
    }
  })
}

// The parallel inner walk is separate from the footway at the kerb.
// Cut it to the edges of w27370197 (3.6 m) and w1558096024 (1.64 m).
type Cut = (r: number) => number
const drive = (r: number) => 0.063578 * r
const lane = (r: number) => 135.5145 + 1.34704 * (r - 8.7034) - 1.376
const walks: [Cut, Cut][] = [
  [() => runs[0][0], (r) => drive(r) - 1.804],
  [(r) => drive(r) + 1.804, lane],
]

function walk(k: Kit, start: Cut, end: Cut) {
  // Three courses across the walk, with shorter, irregular cuts along it.
  // Keep the shared 450–740 mm lengths and stretch only the course width.
  const p = (cut: Cut, r: number): Point => [cut(r), -0.014, r]
  const uv = ([s, , r]: Point): Vec2 => [s, 0.75 * (r - 13)]
  const a = p(start, 13),
    b = p(start, 14.8)
  const c = p(end, 14.8),
    d = p(end, 13)
  const flags = 'wornFlags:#979793'
  k.tri(a, b, c, flags, [uv(a), uv(b), uv(c)])
  k.tri(a, c, d, flags, [uv(a), uv(c), uv(d)])

  // Narrow trodden edge under the plane trees. Its width varies
  // rather than leaving a second straight line in the grass.
  const count = Math.ceil((end(13) - start(13)) / 2)
  let edge: Point = [a[0], -0.025, 13]
  for (let i = 1; i <= count; i++) {
    const s = a[0] + ((d[0] - a[0]) * i) / count
    const r = i === count ? 13 : 12.81 + 0.08 * Math.sin(s * 1.4) + 0.065 * Math.cos(s * 0.6)
    const next: Point = [s, -0.025, r]
    const tint = 'aggregate:#675b49'
    if (i > 1) k.tri(edge, [edge[0], -0.025, 13], [s, -0.025, 13], tint)
    if (i < count) k.tri(edge, [s, -0.025, 13], next, tint)
    edge = next
  }
}

function verge(k: Kit, a: number, b: number, litter: boolean) {
  const y = -0.023
  const soil = 'aggregate:#795a3e'
  const r = wall - 0.15
  k.tri([a, y, 14.8], [a, y, r], [b, y, r], soil)
  k.tri([a, y, 14.8], [b, y, r], [b, y, 14.8], soil)
  // Use the fading leaf margin only under the trees, leaving gaps
  // for the patches of grass and low growth against the piers.
  if (litter)
    leafDrift(
      k,
      [
        [b, r],
        [a, r],
      ],
      0.92,
      -0.011,
      '#b78b62'
    )
}

export default {
  *paint(k) {
    const local = (paint: () => void) => k.at(origin[0], 0, origin[1], yaw, paint)
    for (const [start, end] of walks) {
      local(() => terrain(k, () => walk(k, start, end)))
      yield
    }
    for (const line of runs) {
      for (const [i, s] of line.entries()) {
        local(() => pier(k, s))
        if (!i) continue
        const a = line[i - 1]
        const step = (s - a - 0.66) / 3
        const litter = s < -12 || (s > 32 && s < 60) || (s > 80 && s < 108)
        local(() => terrain(k, () => verge(k, a, s, litter)))
        for (let j = 0; j < 3; j++) {
          local(() => field(k, a + 0.33 + j * step, a + 0.33 + (j + 1) * step, j < 2))
          yield
        }
        local(() => {
          const n = litter ? 4 : 13
          for (let j = 0; j < n; j++) {
            const x = s - 0.65 - 0.54 * j + 0.18 * Math.sin(i + 3 * j)
            const r = 15.44 + 0.1 * Math.sin(2 * j)
            rigid(k, k.ground(x, r), () =>
              clump(k, [x, -0.04, r], 0.18 + 0.06 * Math.cos(4 * x), 0.42, j % 2 ? '#849451' : '#698248', {
                seed: x,
                cards: 7,
              })
            )
          }
        })
      }
    }
    local(() =>
      terrain(k, () => {
        for (const x of posts) k.cyl(x, 0.735, postLine, 0.034, 0.034, 1.65, iron, 8)
      })
    )
    for (const [i, [s, r, w, h]] of shrubs.entries()) {
      local(() =>
        rigid(k, k.ground(s, r), () => {
          const green = h > 3.5 ? '#334e2e' : i % 2 ? '#546d3d' : '#607745'
          leafyShrub(k, [s, -0.05, r], w, h, foliage(green), { seed: s, cards: Math.round(14 + w * h * 7) })
        })
      )
      yield
    }
  },
} satisfies Place
