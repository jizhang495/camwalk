import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { sheet, type P3 } from '../placeParts'
import { gate, leaf, main, wing, wingCentre, yaw } from './plans/kingsMeadowGate'

// Martin Tester, 28 June 2023, from Queen's Road.
// https://www.geograph.org.uk/photo/7527492
// The two smaller grilles sit back from the central arch. Each face is
// rusticated, with the joints fanning out above all three openings.
const sides = [-1, 1]
const ashlar = ['portland:#e3e1da', 'portland:#d8d6d1', 'portland:#e7e3da', 'portland:#deddd8']
const joint = 'honedStone:#766e61'
const foot = 'portland:#c7c1b1'
const drip = 'stone:#a09a83'
const weathered = 'stone:#a09863'
const iron = 'enamel:#161c1a'
const rim = 'enamel:#323535'
const gilt = 'enamel:#cca354'
type Arch = typeof main & { spring: number; rows: number }
const portal: Arch = { ...main, spring: 2.256, rows: 5 }
const wicket: Arch = { ...wing, spring: 2.194, rows: 3 }
const step = (a: Arch) => a.spring / 6

// The lowest blocks are stained at the road edge, but the upper part of
// the plinth still reads as limestone. Grade the four faces into the ground.
function plinth(k: Kit, x: number, w: number, d: number, base: number, high: number) {
  const top: P3[] = [
    [x - w / 2, high, d],
    [x + w / 2, high, d],
    [x + w / 2, high, -d],
    [x - w / 2, high, -d],
  ]
  sheet(k, top, foot)
  for (let i = 0; i < top.length; i++) {
    const p = top[i],
      q = top[(i + 1) % top.length]
    const r: P3 = [q[0], base, q[2]]
    const t: P3 = [p[0], base, p[2]]
    const u = Math.hypot(q[0] - p[0], q[2] - p[2])
    const tint = 0.08 + 0.03 * Math.sin(14 * x + i)
    k.tri(
      p,
      q,
      r,
      foot,
      [
        [x, high],
        [x + u, high],
        [x + u, base],
      ],
      [1, 1, tint]
    )
    k.tri(
      p,
      r,
      t,
      foot,
      [
        [x, high],
        [x + u, base],
        [x, base],
      ],
      [1, tint, tint]
    )
  }
}

// Six courses including the plinth. Continue each bed joint into the
// passage and out to the narrow return seen from the approach.
function jambs(k: Kit, a: Arch, level: number) {
  const h = step(a)
  const w = a.half - a.radius
  for (const s of sides) {
    const x = s * (a.radius + w * 0.5)
    const base = Math.min(-0.22, k.ground(x, 0) - level - 0.25)
    for (let i = 0; i < 6; i++) {
      const low = i ? h * i : base
      const high = h * (i + 1)
      const d = 2 * a.depth
      const tint = ashlar[(i + (s === 1 ? 1 : 0)) % 4]
      if (i === 0) plinth(k, x, w, a.depth, base, high - 0.025)
      else k.box(x, (low + high - 0.025) / 2, 0, w, high - low - 0.025, d, tint)
      k.box(x, high - 0.0125, 0, w, 0.025, d - 0.064, joint)
    }
  }
}

