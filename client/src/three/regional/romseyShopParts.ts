import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { coat } from './homeFinish'
import { bar, box4, facade, iron, type Opening } from './kingstonTerraces'
import { sheet, type P3 } from './placeParts'
import type { Row } from './romseyShopsPlan'

// Parts of the Mill Road shops from 226 to 270. The frames are explained in
// ./romseyShopsPlan.ts: X runs west along a front, Y up from the floor of the
// row, and a point D metres into the building has Z = -D.
export const slates = 'slate:#9a9da2',
  felt = 'matte:#6b6b6a',
  coping = 'stone:#b5ae9f',
  plate = 'plateGlass:#a1b7be'

/** Gault brick by its colour in daylight, as in the street files. */
export const gault = (hex: string) => coat('gault:' + hex).tint

/** Paint in the frame of a row, above the floor which its buildings share. */
export const inRow = (k: Kit, site: Feature, row: Row, paint: () => void) =>
  k.at(row.origin[0], row.level - foundationLevel(site), row.origin[1], row.yaw, paint)
/** Pavement before a front, above the floor of the row. */
export const pavement = (k: Kit, row: Row, u: number, out = 0.35) =>
  k.scope === 'building' ? 0 : k.ground(u, out) - row.level

/** One wall between two places [u, d], from its left end as seen from outside. */
export function run(k: Kit, [u, d]: Vec2, [s, e]: Vec2, paint: (w: number) => void) {
  k.at(u, 0, -d, yawOf([u, -d], [s, -e]), () => paint(Math.hypot(s - u, e - d)))
}
/** Plain wall with openings, from its foot to a level top. */
export const wallTo = (
  k: Kit,
  a: Vec2,
  b: Vec2,
  [foot, top]: Vec2,
  finish: string,
  openings: Opening[] = [],
  cap = false
) =>
  run(k, a, b, (w) => {
    facade(k, box4([0, w], [foot, top]), finish, openings)
    if (cap) bar(k, [-0.04, w + 0.04], [top - 0.02, top + 0.07], [-0.24, 0.05], coping, 'lrtb')
  })
/** Flat or pitched piece of roof through places [u, d, y]. */
export const roof = (k: Kit, finish: string, ...points: P3[]) =>
  sheet(
    k,
    points.map(([u, d, y]): P3 => [u, y, -d]),
    finish
  )
export const lid = (k: Kit, points: Vec2[], y: number, finish = felt) =>
  roof(k, finish, ...points.map(([u, d]): P3 => [u, d, y]))
/** Half round gutter as a box below the slates, along one eaves line. */
export function gutter(k: Kit, a: Vec2, b: Vec2, y: number, tint = iron) {
  run(k, a, b, (w) => k.box(w / 2, y - 0.05, 0.07, w, 0.11, 0.13, tint))
}
export const pipe = (k: Kit, x: number, foot: number, top: number, tint = iron) =>
  k.rod(x, foot, 0.08, x, top, 0.08, 0.045, tint, 6)

/** Stack with an oversailing head and pots in one or two rows, long side along D. */
export function stack(
  k: Kit,
  [u, d]: Vec2,
  [foot, top]: Vec2,
  [thin, long]: Vec2,
  pots: number,
  brick: string,
  pot: string,
  rows = 1
) {
  k.box(u, (foot + top) / 2, -d, thin, top - foot, long, brick)
  k.box(u, top - 0.34, -d, thin + 0.09, 0.09, long + 0.09, brick)
  k.box(u, top - 0.1, -d, thin + 0.14, 0.2, long + 0.14, brick)
  for (let i = 0; i < pots; i++)
    for (let j = 0; j < rows; j++)
      k.cyl(
        u + (rows > 1 ? (j - 0.5) * thin * 0.5 : 0),
        top + 0.18,
        -d + ((i + 0.5) / pots - 0.5) * long,
        0.095,
        0.12,
        0.38,
        pot,
        8
      )
}

