import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { climber } from './defrevilleParts'
import { haunches, moulding, sheet, type Hole, type Point } from './jesusWork'

// The language that Eldred Evans and David Shalev gave the Quincentenary
// Library of 1996 and Library Court beside it: one even buff brick, stone
// strings that stop at tall recessed slots, eared labels over white casements
// with small panes, and thin vertical stones that stitch the parapet to the
// lintels. Sizes are scaled from these views, on the heights of the public
// laser survey.
// https://cambridge2000.com/cambridge2000/html/0008/P8292227.html (August 2000, library)
// https://cambridge2000.com/cambridge2000/html/0008/P8292222.html (August 2000, east end)
// https://www.geograph.org.uk/photo/528570 (6 October 2002, east end)
// https://www.geograph.org.uk/photo/7807568 (16 July 2023, from Jesus Lane)
// https://www.geograph.org.uk/photo/4154822 (21 June 2014, from Jesus Lane)
export { sheet, type Hole, type Point }
export const buff = 'paintedStock:#bbad94',
  stone = 'portland:#dccfb2',
  /** Strings, labels and copings have gone dark since the first photographs. */
  worn = 'portland:#857b64',
  weathered = 'portland:#b3a688',
  white = '#f1efe7',
  pane = 'glass:#3b454b',
  roofing = 'matte:#6f7475'
const both = [-1, 1]

/** One side of an outline in metres from its left end, as seen from outdoors.
 * The wall is at z = 0 and heights count from the foundation. */
export function side(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  paint: (w: number, base: number, step: (x: number) => number) => void
) {
  const floor = foundationLevel(site),
    w = length(a, b),
    yaw = yawOf(a, b),
    inside = k.scope === 'building'
  const base = inside ? -0.12 : wallProfile(a, b, floor, -0.12).base
  const step = (x: number) => {
    if (inside) return 0.02
    const u = a[0] + ((b[0] - a[0]) * x) / w + 0.3 * Math.sin(yaw),
      v = a[1] + ((b[1] - a[1]) * x) / w + 0.3 * Math.cos(yaw)
    return walkHeight(u, v) - floor + 0.02
  }
  k.at(a[0], 0, a[1], yaw, () => paint(w, base, step))
}

/** Brickwork from x = from to x = to with its openings left out. */
export function face(
  k: Kit,
  from: number,
  to: number,
  base: number,
  top: number,
  holes: Hole[] = [],
  tint = buff,
  z = 0
) {
  const cuts = [from, to, ...holes.flatMap((h) => [h.x - h.w / 2, h.x + h.w / 2])]
    .filter((x) => x >= from && x <= to)
    .sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i],
      mid = (a + b) / 2
    if (b - a < 1e-4) continue
    let y = base
    for (const o of holes.filter((o) => Math.abs(o.x - mid) < o.w / 2).sort((p, q) => p.low - q.low)) {
      if (o.low > y) sheet(k, [a, y, z], [b, y, z], [b, o.low, z], [a, o.low, z], tint)
      y = Math.max(y, o.high)
    }
    if (top > y) sheet(k, [a, y, z], [b, y, z], [b, top, z], [a, top, z], tint)
  }
}
/** A return at one x, from z = out back to z = deep, facing the given side. */
export function cheek(
  k: Kit,
  x: number,
  out: number,
  deep: number,
  low: number,
  high: number,
  faces: 1 | -1,
  tint = buff
) {
  const [a, b] = faces > 0 ? [out, deep] : [deep, out]
  sheet(k, [x, low, a], [x, low, b], [x, high, b], [x, high, a], tint, [
    [-faces * a, low],
    [-faces * b, low],
    [-faces * b, high],
    [-faces * a, high],
  ])
}
/** A level surface between two x and two z, z0 in front. */
export function flat(k: Kit, l: number, r: number, z0: number, z1: number, y: number, tint = roofing) {
  sheet(k, [l, y, z0], [r, y, z0], [r, y, z1], [l, y, z1], tint)
}

