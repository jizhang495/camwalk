import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { selwyn } from './plans/sidgwickPlanes'

// East along Sidgwick Avenue in August. The lower boughs lean over the road.
// https://www.geograph.org.uk/photo/7848835 (Bikeboy, 11 August 2024)
// The shared trees supply the full crowns, trunks and walking guards.
const leaves = ['#99b77c', '#aac795', '#8da16a', '#c2db9a']
const bark = 'bark:#786953'

// The lower trunk broadens into pale, uneven ridges at the foot. Follow
// the measured tree's lean and taper back into its bark at the fork.
function bole(k: Kit, stem: (y: number) => P3, width: number, phase: number) {
  const n = 20
  const ring = (level: number, radius: number, light: number) => {
    return Array.from({ length: n + 1 }, (_, i) => {
      const a = phase + (2 * Math.PI * i) / n + 0.026 * level
      // Break up the shoulder at the fork. The underlying trunk flares
      // over its entire bottom section, including the first metre of bark.
      const y = level + Math.min(0.44, 0.06 * Math.max(0, level)) * Math.sin(a * 3 + level * 0.4)
      const [x, , z] = stem(y)
      const lobe = Math.sin(5 * a + 0.2 * y) + 0.36 * Math.cos(8 * a)
      const r = width * radius * (1 + (y < 0.35 ? 0.072 : 0.036) * lobe)
      const p: P3 = [x + r * Math.cos(a), y, z + r * Math.sin(a)]
      // Keep colour and grain continuous through adjacent bark plates.
      const uv: Vec2 = [(i * 3) / n + 0.13 * Math.sin(1.63 * y + a), y * 0.97 + 0.11 * lobe]
      return { p, uv, shade: light * (1 + 0.095 * lobe + 0.16 * Math.cos(4 * a + 2.6 * y)) }
    })
  }
  let base = ring(-0.15, 1.55, 0.38)
  for (const [y, radius, light] of [
    [0.29, 1.36, 0.62],
    [1.2, 1.08, 0.93],
    [2.35, 1, 0.96],
    [4, 0.92, 0.78],
    [5.6, 0.82, 0.58],
    [6.7, 0.66, 0.36],
    [7.6, 0.31, 0.26],
  ]) {
    const top = ring(y, radius, light)
    for (let i = 0; i < n; i++) {
      const [a, b, c, d] = [base[i], top[i], top[i + 1], base[i + 1]]
      k.tri(a.p, b.p, c.p, bark, [a.uv, b.uv, c.uv], [a.shade, b.shade, c.shade])
      k.tri(a.p, c.p, d.p, bark, [a.uv, c.uv, d.uv], [a.shade, c.shade, d.shade])
    }
    base = top
  }
}

// Two tapered lengths with a shared knee. The branch ends are buried
// in the fork and the leaves, so neither needs a flat end cap.
function bough(k: Kit, from: P3, to: P3, radius: number, bow: number) {
  const dx = to[0] - from[0],
    dy = to[1] - from[1],
    dz = to[2] - from[2]
  const run = Math.hypot(dx, dz),
    length = Math.hypot(run, dy)
  const cos = dx / run,
    sin = dz / run
  const ring = (t: number, size: number, drift: number) =>
    Array.from({ length: 6 }, (_, i): P3 => {
      const a = (i * 2 * Math.PI) / 5
      const across = size * Math.sin(a) + drift,
        up = size * Math.cos(a)
      return [
        from[0] + dx * t - sin * across - (cos * dy * up) / length,
        from[1] + dy * t + (up * run) / length + Math.abs(drift),
        from[2] + dz * t + cos * across - (sin * dy * up) / length,
      ]
    })
  let base = ring(0, radius, 0)
  let v = 0
  for (const end of [0.48, 1]) {
    const top = ring(end, radius * (1 - 0.71 * end), end < 1 ? bow : 0)
    for (let i = 0; i < 5; i++) {
      const [a, b, c, d] = [base[i], top[i], top[i + 1], base[i + 1]]
      const s: Vec2 = [i / 5, v]
      const t: Vec2 = [(i + 1) / 5, end * length]
      k.tri(a, c, b, 'bark:#594f42', [s, t, [s[0], t[1]]])
      k.tri(a, d, c, 'bark:#594f42', [s, [t[0], s[1]], t])
    }
    base = top
    v = end * length
  }
}