// Intersect each ray with the soffit circle and the rectangular outer
// edge. Cut shallow V joints across both faces. The inner chords wrap
// through to the opposite face to give the arch its full depth.
function voussoirs(k: Kit, a: Arch) {
  const { half, radius, spring, depth, rows } = a
  // The bed joints stay level along each shoulder before they turn
  // inwards to meet the curved opening. Keep a wider central keystone.
  const fan = radius + (half - radius) * 0.46
  const points: Vec2[] = []
  const height = step(a) * rows
  for (let i = 0; i <= rows; i++) points.push([fan, step(a) * i])
  const count = rows * 2 - 3
  for (let i = 1; i < count; i++) points.push([fan * (1 - (2 * i) / count), height])
  for (let i = rows; i >= 0; i--) points.push([-fan, step(a) * i])
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i - 1]
    const [u, v] = points[i]
    const cut = (t: number, inner: boolean, side: number): P3 => {
      const dx = x + t * (u - x)
      const dy = y + t * (v - y)
      const scale = inner ? radius / Math.hypot(dx, dy) : 1
      const groove = t === 0 || t === 1 ? 0.023 : 0
      return [dx * scale, spring + dy * scale, side * (depth - groove)]
    }
    const shoulder = (pt: P3): P3 => [Math.sign(x) * half, pt[1], pt[2]]
    const cuts = [0, 0.042, 0.5, 0.958, 1]
    for (let j = 1; j < cuts.length; j++) {
      const lo = cuts[j - 1],
        hi = cuts[j]
      const tint = j === 1 || j === 4 ? joint : ashlar[(3 * i + rows) % 4]
      for (const s of sides) {
        const p = cut(lo, true, s),
          q = cut(hi, true, s)
        const r = cut(hi, false, s),
          t = cut(lo, false, s)
        // One map-space pattern across the fan. Do not repeat the same
        // piece of stone on each radial slice.
        const uv = ([X, Y]: P3): Vec2 => [X + a.radius, Y]
        k.tri(p, q, r, tint, [uv(p), uv(q), uv(r)])
        k.tri(p, r, t, tint, [uv(p), uv(r), uv(t)])
        if (x === u) {
          const v1 = shoulder(t),
            v2 = shoulder(r)
          k.tri(t, r, v2, tint, [uv(t), uv(r), uv(v2)])
          k.tri(t, v2, v1, tint, [uv(t), uv(v2), uv(v1)])
        }
      }
      sheet(k, [cut(lo, true, -1), cut(hi, true, -1), cut(hi, true, 1), cut(lo, true, 1)], ashlar[i % 4])
      if (x === u)
        sheet(
          k,
          [cut(lo, false, -1), cut(hi, false, -1), cut(hi, false, 1), cut(lo, false, 1)].map(shoulder),
          ashlar[i % 4]
        )
    }
  }
}

function cap(k: Kit, a: Arch) {
  const y = a.spring + step(a) * a.rows
  const w = a.half * 2
  const d = a.depth * 2
  k.box(0, y + 0.033, 0, w + 0.059, 0.066, d + 0.066, drip)
  k.box(0, y + 0.094, 0, w + 0.126, 0.056, d + 0.136, ashlar[1])
  k.box(0, y + 0.158, 0, w + 0.174, 0.072, d + 0.188, weathered)
  if (a !== portal) return
  k.box(0, y + 0.241, 0, w + 0.284, 0.094, d + 0.258, ashlar[0])
  k.box(0, y + 0.308, 0, w + 0.304, 0.04, d + 0.273, drip)
  for (let i = -2; i <= 2; i++) {
    k.box(i * 0.826, y + 0.426, 0, 0.822, 0.196, d - 0.027, i % 2 ? weathered : drip)
  }
  k.box(0, y + 0.577, 0, 1.721, 0.106, 0.704, drip)
  k.box(0, y + 0.653, 0, 1.558, 0.046, 0.621, ashlar[1])
  k.box(0, y + 0.746, 0, 0.767, 0.14, 0.557, weathered)
}

// Thin curled straps between the solid stiles. Their front and back
// share the same dark double-sided faces.
function curl(k: Kit, x: number, y: number, z: number, rx: number, ry: number) {
  const edge = (i: number, s: number): P3 => {
    const a = i * 0.532
    const r = 1 - i * 0.049 + s * 0.074
    return [x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r, z]
  }
  let p = edge(0, -1),
    q = edge(0, 1)
  for (let i = 1; i <= 15; i++) {
    const u = edge(i, -1),
      v = edge(i, 1)
    k.tri(p, q, v, iron)
    k.tri(p, v, u, iron)
    p = u
    q = v
  }
}

