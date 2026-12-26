import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { box, walling, type Light } from './tramYardParts'
import { along } from './wallFrame'

// Walls, windows, panels and flat roofs shared by the buildings of
// St Matthew's Primary School. Painters work in the frame of a wall: X from
// its left end as seen from outside, Y above the foundation, +Z outdoors.
export const cream = 'gault:#c3aa89',
  band = 'portland:#ddcdae',
  greyBrick = 'gault:#77746f',
  frameGrey = 'metal:#4c5359',
  panelGrey = 'enamel:#5d656c',
  roofGrey = 'metal:#474e56',
  felt = 'matte:#6e7174',
  glassDark = 'glass:#2c3840',
  magenta = 'enamel:#d3308f',
  blue = 'enamel:#33479c',
  creamPanel = 'enamel:#c2ab8d',
  canopyWhite = '#e9e9ec'

/** One wall between two map points, seen from outside. */
export function onWall(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  paint: (w: number, base: number, ground: (x: number, out?: number) => number) => void
) {
  const level = foundationLevel(site),
    w = length(a, b),
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  const base = k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base
  along(k, a, b, () =>
    paint(w, base, (x, out = 0.4) =>
      k.scope === 'building' ? 0 : walkHeight(a[0] + u * x - v * out, a[1] + v * x + u * out) - level
    )
  )
}

/** Level surface over any ring of map points. */
export function deck(k: Kit, ring: Vec2[], y: number, tint: string) {
  for (const [a, b, c] of ShapeUtils.triangulateShape(
    ring.map((p) => new Vector2(...p)),
    []
  ))
    k.tri([ring[a][0], y, ring[a][1]], [ring[b][0], y, ring[b][1]], [ring[c][0], y, ring[c][1]], tint)
}

/** A ring moved outwards by the same distance on every side. */
export function grow(ring: Vec2[], by: number): Vec2[] {
  const n = ring.length
  return ring.map((q, i) => {
    const [a, b] = [ring[(i + n - 1) % n], ring[(i + 1) % n]]
    const side = (from: Vec2, to: Vec2): Vec2 => {
      const w = length(from, to)
      return [-(to[1] - from[1]) / w, (to[0] - from[0]) / w]
    }
    const s = side(a, q),
      t = side(q, b),
      m = by / Math.max(0.3, 1 + s[0] * t[0] + s[1] * t[1])
    return [q[0] + (s[0] + t[0]) * m, q[1] + (s[1] + t[1]) * m]
  })
}

/** Thin roof with a metal edge that stands out over the walls. */
export function oversail(k: Kit, ring: Vec2[], under: number, top: number, out: number) {
  const rim = grow(ring, out)
  deck(k, rim, top, felt)
  deck(k, rim, under, 'matte:#8d9092')
  rim.forEach((a, i) =>
    along(k, a, rim[(i + 1) % rim.length], (w) => {
      k.box(w / 2, (under + top) / 2 + 0.02, -0.03, w + 0.03, top - under + 0.06, 0.09, roofGrey)
      k.box(w / 2, under + 0.05, 0.01, w + 0.02, 0.05, 0.05, 'metal:#363c43')
    })
  )
}

/** Flat roof behind a low parapet with a metal coping. */
export function parapet(k: Kit, ring: Vec2[], top: number, sides = ring.map((_, i) => i)) {
  deck(k, ring, top - 0.22, felt)
  for (const i of sides)
    along(k, ring[i], ring[(i + 1) % ring.length], (w) => {
      k.box(w / 2, top + 0.02, -0.12, w + 0.06, 0.07, 0.34, roofGrey)
      k.box(w / 2, top - 0.12, -0.23, w - 0.1, 0.24, 0.03, cream.replace('gault', 'stock'))
    })
}

/** Tall narrow window in a grey frame with a small light at the top. */
export const slit = (x: number, sill: number, w: number, h: number, more: Partial<Light> = {}): Light => ({
  x,
  sill,
  w,
  h,
  rails: [0.76],
  paint: frameGrey,
  glass: glassDark,
  ledge: false,
  rim: 0.05,
  deep: 0.13,
  ...more,
})

/** Double or single glazed doors in a grey frame. */
export const glassDoor = (x: number, sill: number, w: number, h: number, leaves = 2): Light => ({
  x,
  sill,
  w,
  h,
  deep: 0.14,
  fill(k) {
    const z = -0.14,
      each = (w - 0.1) / leaves
    k.box(x, sill + h / 2, z - 0.01, w, h, 0.02, glassDark)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.03), sill + h / 2, z + 0.03, 0.06, h, 0.08, frameGrey)
    k.box(x, sill + h - 0.03, z + 0.03, w, 0.06, 0.08, frameGrey)
    k.box(x, sill + 2.12, z + 0.03, w - 0.1, 0.07, 0.07, frameGrey)
    k.box(x, sill + 0.09, z + 0.025, w - 0.1, 0.18, 0.05, frameGrey)
    for (let i = 0; i < leaves; i++) {
      const c = x + (i - (leaves - 1) / 2) * each
      for (const s of [-1, 1])
        k.box(c + s * (each / 2 - 0.035), sill + 1.06, z + 0.03, 0.07, 2.1, 0.06, frameGrey)
      const hand = i % 2 || leaves === 1 ? -1 : 1
      k.box(c + hand * (each / 2 - 0.1), sill + 1.05, z + 0.09, 0.03, 0.5, 0.03, 'metal:#c4c7c8')
    }
  },
})