/** A stone string, stopped at the gaps. */
export function string(k: Kit, from: number, to: number, y: number, gaps: Vec2[] = [], out = 0.075) {
  let x = from
  for (const [a, b] of [...[...gaps].sort((p, q) => p[0] - q[0]), [to, to] as Vec2]) {
    if (a > x + 0.02) {
      k.box((x + a) / 2, y - 0.015, out / 2 - 0.05, a - x, 0.1, out + 0.1, weathered)
      k.box((x + a) / 2, y + 0.05, out / 2 - 0.045, a - x, 0.05, out + 0.11, worn)
    }
    x = Math.max(x, b)
  }
}
/** The flat coping, and the inner face of the parapet down to the roof. */
export function parapet(k: Kit, from: number, to: number, top: number, roof: number, thick = 0.34) {
  k.box((from + to) / 2, top - 0.07, 0.025 - thick / 2, to - from + 0.1, 0.14, thick + 0.1, worn)
  sheet(k, [to, roof, -thick], [from, roof, -thick], [from, top - 0.1, -thick], [to, top - 0.1, -thick], buff)
}
/** Thin upright stone with a larger block here and there. */
export function stitch(k: Kit, x: number, low: number, high: number) {
  k.box(x, (low + high) / 2, -0.04, 0.09, high - low, 0.1, stone)
  const n = Math.max(1, Math.round((high - low) / 0.95))
  for (let i = 0; i < n; i++) k.box(x, high - ((i + 0.5) * (high - low)) / n, -0.036, 0.25, 0.3, 0.1, stone)
}

/** Label that turns down at both ends and steps outwards once more. */
export function label(k: Kit, x: number, w: number, y: number) {
  const r = w / 2 + 0.07
  k.box(x, y + 0.055, 0.035, w + 0.28, 0.07, 0.15, weathered)
  k.box(x, y + 0.105, 0.045, w + 0.32, 0.035, 0.17, worn)
  for (const s of both) {
    k.box(x + s * r, y - 0.09, 0.03, 0.12, 0.24, 0.13, weathered)
    k.box(x + s * (r + 0.06), y - 0.225, 0.03, 0.24, 0.05, 0.13, worn)
  }
}
/** Moulded stone jambs and head around an opening whose foot is at y = low. */
export function frame(k: Kit, x: number, w: number, low: number, high: number, deep: number) {
  const line = (grow: number): Vec2[] => [
    [x - w / 2 - grow, low],
    [x - w / 2 - grow, high + grow],
    [x + w / 2 + grow, high + grow],
    [x + w / 2 + grow, low],
  ]
  moulding(k, [line(jamb), line(0.06), line(0)], [0.02, 0.02, -deep], stone)
}
export const jamb = 0.17
const set = 0.17
/** White joinery with its foot at y. Leaves meet at a broad stile. */
export function casement(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  rows: number,
  columns = 2,
  leaves = 2,
  z = -set
) {
  sheet(k, [x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], pane)
  const rim = w < 0.6 ? 0.045 : 0.055,
    out = z + 0.03
  for (const s of both) {
    k.box(x + s * (w / 2 - rim / 2), y + h / 2, out, rim, h, 0.06, white)
    k.box(x, y + h / 2 + s * (h / 2 - rim / 2), out, w - 2 * rim, rim, 0.055, white)
  }
  if (leaves > 1) k.box(x, y + h / 2, out + 0.006, 0.1, h - 2 * rim, 0.06, white)
  const bar = 0.024,
    leaf = w / leaves
  const strip = (l: number, r: number, low: number, high: number) =>
    sheet(k, [l, low, out], [r, low, out], [r, high, out], [l, high, out], white)
  for (let i = 0; i < leaves; i++)
    for (let c = 1; c < columns; c++) {
      const l = -w / 2 + i * leaf + (i ? 0.05 : rim),
        r = -w / 2 + (i + 1) * leaf - (i < leaves - 1 ? 0.05 : rim),
        u = x + l + ((r - l) * c) / columns
      strip(u - bar / 2, u + bar / 2, y + rim, y + h - rim)
    }
  for (let r = 1; r < rows; r++) {
    const v = y + rim + ((h - 2 * rim) * r) / rows
    strip(x - w / 2 + rim, x + w / 2 - rim, v - bar / 2, v + bar / 2)
  }
}
const sill = (k: Kit, x: number, w: number, y: number) => {
  k.box(x, y - 0.05, -0.05, w + 0.12, 0.09, 0.28, stone)
  k.box(x, y - 0.075, 0.075, w + 0.16, 0.045, 0.06, worn)
}

export type Window = {
  x: number
  /** Foot and height of the white joinery. */
  sill: number
  h: number
  rows: number
  /** Narrow lights on both sides of the casement. */
  triple?: boolean
  /** The middle light is a door down to this level. */
  door?: number
  small?: boolean
}
const wide = 1.1,
  narrow = 0.36,
  mullion = 0.25
