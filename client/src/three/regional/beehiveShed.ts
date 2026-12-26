import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { boardArt, bladeArt, doorArt, stock, stripArt, type Look } from './beehiveArt'
import {
  bollardOut,
  bollards,
  columnOut,
  columns,
  corner,
  east,
  frame,
  kerb,
  nook,
  wing,
  pierAt,
  pierWide,
  screen,
  shops,
  south,
  type Shop,
} from './beehivePlan'
import { lip, lowRoof, over, plate, shedRoof } from './beehiveRoof'

// The western and southern shops of the Beehive Centre. Every bay has a dark brick pier with orange bands and a
// pair of white struts under the eaves, a tall shop window and grey panels above it. A white soffit
// climbs from the panels to the gutter. The entrance bay is glazed to the top, with a large board on
// two white columns before it and a slatted canopy on masts over the board.
// https://www.geograph.org.uk/photo/8179680 (25 October 2025, Carpets 4 Less, Dreams, Tapi)
// https://www.geograph.org.uk/photo/7841791 (5 August 2024, the same fronts seen square)
// https://www.geograph.org.uk/photo/7939627 (30 November 2024, by night)
// https://www.geograph.org.uk/photo/7028204 (17 June 2021, Pets at Home)
// https://www.geograph.org.uk/photo/8211466 (1 June 2024, Hobbycraft)
// https://www.geograph.org.uk/photo/3158881 (8 June 2012, the northern block)
// https://www.geograph.org.uk/photo/6717163 (29 March 2018, the southern block and the screen)
// https://www.geograph.org.uk/photo/8211471 (1 June 2024, B&M, Go Outdoors, Next Home and Gymfinity Kids)
// https://www.geograph.org.uk/photo/6221477 (14 June 2019, B&M and Go Outdoors)
// Eaves, ridges, hips and the low annex are measured in the height survey, the rest is scaled from
// the photographs. The rear walls on Rope Walk and the annex are in no photograph and are estimates.
type Point = [number, number, number]
const brick = 'stock:#7d818e',
  orange = 'stock:#d0764a',
  panel = 'enamel:#b0b4c0',
  shadow = '#474b54',
  white = 'enamel:#e9e9e3',
  soffit = '#f3f1ea',
  gutter = 'enamel:#717c8a',
  alloy = 'metal:#cdd0d1',
  pane = 'plateGlass:#a1b7be',
  steel = 'metal:#b9bcbc'
/** Heights over the pavement: window sill, two bars, window head, top of the panels. */
const sill = 0.36,
  low = 2.05,
  bar = 2.95,
  head = 3.85,
  top = 5.75
/** The soffit ends here, and a dark strip under the roof sheets runs on to the gutter. */
const rim: Vec2 = [0.95, 6.62]
const back = -0.2
const room = 4.4