// Hang some shoots below the tips. Keep the lowest leaves over the
// carriageway well above traffic, including the corners of each card.
function sprays(k: Kit, r: ReturnType<typeof rng>, [x, y, z]: P3, size: number, count: number) {
  const phase = r(Math.PI * 2)
  for (let i = 0; i < count; i++) {
    const a = phase + i * 2.4
    const length = size * (0.54 + r(0.59))
    const rise = Math.max((4.65 - y) * 0.52, length * (r(1.6) - 0.73))
    const dx = Math.cos(a) * length,
      dz = Math.sin(a) * length,
      roll = r(0.48) - 0.24
    leafCard(
      k,
      (u, v) => {
        const across = (u + 0.44 - 0.42 * v) * 0.24
        return [
          x + v * dx - across * dz,
          Math.max(4.56, y + rise * v + roll * across * length),
          z + v * dz + across * dx,
        ]
      },
      leaves[i % leaves.length]
    )
  }
}

function lowerCrown(k: Kit, [x, z]: Vec2, side: 1 | -1) {
  const north = side === 1
  const r = rng(north ? 7848835 : 5525358)
  // Approximate horizontal drift per metre of the two existing seeded stems.
  const stem = (y: number): P3 => [y * (north ? 0.069 : 0.049), y, y * (north ? -0.086 : 0.045)]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      bole(k, stem, north ? 0.54 : 0.485, north ? 1.1 : 0.3)
      // Seven spreading forks over the carriageway. The last two turn
      // back over the walls, higher on the Selwyn side above the kitchens.
      const back = [north ? -0.85 : -0.45, Math.PI + 0.51]
      for (let i = 0; i < 9; i++) {
        const rear = i >= 7
        const a = rear ? back[i - 7] : 0.35 + ((i * 0.382 + (north ? 0.02 : 0.11)) % 1) * 2.45
        const dx = Math.cos(a),
          dz = side * Math.sin(a)
        const h = rear ? (north ? 9.18 : 5.97) + (i - 7) * 0.85 : 4.9 + 0.39 * i
        const root = stem(h)
        const reach = rear ? (north ? 3.1 : 2.78) + r(0.5) : 4 + r(1.36)
        const fork: P3 = [root[0] + dx * 1.9, h + 1.25 + r(0.48), root[2] + dz * 1.9]
        bough(k, root, fork, 0.17 - i * 0.007, (i % 2 ? 1 : -1) * (0.12 + r(0.15)))
        // Short shoots at the collar soften the silhouette below the crown.
        if (i < 5) sprays(k, r, [root[0] + dx * 0.68, h + 0.44, root[2] + dz * 0.68], 1.37, 18)
        sprays(k, r, fork, 1.83, 16)
        for (const sign of [-1, 1]) {
          const turn = sign * (0.54 + r(0.63))
          const span = reach + r(0.72) - 0.35
          const tip: P3 = [
            root[0] + dx * span - dz * turn,
            fork[1] + r(1.18) - 0.53,
            root[2] + dz * span + dx * turn,
          ]
          bough(k, fork, tip, 0.073, turn * 0.24)
          sprays(k, r, tip, (rear ? 1.33 : 1.6) + r(0.47), 23)
          const mid: P3 = [(fork[0] + tip[0]) / 2, (fork[1] + tip[1]) / 2 + 0.14, (fork[2] + tip[2]) / 2]
          sprays(k, r, mid, 1.43, 12)
        }
      }
    })
  )
}

export default {
  *paint(k) {
    lowerCrown(k, selwyn, 1)
    yield
    lowerCrown(k, [-774.7, 401], -1)
  },
} satisfies Place