const span = (o: Window) => (o.small ? 0.62 : o.triple ? wide + 2 * (narrow + mullion) : wide)
export function windowHoles(o: Window): Hole[] {
  const w = span(o) + 2 * jamb
  const main = { x: o.x, w, low: o.sill - 0.1, high: o.sill + o.h + jamb }
  if (o.door === undefined) return [main]
  return [main, { x: o.x, w: wide + 2 * mullion, low: o.door - 0.6, high: o.sill - 0.1 }]
}
export function windowStone(k: Kit, o: Window) {
  const { x, h } = o,
    w = span(o),
    head = o.sill + h
  frame(k, x, w, o.sill - 0.1, head, set)
  label(k, x, w + 2 * jamb, head + jamb)
  if (!o.triple) {
    sill(k, x, w + 2 * jamb, o.sill)
    casement(k, x, o.sill, w, h, o.rows, o.small ? 1 : 2, 2)
    return
  }
  const low = o.door ?? o.sill
  for (const s of both) {
    const u = x + s * (wide / 2 + mullion / 2)
    k.box(u, (low + head) / 2 - 0.05, -0.085, mullion, head - low + 0.1, 0.15, stone)
    const m = x + s * (wide / 2 + mullion + narrow / 2)
    casement(k, m, o.sill, narrow, h, o.door === undefined ? o.rows : 5, 1, 1)
    if (o.door !== undefined) k.box(m, o.sill - 0.05, -0.06, narrow + 0.02, 0.1, 0.2, stone)
  }
  if (o.door === undefined) {
    sill(k, x, w + 2 * jamb, o.sill)
    casement(k, x, o.sill, wide, h, o.rows)
    return
  }
  // A single glazed leaf, four panes wide, over a grey kicking board.
  const foot = o.door + 0.17
  k.box(x, o.door + 0.08, -0.14, wide, 0.18, 0.07, '#b4b6b1')
  casement(k, x, foot, wide, head - foot, 7, 4, 1)
  k.box(x + wide / 2 - 0.1, o.door + 1.05, -0.09, 0.13, 0.035, 0.04, 'metal:#a7aaa9')
  k.box(x, o.door - 0.29, 0.02, wide + 0.3, 0.58, 0.5, stone)
}

/** Tall recess between two groups of rooms. */
export type Slot = { x: number; w: number }
export const slotHead = 8.95
const recess = 0.32
export const slotHole = ({ x, w }: Slot, base: number): Hole => ({ x, w, low: base, high: slotHead })
/** One end of a slot may turn the corner of the building. */
export function slotStone(k: Kit, { x, w }: Slot, base: number, band: number, corner: -1 | 0 | 1 = 0) {
  const l = x - w / 2,
    r = x + w / 2,
    z = -recess
  if (corner !== -1) cheek(k, l, 0, z, base, slotHead, 1)
  if (corner !== 1) cheek(k, r, 0, z, base, slotHead, -1)
  const a = corner === -1 ? l + recess : l,
    b = corner === 1 ? r - recess : r
  sheet(k, [a, base, z], [b, base, z], [b, slotHead, z], [a, slotHead, z], buff)
  k.box((a + b) / 2, band - 0.02, z - 0.04, b - a, 0.25, 0.1, stone)
  sheet(k, [r, slotHead, 0], [l, slotHead, 0], [l, slotHead, z], [r, slotHead, z], stone)
  // Two shallow steps in the soffit under a deep stone lintel.
  k.box(x, slotHead - 0.07, z + 0.07, w, 0.14, 0.14, stone)
  k.box(x, slotHead + 0.08, -0.12, w + 0.02, 0.17, 0.27, stone)
  const u = corner ? x - corner * 0.02 : x
  label(k, u, w, slotHead + 0.2)
}

/** Round-headed window of the library: a fanlight as wide as the arch above
 * the string, and a narrower pair of casements below it. */
