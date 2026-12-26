import { ShapeUtils, Vector2 } from 'three'
import type { Kit } from '../kit'
import { both, type Hole, type P2, type V3 } from './castleEndTimber'

// Joinery and roof parts of 32 to 38 Northampton Street, the cottage by the
// Merton Hall gates and the squash court behind it. Every part is drawn in
// wall space: x runs left to right, y up and z towards the viewer, in metres.
export const white = '#f2f0ea',
  iron = 'enamel:#1d1e1f',
  leaded = 'metal:#a9b0b6',
  leaf = 'enamel:#17342a'
const pane = 'glass:#4d5a60',
  brass = 'metal:#b39a62'

export type SashPlan = Hole & {
  cols: number
  rows: number
  /** Drawn blind as a share of the height, a net, or curtains at the sides. */
  drape?: number | 'net' | 'sides'
  /** Pink shelf that throws the rain off the frame. */
  shelf?: string
}
/** Opening in the wall behind a moulded frame. */
export const opening = ({ x, y, w, h }: Hole): Hole => ({ x, y: y + 0.03, w: w - 0.06, h: h - 0.05 })

/** Double-hung sash in a moulded frame. The lower leaf runs behind the upper one. */
export function sash(k: Kit, { x, y, w, h, cols, rows, drape, shelf }: SashPlan, z = 0, frame = 0.1) {
  const top = y + h
  for (const s of both) {
    k.box(x + (s * (w - frame)) / 2, y + h / 2, z - 0.035, frame, h, 0.13, white)
    k.box(x + s * (w / 2 - 0.018), y + h / 2, z + 0.042, 0.036, h, 0.026, white)
  }
  k.box(x, top - frame / 2, z - 0.035, w - 2 * frame, frame, 0.13, white)
  k.box(x, top - 0.018, z + 0.042, w - 0.072, 0.036, 0.026, white)
  k.box(x, y + 0.022, z + 0.005, w + 0.07, 0.045, 0.2, white)
  if (shelf) {
    k.box(x, top + 0.02, z + 0.05, w + 0.14, 0.035, 0.13, shelf)
    k.box(x, top + 0.055, z + 0.025, w + 0.08, 0.035, 0.06, shelf)
  }
  const iw = w - 2 * frame,
    low = y + 0.045,
    high = top - frame,
    mid = (low + high) / 2
  for (const [a, b, back, foot] of [
    [mid - 0.02, high, 0.045, 0.042],
    [low, mid + 0.02, 0.082, 0.07],
  ] as const) {
    const t = z - back,
      cy = (a + b) / 2,
      tall = b - a,
      half = rows / 2
    k.box(x, cy, t - 0.012, iw, tall, 0.012, pane)
    k.box(x, b - 0.02, t + 0.004, iw - 0.08, 0.04, 0.036, white)
    k.box(x, a + foot / 2, t + 0.004, iw - 0.08, foot, 0.036, white)
    for (const s of both) k.box(x + s * (iw / 2 - 0.02), cy, t + 0.004, 0.04, tall, 0.036, white)
    const w0 = iw - 0.08,
      y0 = a + foot,
      h0 = b - 0.04 - y0
    for (let i = 1; i < cols; i++)
      k.box(x + w0 * (i / cols - 0.5), y0 + h0 / 2, t + 0.003, 0.02, h0, 0.026, white)
    for (let j = 1; j < half; j++) k.box(x, y0 + h0 * (j / half), t + 0.003, w0, 0.02, 0.026, white)
    // Curtains hang just inside the glass.
    const cloth = (u: number, v: number, cw: number, ch: number, tint: string) =>
      k.box(x + u, v, t - 0.004, cw, ch, 0.004, tint)
    if (drape === 'net')
      for (let i = 0; i < 5; i++)
        cloth(
          (iw - 0.05) * ((i + 0.5) / 5 - 0.5),
          cy,
          (iw - 0.05) / 5,
          tall - 0.04,
          ['#a9aba5', '#b7b9b3'][i % 2]
        )
    else if (drape === 'sides')
      for (const s of both) cloth(s * iw * 0.33, cy, iw * 0.24, tall - 0.04, '#c3bdb0')
    else if (drape) {
      const from = Math.max(a, high - (high - low) * drape)
      if (b - from > 0.05) cloth(0, (b + from) / 2, iw - 0.05, b - from - 0.02, '#c9c3b5')
    }
  }
}

