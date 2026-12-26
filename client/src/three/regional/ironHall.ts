import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { plate, reveal, ribbon } from './bodleyMasonry'
import { ironHall } from './castlePoundPlan'
import { both, crestOf, mews, range, roofs, type Hole, type P2, type V3 } from './honeyMews'

// Iron hall beside Castle End Mission: black corrugated sheets, blue boards and a small
// gabled porch between two white windows. Listed with the mission as No. 5 Pound Hill.
//
// The frame runs along the front from its left end, with z towards Pound Hill.
export const black = '#2b2d33',
  sheetRoof = '#30333a'
const rib = '#1f2126',
  blue = '#577fa8',
  white = '#ecece8',
  rail = 'metal:#1f2022',
  glass = 'glass:#55616a'

/** Upright folds of the sheets, left out over the openings. */
function folds(k: Kit, w: number, foot: number, top: (x: number) => number, holes: Hole[]) {
  const n = Math.round(w / 0.15)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    let spans: P2[] = [[foot, top(x) - 0.04]]
    for (const h of holes)
      if (Math.abs(x - h.x) < h.w / 2 + 0.07)
        spans = spans.flatMap(([a, b]): P2[] => [
          [a, Math.min(b, h.y - 0.06)],
          [Math.max(a, h.y + h.h + 0.06), b],
        ])
    for (const [a, b] of spans) if (b - a > 0.05) k.box(x, (a + b) / 2, 0.012, 0.066, b - a, 0.03, rib)
  }
}
function window3(k: Kit, { x, y, w, h }: Hole) {
  const z = -0.02
  k.box(x, y + h / 2, z - 0.03, w, h, 0.012, glass)
  for (const s of both) {
    k.box(x + s * (w / 2 + 0.025), y + h / 2, 0.02, 0.05, h + 0.1, 0.06, blue)
    k.box(x + s * (w / 2 - 0.035), y + h / 2, z, 0.07, h, 0.07, white)
    k.box(x, y + h / 2 + s * (h / 2 - 0.035), z, w - 0.14, 0.07, 0.07, white)
  }
  k.box(x, y + h + 0.03, 0.02, w, 0.06, 0.06, blue)
  k.box(x, y - 0.03, 0.045, w + 0.1, 0.06, 0.13, white)
  for (const t of [-1, 1]) {
    k.box(x + (t * w) / 6, y + h / 2, z + 0.004, 0.09, h - 0.1, 0.07, white)
    k.box(x + (t * w) / 6, y + h / 2, z + 0.03, 0.03, h - 0.1, 0.03, blue)
  }
  // Transom, and a sheer curtain in the side lights
  for (const t of [-1, 0, 1]) {
    k.box(x + (t * w) / 3, y + h * 0.66, z + 0.002, w / 3 - 0.1, 0.06, 0.06, white)
    if (t) k.box(x + (t * w) / 3 + t * 0.06, y + h * 0.33, z - 0.022, w / 3 - 0.2, h * 0.6, 0.004, '#b9b7ab')
  }
}

