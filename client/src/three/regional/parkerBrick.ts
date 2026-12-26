import type { Kit } from '../kit'
import { panel, sheet } from '../blocks/botolphMasonry'
import { coat } from './homeFinish'

// Brickwork, joinery and roof parts for the Hostel and Emmanuel House on
// Parker Street. Everything is laid out in one frame per building: X runs
// along the street front, Y starts at the foundation and -Z leads back into
// the garden. Colours are estimates from photographs in dull and bright light.
export const brick = 'brick:#dccbd2',
  moulded = 'brick:#b8a4aa',
  rubbed = 'brick:#f2dcd8',
  lead = '#84888a',
  darkLead = '#63676a',
  white = '#ece7da',
  iron = 'metal:#272722',
  pipe = 'metal:#2c2b29',
  lining = '#7b4a3c',
  groove = '#4d2f28',
  glass = 'glass:#354153'
export const tiles = coat('plain:#685246')
const both = [-1, 1]

export type UV = [number, number]
/** Wall space from A to B, given as [along the front, back into the garden]. X starts at A, +Z faces out. */
export function run(k: Kit, a: UV, b: UV, paint: (w: number) => void) {
  k.at(a[0], 0, -a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), () => paint(Math.hypot(b[0] - a[0], b[1] - a[1])))
}

export type Hole = { x: number; w: number; sill: number; head: number; depth: number }
export const hole = (x: number, w: number, sill: number, head: number, depth = 0.13): Hole => ({
  x,
  w,
  sill,
  head,
  depth,
})

/** A brick face with real openings. Bond and courses run through from X = 0. */
export function brickFace(
  k: Kit,
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  tint: string,
  holes: Hole[] = [],
  reveal = lining
) {
  const inside = holes.filter((o) => o.x > x0 && o.x < x1 && o.head > y0 && o.sill < y1)
  const rows = [...new Set([y0, y1, ...inside.flatMap((o) => [o.sill, o.head])])]
    .filter((y) => y >= y0 && y <= y1)
    .sort((a, b) => a - b)
  inside.sort((a, b) => a.x - b.x)
  for (let i = 1; i < rows.length; i++) {
    const [low, high] = [rows[i - 1], rows[i]]
    let left = x0
    const pier = (right: number) => {
      if (right - left > 0.001)
        panel(k, (left + right) / 2, (low + high) / 2, 0, right - left, high - low, tint)
    }
    for (const o of inside) {
      if (o.sill >= high || o.head <= low) continue
      pier(o.x - o.w / 2)
      left = o.x + o.w / 2
    }
    pier(x1)
  }
  for (const { x, w, sill: a, head: b, depth } of inside) {
    const l = x - w / 2,
      r = x + w / 2,
      z = -depth
    sheet(k, [l, b, 0], [l, a, 0], [l, a, z], [l, b, z], reveal, 1, 0.6)
    sheet(k, [r, a, 0], [r, b, 0], [r, b, z], [r, a, z], reveal, 1, 0.6)
    sheet(k, [l, a, 0], [r, a, 0], [r, a, z], [l, a, z], reveal, 1, 0.7)
    sheet(k, [r, b, 0], [l, b, 0], [l, b, z], [r, b, z], reveal, 0.75, 0.4)
  }
}

/** White casements, two panes wide in each light, with a transom above the middle. */
export function casement(k: Kit, { x, w, sill, head, depth }: Hole, lights: number, up = 2, low = 3) {
  const z = -depth,
    y = (sill + head) / 2,
    h = head - sill,
    split = sill + 0.075 + (h - 0.14) * (low / (up + low)),
    pitch = (w - 0.06) / lights
  panel(k, x, y, z, w, h, glass, 0.96, 0.62)
  for (const s of both) k.box(x + s * (w / 2 - 0.035), y, z + 0.045, 0.07, h, 0.09, white)
  k.box(x, sill + 0.05, z + 0.055, w, 0.1, 0.11, white)
  k.box(x, head - 0.035, z + 0.045, w - 0.14, 0.07, 0.09, white)
  k.box(x, split, z + 0.05, w - 0.14, 0.075, 0.08, white)
  for (let i = 0; i < lights; i++) {
    const u = x + (i + 0.5 - lights / 2) * pitch
    if (i) k.box(u - pitch / 2, y, z + 0.04, 0.1, h - 0.17, 0.075, white)
    panel(k, u, y, z + 0.028, 0.026, h - 0.16, white)
  }
  const bars = (a: number, b: number, n: number) => {
    for (let j = 1; j < n; j++) panel(k, x, a + ((b - a) * j) / n, z + 0.027, w - 0.13, 0.025, white)
  }
  bars(sill + 0.1, split - 0.037, low)
  bars(split + 0.037, head - 0.07, up)
}

/** Moulded brick on either side of a window and over it, with a key block. */
export function surround(k: Kit, { x, w, sill, head }: Hole, key = 0.24, tint = moulded, wide = 0.13) {
  const h = head - sill
  for (const s of both) {
    k.box(x + s * (w / 2 + wide / 2), sill + h / 2, 0.012, wide, h, 0.075, tint)
    k.box(x + s * (w / 2 + wide - 0.02), sill + h / 2 + wide / 2, 0.026, 0.04, h + wide, 0.09, tint)
  }
  k.box(x, head + wide / 2, 0.012, w + 2 * wide, wide, 0.075, tint)
  k.box(x, head + wide - 0.02, 0.026, w + 2 * wide, 0.04, 0.09, tint)
  if (key) k.box(x, head + key / 2, 0.04, 0.15, key, 0.12, tint)
}

