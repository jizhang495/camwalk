import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { along } from './placeParts'

// Ironwork and brick walls shared by the gardens of Merton Hall and of
// 32 to 38 Northampton Street. Sizes are metres.
export const iron = 'enamel:#1b1e20'
const gilt = 'metal:#c9a14a'

const spike = (k: Kit, x: number, top: number, thick = 0.022, h = 0.16) =>
  k.cyl(x, top + h / 2, 0, 0, thick, h, iron, 4)

/** Brick wall with a projecting course below a brick on edge, and piers of the same height on both sides. */
export function pieredWall(
  k: Kit,
  line: Vec2[],
  {
    height,
    depth,
    brick,
    cap,
    bay = 3,
    proud = 0.07,
  }: { height: number; depth: number; brick: string; cap: string; bay?: number; proud?: number }
) {
  along(k, line, bay, (size, _, last) => {
    k.box(0, (height - 0.16) / 2 - 0.15, 0, size + 0.01, height + 0.14, depth, brick)
    k.box(0, height - 0.12, 0, size + 0.012, 0.08, depth + 0.09, cap)
    k.box(0, height - 0.04, 0, size + 0.012, 0.09, depth + 0.02, cap)
    if (proud)
      for (const x of last ? [-size / 2 + 0.23, size / 2 - 0.23] : [-size / 2 + 0.23]) {
        k.box(x, (height - 0.16) / 2 - 0.15, 0, 0.44, height + 0.14, depth + 2 * proud, brick)
        k.box(x, height - 0.115, 0, 0.5, 0.1, depth + 2 * proud + 0.08, cap)
        k.box(x, height - 0.03, 0, 0.46, 0.09, depth + 2 * proud, cap)
      }
  })
}

/** Curve of thin rods through points in the local XY plane. */
function scroll(k: Kit, points: Vec2[], r: number, tint: string, z = 0) {
  for (let i = 1; i < points.length; i++) k.rod(...points[i - 1], z, ...points[i], z, r, tint, 5)
}
const arc = (x: number, y: number, r: number, from: number, to: number, n = 8, squash = 1): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / n
    return [x + r * Math.cos(a) * squash, y + r * Math.sin(a)]
  })

/**
 * One leaf of the arched gates, from its hinge at x = 0 to the meeting stile. The
 * gilded letters are too small to read in the photographs, so they are drawn as
 * plain interlaced scrolls.
 */
export function gateLeaf(k: Kit, w: number) {
  const top = (x: number) => 2.66 + 0.74 * Math.sin(((x / w) * Math.PI) / 2)
  for (const [x, h] of [
    [0.03, top(0) + 0.32],
    [w - 0.03, top(w) + 0.34],
  ]) {
    k.box(x, h / 2 + 0.03, 0, 0.055, h - 0.06, 0.055, iron)
    spike(k, x, h, 0.036, 0.2)
  }
  for (const y of [0.14, 0.98, 1.16]) k.box(w / 2, y, 0, w - 0.06, 0.045, 0.034, iron)
  const curve = Array.from({ length: 9 }, (_, i): Vec2 => [(i * w) / 8, top((i * w) / 8)])
  scroll(k, curve, 0.022, iron)
  scroll(
    k,
    curve.map(([x, y]) => [x, y - 0.2]),
    0.016,
    iron
  )
  const n = 12
  for (let i = 1; i < n; i++) {
    const x = (i * w) / n,
      h = top(x) + 0.2
    k.box(x, h / 2 + 0.05, 0, 0.02, h - 0.1, 0.02, iron)
    spike(k, x, h)
  }
  // Short bars keep dogs out below the lock.
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    k.box(x, 0.64, 0, 0.016, 1.06, 0.016, iron)
    spike(k, x, 1.17, 0.018, 0.12)
  }
  k.box(w - 0.12, 1.07, 0, 0.16, 0.24, 0.06, iron)
  // Drop bolt at the foot of the meeting stile.
  k.rod(w - 0.07, 0.02, 0.05, w - 0.07, 0.8, 0.05, 0.014, iron, 5)
  const [x, y] = [w * 0.55, 2.16]
  for (const z of [-0.022, 0.022]) {
    scroll(k, [...arc(x, y + 0.13, 0.13, 0.2, 4.4, 9), ...arc(x, y - 0.13, 0.13, 1.3, -3, 9)], 0.017, gilt, z)
    scroll(k, arc(x - 0.13, y - 0.02, 0.21, -1.4, 1.4, 8, 0.7), 0.014, gilt, z)
    scroll(k, arc(x + 0.13, y - 0.02, 0.21, 1.75, 4.5, 8, 0.7), 0.014, gilt, z)
  }
}