type DoorPlan = {
  x: number
  w: number
  head: number
  foot: number
  /** House number as photographed. */
  number?: string
  hinge?: number
}
/** White numerals stand on the paint of the leaf. */
const numerals = (k: Kit, x: number, y: number, z: number, text: string) =>
  k.sign(x, y, z, 0.19, 0.125, text, 'transparent', '#ebe9e0', 0, { height: 0.96, weight: 700, border: false })

/** Six-panel door in a moulded white frame under a flat lead hood. */
export function hoodedDoor(k: Kit, { x, w, head, foot, number, hinge = 1 }: DoorPlan) {
  const h = head - foot,
    f = 0.125
  for (const s of both) {
    k.box(x + (s * (w + f)) / 2, foot + (h + f) / 2, -0.045, f, h + f, 0.16, white)
    k.box(x + s * (w / 2 + f - 0.02), foot + (h + f) / 2, 0.046, 0.04, h + f, 0.026, white)
  }
  k.box(x, head + f / 2, -0.045, w, f, 0.16, white)
  k.box(x, head + f - 0.02, 0.046, w + 2 * f - 0.08, 0.04, 0.026, white)
  // Bed mould, soffit and the dressed lead over it
  k.box(x, head + f + 0.022, 0.05, w + 2 * f + 0.02, 0.05, 0.14, white)
  k.box(x, head + f + 0.066, 0.085, w + 2 * f + 0.12, 0.045, 0.22, '#969b9e')
  k.box(x, head + f + 0.105, 0.1, w + 2 * f + 0.2, 0.04, 0.27, '#878d91', -0.06)
  k.box(x, foot + h / 2, -0.115, w, h, 0.04, leaf)
  for (const [c, t] of [
    [0.18, 0.2],
    [0.5, 0.27],
    [0.83, 0.2],
  ])
    for (const s of both) {
      k.box(x + s * w * 0.22, foot + h * c, -0.093, w * 0.33, h * t, 0.008, 'enamel:#0a1512')
      k.box(x + s * w * 0.22, foot + h * c, -0.09, w * 0.27, h * t - 0.05, 0.012, leaf)
    }
  k.box(x, foot + h * 0.35, -0.092, 0.24, 0.05, 0.012, 'metal:#4b4a42')
  k.ball(x + hinge * (w / 2 - 0.075), foot + 0.92, -0.07, 0.026, 0.026, 0.026, 'metal:#5b594f')
  k.box(x, foot - 0.03, 0, w + 0.14, 0.1, 0.34, 'stone:#a49d90')
  if (number) numerals(k, x, foot + h * 0.68, -0.09, number)
}

/** Flush boarded door set back in painted brickwork, with a brass letter plate. */
export function flushDoor(k: Kit, { x, w, head, foot, number, hinge = 1 }: DoorPlan) {
  const h = head - foot,
    z = -0.12
  for (const s of both) k.box(x + s * (w / 2 - 0.025), foot + h / 2, z, 0.05, h, 0.07, '#e4e1d8')
  k.box(x, head - 0.025, z, w - 0.1, 0.05, 0.07, '#e4e1d8')
  k.box(x, foot + (h - 0.05) / 2, z, w - 0.1, h - 0.05, 0.035, leaf)
  for (const s of [-0.5, 0, 0.5])
    k.box(x + s * (w - 0.1) * 0.5, foot + h / 2, z + 0.019, 0.012, h - 0.14, 0.006, 'enamel:#08110e')
  k.box(x, foot + 0.07, z + 0.03, w - 0.1, 0.11, 0.03, 'enamel:#1b2623')
  k.box(x, foot + 0.77, z + 0.024, 0.25, 0.062, 0.016, brass)
  k.box(x, foot + 0.77, z + 0.034, 0.18, 0.024, 0.006, 'metal:#6d5d38')
  k.box(x + hinge * (w / 2 - 0.12), foot + 1.17, z + 0.045, 0.022, 0.16, 0.03, brass)
  k.ball(x, foot + 1.29, z + 0.02, 0.012, 0.012, 0.012, brass)
  k.box(x, foot - 0.035, z / 2 + 0.03, w + 0.02, 0.09, 0.3, 'stone:#a49d90')
  // One worn step down to the path
  k.box(x, foot - 0.24, 0.13, w + 0.16, 0.34, 0.42, 'stone:#8f897e')
  if (number) numerals(k, x, foot + 1.44, z + 0.0235, number)
}