function quad(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

/**
 * Soffit, gutter and struts along a wall. A mitred end (1) meets the eaves of the next wall round an outer
 * corner, 2 stands for an inner corner, a negative end runs on by its length.
 */
function eaves(k: Kit, from: number, to: number, mitre: [number, number], piers: number[]) {
  const [l, r] = mitre
  const x = (side: number, out: number) =>
    side < 0
      ? from - (l < 0 ? -l : l === 2 ? -out : l ? out : 0)
      : to + (r < 0 ? -r : r === 2 ? -out : r ? out : 0)
  quad(
    k,
    [x(-1, 0), top, back + 0.06],
    [x(1, 0), top, back + 0.06],
    [x(1, rim[0]), rim[1], rim[0]],
    [x(-1, rim[0]), rim[1], rim[0]],
    soffit
  )
  quad(
    k,
    [x(-1, rim[0]), rim[1], rim[0]],
    [x(1, rim[0]), rim[1], rim[0]],
    [x(1, over), rim[1] + 0.05, over],
    [x(-1, over), rim[1] + 0.05, over],
    shadow
  )
  const a = x(-1, over),
    b = x(1, over)
  k.box((a + b) / 2, 6.83, over + 0.03, b - a, 0.3, 0.13, gutter)
  const depth = rim[0] - back - 0.06,
    rise = rim[1] - top
  const joints = Math.round((to - from) / 1.16)
  for (let i = 0; i <= joints; i++)
    k.box(
      from + 0.03 + ((to - from - 0.06) * i) / joints,
      top + rise / 2 - 0.012,
      back + 0.06 + depth / 2,
      0.022,
      0.016,
      Math.hypot(depth, rise),
      '#a5a39b',
      -Math.atan2(rise, depth)
    )
  for (const p of piers) {
    k.box(p, top - 0.04, -0.08, pierWide + 0.1, 0.09, 0.42, white)
    for (const s of [-1, 1]) k.rod(p + s * 0.06, top, 0.02, p + s * 0.95, 6.68, 1.16, 0.042, white, 6)
  }
}

/** A brick pier with three orange bands of two courses. */
function pier(k: Kit, x: number, foot = -0.3, z = -0.17) {
  k.box(x, (foot + top - 0.08) / 2, z, pierWide, top - 0.08 - foot, 0.38, brick)
  for (const y of [0.16, 0.32, 3.18, 3.34, 4.98, 5.14]) k.box(x, y, z, pierWide + 0.016, 0.07, 0.396, orange)
}

/** Grey panels in two lifts between the piers. */
function panels(k: Kit, x: number, w: number, from = head + 0.04) {
  const lift = (top - from) / 2
  k.box(x, (from + top) / 2, back - 0.05, w, top - from, 0.06, shadow)
  for (const i of [0, 1]) k.box(x, from + lift * (i + 0.5), back, w, lift - 0.016, 0.07, panel)
}

function shopWindow(k: Kit, a: number, b: number, look: Look) {
  const x = (a + b) / 2,
    w = b - a
  k.box(x, sill / 2 - 0.13, back + 0.02, w, sill + 0.22, 0.2, orange)
  k.box(x, (sill + head) / 2, back, w, head - sill, 0.012, pane)
  for (const y of [sill + 0.02, low, bar, head]) k.box(x, y, back, w, 0.065, 0.1, alloy)
  for (const t of w > 4.6 ? [0, 0.29, 0.69, 1] : [0, 0.36, 1])
    k.box(a + 0.03 + (w - 0.06) * t, (sill + head) / 2, back, 0.065, head - sill, 0.11, alloy)
  if (look.band) k.box(x, (bar + head) / 2, back - 0.035, w, head - bar - 0.065, 0.03, look.band)
  if (look.strip) {
    k.box(x, (low + bar) / 2, back - 0.035, w, bar - low - 0.065, 0.03, look.strip)
    k.at(x, (low + bar) / 2, back - 0.018, 0, () => stripArt(k, w, bar - low - 0.07, look, Math.round(a)))
  }
  if (look.film) {
    k.box(x, (sill + bar) / 2, back - 0.035, w, bar - sill - 0.065, 0.03, look.film)
    k.at(x + 0.35, 1.55, back + 0.03, 0, () => boardArt(k, 2.1, 1.5, look, true))
  }
  panels(k, x, w)
}

/** Entrance: glass to the top, a name band over the doors and two sliding doors. */
function entrance(k: Kit, a: number, b: number, look: Look, doors: boolean) {
  const x = (a + b) / 2,
    w = b - a
  const from = 3.76
  k.box(x, (from + top) / 2, back - 0.03, w, top - from, 0.03, look.dark ?? 'glass:#3c4852')
  const posts = [0, 0.29, 0.71, 1].map((t) => a + 0.03 + (w - 0.06) * t)
  if (!look.dark) for (const p of posts) k.box(p, (from + top) / 2, back, 0.065, top - from, 0.1, alloy)
  for (const y of look.dark ? [top - 0.03] : [from + 0.03, 4.78, top - 0.03])
    k.box(x, y, back, w, 0.065, 0.1, alloy)
  k.box(x, (bar + from) / 2, back + 0.02, w, from - bar, 0.12, look.name)
  doorArt(k, x, back + 0.09, w, look)
  // One pane runs behind the frame of the doors and of the side lights.
  k.box(x, bar / 2, back, w, bar, 0.012, pane)
  k.box(x, bar - 0.02, back, w, 0.065, 0.1, alloy)
  for (const p of posts) k.box(p, bar / 2, back, 0.075, bar, 0.12, alloy)
  const [, l, r] = posts
  k.box(x, 2.22, back, w, 0.09, 0.12, alloy)
  for (const [p, q] of [
    [posts[0], l],
    [r, posts[3]],
  ])
    k.box((p + q) / 2, 0.08, back, q - p, 0.2, 0.1, alloy)
  if (!doors) return
  k.box(x, 2.34, back + 0.05, r - l, 0.16, 0.16, alloy)
  for (const s of [-1, 1]) {
    const inner = x + s * 0.035,
      outer = s > 0 ? r - 0.05 : l + 0.05
    k.box(inner, 1.1, back + 0.05, 0.055, 2.16, 0.05, alloy)
    k.box((inner + outer) / 2, 0.09, back + 0.05, Math.abs(outer - inner), 0.13, 0.05, alloy)
    k.box((inner + outer) / 2, 1.42, back + 0.062, 0.3, 0.16, 0.012, '#e8e9e6')
  }
}

/** The board on its two columns, the slatted canopy over it and the small signs beside the doors. */
function pylon(k: Kit, [a, b]: number[], wide: number, look: Look) {
  const mid = (a + b) / 2,
    z = columnOut,
    y = 7.6,
    high = 3.05,
    roof = 10.55
  for (const x of [a, b]) {
    k.cyl(x, 2.3, z, 0.185, 0.145, 5.1, white, 14)
    k.rod(x, 4.7, z, x, 12.1, z, 0.07, white)
    for (const s of [-1, 1]) k.rod(x + s * 0.1, 4.35, z, x + s * 0.86, roof - 0.05, z, 0.05, white, 6)
    // Arm from the pier to the column with a small sign that faces along the pavement.
    k.rod(x, 5.28, 0, x, 5.42, z, 0.048, white, 6)
    for (const out of [0.62, 1.78]) k.rod(x, 5.12, out, x, 5.34, out, 0.018, steel, 5)
    k.box(x, 4.32, 1.2, 0.1, 1.62, 1.56, look.blade)
    for (const s of [-1, 1])
      k.at(x + s * 0.056, 4.32, 1.2, (s * Math.PI) / 2, () => bladeArt(k, 1.56, 1.62, look))
  }
  k.box(mid, y, z + 0.2, wide, high, 0.2, look.edge)
  for (const s of [-1, 1]) k.box(mid, y + s * 1.05, z + 0.07, wide - 0.3, 0.12, 0.07, steel)
  k.at(mid, y, z + 0.302, 0, () => boardArt(k, wide - 0.1, high - 0.1, look))
  const long = wide + 1.7,
    deep = 2.3
  for (const s of [-1, 1]) {
    k.box(mid, roof, z + (s * deep) / 2, long, 0.24, 0.09, white)
    k.box(mid + s * (long / 2 - 0.045), roof, z, 0.09, 0.24, deep, white)
  }
  for (const x of [a, b])
    for (const s of [-1, 1]) k.box(x + s * 0.74, roof - 0.02, z, 0.08, 0.17, deep - 0.09, white)
  // The slats lie flat and leave the sky open between them.
  for (let i = 1; i < 11; i++) k.box(mid, roof, z - deep / 2 + (deep * i) / 11, long - 0.18, 0.05, 0.05, white)
}

/** Closed end of a shed: piers with their struts, brick between them and panels above. */
function sideWall(k: Kit, long: number, mitre: [number, number], high = top) {
  const n = Math.max(2, Math.round(long / 6.2))
  const piers = Array.from({ length: n + 1 }, (_, i) =>
    Math.min(long - pierWide / 2, Math.max(pierWide / 2, (long * i) / n))
  )
  for (const p of piers) pier(k, p)
  piers.slice(1).forEach((q, i) => {
    const a = piers[i] + pierWide / 2,
      b = q - pierWide / 2
    k.box((a + b) / 2, (head - 0.3) / 2, back, b - a, head + 0.3, 0.14, brick)
    panels(k, (a + b) / 2, b - a)
  })
  if (high === top) eaves(k, 0, long, mitre, piers)
}

/** Rear wall on Rope Walk. The lane lies about a metre above the car park. */
function rearWall(k: Kit, long: number, ground: (x: number) => number) {
  const g = Math.max(ground(0), ground(long / 2), ground(long)),
    line = g + 2.25
  k.box(long / 2, (line - 0.5) / 2, -0.12, long, line + 0.5, 0.24, brick)
  k.box(long / 2, (line + plate) / 2, -0.14, long, plate - line - 0.02, 0.22, panel)
  k.box(long / 2, line, -0.02, long, 0.07, 0.07, gutter)
  for (let y = line + 0.95; y < plate - 0.4; y += 0.95) k.box(long / 2, y, -0.026, long, 0.018, 0.014, shadow)
  k.box(long / 2, plate - 0.1, lip / 2 - 0.02, long, 0.05, lip + 0.02, soffit)
  k.box(long / 2, plate - 0.06, lip, long, 0.2, 0.13, gutter)
  for (const t of [0.04, 0.5, 0.96]) {
    const x = long * t
    k.rod(x, ground(x) - 0.05, 0.075, x, plate - 0.12, 0.075, 0.055, gutter, 7)
  }
  const shutter = long * 0.27,
    s = ground(shutter)
  k.box(shutter, s + 1.72, 0.02, 3.34, 3.56, 0.07, gutter)
  k.box(shutter, s + 1.62, 0.04, 3.04, 3.24, 0.07, 'metal:#a4a9ad')
  for (let i = 1; i < 16; i++) k.box(shutter, s + i * 0.2, 0.077, 3.04, 0.022, 0.014, 'metal:#83898e')
  const door = long * 0.74,
    d = ground(door)
  k.box(door, d + 1.09, 0.02, 1.94, 2.24, 0.07, gutter)
  for (const e of [-1, 1]) {
    k.box(door + e * 0.45, d + 1.05, 0.045, 0.87, 2.08, 0.05, '#4d5a66')
    k.box(door + e * 0.09, d + 1.05, 0.085, 0.03, 0.34, 0.05, steel)
  }
  k.box(door, d + 2.62, 0.05, 0.34, 0.2, 0.14, steel)
}

/** The flat annex on the south end of the first unit, 4.4 m high. */
function annex(k: Kit, ground: (s: number, d: number) => number) {
  const [near, far, out, high] = [5.19, 36.63, 5.95, 4.5]
  const wall = (long: number, at: (x: number) => number, doors: number[]) => {
    k.box(long / 2, 1, -0.1, long, 2.8, 0.2, brick)
    k.box(long / 2, (2.4 + high) / 2, -0.12, long, high - 2.4, 0.2, panel)
    k.box(long / 2, 2.4, -0.005, long, 0.06, 0.05, gutter)
    k.box(long / 2, high + 0.03, -0.1, long + 0.1, 0.16, 0.34, gutter)
    for (const x of doors) {
      const g = at(x)
      k.box(x, g + 1.07, 0.01, 1.14, 2.2, 0.07, gutter)
      k.box(x, g + 1.04, 0.035, 1, 2.08, 0.05, '#4d5a66')
      k.box(x + 0.38, g + 1.03, 0.075, 0.03, 0.3, 0.05, steel)
    }
  }
  k.at(-out, 0, -far, -Math.PI / 2, () => wall(far - near, (x) => ground(-out, far - x), [6.5, 20.4]))
  k.at(0, 0, -far, Math.PI, () => wall(out, (x) => ground(-x, far), []))
  k.at(-out, 0, -near, 0, () => wall(out, (x) => ground(x - out, near), []))
  const roof: Point[] = [
    [-out, high, -near],
    [0, high, -near],
    [0, high, -far],
    [-out, high, -far],
  ]
  quad(k, roof[0], roof[1], roof[2], roof[3], 'metal:#8c8e8c')
}

/** Boards across the service yard beside Tapi, with their two gates folded back. */
function yardScreen(k: Kit) {
  const { ends, gate, back: z, high, boards, thick } = screen
  const timber = ['#7a4230', '#733d2c', '#804734']
  const leaf = (w: number) => {
    const n = Math.round(boards / 0.175)
    for (let i = 0; i < n; i++)
      k.box(0, 0.09 + (boards / n) * (i + 0.5), 0, w, boards / n - 0.012, 0.05, timber[i % 3])
    k.box(0, 0.09 + boards / 2, 0, w - 0.02, boards - 0.02, 0.03, '#4a271d')
  }
  for (const [a, b] of [
    [ends[0], gate[0]],
    [gate[1], ends[1]],
  ]) {
    const mid = (a + b) / 2
    k.at(mid, 0, -z, 0, () => leaf(b - a - 0.1))
    k.box(mid, (boards + 0.12 + high) / 2, -z, b - a, high - boards - 0.12, thick, white)
    for (const x of [a + 0.08, b - 0.08]) k.box(x, high / 2 - 0.1, -z, thick, high + 0.2, thick + 0.02, white)
  }
  for (const x of gate) k.at(x, 0, -z - 1.5, Math.PI / 2, () => leaf(2.9))
}

/** `plainAt` lists bays of the front whose glass is clear. */
export function paintShop(k: Kit, site: Feature, name: keyof typeof shops, look: Look, plainAt?: number[]) {
  const shop: Shop = shops[name]
  const { row, walls, piers } = shop
  const whole = k.scope === 'building'
  const y0 = whole ? 0 : row.level - foundationLevel(site)
  const place = frame(row)
  const ground = (s: number, d: number) => (whole ? 0 : walkHeight(...place(s, -d)) - row.level)
  const [from, to] = walls
  const last = to === row.long
  k.at(row.origin[0], y0, row.origin[1], row.yaw, () => {
    // Front.
    const a = name === 'kids' ? corner : piers[0] * shop.bay,
      b = piers[1] * shop.bay
    const inner = (x: number, side: number) =>
      x === corner ? x : pierAt(shop, Math.round(x / shop.bay)) + (side * pierWide) / 2
    if (b > a) {
      const lines = [
        ...new Set([
          a,
          ...Array.from({ length: piers[1] - piers[0] + 1 }, (_, i) => (piers[0] + i) * shop.bay),
        ]),
      ]
      // The pier on a joint between two shops belongs to the one on its north side.
      const mine = lines.filter((x) => x !== corner && (x < b - 0.01 || (last && name !== 'dreams')))
      for (const x of mine) pier(k, inner(x, 0))
      const [i, j] = shop.board!.piers.map((p) => p * shop.bay)
      lines.slice(1).forEach((x, n) => {
        const l = inner(lines[n], 1),
          r = inner(x, -1)
        const open = lines[n] > i - 0.01 && x < j + 0.01
        if (open) entrance(k, l, r, look, lines[n] < i + 0.01)
        else shopWindow(k, l, r, plainAt?.includes(piers[0] + n) ? { ...look, film: undefined, strip: undefined } : look)
      })
      const end = name === 'home' ? 2 : last && name !== 'dreams' ? 1 : 0,
        start = name === 'kids' ? 2 : row !== south && from === 0 && name !== 'tapi' ? 1 : 0
      eaves(
        k,
        a,
        b,
        [start, end],
        mine.map((x) => inner(x, 0))
      )
      // The room behind the glass, a few steps deep.
      // The lawn of the map runs on below the shops and rises to the lane behind them.
      const rise = [a, (a + b) / 2, b].flatMap((s) => [0.3, 1.5, 3, room].map((d) => ground(s, d)))
      const [f, c, d] = [Math.max(0.012, ...rise) + 0.02, head + 0.03, -room]
      const [l, r] = [a + 0.02, b - 0.02]
      quad(k, [l, f, back], [r, f, back], [r, f, d], [l, f, d], look.floor)
      quad(k, [l, c, back], [r, c, back], [r, c, d], [l, c, d], '#a3a5a3')
      quad(k, [l, f, d], [r, f, d], [r, c, d], [l, c, d], look.wall)
      for (const x of [l, r]) quad(k, [x, f, back], [x, f, d], [x, c, d], [x, c, back], look.wall)
      for (let x = l + 1.4; x < r - 0.7; x += 2.9)
        for (const z of [-1.5, -3.7]) k.box(x, c - 0.03, z, 1.5, 0.04, 0.24, '!#fff3dc')
      k.at(0, f, 0, 0, () => stock(k, l, r, -room, look))
      pylon(k, columns(shop), shop.board!.wide, look)
      for (const x of bollards(shop)) {
        k.cyl(x, 0.46, bollardOut, 0.057, 0.057, 1.06, steel, 12)
        k.cyl(x, 0.995, bollardOut, 0.03, 0.057, 0.02, steel, 12)
      }
    }
    // Ends and rear.
    const deep = row.deep
    if (name === 'gym' || name === 'craft' || name === 'bm')
      k.at(0, 0, -deep, -Math.PI / 2, () => sideWall(k, deep, [-lip, name === 'gym' ? 0 : 1]))
    if (name === 'home') {
      // Behind the end of the first shop the west side shows a plain wall. The roof falls on to it.
      const top = plate - ((10.65 - plate) / (deep / 2)) * wing
      const plain = (mid: number, long: number, z: number) => {
        k.box(mid, 1.35, z - 0.12, long, 3.3, 0.24, brick)
        k.box(mid, (3 + top) / 2, z - 0.14, long, top - 3, 0.22, panel)
        k.box(mid, 3, z - 0.02, long, 0.07, 0.07, gutter)
        for (let y = 3.95; y < top - 0.4; y += 0.95) k.box(mid, y, z - 0.026, long, 0.018, 0.014, shadow)
      }
      k.at(row.long + wing, 0, 0, Math.PI / 2, () => {
        const mid = (nook + deep) / 2,
          long = deep - nook
        plain(mid, long - 0.02, 0)
        k.box(mid, top - 0.06, lip, long, 0.2, 0.13, gutter)
        k.box(mid, top - 0.1, lip / 2 - 0.02, long, 0.05, lip + 0.02, soffit)
      })
      plain(row.long + wing / 2 - 0.02, wing - 0.04, -nook)
      k.at(row.long, 0, -deep, Math.PI, () => {
        plain(-wing / 2 + 0.02, wing - 0.04, 0)
        k.tri([0, top, -0.03], [0, plate, -0.03], [-wing, top, -0.03], panel)
      })
    }
    if (name === 'pets' || name === 'tapi')
      k.at(row.long, 0, 0, Math.PI / 2, () => sideWall(k, deep, [1, -lip]))
    if (name === 'dreams') {
      // The north end of the long shed shows only behind the shorter Tapi.
      const free = 32.7
      k.at(to, 0, 0, Math.PI / 2, () => {
        const mid = (free + deep) / 2
        k.box(mid, 1.7, -0.12, deep - free, 4.4, 0.24, brick)
        k.box(mid, (3.9 + plate) / 2, -0.14, deep - free, plate - 3.92, 0.22, panel)
        k.box(mid, plate - 0.04, 0.03, deep - free, 0.2, 0.13, gutter)
      })
    }
    if (name === 'gym') {
      // Next Home stands before this front. Only a plain wall is needed behind it.
      k.box(corner / 2, plate / 2 - 0.1, -0.12, corner, plate, 0.2, panel)
      annex(k, ground)
    }
    if (name === 'tapi') yardScreen(k)
    k.at(to, 0, -deep, Math.PI, () => rearWall(k, to - from, (x) => ground(to - x, deep + 0.4)))
    // Roof.
    if (name === 'tapi') lowRoof(k, row.long, deep)
    else
      shedRoof(
        k,
        row.long,
        deep,
        walls,
        [over, row === south || row === east ? 0 : over],
        name === 'gym'
          ? []
          : [[[name === 'kids' ? corner : from, to], over, name === 'kids' ? 'left' : name === 'home' ? 'right' : undefined]],
        name === 'home' ? nook : undefined,
        name === 'home' ? wing : 0
      )
  })
  terrain(k, () =>
    k.at(row.origin[0], 0, row.origin[1], row.yaw, () => {
      const a = name === 'kids' ? corner : from
      if (name === 'gym') return
      const strip = (z0: number, z1: number, y: number, tint: string) =>
        k.convexGround([[a, z0], [a, z1], [to, z1], [to, z0]], y, tint) // prettier-ignore
      strip(-0.1, kerb, 0.026, row === east ? 'flags:#c9c4ba' : 'herringbone:#d6c6b4')
      strip(kerb, kerb + 0.13, 0.03, 'stone:#b9b4ab')
      strip(kerb + 0.13, 3.8, 0.012, 'asphalt:#c6c1b7')
    })
  )
  return true
}