/** Fixed ironwork beside a leaf, between two standards with tall finials, from x0 to x1. */
export function gatePanel(k: Kit, x0: number, x1: number, scrollSide: number) {
  for (const x of [x0, x1]) {
    k.box(x, 1.55, 0, 0.07, 3.1, 0.07, iron)
    k.ball(x, 3.14, 0, 0.055, 0.045, 0.055, iron)
    // Four prongs flare round the spike.
    k.cyl(x, 3.46, 0, 0, 0.045, 0.62, iron, 6)
    for (let i = 0; i < 4; i++) {
      const [u, v] = [Math.cos(i * Math.PI * 0.5), Math.sin(i * Math.PI * 0.5)]
      k.rod(x + 0.02 * u, 3.16, 0.02 * v, x + 0.1 * u, 3.3, 0.1 * v, 0.017, iron, 5)
      k.rod(x + 0.1 * u, 3.3, 0.1 * v, x + 0.15 * u, 3.52, 0.15 * v, 0.011, iron, 5)
    }
  }
  const w = x1 - x0,
    n = Math.max(2, Math.round(w / 0.13))
  for (const y of [0.14, 0.98, 1.16, 2.5]) k.box((x0 + x1) / 2, y, 0, w, 0.04, 0.03, iron)
  for (let i = 1; i < n; i++) {
    const x = x0 + (i * w) / n
    k.box(x, 1.38, 0, 0.02, 2.62, 0.02, iron)
    spike(k, x, 2.69)
  }
  // An open scroll leans from the outer standard over the wall.
  const x = scrollSide < 0 ? x0 : x1
  scroll(
    k,
    arc(x + scrollSide * 0.2, 2.56, 0.17, scrollSide < 0 ? 0 : Math.PI, scrollSide < 0 ? 4.6 : -1.5, 9),
    0.016,
    iron
  )
}

/** Hoops between spear points on a low brick wall with a coping. */
export function hoopRailings(
  k: Kit,
  line: Vec2[],
  {
    low,
    top,
    brick,
    cap,
    depth = 0.24,
  }: { low: number; top: number; brick: string; cap: string; depth?: number }
) {
  along(k, line, 2.4, (size) => {
    k.box(0, low / 2 - 0.16, 0, size + 0.01, low + 0.3, depth, brick)
    k.box(0, low + 0.02, 0, size + 0.01, 0.07, depth + 0.07, cap)
    for (const y of [low + 0.16, top - 0.2]) k.box(0, y, 0, size + 0.01, 0.034, 0.012, iron)
    // A pair of bars under each hoop, then one bar with a point.
    const n = Math.max(1, Math.round(size / 0.36))
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) / n - 0.5) * size,
        step = size / n / 3
      for (const s of [-1, 0]) k.box(u + s * step, (low + top) / 2, 0, 0.018, top - low, 0.018, iron)
      scroll(k, arc(u - step / 2, top, step / 2, Math.PI, 0, 5), 0.0095, iron)
      k.box(u + step, (low + top) / 2 - 0.02, 0, 0.018, top - low - 0.04, 0.018, iron)
      spike(k, u + step, top - 0.04, 0.02, 0.13)
    }
  })
}

/** Low gate with spear points, hung from x = 0. */
export function smallGate(k: Kit, w: number, h: number) {
  for (const y of [0.1, h - 0.16]) k.box(w / 2, y, 0, w, 0.035, 0.024, iron)
  const n = Math.round(w / 0.11)
  for (let i = 0; i <= n; i++) {
    k.box((i * w) / n, h / 2, 0, 0.018, h - 0.12, 0.018, iron)
    spike(k, (i * w) / n, h - 0.06, 0.018, 0.1)
  }
}

export const reachOf = (a: Vec2, b: Vec2) => ({ w: length(a, b), yaw: yawOf(a, b) })