/** The joints of a flat arch show faintly through the paint. */
export function flatArch(k: Kit, x: number, y: number, w: number, tint: string) {
  for (let i = 0; i <= 8; i++) {
    const t = i / 4 - 1
    k.box(x + t * (w / 2 + 0.06), y + 0.115, 0.002, 0.009, 0.22, 0.006, tint, 0, 0, -t * 0.32)
  }
}

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
/**
 * A slope in the shared slate scan with its courses level. The scale stretches the
 * scan, because Welsh slates show about twice the height of a plain tile.
 */
export function slates(k: Kit, ring: V3[], tint: string, scale = 2.15) {
  const n: V3 = [0, 0, 0]
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    n[0] += a[1] * b[2] - a[2] * b[1]
    n[1] += a[2] * b[0] - a[0] * b[2]
    n[2] += a[0] * b[1] - a[1] * b[0]
  })
  const size = Math.hypot(...n) * (n[1] < 0 ? -1 : 1)
  const m = n.map((c) => c / size) as V3
  const rise = Math.hypot(m[0], m[2])
  const up: V3 = [(-m[0] * m[1]) / rise, rise, (-m[2] * m[1]) / rise]
  const side: V3 = [up[1] * m[2] - up[2] * m[1], up[2] * m[0] - up[0] * m[2], up[0] * m[1] - up[1] * m[0]]
  const top = Math.max(...ring.map((p) => dot(p, up)))
  const plan = ring.map((p) => new Vector2(dot(p, side), dot(p, up)))
  // The scan keeps its own ridge row in the last 0.2 m.
  const uv = ({ x, y }: Vector2): P2 => [x / scale, 2.797 - (top - y) / scale]
  for (const [i, j, l] of ShapeUtils.triangulateShape(plan, [])) {
    const [a, b, c] = [plan[i], plan[j], plan[l]]
    const face = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0 ? [i, j, l] : [i, l, j]
    k.tri(ring[face[0]], ring[face[1]], ring[face[2]], tint, [
      uv(plan[face[0]]),
      uv(plan[face[1]]),
      uv(plan[face[2]]),
    ])
  }
}

/** Lead soakers that step up a brick wall above a slope from a to b, in wall space. */
export function stepped(k: Kit, a: P2, b: P2, z: number, size = 0.2) {
  const n = Math.max(1, Math.round(Math.abs(b[0] - a[0]) / size))
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n
    k.box(
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t + 0.045,
      z,
      Math.abs(b[0] - a[0]) / n + 0.03,
      0.15,
      0.016,
      leaded
    )
  }
}

/** A board that follows the line from a to b in wall space. */
export function rake(k: Kit, a: P2, b: P2, z: number, wide: number, deep: number, tint: string) {
  const u = b[0] - a[0],
    v = b[1] - a[1]
  k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z, Math.hypot(u, v), wide, deep, tint, 0, 0, Math.atan2(v, u))
}

/** Dark timber blades between upright posts, in front of a black void. */
export function louvres(k: Kit, w: number, y0: number, y1: number, thick: number[] = []) {
  const blade = 'matte:#4a372b',
    post = 'matte:#2c201a'
  k.box(w / 2, (y0 + y1) / 2, -0.14, w, y1 - y0, 0.02, 'matte:#0d0b0a')
  const rows = Math.round((y1 - y0) / 0.145)
  for (let i = 0; i < rows; i++)
    k.box(w / 2, y0 + ((i + 0.5) * (y1 - y0)) / rows, -0.055, w, 0.022, 0.125, blade, 0.62)
  const bays = Math.max(1, Math.round(w / 0.86))
  for (let i = 0; i <= bays; i++) k.box((w * i) / bays, (y0 + y1) / 2, -0.04, 0.05, y1 - y0, 0.13, post)
  for (const x of thick) k.box(x, (y0 + y1) / 2, -0.03, 0.2, y1 - y0, 0.17, post)
}