/** Flags from a front out to the mapped footway, which covers their far edge. */
export function apron(k: Kit, [l, r]: Vec2, reach: number, tint = 'flags:#c9c5bb') {
  if (k.scope === 'building') return
  const n = Math.ceil((r - l) / 1.5),
    x = (i: number) => l + ((r - l) * i) / n
  terrain(k, () => {
    for (let i = 0; i < n; i++)
      k.convexGround(
        [
          [x(i), -0.05],
          [x(i), reach],
          [x(i + 1), reach],
          [x(i + 1), -0.05],
        ],
        -0.034,
        tint
      )
  })
}

export type Unit = {
  /** Share of the width of the front. */
  w: number
  kind: 'glass' | 'door' | 'solid'
  lights?: number
  sill?: number
  paint?: string
  /** How far a door or a window stands back. */
  back?: number
  /** Two leaves. */
  double?: boolean
  /** Panels under a window. */
  panels?: string
  frosted?: number
  /** Fittings attached to this opening, relative to the middle of the sill. */
  ledge?: (k: Kit, width: number) => void
  /** Without a bar below the top lights. */
  plain?: boolean
}
export type Front = {
  span: Vec2
  floor: number
  foot: number
  /** Underside and top of the fascia. */
  head: number
  top: number
  frame: string
  fascia: string
  units: Unit[]
  sill?: number
  transom?: number
  riser?: string
  /** A room painter starts on the floor at the left end of the whole frontage.
   *  A colour alone keeps the individual shallow cases of the other shops. */
  room?: string | ((k: Kit, width: number, height: number) => void)
  stock?: 'shelves' | 'seats' | 'posters' | 'none'
  out?: number
}
const goods = ['#8f4d40', '#b79d63', '#66755c', '#d3cdbd', '#56667a', '#a37c55', '#c4bba6']

/** Room behind a shop window: back, sides, floor and a lit ceiling. */
function room(k: Kit, a: number, b: number, floor: number, head: number, tint: string, stock: Front['stock']) {
  const z = -1.05,
    p = Math.min(a + 0.3, (a + b) / 2),
    q = Math.max(b - 0.3, (a + b) / 2)
  const wall = (...c: P3[]) => sheet(k, c, tint)
  wall([p, floor, z], [q, floor, z], [q, head, z], [p, head, z])
  wall([a, floor, -0.05], [p, floor, z], [p, head, z], [a, head, -0.05])
  wall([q, floor, z], [b, floor, -0.05], [b, head, -0.05], [q, head, z])
  sheet(
    k,
    [
      [a, floor, -0.05],
      [b, floor, -0.05],
      [q, floor, z],
      [p, floor, z],
    ],
    '#6f6252'
  )
  sheet(
    k,
    [
      [p, head, z],
      [q, head, z],
      [b, head, -0.05],
      [a, head, -0.05],
    ],
    '#c4beb0'
  )
  const w = b - a
  k.box((a + b) / 2, head - 0.03, -0.55, w * 0.7, 0.04, 0.12, 'light:#fff0cf')
  if (stock === 'shelves')
    for (let j = 0; j < 3; j++) {
      const y = floor + 0.32 + j * 0.46
      if (y > head - 0.35) break
      k.box((p + q) / 2, y, -0.86, q - p, 0.03, 0.3, '#d8d4c8')
      const n = Math.max(2, Math.round((q - p) / 0.24))
      for (let i = 0; i < n; i++)
        if ((i * 7 + j * 3) % 5)
          k.box(
            p + ((i + 0.5) * (q - p)) / n,
            y + 0.13 + 0.03 * ((i + j) % 3),
            -0.84,
            ((q - p) / n) * 0.8,
            0.2 + 0.05 * ((i + j) % 3),
            0.2,
            goods[(i * 2 + j) % goods.length]
          )
    }
  // Printed sheets hang behind the glass.
  if (stock === 'posters') {
    const n = Math.max(1, Math.round(w / 0.95))
    for (let i = 0; i < n; i++) {
      const x = a + ((i + 0.5) * w) / n
      k.box(x, floor + 1.02, -0.2, 0.62, 1.15, 0.015, '#4c545e')
      k.box(x, floor + 1.3, -0.19, 0.56, 0.4, 0.015, '#2f6fae')
      k.box(x, floor + 0.72, -0.19, 0.56, 0.34, 0.015, i % 2 ? '#e5c33a' : '#e8e6dd')
    }
  }
  if (stock === 'seats')
    for (let i = 0; i < Math.max(1, Math.round(w / 1.4)); i++) {
      const x = a + ((i + 0.5) * w) / Math.max(1, Math.round(w / 1.4))
      k.box(x, floor + 0.38, -0.5, 0.6, 0.05, 0.45, '#a57c4c')
      k.box(x, floor + 0.19, -0.5, 0.06, 0.36, 0.06, '#3b3835')
      k.cyl(x, head - 0.28, -0.5, 0.05, 0.15, 0.17, 'metal:#cfcabd', 8)
    }
}