export type Cell = 'glass' | 'magenta' | 'blue' | 'cream' | 'strip'
const boards = { magenta, blue, cream: creamPanel }
/** One bay of the coloured fronts: a pair of boards, or glass beside a grey strip. */
function cell(k: Kit, kind: Cell, l: number, r: number, low: number, high: number) {
  const x = (l + r) / 2,
    y = (low + high) / 2,
    w = r - l,
    h = high - low
  if (kind === 'magenta' || kind === 'blue' || kind === 'cream') {
    const half = h / 2
    for (const s of [-1, 1]) k.box(x, y + (s * half) / 2, -0.03, w - 0.03, half - 0.014, 0.05, boards[kind])
    return
  }
  const bare = kind === 'strip',
    grey = bare ? 0 : 0.44,
    cut = l + grey + (w - grey) * 0.34
  if (!bare) k.box(l + grey / 2, y, -0.04, grey, h, 0.05, panelGrey)
  k.box((l + grey + r) / 2, y, -0.115, w - grey, h, 0.02, glassDark)
  const post = (u: number) => k.box(u, y, -0.075, 0.065, h, 0.09, frameGrey)
  const rail = (a: number, b: number, at: number, t = 0.055) =>
    k.box((a + b) / 2, at, -0.08, b - a, t, 0.08, frameGrey)
  for (const u of [l + grey + 0.03, r - 0.03]) post(u)
  for (const at of [low + 0.03, high - 0.03]) rail(l + grey, r, at)
  if (bare) return rail(l, r, low + h * 0.68)
  post(cut)
  rail(cut, r, low + h * 0.7)
  rail(l + grey, cut, low + h * 0.7)
  rail(l + grey, cut, low + h * 0.36)
  // A white blind half way down in some of the rooms.
  if (Math.round(l * 7 + low * 3) % 3 === 0)
    k.box((cut + r) / 2, low + h * 0.86, -0.1, r - cut - 0.07, h * 0.26, 0.012, 'glass:#aeb5b4')
}

/** Two rows of cells between grey floor bands, over a dark backing wall. */
export function cells(
  k: Kit,
  l: number,
  r: number,
  rows: { low: number; high: number; kinds: Cell[]; stops?: number[] }[]
) {
  const [foot, head] = [rows[0].low, rows[rows.length - 1].high]
  k.box((l + r) / 2, (foot + head) / 2, -0.2, r - l, head - foot, 0.12, 'matte:#33383c')
  for (const { low, high, kinds, stops } of rows)
    kinds.forEach((kind, i) => {
      const at = (j: number) => stops?.[j] ?? l + ((r - l) * j) / kinds.length
      cell(k, kind, at(i), at(i + 1), low, high)
    })
  rows.slice(1).forEach(({ low }, i) => {
    const under = rows[i].high
    k.box((l + r) / 2, (under + low) / 2, -0.035, r - l, low - under, 0.09, panelGrey)
  })
}

/** Course of pale stone that stands a little out of the brick. */
export const course = (k: Kit, l: number, r: number, low: number, high: number) =>
  k.box((l + r) / 2, (low + high) / 2, -0.03, r - l, high - low, 0.09, band)

/** Downpipe with brackets. */
export function drain(k: Kit, x: number, low: number, high: number, tint = 'metal:#3f454b') {
  k.box(x, (low + high) / 2, 0.07, 0.085, high - low, 0.085, tint)
  k.box(x, high - 0.1, 0.09, 0.22, 0.2, 0.16, tint)
  for (let y = low + 0.9; y < high - 0.5; y += 2) k.box(x, y, 0.045, 0.15, 0.05, 0.08, tint)
}

/** Lamp on a brick wall. */
export function lamp(k: Kit, x: number, y: number) {
  k.box(x, y, 0.07, 0.2, 0.24, 0.14, 'metal:#33383d')
  k.box(x, y - 0.09, 0.15, 0.24, 0.07, 0.24, 'metal:#33383d')
}

/** Plain wall from the ground to a level top. */
export const plain = (
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  tint = cream,
  lights: Light[] = []
) => walling(k, box(l, low, r, high), tint, lights)