// King's uses three pale roses below a blue and red chief. The small
// gilded charges are simplified at the scale of the ironwork.
function arms(k: Kit, w: number) {
  const outline: Vec2[] = [
    [-0.5, 0.53],
    [0.5, 0.53],
    [0.47, -0.123],
    [0.31, -0.386],
    [0, -0.59],
    [-0.31, -0.386],
    [-0.47, -0.123],
  ]
  for (let i = 0; i < outline.length; i++) {
    const [x, y] = outline[i]
    const [u, v] = outline[(i + 1) % outline.length]
    const p: P3 = [x * w, y * w, 0.046]
    const q: P3 = [u * w, v * w, 0.046]
    k.tri([0, 0, 0.046], p, q, 'enamel:#17212a')
    k.rod(...p, ...q, w * 0.031, gilt, 5)
  }
  for (const s of sides) {
    k.box(
      s * 0.236 * w,
      0.317 * w,
      0.054,
      0.462 * w,
      0.351 * w,
      0.008,
      s < 0 ? 'enamel:#24508b' : 'enamel:#ae312c'
    )
    k.box((-0.232 + s * 0.074) * w, 0.343 * w, 0.065, 0.048 * w, 0.155 * w, 0.01, gilt, 0, 0, -s * 0.615)
    k.box((0.239 + s * 0.077) * w, 0.267 * w, 0.065, 0.043 * w, 0.112 * w, 0.01, gilt, 0, 0, 0.368)
  }
  k.box(-0.232 * w, 0.325 * w, 0.066, w * 0.043, w * 0.238, 0.01, gilt)
  k.box(0.232 * w, 0.322 * w, 0.066, w * 0.236, w * 0.07, 0.01, gilt)
  k.box(0.352 * w, 0.38 * w, 0.066, w * 0.084, w * 0.081, 0.01, gilt)
  for (const [x, y] of [
    [-0.224, -0.03],
    [0.224, -0.03],
    [0, -0.301],
  ]) {
    k.cyl(x * w, y * w, 0.061, w * 0.115, w * 0.127, 0.026, 'enamel:#fffaed', 10, Math.PI / 2)
    k.cyl(x * w, y * w, 0.078, w * 0.042, w * 0.043, 0.012, gilt, 6, Math.PI / 2)
  }
}

// Only the central shield carries the conspicuous raised gold crown.
function crown(k: Kit) {
  k.box(0, 0.232, 0.048, 0.334, 0.027, 0.024, gilt)
  for (const s of sides) {
    const outline: Vec2[] = [
      [0.15, 0.24],
      [0.171, 0.298],
      [0.092, 0.329],
      [0, 0.333],
    ]
    for (let i = 1; i < outline.length; i++) {
      const [x, y] = outline[i - 1],
        [u, v] = outline[i]
      k.rod(s * x, y, 0.047, s * u, v, 0.047, 0.012, gilt, 5)
    }
    k.rod(s * 0.055, 0.241, 0.051, 0, 0.334, 0.051, 0.012, gilt, 5)
  }
  k.cyl(0, 0.352, 0.047, 0.022, 0.022, 0.021, gilt, 6, Math.PI / 2)
}

function fanlight(k: Kit, a: Arch) {
  const r = a.radius
  const wide = a === portal
  const n = wide ? 18 : 12
  k.box(0, a.spring, 0, 2 * r, 0.067, 0.081, iron)
  const point = (i: number): P3 => [
    r * Math.cos((Math.PI * i) / n),
    a.spring + r * Math.sin((Math.PI * i) / n),
    0,
  ]
  for (let i = 0; i < n; i++) {
    const p = point(i),
      q = point(i + 1)
    k.rod(...p, ...q, 0.027, iron, 5)
    if (i === 0 || i % 2) continue
    k.rod(p[0] * 0.13, a.spring + 0.062, 0, ...p, 0.013, rim, 5)
  }
  for (const s of sides) {
    for (let j = 0; j < 3; j++) {
      const angle = 0.239 + j * 0.433
      curl(
        k,
        s * r * 0.798 * Math.cos(angle),
        a.spring + r * 0.798 * Math.sin(angle),
        0.012,
        s * 0.193 * r,
        0.173 * r
      )
    }
    curl(k, s * r * 0.406, a.spring + r * 0.25, 0.018, s * r * 0.227, r * 0.258)
    curl(k, s * r * 0.192, a.spring + r * 0.816, 0.018, -s * r * 0.182, r * 0.156)
    if (wide) {
      curl(k, s * r * 0.313, a.spring + r * 0.56, 0.02, -s * r * 0.156, r * 0.147)
      curl(k, s * r * 0.127, a.spring + r * 0.115, 0.02, s * r * 0.124, r * 0.112)
    }
  }
  k.at(0, a.spring + r * 0.432, 0.023, 0, () => {
    arms(k, wide ? 0.414 : 0.252)
    if (wide) crown(k)
  })
}

