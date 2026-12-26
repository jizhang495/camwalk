import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { foliage, leafCard } from '../plants'

type V = [number, number, number]
const { core, tints, light = 1 } = foliage('#586e48')
const plated = '#63554b',
  furrow = '#463b34',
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
      // The trunk spreads into its roots.
      k.cyl(0, 0.12, 0, 0.52 * girth, 0.74 * girth, 0.64, plated, 15)
      for (let j = 0; j < 15; j++) {
        const a = (j * Math.PI * 2) / 15 + r(0.2),
          [c, s] = [Math.cos(a) * girth, Math.sin(a) * girth]
        k.rod(0.74 * c, -0.12, 0.74 * s, 0.5 * c, 0.5, 0.5 * s, 0.05 * girth, j % 3 ? plated : furrow, 5)
      }
      const steps = 9
      for (let i = 0; i < steps; i++) {
        const [t, T] = [i / steps, (i + 1) / steps]
        k.rod(...axis(t), ...axis(T), (thick(t) + thick(T)) / 2, t < 0.42 ? plated : orange[i % 3], 12)
        // Long plates of bark with dark furrows between them, on the part at eye level.
        for (let j = 0; t < 0.4 && j < 15; j++) {
          const a = (j * Math.PI * 2) / 15 + i * 0.7 + r(0.2),
            on = (s: number): V => {
              const p = axis(s),
                out = (thick(t) + thick(T)) / 2
              return [p[0] + Math.cos(a) * out, p[1], p[2] + Math.sin(a) * out]
            }
          k.rod(...on(t + r(0.02)), ...on(T - r(0.03)), 0.045 * girth, j % 3 ? plated : furrow, 5)
        }
      }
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
