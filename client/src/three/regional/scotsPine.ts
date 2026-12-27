import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { foliage, leafCard } from '../plants'

type V = [number, number, number]
const { core, tints, light = 1 } = foliage('#586e48')
const plated = '#63554b',
  orange = ['#7d5c47', '#8f6547', '#99694a']

/**
 * An old Scots pine: a plated trunk below orange limbs, with the needles in rounded pads at
 * their ends. Height, crown and girth are in metres, `lean` is how far the top stands from
 * the foot. The shape of each limb is an estimate. One tree takes about 13,000 triangles.
 */
export function scotsPine(
  k: Kit,
  [x, z]: Vec2,
  {
    height,
    crown,
    girth,
    lean,
    seed,
  }: { height: number; crown: number; girth: number; lean: Vec2; seed: number }
) {
  const r = rng(seed),
    top = height * 0.88
  const axis = (t: number): V => {
    const sway = 0.3 * t * Math.sin(6 * t + seed)
    return [lean[0] * t ** 1.4 + sway, top * t, lean[1] * t ** 1.4 - sway]
  }
  const thick = (t: number) => (girth / 2) * (1 - 0.82 * t ** 0.8)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      trunk(k, r, axis, thick, girth, top)
      const limbs = Math.round(6 + crown * 0.42)
      for (let i = 0; i < limbs; i++) {
        const f = i / (limbs - 1),
          t = 0.42 + 0.56 * f,
          a = seed + i * 2.4 + r(0.6)
        const long = (crown / 2 - 0.7) * (1 - 0.62 * f ** 2) * (0.8 + r(0.2))
        limb(k, r, axis(t), a, long, thick(t) * 0.6, 0.8 - 0.68 * f, orange[i % 3])
      }
      pad(k, r, axis(1), 1.15)
    })
  )
}

// Join the bark all the way from the roots to the crown. The near face
// has narrow, shaded furrows, with a broader flare below each root. Vary
// their depth, angle and height independently so they never form rings.
function trunk(
  k: Kit,
  r: ReturnType<typeof rng>,
  axis: (t: number) => V,
  thick: (t: number) => number,
  girth: number,
  top: number
) {
  const n = 15,
    stride = (2 * Math.PI) / n
  // Wrap an integer number of repeats around the stem, as on the
  // instanced trees. The last facet reaches the far side of the same tile.
  const circumference = Math.PI * girth
  const loops = Math.max(1, Math.round(0.71 * circumference))
  const uv = (p: V, column: number): Vec2 => [(column * loops) / (3 * n), (p[1] * loops) / circumference]
  const roots = Array.from({ length: n }, () => r(0.2))
  // Keep the same four courses of fifteen bark plates, and hence the
  // same seeded branches and crown on either side of this change.
  const plates = Array.from({ length: 4 }, () =>
    roots.map(() => ({ drift: r(0.17) - 0.085, depth: r(1), rise: r(1) - 0.5 }))
  )
  const foot = 0.6 / top
  const levels = [-0.18 / top, 0, 0.23 / top, foot]
  for (let i = 1; i <= 15; i++) levels.push(foot + ((1 - foot) * i) / 15)
  const ring = (t: number, i: number) =>
    Array.from({ length: 3 * n }, (_, j) => {
      const root = Math.floor(j / 3),
        groove = j % 3 === 0
      const plate = plates[Math.min(3, Math.floor(Math.max(0, t) * 9))][root]
      const bend = Math.sin(14 * t + j * 1.8)
      const y = t + (i < 4 || i === levels.length - 1 ? 0 : 0.025 * plate.rise + 0.004 * bend)
      const [x, h, z] = axis(Math.max(y, 0))
      const flare = Math.max(0, 1 - 1.2 * h) ** 2
      const a = (root + (j % 3) / 3) * stride + plate.drift * 0.52 + 0.031 * bend + 0.13 * t
      const relief = groove ? -0.023 - 0.028 * plate.depth : 0.012 * bend
      const radius = thick(Math.max(0, y)) * (1 + relief + flare * (groove ? 0.07 : 0.2 + 1.3 * roots[root]))
      const tone = (groove ? 0.69 : 1.04) + 0.08 * bend + 0.12 * plate.depth
      const p: V = [x + radius * Math.cos(a), y * top, z + radius * Math.sin(a)]
      return { p, light: tone * (1 - 0.6 * flare) }
    })
  let bottom = ring(levels[0], 0)
  for (let i = 1; i < levels.length; i++) {
    const t = levels[i],
      upper = ring(t, i)
    for (let j = 0; j < upper.length; j++) {
      const next = (j + 1) % upper.length
      const a = bottom[j],
        b = upper[j],
        c = upper[next],
        d = bottom[next]
      const bark = 'bark:' + (t < 0.4 + Math.sin(j * 0.63) * 0.09 ? plated : orange[Math.floor(j / 3) % 3])
      const left = uv(a.p, j),
        right = uv(c.p, j + 1)
      k.tri(a.p, b.p, c.p, bark, [left, uv(b.p, j), right], [a.light, b.light, c.light])
      k.tri(a.p, c.p, d.p, bark, [left, right, uv(d.p, j + 1)], [a.light, c.light, d.light])
    }
    bottom = upper
  }
}