/** The same frame, windows and door leaves face the pavement and the shop floor. */
export function shopfront(k: Kit, f: Front) {
  const { span, floor, foot, head, top, frame, fascia, units, riser = frame, out = 0.14 } = f
  const sum = units.reduce((n, u) => n + u.w, 0),
    scale = (span[1] - span[0]) / sum
  const mid = (span[0] + span[1]) / 2,
    wide = span[1] - span[0]
  k.box(mid, (head + top) / 2, out / 2 - 0.12, wide, top - head, out + 0.24, fascia)
  k.box(mid, top + 0.03, out / 2 - 0.1, wide, 0.07, out + 0.36, 'metal:#4b4a48')
  k.box(mid, head + 0.02, out / 2 - 0.1, wide - 0.02, 0.05, out + 0.24, frame)
  const interior = f.room
  if (typeof interior === 'function') k.at(span[0], floor, 0, 0, () => interior(k, wide, head - floor))
  const transom = f.transom ?? head - 0.5
  let at = span[0]
  units.forEach((unit, i) => {
    const { kind, lights = 1, back = 0, paint = frame } = unit
    const a = at,
      b = (at += unit.w * scale),
      x = (a + b) / 2,
      w = b - a
    // Sides of a lobby, where the unit next to it stands forward.
    for (const s of [-1, 1])
      if (back > 0.3 && (units[i + s]?.back ?? 0) < back)
        k.at(x + (s * w) / 2, 0, s < 0 ? 0 : -back, (-s * Math.PI) / 2, () =>
          panel(k, back / 2, (foot + head) / 2, 0.012, back, head - foot, frame)
        )
    if (kind === 'solid') {
      k.box(x, (foot + head) / 2, 0.03, w, head - foot, 0.16, paint)
      return
    }
    if (kind === 'door') {
      const z = -Math.max(0.12, back),
        n = unit.double ? 2 : 1,
        high = Math.min(head - 0.06, floor + 2.12)
      k.box(x, (foot + floor + 0.02) / 2, z / 2 - 0.02, w, floor + 0.02 - foot, -z + 0.06, 'stone:#a49e93')
      if (back <= 0.3)
        for (const s of [-1, 1])
          k.at(x + (s * w) / 2, 0, s < 0 ? 0 : z, (-s * Math.PI) / 2, () =>
            panel(k, -z / 2, (floor + head) / 2, 0.001, -z, head - floor, paint)
          )
      sheet(
        k,
        [
          [a, head, z],
          [b, head, z],
          [b, head, 0],
          [a, head, 0],
        ],
        '#b9b3a6'
      )
      panel(k, x, (floor + head) / 2, z, w, head - floor, typeof interior === 'function' ? plate : 'glass:#5a656b')
      for (const s of [-1, 1])
        k.box(x + s * (w / 2 - 0.035), (floor + head) / 2, z + 0.03, 0.07, head - floor, 0.08, paint)
      k.box(x, high, z + 0.03, w, 0.08, 0.08, paint)
      for (let i = 0; i < n; i++) {
        const l = a + 0.07 + (i * (w - 0.14)) / n,
          r = l + (w - 0.14) / n,
          m = (l + r) / 2
        for (const e of [l + 0.05, r - 0.05])
          k.box(e, (floor + high) / 2, z + 0.035, 0.1, high - floor, 0.05, paint)
        k.box(m, floor + 0.17, z + 0.035, r - l, 0.3, 0.05, paint)
        k.box(m, high - 0.08, z + 0.035, r - l, 0.1, 0.05, paint)
        const h = i ? l + 0.05 : n > 1 ? r - 0.05 : r - 0.06
        k.box(h, floor + 1.05, z + 0.1, 0.025, 0.34, 0.03, 'metal:#c4c0b4')
        if (typeof interior === 'function') {
          k.box(h, floor + 1.05, z - 0.036, 0.025, 0.34, 0.03, 'metal:#c4c0b4')
          for (const y of [0.91, 1.19]) k.box(h, floor + y, z + 0.032, 0.023, 0.023, 0.142, 'metal:#c4c0b4')
        }
      }
      return
    }
    const sill = floor + (unit.sill ?? f.sill ?? 0.5),
      z = -back
    if (back) {
      k.box(x, (foot + floor) / 2, z / 2, w, floor - foot, back, 'stone:#a49e93')
      sheet(
        k,
        [
          [a, head, z],
          [b, head, z],
          [b, head, 0],
          [a, head, 0],
        ],
        '#b9b3a6'
      )
    }
    k.at(0, 0, z, 0, () => {
      k.box(x, (foot + sill) / 2, -0.02, w, sill - foot, 0.12, riser)
      if (unit.panels) {
        const n = Math.max(1, lights)
        for (let i = 0; i < n; i++)
          k.box(
            a + ((i + 0.5) * w) / n,
            (floor + sill) / 2 + 0.03,
            0.045,
            w / n - 0.16,
            sill - floor - 0.2,
            0.03,
            unit.panels
          )
      }
      k.box(x, sill + 0.03, 0.0, w, 0.07, 0.2, paint)
      if (typeof interior !== 'function') room(k, a, b, sill, head, interior ?? '#8f8371', f.stock)
      const ledge = unit.ledge
      if (ledge) k.at(x, sill, 0, 0, () => ledge(k, w))
      panel(k, x, (sill + head) / 2, -0.03, w, head - sill, plate)
      if (unit.frosted) panel(k, x, sill + 0.06 + unit.frosted / 2, -0.022, w - 0.08, unit.frosted, '#dfe3e1')
      for (let i = 0; i <= lights; i++) {
        const s = i % lights ? 0.06 : 0.08
        k.box(
          Math.min(b - s / 2, Math.max(a + s / 2, a + (i * w) / lights)),
          (sill + head) / 2,
          0,
          s,
          head - sill,
          0.1,
          paint
        )
      }
      if (!unit.plain) k.box(x, transom, 0, w, 0.06, 0.085, paint)
      k.box(x, head - 0.03, 0, w, 0.06, 0.09, paint)
    })
  })
}

/** Raised or painted letters on a fascia, centred at (x, y). */
export function letters(
  k: Kit,
  text: string,
  [x, y, z]: P3,
  [w, h]: Vec2,
  [ground, ink]: [string, string],
  { weight = 700, font = 'Arial,Helvetica,sans-serif', height = 0.72, tracking = 0.02, border = false } = {}
) {
  k.sign(x, y, z, w, h, text, ground, ink, 0, { weight, font, height, tracking, border, pixelsPerMetre: 320 })
}