function grille(k: Kit, w: number, h: number, open: boolean) {
  const count = open ? 9 : 8
  for (let i = 0; i <= count; i++) {
    const x = w * (i / count - 0.5)
    const thick = i === 0 || i === count ? 0.047 : 0.022
    k.box(x, (h + 0.056) / 2, 0, thick, h - 0.056, thick, iron)
    if (i === count) continue
    const mid = x + w / (2 * count)
    k.box(mid, 0.402, 0, 0.016, 0.626, 0.02, rim)
    k.cyl(mid, 0.758, 0, 0.004, 0.026, 0.11, rim, 5)
    if (i % 2 === 0) {
      curl(k, mid, 0.86, 0.016, 0.082, 0.115)
      curl(k, mid, h - 0.17, 0.016, -0.09, 0.12)
    }
  }
  for (const y of [0.102, 0.72, 0.981, h - 0.294, h - 0.044]) k.box(0, y, 0, w, 0.032, 0.062, iron)
  k.box(w * 0.37, 1.035, 0.036, 0.174, 0.209, 0.039, rim)
  k.cyl(w * 0.368, 1.031, 0.077, 0.021, 0.029, 0.056, 'metal:#907b4b', 7, Math.PI / 2)
}

// Painted plate on the north jamb and the small double-posted case on
// the south. The text and temporary paper on the gate are unresolved.
function fittings(k: Kit) {
  const x = (main.half + main.radius) / 2
  const z = main.depth
  k.box(-x, 1.605, z + 0.029, 0.706, 0.291, 0.067, iron)
  k.box(-x, 1.605, z + 0.068, 0.622, 0.234, 0.012, rim)
  for (const [y, w] of [
    [1.532, 0.173],
    [1.576, 0.256],
    [1.62, 0.368],
    [1.664, 0.131],
  ]) {
    k.box(-x - 0.075, y, z + 0.079, w, 0.018, 0.008, 'enamel:#d4d0c2')
  }
  k.at(-x + 0.207, 1.61, z + 0.038, 0, () => arms(k, 0.127))
  for (const s of sides) {
    k.box(x + 0.275 * s, 1.014, z + 0.118, 0.047, 2.497, 0.054, iron)
  }
  k.box(x, 1.705, z + 0.096, 0.612, 0.912, 0.093, iron)
  k.box(x, 1.708, z + 0.146, 0.504, 0.715, 0.014, 'enamel:#969d9e')
  for (const s of sides) {
    k.box(x + s * 0.255, 1.708, z + 0.152, 0.022, 0.736, 0.033, rim)
    k.box(x, 1.708 + s * 0.363, z + 0.152, 0.49, 0.018, 0.033, rim)
  }
  k.box(x, 1.29, z + 0.134, 0.622, 0.035, 0.078, rim)
  k.box(x, 2.186, z + 0.096, 0.687, 0.083, 0.19, rim, -0.148)
  k.box(x + 0.38, 1.731, z + 0.039, 0.094, 0.316, 0.066, iron)
}

// Use the level across the centre for the masonry. Let the grille feet
// and the lowest course reach the uneven banks at each outside pier.
export default {
  *paint(k) {
    const level = k.ground(...gate) + 0.02
    const place = (x: number, draw: () => void) =>
      rigid(k, level, () => k.at(gate[0], 0, gate[1], yaw, () => k.at(x, 0, 0, 0, draw)))
    for (const s of [0, -1, 1]) {
      const a = s ? wicket : portal
      const x = wingCentre * s
      place(x, () => {
        jambs(k, a, level)
        voussoirs(k, a)
        cap(k, a)
      })
      yield
      place(x, () => {
        fanlight(k, a)
        if (s) {
          const offset = k.ground(0, 0) + 0.02 - level
          k.at(0, offset, 0, 0, () => grille(k, 2 * wing.radius - 0.055, a.spring - offset, false))
        } else {
          fittings(k)
          for (const side of sides) {
            const middle = (leaf.start + leaf.end) / 2
            k.at(side * leaf.offset, 0, middle, Math.PI / 2, () =>
              grille(k, leaf.start - leaf.end, a.spring, true)
            )
          }
        }
      })
      yield
    }
  },
} satisfies Place