/** One limb, which climbs from the trunk, winds and droops by `fall` of its length. */
function limb(
  k: Kit,
  r: ReturnType<typeof rng>,
  from: V,
  a: number,
  long: number,
  thick: number,
  fall: number,
  bark: string
) {
  const [c, s] = [Math.cos(a), Math.sin(a)],
    wind = r(6),
    n = 6
  const at = (t: number): V => {
    const out = long * t,
      side = 0.09 * long * (Math.sin(5 * t + wind) - Math.sin(wind))
    return [
      from[0] + c * out - s * side,
      from[1] + long * (0.52 * t - fall * t * t) + 0.12 * Math.sin(7 * t + wind),
      from[2] + s * out + c * side,
    ]
  }
  for (let i = 0; i < n; i++) k.rod(...at(i / n), ...at((i + 1) / n), thick * (1 - (0.8 * i) / n), bark, 7)
  const size = 0.62 + 0.09 * long
  pad(k, r, at(1), size)
  let side = r() < 0.5 ? -1 : 1
  for (const t of [0.42, 0.62, 0.8]) {
    // Side boughs leave at an angle and end in pads of their own.
    const p = at(t),
      turn = a + side * (0.7 + r(0.5)),
      reach = long * (0.42 - 0.22 * t) + 0.4
    const q: V = [p[0] + Math.cos(turn) * reach, p[1] + 0.1 + r(0.55), p[2] + Math.sin(turn) * reach]
    k.rod(...p, ...q, 0.32 * thick, bark, 5)
    pad(k, r, q, size * (0.8 + r(0.3)))
    side = -side
  }
  pad(k, r, at(0.8), size * 0.85)
}

/** A flat cushion of needles: a dark core below shoots that stand out from it on every side. */
function pad(k: Kit, r: ReturnType<typeof rng>, [x, y, z]: V, size: number) {
  const high = 0.48 * size,
    level = y + 0.3 * high
  k.ball(x, level, z, 0.72 * size, 0.62 * high, 0.72 * size, core)
  const n = Math.round(24 + 46 * size),
    start = r(6)
  for (let i = 0; i < n; i++) {
    const v = 1 - (1.8 * (i + 0.5)) / n,
      flat = Math.sqrt(1 - v * v),
      a = start + i * 2.39996
    // Shoots point up and outwards, no two alike, and each is turned about its own stem.
    const stray = () => r(1.3) - 0.65
    const [nx, ny, nz] = [Math.cos(a) * flat + stray(), v + 0.3 + stray(), Math.sin(a) * flat + stray()],
      far = Math.hypot(nx, ny, nz),
      out: V = [nx / far, ny / far, nz / far],
      roll = r(Math.PI),
      long = 0.42 + r(0.3)
    const p: V = [-Math.sin(a), 0, Math.cos(a)],
      q: V = [out[1] * p[2] - out[2] * p[1], out[2] * p[0] - out[0] * p[2], out[0] * p[1] - out[1] * p[0]]
    const root: V = [
      x + Math.cos(a) * flat * size * 0.68,
      level + v * high * 0.58,
      z + Math.sin(a) * flat * size * 0.68,
    ]
    const bright = light * (0.95 + 0.2 * v + r(0.3))
    leafCard(
      k,
      (across, up) =>
        root.map(
          (o, j) =>
            o +
            out[j] * long * (up - 0.1) +
            across * 0.24 * long * (p[j] * Math.cos(roll) + q[j] * Math.sin(roll))
        ) as V,
      tints[i % tints.length],
      [0.7 * bright, 1.15 * bright]
    )
  }
}