/** Projecting brick sill on two scrolled brackets. */
export function ledge(k: Kit, x: number, w: number, y: number, brackets = true, tint = moulded) {
  k.box(x, y - 0.025, 0.07, w + 0.34, 0.05, 0.26, darkLead)
  k.box(x, y - 0.085, 0.055, w + 0.28, 0.07, 0.2, tint)
  k.box(x, y - 0.15, 0.03, w + 0.2, 0.06, 0.13, tint)
  if (!brackets) return
  for (const s of both) {
    k.box(x + s * (w / 2), y - 0.29, 0.035, 0.13, 0.24, 0.12, tint)
    k.cyl(x + s * (w / 2), y - 0.24, 0.1, 0.055, 0.055, 0.14, tint, 8, 0, 0, Math.PI / 2)
    k.cyl(x + s * (w / 2), y - 0.39, 0.075, 0.035, 0.035, 0.12, tint, 8, 0, 0, Math.PI / 2)
  }
}

/** Moulded course with its top edge at y. `cap` weathers it with lead. */
export function course(
  k: Kit,
  x0: number,
  x1: number,
  y: number,
  out = 0.17,
  cap: string | undefined = lead,
  tint = moulded,
  deep = 1
) {
  const x = (x0 + x1) / 2,
    w = x1 - x0
  const block = (top: number, h: number, d: number, paint: string) =>
    k.box(x, y - (top + h / 2) * deep, (d - 0.05) / 2, w, h * deep, d + 0.05, paint)
  if (cap) k.box(x, y - 0.012, (out - 0.03) / 2, w + 0.01, 0.03, out + 0.06, cap)
  block(0.02, 0.09, out, tint)
  block(0.11, 0.07, out * 0.72, tint)
  block(0.18, 0.07, out * 0.42, tint)
}

/** The shaped head of a gable or dormer: a brick front above `floor` and a roof running back to `deep`. */
export function vault(k: Kit, x: number, line: UV[], floor: number, deep: number, tint: string, roof: string) {
  for (let i = 1; i < line.length; i++) {
    const [a, y] = line[i - 1],
      [b, Y] = line[i]
    if (b - a > 0.001) {
      sheet(k, [x + a, floor, 0], [x + b, floor, 0], [x + b, Y, 0], [x + a, y, 0], tint)
      sheet(k, [x + b, floor, deep], [x + a, floor, deep], [x + a, y, deep], [x + b, Y, deep], roof)
    }
    sheet(k, [x + a, y, 0], [x + b, Y, 0], [x + b, Y, deep], [x + a, y, deep], roof)
  }
}

/** A coping or moulded rim that follows an outline in wall space. */
export function rim(k: Kit, x: number, line: UV[], high: number, front: number, thick: number, tint: string) {
  for (let i = 1; i < line.length; i++) {
    const [a, y] = line[i - 1],
      [b, Y] = line[i]
    const w = Math.hypot(b - a, Y - y)
    if (w < 0.005) continue
    k.box(
      x + (a + b) / 2,
      (y + Y) / 2,
      front - thick / 2,
      w + high * 0.5,
      high,
      thick,
      tint,
      0,
      0,
      Math.atan2(Y - y, b - a)
    )
  }
}

/** Chimney with raised ribs on its faces and oversailing courses at the head. */
export function chimney(
  k: Kit,
  x: number,
  z: number,
  w: number,
  d: number,
  low: number,
  high: number,
  ribs: [number, number],
  tint = brick,
  pots = 0
) {
  const y = (low + high) / 2
  k.box(x, y, z, w, high - low, d, tint)
  const rib = (n: number, span: number, paint: (t: number) => void) => {
    for (let i = 0; i < n; i++) paint((i / (n - 1) - 0.5) * (span - 0.16))
  }
  if (ribs[0]) rib(ribs[0], w, (t) => k.box(x + t, y - 0.2, z, 0.16, high - low - 0.5, d + 0.11, tint))
  if (ribs[1]) rib(ribs[1], d, (t) => k.box(x, y - 0.2, z + t, w + 0.11, high - low - 0.5, 0.16, tint))
  k.box(x, high - 0.5, z, w + 0.14, 0.12, d + 0.14, moulded)
  k.box(x, high - 0.2, z, w + 0.16, 0.12, d + 0.16, moulded)
  k.box(x, high - 0.07, z, w + 0.28, 0.14, d + 0.28, moulded)
  k.box(x, high + 0.02, z, w + 0.06, 0.05, d + 0.06, '#54504a')
  for (let i = 0; i < pots; i++) {
    const t = (i - (pots - 1) / 2) * 0.42,
      [px, pz] = w > d ? [x + t, z] : [x, z + t]
    k.cyl(px, high + 0.24, pz, 0.12, 0.15, 0.44, '#a05b45', 8)
    k.cyl(px, high + 0.47, pz, 0.09, 0.09, 0.02, '#2d2825', 8)
  }
}

/** Rainwater pipe with a square hopper. */
export function downpipe(k: Kit, x: number, foot: number, top: number, hopper = true, tint = pipe) {
  k.box(x, (foot + top) / 2, 0.09, 0.1, top - foot, 0.1, tint)
  if (hopper) {
    k.box(x, top + 0.1, 0.12, 0.3, 0.24, 0.22, tint)
    k.box(x, top + 0.23, 0.12, 0.35, 0.04, 0.27, tint)
  }
  for (let y = foot + 1.6; y < top; y += 1.9) k.box(x, y, 0.075, 0.2, 0.07, 0.14, tint)
}