export type Arched = { x: number; spring: number; sill: number; r?: number; rows?: number }
const ring = 0.33
const round = (r: number, foot = 0.02, n = 8): Vec2[] => {
  const line: Vec2[] = [[-r, -foot]]
  for (let i = 0; i <= 2 * n; i++) {
    const t = (Math.PI * i) / (2 * n)
    line.push([-r * Math.cos(t), r * Math.sin(t)])
  }
  line.push([r, -foot])
  return line
}
export function archHoles({ x, spring, sill, r = 1.05 }: Arched): Hole[] {
  return [
    { x, w: 2 * (r + ring), low: spring, high: spring + r + ring },
    { x, w: wide + 0.28, low: sill - 0.1, high: spring },
  ]
}
export function archStone(k: Kit, { x, spring, sill: foot, r = 1.05, rows = 7 }: Arched) {
  const deep = 0.24,
    out = -deep + 0.03
  k.at(x, spring, 0, 0, () => {
    haunches(k, 0, round(r + ring), r + ring, buff)
    moulding(
      k,
      [round(r + ring), round(r + 0.25), round(r + 0.23), round(r + 0.13), round(r + 0.11), round(r)],
      [0.02, 0.02, -0.03, -0.03, -0.08, -deep],
      stone
    )
    const arc = round(r)
    for (let i = 2; i < arc.length - 1; i++)
      k.tri([0, 0, -deep], [...arc[i], -deep], [...arc[i - 1], -deep], pane)
    const band = (a: number, b: number) => moulding(k, [round(b, 0), round(a, 0)], [out, out], white)
    band(r - 0.075, r)
    band(r * 0.74 - 0.013, r * 0.74 + 0.013)
    band(r * 0.44, r * 0.53)
    for (let i = 1; i < 11; i++) {
      const t = (Math.PI * i) / 11,
        [c, s] = [Math.cos(t), Math.sin(t)],
        [p, q] = [-s * 0.013, c * 0.013]
      const [a, b] = [r * 0.5, r - 0.05]
      sheet(
        k,
        [a * c - p, a * s - q, out],
        [b * c - p, b * s - q, out],
        [b * c + p, b * s + q, out],
        [a * c + p, a * s + q, out],
        white
      )
    }
    k.box(0, 0.045, out, 2 * r, 0.09, 0.07, white)
    k.box(0, -0.03, -0.12, 2 * r, 0.07, 0.25, stone)
  })
  for (const s of both)
    k.box(x + s * (wide / 2 + 0.07), (foot + spring) / 2 - 0.05, -0.1, 0.14, spring - foot + 0.1, 0.23, stone)
  sill(k, x, wide + 0.3, foot)
  casement(k, x, foot, wide, spring - foot - 0.06, rows, 2, 2, -0.2)
}

/** Stone cap with a plant trained on a wire below it. */
export function trained(k: Kit, x: number, top: number, seed: number) {
  k.box(x, top + 0.02, 0.13, 0.42, 0.09, 0.32, worn)
  k.box(x, top - 0.09, 0.09, 0.28, 0.14, 0.22, stone)
  k.rod(x, 0, 0.12, x, top - 0.1, 0.12, 0.012, '#6d5a45', 4)
  const line: Vec2[] = Array.from({ length: 9 }, (_, i) => [
    x + 0.07 * Math.sin(seed + i * 1.7),
    0.2 + ((top - 0.45) * i) / 8,
  ])
  climber(k, line, 0.62, 120, ['#c2d29a', '#cdd49c', '#b2c58e', '#d2c08a'], 0.27)
}

/** White rail of upright bars with a row of small squares under the top. */
export function balcony(k: Kit, from: number, to: number, y: number, z: number, h = 0.95) {
  const w = to - from,
    x = (from + to) / 2,
    n = Math.max(2, Math.round(w / 0.27))
  for (const [v, t] of [
    [h, 0.07],
    [h - 0.27, 0.035],
    [0.09, 0.05],
  ])
    k.box(x, y + v, z, w, t, 0.055, white)
  for (let i = 0; i <= n; i++) {
    const post = i === 0 || i === n || i % 6 === 0
    const u = from + (w * i) / n
    if (post) k.box(u, y + h / 2, z, 0.05, h, 0.05, white)
    else k.box(u, y + h - 0.135, z, 0.03, 0.24, 0.035, white)
  }
}

/** Roof with the same section all along, from x = from to x = to. The line
 * runs from the front edge backwards. Both ends are closed down to foot. */
export function extrude(k: Kit, from: number, to: number, line: Vec2[], foot: number, tint = roofing) {
  for (let i = 1; i < line.length; i++) {
    const [a, y] = line[i - 1],
      [b, v] = line[i],
      run = Math.hypot(b - a, v - y)
    sheet(k, [from, y, a], [to, y, a], [to, v, b], [from, v, b], tint, [
      [from, 0],
      [to, 0],
      [to, run],
      [from, run],
    ])
  }
  for (const [x, s] of [
    [from, -1],
    [to, 1],
  ])
    for (let i = 1; i < line.length; i++) {
      const [a, y] = line[i - 1],
        [b, v] = line[i]
      const p: Point[] = [
        [x, foot, a],
        [x, foot, b],
        [x, v, b],
        [x, y, a],
      ]
      if (s < 0) p.reverse()
      sheet(
        k,
        p[0],
        p[1],
        p[2],
        p[3],
        tint,
        p.map((q): Vec2 => [q[2], q[1]])
      )
    }
}