export function ironMission(k: Kit, site: Feature) {
  mews(k, site, 0, ironHall.level, (s) => {
    const p = site.points.map(s.local),
      { foot } = s,
      eaves = 2.5,
      tilt = 0.77,
      // The map skews the back by half a metre. The ridge is level, so draw it square.
      deep = 5.95,
      long = Math.hypot(...p[5]),
      in1: P2 = [(p[5][1] / long) * deep, (-p[5][0] / long) * deep],
      walls: P2[] = [p[0], p[5], [p[5][0] + in1[0], p[5][1] + in1[1]], in1]
    const main = range(walls, [[eaves, tilt], 'gable', [eaves, tilt], 'gable'], 0.12, 0.06)
    const { from: l, to: r, out } = ironHall.porch,
      front = -0.12
    const porch = range([[l, out], [r, out], [r, -1.4], [l, -1.4]], ['gable', [2.16, 1.02], 'open', [2.16, 1.02]], 0.1, 0.12)
    const all = [main, porch]

    const left: Hole = { x: 1.72, y: 1.02, w: 1.58, h: 1.3 },
      right: Hole = { x: 6.68, y: 1.02, w: 1.6, h: 1.3 }
    s.wall({ a: p[0], b: p[5], top: eaves, tint: black, holes: [left, right] }, (w) => {
      window3(k, left)
      window3(k, right)
      folds(k, w, foot, () => eaves, [left, right, { x: (l + r) / 2, y: foot - 1, w: r - l - 0.1, h: 9 }])
      k.box(w / 2, eaves - 0.09, 0.03, w, 0.16, 0.04, blue)
      k.rod(w - 0.42, eaves - 0.1, 0.07, w - 0.42, foot, 0.07, 0.04, black, 7)
      // Box for letters beside the porch
      k.box(5.38, 0.92, 0.07, 0.26, 0.36, 0.1, '#8b7350')
      k.box(5.38, 0.98, 0.123, 0.18, 0.06, 0.006, '#c9c5b8')
    })
    for (const [a, b] of [[walls[1], walls[2]], [walls[2], walls[3]], [walls[3], walls[0]]]) {
      const top = crestOf([main], a, b, eaves),
        wide = Math.hypot(b[0] - a[0], b[1] - a[1])
      const at = (x: number) => {
        const i = Math.max(1, top.findIndex(([u]) => u >= x)),
          [u, v] = top[i - 1],
          [m, n] = top[i] ?? top[top.length - 1]
        return v + ((n - v) * (x - u)) / (m - u || 1)
      }
      s.wall({ a, b, top, tint: black }, () => folds(k, wide, foot, at, []))
    }

    // Porch
    const wide = r - l,
      floor = 0.3,
      door = wide / 2
    s.wall({ a: [l, front], b: [l, out], top: 2.12, tint: black }, (w) => folds(k, w, foot, () => 2.12, []))
    s.wall({ a: [r, out], b: [r, front], top: 2.12, tint: black }, (w) => folds(k, w, foot, () => 2.12, []))
    k.at(l, 0, out, 0, () => {
      const top = 2.12 + (wide / 2) * 1.02
      // Low point over rounded shoulders
      const shape = (grow: number): P2[] => {
        const side = [[0.47, 1.8], [0.455, 1.9], [0.4, 1.99], [0.29, 2.06]].map(([u, v]): P2 => [u + grow, v + grow * 0.6])
        return [...side.map(([u, v]): P2 => [door + u, v]), [door, 2.17 + grow], ...side.reverse().map(([u, v]): P2 => [door - u, v])]
      }
      const hole: P2[] = [[door - 0.47, floor], [door + 0.47, floor], ...shape(0)]
      plate(k, [[0, foot], [wide, foot], [wide, 2.12], [wide / 2, top], [0, 2.12]], [hole], 0, black)
      folds(k, wide, foot, (x) => 2.12 + (wide / 2 - Math.abs(x - wide / 2)) * 1.02, [{ x: door, y: foot, w: 1, h: 2.24 - foot }])
      reveal(k, hole, hole, 0.01, 0.07, blue)
      ribbon(k, [[door + 0.515, floor], ...shape(0.045), [door - 0.515, floor]], 0.09, -0.02, 0.045, blue)
      plate(k, hole, [], -0.05, white)
      k.box(door + 0.36, 1.32, -0.03, 0.04, 0.09, 0.05, '#4b4c4e')
      k.box(door + 0.02, 1.76, -0.044, 0.05, 0.2, 0.01, '#b59b5b')
      k.box(door - 0.16, 1.78, -0.045, 0.13, 0.26, 0.008, '#d8d8d4')
      // Boards of the gable, with a lamp under their point
      for (const t of both) {
        const a: P2 = [wide / 2, top + 0.13],
          b: P2 = [wide / 2 + t * (wide / 2 + 0.17), top + 0.13 - (wide / 2 + 0.17) * 1.02],
          d = 0.3
        const q: P2[] = [a, b, [b[0], b[1] - d], [a[0], a[1] - d]]
        plate(k, q, [], 0.17, blue)
        const e = q.map(([u, v]): V3 => [u, v, 0.17]),
          g = q.map(([u, v]): V3 => [u, v, 0.13])
        for (const [i, j] of [[0, 1], [1, 2], [2, 3]]) {
          const quad = [e[i], e[j], g[j], g[i]]
          const c = t > 0 ? quad.slice().reverse() : quad
          k.tri(c[0], c[1], c[2], blue)
          k.tri(c[0], c[2], c[3], blue)
        }
      }
      k.cyl(wide / 2, top - 0.27, 0.12, 0.05, 0.05, 0.17, '#e6e6e2', 10)
      k.box(wide / 2, top - 0.15, 0.08, 0.06, 0.05, 0.14, '#d5d5d1')
      // Two stone steps and black rails
      const g = s.ground(l + wide / 2, out + 0.7)
      for (const [to, y] of [[0.3, floor - 0.02], [ironHall.steps, (floor + g) / 2 - 0.01]])
        k.box(wide / 2, (y + g - 0.3) / 2, to / 2, 1.24 + (to > 0.4 ? 0.1 : 0), y - g + 0.3, to, 'portland:#a39c8c')
      for (const t of both) {
        const x = wide / 2 + t * 0.62
        k.rod(x, 1.18, 0.02, x, 1.12, 0.12, 0.018, rail, 6)
        k.rod(x, 1.12, 0.12, x, g + 0.82, 0.56, 0.018, rail, 6)
        k.rod(x, g + 0.82, 0.56, x, g - 0.05, 0.56, 0.018, rail, 6)
      }
    })

    roofs(k, all, sheetRoof, blue)
    // Folds of the roof, and its ridge
    const n = Math.round(8.5 / 0.15),
      [a, b, c, d] = walls,
      mix = (p: P2, q: P2, t: number): P2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
    for (let i = 0; i <= n; i++) {
      const t = -0.004 + (1.008 * i) / n,
        [f, g] = [mix(a, b, t), mix(d, c, t)],
        m = mix(f, g, 0.5)
      for (const e of [f, g]) {
        const far = mix(m, e, 1 + 0.2 / deep),
          [h0, h1] = [eaves + (deep / 2) * tilt, eaves - 0.1 * tilt]
        // Stop at the porch, whose roof stands higher
        const near: P2 = e === f && far[0] > l - 0.05 && far[0] < r + 0.05 ? mix(m, e, 0.72) : far
        const y = h0 + ((h1 - h0) * (Math.abs(near[1] - m[1]) / Math.abs(far[1] - m[1])))
        k.rod(m[0], h0 + 0.012, m[1], near[0], y + 0.012, near[1], 0.021, rib, 4)
      }
    }
    const [u, v] = [mix(a, d, 0.5), mix(b, c, 0.5)]
    k.rod(u[0], eaves + (deep / 2) * tilt, u[1], v[0], eaves + (deep / 2) * tilt, v[1], 0.07, 'metal:#8f9498', 6)
    k.rod((l + r) / 2, 2.16 + (wide / 2) * 1.02, out + 0.1, (l + r) / 2, 2.16 + (wide / 2) * 1.02, -0.8, 0.05, rib, 6)
  })
}
