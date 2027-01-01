import type { Feature, Vec2 } from '../../geo'
import { rng } from '../../art/pixel'
import { elevation, opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { coat, face, type Coat } from './homeFinish'
import { flat, joinery } from './maltingHouse'
import { paleWall } from './maltingLaneParts'
import {
  areaOut,
  bedHigh,
  beds,
  behindSeven,
  bendAt,
  doors,
  flight,
  frontLong,
  gardenPath,
  onRiver,
  porch,
  rear,
  rearSpot,
  riverBay,
  seven,
  sideWall,
  spot,
  threshold,
  wallHigh,
  wallOut,
  wallThick,
} from './newnhamTerracePlan'
import { curtained } from './newnhamHouseParts'
import { bush, laurel, yewClump } from './newnhamPlanting'
import { hedge, pave } from './placeParts'

// Newnham Terrace, nos. 1 to 4 and 9 to 12 from north to south, eight town houses of about 1851.
// Darwin College. Views used, on Geograph under CC BY-SA 2.0 unless noted:
// front 5525575 (20 May 2017), 2210861 (26 December 2010), 1254775 (11 April 2009) and
// for measures https://cambridge2000.com/cambridge2000/html/0010/PA052672.html (2000),
// south end 5426559 (10 June 2017) and 6438338 (10 April 2020), river side 7432526
// (15 March 2023), 7000395 (25 October 2021), 2701041 (2011) and 787445 (2008).
// Nos. 9 to 11 and the garden door follow the street photographs in 5th Studio’s
// Heritage Statement for the UKPN cabinet (January 2026 submission, sheets 2–4).
// Heights are from the 1 m laser survey, over the pavement of Newnham Road.
const sooty = coat('gault:#787265'),
  brown = coat('gault:#877c66'),
  worn = coat('gault:#9a8f77'),
  clean = coat('gault:#a2967c'),
  garden = coat('gault:#8c8169'),
  cream = '#e9e4d6',
  white = '#f2f0e8',
  iron = 'enamel:#1f2424',
  lead = 'metal:#8d9497',
  slates = 'slate:#9ea3a9',
  york = 'stone:#aaaba6',
  mortar = 'stone:#b9b2a0',
  up: Point = [0, 1, 0]

type House = {
  from: number
  to: number
  /** Wall top at the front and the rear, and the ridge. */
  eaves: number
  ridge: number
  front: Coat
  door?: string
}
const houses: House[] = [
  { from: 0, to: 6.8, eaves: 10.25, ridge: 12.05, front: sooty, door: 'enamel:#2b2f31' },
  { from: 6.8, to: 13.45, eaves: 10.25, ridge: 12.05, front: sooty, door: 'enamel:#34527f' },
  { from: 13.45, to: 20.3, eaves: 10.25, ridge: 12.05, front: sooty, door: 'enamel:#2c5a45' },
  { from: 20.3, to: 27.4, eaves: 10.25, ridge: 12.05, front: sooty, door: 'enamel:#97353a' },
  { from: 27.4, to: 37.8, eaves: 11.25, ridge: 13, front: brown, door: 'enamel:#93383a' },
  { from: 37.8, to: bendAt, eaves: 8.95, ridge: 10.3, front: brown },
  { from: bendAt, to: seven[0], eaves: 10.95, ridge: 13, front: worn, door: 'enamel:#23503e' },
  { from: seven[0], to: seven[1], eaves: 13.6, ridge: 15.6, front: worn, door: 'enamel:#9f3930' },
  { from: seven[1], to: frontLong, eaves: 11.1, ridge: 13.05, front: worn, door: 'enamel:#343b3e' },
]
// Ordinal positions from the north. The fifth house is now numbered 9.
const [n1, , , n4, n5, wing, n6, n7, n8] = houses

type Party = { front: Vec2; back: Vec2; deep: number }
const party = (s: number, h: House): Party => {
  // Both houses beside the bend use the line of their own front.
  const front = spot(s),
    b = h === wing && s === bendAt ? rearSpot(bendAt - 0.001) : rearSpot(s === bendAt ? s + 0.001 : s)
  return { front, back: b, deep: Math.hypot(b[0] - front[0], b[1] - front[1]) }
}
const into = ({ front: [x, z], back: [u, v], deep }: Party, d: number, y: number): Point => [
  x + ((u - x) * d) / deep,
  y,
  z + ((v - z) * d) / deep,
]
const over = 0.3

/** A wall in the frame of its own middle, from the ground up. */
function wall(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  high: number,
  brick: Coat,
  holes: Opening[] = [],
  paint?: (w: number, base: number) => void
) {
  elevation(k, site, a, b, (w, base) => {
    paleWall(k, w, base, high, brick, holes, cream)
    paint?.(w, base)
  })
}

function slopes(k: Kit, h: House, l: Party, r: Party) {
  const pitch = (h.ridge - h.eaves) / (l.deep / 2),
    low = h.eaves - over * pitch + 0.06,
    peak = h.ridge + 0.06
  const ridge = [into(l, l.deep / 2, peak), into(r, r.deep / 2, peak)]
  flat(k, [into(l, -over, low), into(r, -over, low), ridge[1], ridge[0]], slates, up)
  flat(k, [into(l, l.deep + over, low), into(r, r.deep + over, low), ridge[1], ridge[0]], slates, up)
  k.rod(...ridge[0], ...ridge[1], 0.08, 'matte:#6f6a66', 6)
}
/** Boards and the gutter along an eave, in the frame of the wall below. */
function gutter(k: Kit, w: number, eaves: number, l = -w / 2, r = w / 2) {
  const x = (l + r) / 2
  k.box(x, eaves - 0.1, over / 2, r - l, 0.05, over, '#dcd8cc')
  k.box(x, eaves - 0.04, over + 0.02, r - l, 0.14, 0.05, iron)
  k.rod(l, eaves - 0.02, over + 0.09, r, eaves - 0.02, over + 0.09, 0.06, iron, 6)
}
/** Brick gable of a party wall, facing south or north, from `low` up to the roof. */
function gable(k: Kit, h: House, p: Party, towards: 'south' | 'north', low: number, brick: Coat) {
  const m = p.deep / 2
  const line: Vec2[] = [
    [0, low],
    [p.deep, low],
    [p.deep, h.eaves],
    [m, h.ridge],
    [0, h.eaves],
  ]
  if (towards === 'north') line.reverse()
  face(
    k,
    line.map(([d, y]) => into(p, d, y)),
    brick,
    line.map(([d, y]): [number, number] => [d, y])
  )
  // Mortar fillet and the ends of the slates.
  const [x, , z] = into(p, m, 0),
    yaw = Math.atan2(-(p.back[1] - p.front[1]), p.back[0] - p.front[0])
  k.at(x, 0, z, yaw, () => {
    const long = Math.hypot(m + over, h.ridge - h.eaves + 0.1),
      turn = Math.atan2(h.ridge - h.eaves, m)
    for (const s of [-1, 1])
      k.box((s * (m + over)) / 2, (h.eaves + h.ridge) / 2 + 0.01, 0, long, 0.13, 0.1, mortar, 0, 0, -s * turn)
  })
}

const buff = ['matte:#c9ad82', 'matte:#bd9a6e', 'matte:#cdb48c', 'matte:#b98f66']
const red = ['matte:#b4553a', 'matte:#a94d35', 'matte:#bd5f41']
/** Tall stack along a party wall with stepped courses and one row of pots. */
function stack(
  k: Kit,
  p: Party,
  yaw: number,
  [d0, d1]: Vec2,
  [low, top]: Vec2,
  brick: Coat,
  count: number,
  clay: string[],
  shift = 0,
  thick = 0.68
) {
  const [x, , z] = into(p, (d0 + d1) / 2, 0),
    d = d1 - d0
  k.at(x, 0, z, yaw, () => {
    for (const [px, pz, turn, w] of [
      [0, d / 2, 0, thick],
      [thick / 2, 0, Math.PI / 2, d],
      [0, -d / 2, Math.PI, thick],
      [-thick / 2, 0, -Math.PI / 2, d],
    ])
      k.at(shift + px, 0, pz, turn, () =>
        face(
          k,
          [
            [-w / 2, low, 0],
            [w / 2, low, 0],
            [w / 2, top, 0],
            [-w / 2, top, 0],
          ],
          brick,
          [
            [-w / 2, low],
            [w / 2, low],
            [w / 2, top],
            [-w / 2, top],
          ]
        )
      )
    // The courses at the head are black with soot on every side.
    const dark = 'stock:#cfc6b4'
    k.box(shift, top - 0.5, 0, thick + 0.08, 0.08, d + 0.08, dark)
    k.box(shift, top - 0.2, 0, thick + 0.1, 0.1, d + 0.1, dark)
    k.box(shift, top - 0.08, 0, thick + 0.2, 0.15, d + 0.2, dark)
    k.box(shift, top + 0.03, 0, thick + 0.08, 0.08, d + 0.08, mortar)
    for (let i = 0; i < count; i++) {
      const pz = ((i + 0.5) / count - 0.5) * (d - 0.1),
        high = 0.52 + 0.08 * ((i * 5) % 3),
        tint = clay[(i * 3 + count) % clay.length]
      k.cyl(shift, top + 0.05 + high / 2, pz, 0.105, 0.14, high, tint, 8)
      k.cyl(shift, top + 0.05 + high, pz, 0.135, 0.135, 0.07, tint, 8)
    }
  })
}

const sill = (k: Kit, o: Opening, tint = white, out = 0.06, extra = 0.14) =>
  k.box(o.x, o.sill - 0.045, (out - o.depth) / 2 + 0.005, o.w + extra, 0.09, out + o.depth, tint)
/** Flat arch of rubbed bricks, or a painted lintel. */
const lintel = (k: Kit, o: Opening, tint: string, high = 0.25) =>
  k.box(o.x, o.head + high / 2, -0.02, o.w + 0.26, high, 0.065, tint)
const twelve = { cols: 3, rows: 4, sash: true, frame: 0.075 },
  four = { cols: 2, rows: 2, sash: true, frame: 0.08 }

/** Broad painted architrave, with the cornice on brackets which marks nos. 1 to 4. */
function architrave(k: Kit, o: Opening, wide: number, hood?: number) {
  const outer = o.w + 2 * wide
  for (const s of [-1, 1])
    k.box(o.x + (s * (o.w + wide)) / 2, (o.sill + o.head) / 2, 0.02, wide, o.head - o.sill, 0.1, cream)
  k.box(o.x, o.head + wide / 2, 0.02, outer, wide, 0.1, cream)
  if (hood === undefined) return
  k.box(o.x, (o.head + wide + hood) / 2, 0.012, outer, hood - o.head - wide, 0.07, cream)
  k.box(o.x, hood + 0.03, 0.075, outer + 0.24, 0.07, 0.2, cream)
  k.box(o.x, hood + 0.1, 0.1, outer + 0.36, 0.08, 0.27, cream)
  for (const s of [-1, 1]) {
    const x = o.x + s * (outer / 2 + 0.03)
    k.box(x, hood - 0.09, 0.09, 0.13, 0.18, 0.17, cream)
    k.box(x, hood - 0.24, 0.065, 0.11, 0.16, 0.12, cream)
    k.box(x, hood - 0.35, 0.04, 0.08, 0.1, 0.07, cream)
  }
}
/** Panelled door behind its reveal, with a plain light over it. */
function frontDoor(k: Kit, o: Opening, tint: string) {
  const z = -o.depth,
    { x, w, sill: low, head } = o,
    rail = head - 0.44,
    seam = 'enamel:#0d0f10'
  k.box(x, (low + rail) / 2, z + 0.03, w - 0.12, rail - low, 0.05, tint)
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - 0.035), (low + head) / 2, z + 0.05, 0.07, head - low, 0.1, white)
  k.box(x, rail + 0.03, z + 0.05, w - 0.14, 0.07, 0.1, white)
  k.box(x, head - 0.03, z + 0.05, w - 0.14, 0.06, 0.1, white)
  k.box(x, (rail + head) / 2, z + 0.012, w - 0.14, head - rail, 0.02, 'glass:#354153')
  for (const s of [-1, 1])
    for (const [a, b] of [
      [0.2, 0.86],
      [1.12, rail - low - 0.14],
    ]) {
      const [cx, cy] = [x + s * (w * 0.205), low + (a + b) / 2],
        wide = w * 0.29
      k.box(cx, cy, z + 0.057, wide, b - a, 0.008, seam)
      k.box(cx, cy, z + 0.062, wide - 0.05, b - a - 0.05, 0.012, tint)
    }
  k.box(x, low + 1, z + 0.06, 0.26, 0.06, 0.014, 'metal:#b39a5c')
  k.ball(x + w * 0.34, low + 1.02, z + 0.08, 0.032, 0.032, 0.032, 'metal:#b39a5c')
  k.box(x, low - 0.04, 0.05 - o.depth / 2, w + 0.1, 0.07, o.depth + 0.12, york)
}
const pipe = (k: Kit, x: number, high: number, vent = false, low = 0) => {
  k.cyl(x, (low + high) / 2, 0.09, 0.05, 0.05, high - low, iron, 8)
  for (let y = low + 0.5; y < high; y += 1.8) k.box(x, y, 0.06, 0.17, 0.06, 0.13, iron)
  if (vent) k.cyl(x, high + 0.62, over + 0.2, 0.045, 0.045, 1.3, iron, 8)
}
/** Low window of the basement, with bars over its light. */
function basement(k: Kit, o: Opening, tint = cream) {
  k.box(
    o.x,
    (o.sill + o.head) / 2,
    -o.depth + 0.0145,
    o.w - 0.02,
    o.head - o.sill - 0.02,
    0.019,
    'glass:#2b323b'
  )
  for (const s of [-1, 1])
    k.box(o.x + s * (o.w / 2 - 0.03), (o.sill + o.head) / 2, -o.depth + 0.04, 0.06, o.head - o.sill, 0.08, tint)
  for (let i = 1; i < 5; i++)
    k.box(o.x + (i / 5 - 0.5) * o.w, (o.sill + o.head) / 2, -0.03, 0.02, o.head - o.sill, 0.02, iron)
}

/** Nos. 1 to 4 share one design of three bays, with the door in the first. */
function uniform(k: Kit, site: Feature, i: number) {
  const h = houses[i],
    mid = (h.from + h.to) / 2,
    door = doors[i] - mid,
    bays = [door, door + 2.28, door + 4.55]
  const entry = opening(door, 0.94, threshold, 4.25, 0.24),
    ground = bays.slice(1).map((x) => opening(x, 1, 2.28, 4.24, 0.12)),
    first = bays.map((x) => opening(x, 0.9, 5.6, 7.3, 0.12)),
    second = bays.map((x) => opening(x, 0.84, 8.36, 9.5, 0.12)),
    low = bays.slice(1).map((x, j) => opening(x, j ? 1.04 : 0.84, 0.45, 1.04, 0.14))
  wall(
    k,
    site,
    spot(h.from),
    spot(h.to),
    h.eaves,
    h.front,
    [entry, ...ground, ...first, ...second, ...low],
    (w) => {
      frontDoor(k, entry, h.door!)
      architrave(k, entry, 0.18, 4.6)
      for (const o of ground) {
        curtained(k, o, 2, 2, [0, 1, 0.84, 1][i], four.frame)
        architrave(k, o, 0.21, 4.6)
        k.box(o.x, 2.19, 0.03, 1.56, 0.16, 0.3, cream)
        for (const s of [-1, 1]) k.box(o.x + s * 0.62, 2.05, 0.05, 0.14, 0.12, 0.12, cream)
      }
      for (const o of first) {
        joinery(k, o, twelve)
        architrave(k, o, 0.21, 7.63)
        sill(k, o, white, 0.03, -0.01)
        for (const s of [-1, 1]) k.box(o.x + s * 0.55, 5.25, 0.05, 0.14, 0.13, 0.12, cream)
      }
      for (const o of second) {
        joinery(k, o, twelve)
        architrave(k, o, 0.15)
        sill(k, o, white, 0.03, -0.01)
      }
      for (const o of low) basement(k, o)
      // Sill course of the first floor, and the chain of discs under the second.
      k.box(0, 5.4, 0.04, w, 0.17, 0.12, cream)
      k.box(0, 8.25, 0.045, w, 0.1, 0.13, cream)
      k.box(0, 8.09, 0.012, w, 0.22, 0.04, '#cdc6b4')
      const n = Math.round(w / 0.2)
      for (let j = 0; j < n; j++)
        k.cyl(((j + 0.5) / n - 0.5) * w, 8.1, 0.04, 0.085, 0.085, 0.05, cream, 8, Math.PI / 2)
      gutter(k, w, h.eaves)
      pipe(k, door + 1.16, h.eaves - 0.1, i === 0 || i === 2)
      if (i === 2) pipe(k, door + 3.4, h.eaves - 0.1)
      if (i === 3) pipe(k, w / 2 - 0.12, h.eaves - 0.1)
      if (!i) {
        // Painted plate over the first door, in the views of 2009, 2010 and 2017.
        k.box(door + 0.05, 5.07, 0.02, 1.26, 0.46, 0.05, cream)
        for (const [y, text] of [
          [5.17, 'NEWNHAM'],
          [4.97, 'TERRACE'],
        ] as const)
          k.sign(door + 0.05, y, 0.052, 1.16, 0.19, text, 'transparent', '#1c1c1a', 0, {
            border: false,
            font: 'Georgia, serif',
            weight: 700,
            height: 0.82,
            pixelsPerMetre: 500,
          })
      }
    }
  )
}

// The small crimson door under the second white bay opens into a
// private passage between Nos 9 and 10. It is separate from the stair.
function gardenDoor(k: Kit, o: Opening) {
  const y = (o.sill + o.head) / 2
  const z = -o.depth
  const h = o.head - o.sill
  const paint = 'enamel:#792530'
  k.box(0, o.sill - 0.105, 0, o.w + 0.03, 0.21, 0.36, york)
  k.box(0, y, z + 0.03, o.w - 0.08, h, 0.05, paint)
  for (const s of [-1, 1]) k.box(s * (o.w / 2 - 0.021), y, z + 0.05, 0.042, h, 0.1, cream)
  for (let i = -4; i <= 4; i++) k.box((i * (o.w - 0.08)) / 10, y, z + 0.057, 0.008, h, 0.005, '#542128')
  k.box(0, o.sill + 0.17, z + 0.066, o.w - 0.09, 0.057, 0.019, paint)
  k.box(o.w / 2 - 0.12, o.sill + 1.02, z + 0.085, 0.075, 0.15, 0.053, 'metal:#858079')
  k.box(0, o.head + 0.055, 0.055, o.w + 0.31, 0.11, 0.23, york)
}

type Bay = {
  x: number
  /** Half its width at the wall and in front, and its depth. */
  half: number
  front: number
  out: number
  base: number
  top: number
  brick: Coat
  storeys: { sill: number; head: number }[]
  /** Sashes side by side in the front face, and their width. */
  pair?: [count: number, w: number]
  side?: number
  bars?: typeof four
  trim?: string
  brackets?: boolean
  basement?: 'passage' | 'sashes'
}
/** Canted bay in front of a wall. Its roof is left to the caller. */
function bay(k: Kit, b: Bay, head: (ring: [number, number][]) => void) {
  const ring: [number, number][] = [
    [b.x - b.half, 0],
    [b.x - b.front, b.out],
    [b.x + b.front, b.out],
    [b.x + b.half, 0],
  ]
  for (let i = 0; i < 3; i++) {
    const [p, q] = [ring[i], ring[i + 1]],
      w = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
      const [n, wide] = i === 1 ? (b.pair ?? [1, 0.8]) : [1, b.side ?? 0.6]
      const holes = b.storeys.flatMap(({ sill: s, head: t }) =>
        Array.from({ length: n }, (_, j) => opening((j - (n - 1) / 2) * (wide + 0.16), wide, s, t, 0.09))
      )
      const entry = b.basement === 'passage' && i === 1 ? opening(0, 1.02, 0.055, 2.035, 0.16) : undefined
      const low = b.basement === 'sashes' ? opening(0, i === 1 ? 0.77 : 0.46, 0.32, 1.42, 0.1) : undefined
      const extra = entry ?? low
      paleWall(k, w, b.base, b.top, b.brick, extra ? [...holes, extra] : holes, white)
      if (entry) gardenDoor(k, entry)
      if (low) {
        joinery(k, low, { ...four, cols: 1, frame: 0.059 })
        sill(k, low)
      }
      for (const o of holes) joinery(k, o, i === 1 || wide > 0.45 ? (b.bars ?? four) : { ...four, cols: 1 })
      for (const { sill: s, head: t } of b.storeys) {
        k.box(0, s - 0.06, 0.03, w + 0.06, 0.12, 0.16, b.trim ?? cream)
        if (b.brackets) {
          // The painted uprights and the little blocks below the sill
          // contrast with the dark band of brick between the two floors.
          for (const side of [-1, 1]) {
            k.box(side * (w / 2 - 0.065), (s + t) / 2, 0.013, 0.13, t - s, 0.055, white)
            k.box(side * w * 0.29, s - 0.18, 0.027, 0.078, 0.13, 0.12, cream)
          }
        }
        k.box(0, t + 0.11, 0.015, w + 0.02, 0.2, 0.07, b.trim ?? cream)
      }
      k.box(0, b.top - 0.02, 0.05, w + 0.12, 0.12, 0.18, b.trim ?? cream)
    })
  }
  head(ring)
}
/** Low hipped roof over a bay, leaning against the wall. */
function hip(k: Kit, ring: [number, number][], y: number, rise: number, tint: string, inset = 0.35) {
  const p = ring.map(([x, z], i): Point => [x + (i < 2 ? -0.09 : 0.09), y, z ? z + 0.1 : 0]),
    [a, b]: Point[] = [
      [p[0][0] + inset * 1.6, y + rise, 0],
      [p[3][0] - inset * 1.6, y + rise, 0],
    ]
  flat(k, [p[1], p[2], b, a], tint, [0, 1, 1])
  flat(k, [p[0], p[1], a], tint, [-1, 1, 0])
  flat(k, [p[2], p[3], b], tint, [1, 1, 0])
  k.rod(...p[1], ...a, 0.035, lead, 5)
  k.rod(...p[2], ...b, 0.035, lead, 5)
  k.rod(a[0], y + rise, 0.02, b[0], y + rise, 0.02, 0.04, lead, 5)
}
/** Flat lead top of a bay behind its cornice. */
const leads = (k: Kit, ring: [number, number][], y: number) =>
  flat(k, ring.map(([x, z]): Point => [x, y, z]), lead, up) // prettier-ignore

const painted = coat('render:#ece8dc')
/** Door with a bracketed hood, as on nos. 9 to 12. */
function hooded(k: Kit, x: number, tint: string) {
  const o = opening(x, 0.94, threshold, 4.2, 0.24)
  return {
    o,
    paint() {
      frontDoor(k, o, tint)
      architrave(k, o, 0.16, 4.55)
    },
  }
}

function fifth(k: Kit, site: Feature) {
  const h = n5,
    mid = (h.from + h.to) / 2,
    at = (s: number) => s - mid
  const entry = hooded(k, at(doors[4]), h.door!),
    beside = opening(at(29.72), 0.86, 2.35, 4.25, 0.12),
    first = opening(at(29.5), 0.9, 5.75, 7.55, 0.12),
    second = [29.5, 32.3, 36].map((s) => opening(at(s), 0.9, 8.85, 10.35, 0.12)),
    low = opening(at(29.72), 0.86, 0.42, 1.05, 0.14)
  const holes = [entry.o, beside, first, ...second, low]
  wall(k, site, spot(h.from), spot(h.to), h.eaves, h.front, holes, (w, base) => {
    entry.paint()
    for (const o of [beside, first, ...second]) {
      joinery(k, o, o === beside ? four : { ...four, cols: 2 })
      sill(k, o, cream)
      lintel(k, o, cream)
    }
    basement(k, low)
    k.box(0, 8.42, 0.02, w, 0.12, 0.07, brown.tint)
    k.box(0, 4.98, 0.02, w, 0.12, 0.07, brown.tint)
    // The narrow bay above the college passage has its own boarded door.
    for (const [s, half, front, wide, basement] of [
      [32.25, 1.61, 0.83, 1.15, undefined],
      [gardenPath.s, 1.31, 0.68, 0.93, 'passage'],
    ] as const) {
      bay(
        k,
        {
          x: at(s),
          half,
          front,
          out: gardenPath.depth,
          base,
          top: 8.14,
          brick: h.front,
          storeys: [
            { sill: 2.43, head: 4.31 },
            { sill: 5.73, head: 7.44 },
          ],
          pair: [1, wide],
          side: 0.62,
          trim: white,
          bars: { ...four, cols: 1 },
          basement,
          brackets: true,
        },
        (ring) => leads(k, ring, 8.19)
      )
    }
    gutter(k, w, h.eaves)
    pipe(k, at(34.45), h.eaves - 0.1)
    pipe(k, w / 2 - 0.2, h.eaves - 0.1)
  })
}

function lowWing(k: Kit, site: Feature) {
  const h = wing,
    mid = (h.from + h.to) / 2,
    at = (s: number) => s - mid
  const first = [39.15, 41.25, 43.3].map((s) => opening(at(s), 0.86, 6.1, 7.95, 0.12))
  wall(k, site, spot(h.from), spot(h.to), h.eaves, h.front, first, (w, base) => {
    for (const o of first) {
      joinery(k, o, four)
      sill(k, o, cream)
      lintel(k, o, cream)
    }
    bay(k, slateBay(at(41.2), base, h.front), (ring) => hip(k, ring, 4.95, 0.8, slates))
    gutter(k, w, h.eaves)
    pipe(k, w / 2 - 0.15, h.eaves - 0.1)
  })
}
const slateBay = (x: number, base: number, brick: Coat): Bay => ({
  x,
  half: 1.75,
  front: 1.05,
  out: 0.8,
  base,
  top: 4.9,
  brick,
  storeys: [{ sill: 2.35, head: 4.5 }],
  pair: [2, 0.84],
  side: 0.76,
})

function sixth(k: Kit, site: Feature) {
  const h = n6,
    mid = (h.from + h.to) / 2,
    at = (s: number) => s - mid
  const entry = hooded(k, at(doors[5]), h.door!),
    rows = [45.3, 47.3, 49.3].map(at),
    first = rows.map((x) => opening(x, 0.86, 5.75, 7.55, 0.12)),
    second = rows.map((x) => opening(x, 0.86, 8.6, 10.1, 0.12))
  wall(k, site, spot(h.from), spot(h.to), h.eaves, h.front, [entry.o, ...first, ...second], (w, base) => {
    entry.paint()
    for (const o of [...first, ...second]) {
      joinery(k, o, four)
      sill(k, o)
      lintel(k, o, first.includes(o) ? cream : worn.tint)
    }
    bay(
      k,
      { ...slateBay(at(48.25), base, h.front), bars: { ...four, cols: 1 }, brackets: true, basement: 'sashes' },
      (ring) => hip(k, ring, 4.95, 0.62, slates)
    )
    gutter(k, w, h.eaves)
    pipe(k, -w / 2 + 0.12, h.eaves - 0.1)
  })
}

function seventh(k: Kit, site: Feature) {
  const h = n7,
    mid = (h.from + h.to) / 2,
    at = (s: number) => s - mid
  const entry = hooded(k, at(doors[6]), h.door!),
    lower = opening(at(53.14), 0.754, 0.045, 1.817, 0.12),
    rows = [52, 54.1, 56.2].map(at),
    first = rows.map((x) => opening(x, 0.86, 5.7, 7.5, 0.12)),
    second = rows.map((x) => opening(x, 0.86, 8.4, 9.9, 0.12)),
    third = [52.5, 55.8].map((s) => opening(at(s), 0.9, 11.5, 12.95, 0.12)),
    sashes = [...first, ...second, ...third]
  wall(k, site, spot(h.from), spot(h.to), h.eaves, h.front, [entry.o, lower, ...sashes], (w, base) => {
    entry.paint()
    k.at(lower.x, 0, 0, 0, () => gardenDoor(k, lower))
    bay(
      k,
      {
        ...slateBay(at(55.14), base, h.front),
        half: 1.45,
        front: 0.75,
        pair: [1, 1.08],
        side: 0.65,
        bars: { ...four, cols: 1 },
        basement: 'sashes',
        brackets: true,
      },
      (ring) => hip(k, ring, 4.95, 0.59, slates)
    )
    for (const o of sashes) {
      joinery(k, o, four)
      sill(k, o)
      lintel(k, o, worn.tint)
    }
    k.box(0, 10.35, 0.025, w, 0.14, 0.08, 'stock:#a59a86')
    gutter(k, w, h.eaves)
    for (const s of [-1, 1]) pipe(k, s * (w / 2 - 0.16), h.eaves - 0.1)
  })
}

function eighth(k: Kit, site: Feature) {
  const h = n8,
    mid = (h.from + h.to) / 2,
    at = (s: number) => s - mid
  const entry = hooded(k, at(doors[7]), h.door!),
    first = opening(at(58.75), 0.86, 5.7, 7.5, 0.12),
    second = [58.75, 60.8, 62.75].map((s) => opening(at(s), 0.9, 8.65, 10.2, 0.12))
  wall(k, site, spot(h.from), spot(h.to), h.eaves, h.front, [entry.o, first, ...second], (w, base) => {
    entry.paint()
    for (const o of [first, ...second]) {
      joinery(k, o, four)
      sill(k, o)
      lintel(k, o, worn.tint)
    }
    bay(
      k,
      {
        x: at(61.75),
        half: 1.6,
        front: 0.95,
        out: 0.8,
        base,
        top: 8,
        brick: painted,
        storeys: [
          { sill: 2.3, head: 4.25 },
          { sill: 5.6, head: 7.4 },
        ],
        pair: [2, 0.76],
        side: 0.66,
        trim: white,
      },
      (ring) => leads(k, ring, 8.05)
    )
    gutter(k, w, h.eaves)
    pipe(k, w / 2 - 0.2, h.eaves - 0.1)
  })
}

type RearHole = Opening & { cols?: number; rows?: number }
/** River side of a house. Places are metres along the front, so the south lies on the left. */
function river(
  k: Kit,
  site: Feature,
  h: House,
  holes: [s: number, w: number, sill: number, head: number, plain?: boolean][],
  brick: Coat,
  paint?: (at: (s: number) => number, w: number, base: number) => void,
  l = party(h.to, h).back,
  r = party(h.from, h).back,
  high = h.eaves
) {
  const at = (s: number) => (h.from + h.to) / 2 - s
  const list = holes.map(
    ([s, w, a, b, plain]): RearHole => ({
      ...opening(at(s), w, a, b, 0.11),
      cols: plain ? 2 : 3,
      rows: plain ? 2 : 4,
    })
  )
  wall(k, site, l, r, high, brick, list, (w, base) => {
    for (const o of list) {
      joinery(k, o, { cols: o.cols!, rows: o.rows!, sash: true, frame: 0.075 })
      sill(k, o)
      lintel(k, o, brick.tint, 0.22)
    }
    paint?.(at, w, base)
  })
}
/** White casement under a lead top in the rear slope, in the frame of the rear wall. */
function dormer(k: Kit, h: House, x: number, w = 1.05, high = 1) {
  const pitch = (h.ridge - h.eaves) / 4.6,
    inside = 0.75,
    foot = h.eaves + inside * pitch + 0.06,
    top = foot + high,
    run = high / pitch,
    z = -inside
  k.box(x, top + 0.02, z - run / 2 + 0.07, w + 0.2, 0.07, run + 0.2, lead)
  for (const s of [-1, 1])
    flat(
      k,
      [
        [x + (s * w) / 2, foot - 0.02, z],
        [x + (s * w) / 2, top, z],
        [x + (s * w) / 2, top, z - run],
      ],
      lead,
      [s, 0, 0]
    )
  k.box(x, foot + high / 2, z - 0.03, w, high, 0.06, 'glass:#354153')
  for (const s of [-1, 0, 1])
    k.box(x + s * (w / 2 - 0.045), foot + high / 2, z + 0.015, 0.09, high, 0.09, white)
  for (const y of [foot + 0.05, top - 0.05]) k.box(x, y, z + 0.012, w - 0.02, 0.1, 0.08, white)
  k.box(x, foot + high * 0.52, z + 0.008, w - 0.04, 0.035, 0.06, white)
  k.box(x, foot - 0.03, z + 0.04, w + 0.1, 0.06, 0.16, lead)
}
/** Lean-to in front of a rear wall. The ring runs along its outer walls. */
function leanTo(
  k: Kit,
  site: Feature,
  ring: Vec2[],
  [low, high]: Vec2,
  wallAt: (p: Vec2) => number,
  brick: Coat,
  holes: (i: number, w: number) => { list: Opening[]; paint?: () => void } = () => ({ list: [] }),
  tint = slates
) {
  const deep = Math.max(...ring.map(wallAt)),
    level = (p: Vec2) => high - ((high - low) * wallAt(p)) / deep
  for (let i = 1; i < ring.length; i++) {
    const [a, b] = [ring[i - 1], ring[i]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [p, q] = [level(a), level(b)],
      foot = Math.min(p, q),
      { list, paint } = holes(i, w)
    wall(k, site, a, b, foot, brick, list, () => {
      for (const o of list) {
        joinery(k, o, four)
        sill(k, o)
      }
      paint?.()
      if (Math.abs(p - q) > 0.01)
        face(
          k,
          p > q
            ? [[-w / 2, foot, 0], [w / 2, foot, 0], [-w / 2, p, 0]] // prettier-ignore
            : [[-w / 2, foot, 0], [w / 2, foot, 0], [w / 2, q, 0]], // prettier-ignore
          brick,
          [[-w / 2, foot], [w / 2, foot], [p > q ? -w / 2 : w / 2, Math.max(p, q)]] // prettier-ignore
        )
      if (Math.abs(p - q) < 0.25) k.box(0, foot + 0.02, 0.06, w + 0.1, 0.1, 0.12, iron)
      else
        k.box(
          0,
          (p + q) / 2 + 0.04,
          0,
          Math.hypot(w, p - q) + 0.05,
          0.09,
          0.12,
          mortar,
          0,
          0,
          Math.atan2(q - p, w)
        )
    })
  }
  flat(k, ring.map((p): Point => [p[0], level(p) + 0.05, p[1]]), tint, up) // prettier-ignore
}

/** Distance of a place behind the rear wall between two points. */
const behind = (a: Vec2, b: Vec2) => (p: Vec2) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return Math.max(0, Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / l)
}

function riverSide(k: Kit, site: Feature) {
  // Nos. 1 to 4 have two sashes a floor and a dormer each. Their rhythm is an estimate.
  houses.slice(0, 4).forEach((h, i) => {
    const w = h.to - h.from,
      [a, b] = [h.from + w * 0.28, h.from + w * 0.73]
    const holes: Parameters<typeof river>[3] = [
      [b, 0.92, 5.6, 7.35],
      [a, 0.86, 6.85, 8.45],
      [b, 0.86, 8.35, 9.6],
    ]
    if (i) holes.push([b, 0.95, 2.2, 4.1], [a, 0.86, 3.8, 5.4])
    river(k, site, h, holes, clean, (at, wide) => {
      if (i) {
        const o = opening(at(a), 0.9, 0.15, 2.3, 0.02)
        k.box(o.x, 1.2, 0.02, 0.96, 2.2, 0.06, white)
        k.box(o.x, 1.18, 0.045, 0.82, 2.06, 0.04, 'enamel:#5b6b68')
      }
      dormer(k, h, at(h.from + w * (i % 2 ? 0.4 : 0.6)))
      gutter(k, wide, h.eaves)
      pipe(k, at(h.from) - 0.3, h.eaves - 0.1)
    })
  })
  river(
    k,
    site,
    n5,
    [
      [36, 0.95, 2.2, 4.1],
      [36, 0.92, 5.7, 7.5],
      [36, 0.88, 8.9, 10.35],
      [32.6, 0.92, 5.9, 7.6],
      [32.6, 0.88, 8.9, 10.35],
      [29.4, 0.86, 7.2, 8.9],
    ],
    clean,
    (at, w) => {
      dormer(k, n5, at(34.6), 1.25, 1.1)
      gutter(k, w, n5.eaves)
      pipe(k, w / 2 - 0.3, n5.eaves - 0.1)
    }
  )
  river(
    k,
    site,
    n6,
    [
      [49, 0.92, 2.2, 4.1],
      [49, 0.92, 5.6, 7.4],
      [49, 0.9, 8.75, 10.15],
      [45.8, 0.86, 7.1, 8.9],
      [45.8, 0.86, 3.9, 5.6],
    ],
    clean,
    (_, w) => {
      gutter(k, w, n6.eaves)
      pipe(k, w / 2 - 0.25, n6.eaves - 0.1)
    }
  )
  river(
    k,
    site,
    n7,
    [
      [55.7, 0.9, 11.45, 12.95],
      [52.3, 0.62, 11.15, 12.6],
      [52.3, 0.82, 7.1, 9.2],
    ],
    clean,
    (at, w, base) => {
      k.box(0, 10.75, 0.025, w, 0.14, 0.08, 'stock:#c9bda6')
      bay(
        k,
        {
          ...riverBay,
          base,
          top: 10.2,
          brick: clean,
          storeys: [
            { sill: 2.1, head: 4.1 },
            { sill: 5.2, head: 7.3 },
            { sill: 8.2, head: 10 },
          ],
          pair: [1, 1.08],
          side: 0.4,
          bars: twelve,
          trim: white,
        },
        (ring) => hip(k, ring, 10.26, 0.34, lead, 0.3)
      )
      gutter(k, w, n7.eaves)
      for (const s of [-1, 1]) pipe(k, s * (w / 2 - 0.16), n7.eaves - 0.1)
    }
  )
  river(
    k,
    site,
    n8,
    [
      [61.9, 0.92, 2.2, 4.1],
      [61.9, 0.92, 5.6, 7.4],
      [61.9, 0.9, 8.75, 10.2],
      [59, 0.86, 7.2, 9],
      [59, 0.86, 3.9, 5.7],
    ],
    clean,
    (at, w) => {
      dormer(k, n8, at(60.7), 1.15, 1.05)
      gutter(k, w, n8.eaves)
      pipe(k, -w / 2 + 0.2, n8.eaves - 0.1)
    }
  )
  // Small porch of no. 11 with the white door in its side.
  const [e, f] = behindSeven
  leanTo(
    k,
    site,
    porch.map(([t, out]) => onRiver(t, out)),
    [4.25, 5.1],
    behind(e, f),
    clean,
    (i) => ({
      list: [],
      paint: () => {
        if (i !== 3) return
        k.box(0, 1.2, 0.02, 0.84, 2.3, 0.06, white)
        k.box(0, 1.17, 0.045, 0.7, 2.14, 0.04, '#dcdad2')
      },
    })
  )
  // Low rooms behind nos. 1 and 9, on the lines of the map.
  leanTo(k, site, rear.slice(6, 12), [4.9, 5.7], behind(rear[6], rear[11]), clean, (i, w) => ({
    list: i === 3 ? [opening(0, Math.min(1, w - 0.6), 1.2, 2.9, 0.1)] : [],
  }))
  leanTo(k, site, rear.slice(2, 6), [4.2, 5], behind(rear[2], rear[5]), clean, (i) => ({
    list: i === 2 ? [-1.7, 0, 1.7].map((x) => opening(x, 0.95, 1.05, 2.9, 0.1)) : [],
  }))
}
/** The low wing of no. 9: a front range, a tower behind it and a shed in the corner. */
function wingBehind(k: Kit, site: Feature) {
  const h = wing,
    deep = 6.8,
    split = 41.2,
    peak = 3.6,
    l = party(h.from, h),
    r = party(h.to, h),
    mid: Party = { front: spot(split), back: rearSpot(split), deep: l.deep }
  const spread = (p: Party, d: number) => {
    const [x, , z] = into(p, d, 0)
    return [x, z] as Vec2
  }
  const foot = h.eaves - over * 0.375 + 0.06
  const ridge = [into(l, peak, h.ridge + 0.06), into(r, peak, h.ridge + 0.06)]
  flat(k, [into(l, -over, foot), into(r, -over, foot), ridge[1], ridge[0]], slates, up)
  flat(k, [into(l, deep + 0.2, 9.1), into(r, deep + 0.2, 9.1), ridge[1], ridge[0]], slates, up)
  k.rod(...ridge[0], ...ridge[1], 0.08, 'matte:#6f6a66', 6)
  // Rear wall of the front range over the shed.
  wall(k, site, spread(mid, deep), spread(l, deep), 9.1, clean, [opening(0, 0.9, 5.7, 7.4, 0.11)], (w) => {
    const o = opening(0, 0.9, 5.7, 7.4, 0.11)
    joinery(k, o, twelve)
    sill(k, o)
    gutter(k, w, 9.12)
  })
  // The tower has a flat lead roof with a slight fall.
  wall(k, site, spread(mid, mid.deep), spread(mid, deep), 9.1, clean)
  const holes = [opening(0, 0.95, 5.7, 7.4, 0.11), opening(0, 0.95, 2.2, 4.1, 0.11)]
  wall(k, site, r.back, mid.back, 9.1, clean, holes, (w) => {
    for (const o of holes) {
      joinery(k, o, twelve)
      sill(k, o)
      lintel(k, o, clean.tint, 0.22)
    }
    gutter(k, w, 9.12)
  })
  flat(
    k,
    [
      into(mid, mid.deep + 0.25, 9.12),
      into(r, r.deep + 0.25, 9.12),
      into(r, deep, 9.24),
      into(mid, deep, 9.24),
    ],
    'metal:#7b8286',
    up
  )
  leanTo(
    k,
    site,
    [mid.back, l.back],
    [2.5, 3.2],
    () => 1,
    clean,
    (i, w) => ({
      list: [],
      paint: () => {
        k.box(-w / 2 + 0.9, 1.05, 0.02, 0.9, 2.1, 0.06, white)
        k.box(-w / 2 + 0.9, 1.02, 0.045, 0.76, 1.98, 0.04, 'enamel:#5b6b68')
      },
    })
  )
  flat(
    k,
    [into(mid, mid.deep + 0.1, 2.52), into(l, l.deep + 0.1, 2.52), into(l, deep, 3.3), into(mid, deep, 3.3)],
    slates,
    up
  )
}

function steps(k: Kit, i: number) {
  const s = doors[i],
    [x, z] = spot(s),
    yaw = yawOf(spot(s - 0.1), spot(s + 0.1)),
    { half, landing, run, risers } = flight,
    rise = threshold / risers,
    tread = run / (risers - 1)
  k.at(x, 0, z, yaw, () => {
    k.box(0, threshold / 2 - 0.11, landing / 2, 2 * half, threshold + 0.2, landing, york)
    for (let j = 1; j < risers; j++) {
      const top = threshold - j * rise
      k.box(0, top / 2 - 0.1, landing + (j - 0.5) * tread, 2 * half, top + 0.2, tread, york)
      k.box(0, top - 0.02, landing + j * tread + 0.01, 2 * half, 0.05, 0.03, york)
    }
    const foot = landing + run - 0.1
    for (const side of [-1, 1]) {
      const u = side * (half - 0.05)
      k.rod(u, threshold + 0.9, 0.06, u, threshold + 0.9, landing, 0.02, iron, 5)
      k.rod(u, threshold + 0.9, landing, u, rise + 0.85, foot, 0.02, iron, 5)
      for (let j = 0; j <= 6; j++) {
        const t = j / 6,
          v = landing + (foot - landing) * t,
          y = threshold + (rise - threshold) * t
        k.rod(u, y - 0.02, v, u, y + 0.9 - 0.05 * t, v, j % 6 ? 0.01 : 0.02, iron, 4)
      }
      k.rod(u, threshold, 0.06, u, threshold + 0.9, 0.06, 0.015, iron, 4)
      k.ball(u, rise + 0.9, foot, 0.035, 0.045, 0.035, iron)
    }
  })
}

const lawn = 'grass:#7d9a56',
  earth = 'grass:#5c6b45'
/** Low walls, beds, hedges and the railings before the basement windows. */
function gardens(k: Kit) {
  beds.forEach(([l, r], i) => {
    const line = (s: number, out: number, y: number): Point => {
      const [x, z] = spot(s, out)
      return [x, k.ground(x, z) + y, z]
    }
    const stops = r > bendAt && l < bendAt ? [l, (l + bendAt) / 2, bendAt, r] : [l, (l + r) / 2, r]
    const inner = areaOut + 0.05
    for (let j = 1; j < stops.length; j++) {
      const [a, b] = [stops[j - 1], stops[j]]
      const out = [wallOut(a), wallOut(b)]
      flat(
        k,
        [line(a, out[0], bedHigh), line(b, out[1], bedHigh), line(b, inner, bedHigh), line(a, inner, bedHigh)],
        i < 3 ? lawn : earth,
        up
      )
      flat(
        k,
        [line(a, inner, -0.1), line(b, inner, -0.1), line(b, inner, bedHigh), line(a, inner, bedHigh)],
        garden.tint,
        [0, 0, 1]
      )
      kerb(k, spot(a, out[0]), spot(b, out[1]), wallThick, wallHigh)
    }
    for (const s of [l + 0.06, r - 0.06])
      kerb(k, spot(s, inner - 0.05), spot(s, wallOut(s) - wallThick / 2), 0.12, bedHigh + 0.07)
    // Dark paving below the basement windows.
    pave(k, [spot(l, 0), spot(r, 0), spot(r, areaOut), spot(l, areaOut)], 0.02, 'pavement:#8c867b')
    rails(k, l, r)
  })
  doors.forEach((s) => {
    const { half, landing, run } = flight,
      [a, b] = [landing + run, (t: number) => wallOut(t) + wallThick / 2]
    pave(
      k,
      [spot(s - half, a), spot(s + half, a), spot(s + half, b(s + half)), spot(s - half, b(s - half))],
      0.025,
      'pavement:#b3aa9a'
    )
  })
  const l = gardenPath.s - gardenPath.half,
    r = gardenPath.s + gardenPath.half
  pave(
    k,
    [
      spot(l, gardenPath.depth),
      spot(r, gardenPath.depth),
      spot(r, wallOut(r) + wallThick / 2),
      spot(l, wallOut(l) + wallThick / 2),
    ],
    0.024,
    'pavement:#837f76'
  )
  beside(k)
  planting(k)
}
/** Brick wall with a stone coping between two points, level in each length. */
function kerb(k: Kit, a: Vec2, b: Vec2, thick: number, high: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.max(1, Math.round(l / 3)),
    yaw = yawOf(a, b)
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      [x, z] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
      g = k.ground(x, z)
    k.at(x, 0, z, yaw, () => {
      k.box(0, g + high / 2 - 0.12, 0, l / n, high + 0.16, thick, 'stock:#e6e0d2')
      k.box(0, g + high, 0, l / n, 0.08, thick + 0.07, 'stock:#c4bdb0')
    })
  }
}
/** Iron rail with crossed bars, as before nos. 1 and 2 in 2000 and 2009. */
function rails(k: Kit, l: number, r: number) {
  const n = Math.max(1, Math.round((r - l) / 1.05))
  const at = (i: number, y: number): Point => {
    const [x, z] = spot(l + ((r - l) * i) / n, areaOut)
    return [x, k.ground(x, z) + y, z]
  }
  for (let i = 0; i < n; i++) {
    for (const y of [0.45, 1.2]) k.rod(...at(i, y), ...at(i + 1, y), 0.014, iron, 4)
    k.rod(...at(i, 0.45), ...at(i + 1, 1.2), 0.009, iron, 4)
    k.rod(...at(i, 1.2), ...at(i + 1, 0.45), 0.009, iron, 4)
  }
  for (let i = 0; i <= n; i++) k.rod(...at(i, 0), ...at(i, 1.32), 0.014, iron, 4)
}
/** High wall beside the steps of no. 1, falling towards the pavement. */
function beside(k: Kit) {
  const { s, low, high } = sideWall,
    far = wallOut(0) + wallThick / 2,
    t = wallThick / 2,
    g = k.ground(...spot(s, far))
  const p = (u: number, out: number, y: number): Point => {
    const [x, z] = spot(0, out),
      [e, f] = [spot(1)[0] - spot(0)[0], spot(1)[1] - spot(0)[1]]
    return [x + (s + u) * e, g + y, z + (s + u) * f]
  }
  for (const side of [-1, 1]) {
    const ring: Vec2[] = [
      [0, -0.2],
      [far, -0.2],
      [far, low],
      [0, high],
    ]
    if (side > 0) ring.reverse()
    face(k, ring.map(([o, y]) => p(side * t, o, y)), garden, ring.map(([o, y]): [number, number] => [o, y])) // prettier-ignore
  }
  face(
    k,
    [p(-t, far, -0.2), p(t, far, -0.2), p(t, far, low), p(-t, far, low)],
    garden,
    [[0, -0.2], [wallThick, -0.2], [wallThick, low], [0, low]] // prettier-ignore
  )
  flat(k, [p(-t - 0.03, 0, high + 0.05), p(t + 0.03, 0, high + 0.05), p(t + 0.03, far + 0.03, low + 0.05), p(-t - 0.03, far + 0.03, low + 0.05)], 'stock:#c4bdb0', up) // prettier-ignore
  for (const u of [-1, 1])
    flat(k, [p(u * (t + 0.03), 0, high - 0.03), p(u * (t + 0.03), far + 0.03, low - 0.03), p(u * (t + 0.03), far + 0.03, low + 0.05), p(u * (t + 0.03), 0, high + 0.05)], 'stock:#c4bdb0', spotSide(u)) // prettier-ignore
}
const spotSide = (u: number): Point => {
  const [a, b] = [spot(0), spot(1)]
  return [u * (b[0] - a[0]), 0, u * (b[1] - a[1])]
}

function planting(k: Kit) {
  const box = '#5f8440'
  // Clipped box at the north end and the taller hedges around the garden door.
  for (const [i, tint, high] of [
    [0, box, 1.14],
    [1, '#7f9a48', 1.57],
    [2, '#788660', 1.46],
    [4, '#647443', 1.96],
    [8, '#426040', 1.87],
  ] as const) {
    const [l, r] = beds[i],
      back = (s: number) => wallOut(s) - 0.42
    hedge(k, [spot(l + 0.35, back(l)), spot(r - 0.35, back(r))], high, 0.5, tint)
    if (i === 4 || i === 8) {
      const s = i === 4 ? r - 0.32 : l + 0.32
      hedge(k, [spot(s, 1.46), spot(s, back(s) - 0.21)], high, 0.5, '#43613d')
    }
    if (!i) {
      hedge(k, [spot(l + 0.35, back(l) - 0.3), spot(l + 0.35, 1.75)], high - 0.05, 0.42, tint)
      hedge(k, [spot(l + 0.35, 1.75), spot(r - 0.35, 1.75)], high - 0.08, 0.42, tint)
      for (const s of [l + 2, r - 0.4]) {
        const [x, z] = spot(s, 1.8)
        k.cyl(x, k.ground(x, z) + 1.1, z, 0.06, 0.34, 0.66, 'foliage:' + tint, 9)
      }
    }
  }
  // The taller clipped return beside the third flight, in the 2026 submission.
  const plum = beds[2][0] + 0.57
  hedge(k, [spot(plum, 1.58), spot(plum, wallOut(plum) - 0.51)], 2.48, 0.95, '#5d4144')
  // The top of the hedge at No. 10 steps up around three square piers.
  const [a, b] = beds[5]
  const front = (s: number) => spot(s, wallOut(s) - 0.49)
  hedge(k, [front(a + 0.31), front(b - 0.31)], 1.36, 0.57, '#3d6032')
  for (const s of [a + 0.68, (a + b) / 2, b - 0.68])
    hedge(k, [front(s - 0.5), front(s + 0.5)], 2.2, 0.72, '#324d30')
  const r = rng(1851)
  for (const [s, out, w, h] of [
    [22.6, 2.1, 1, 1.5],
    [25.2, 3.6, 1.3, 1.3],
    [26.4, 2.2, 1.1, 1.7],
    [30.4, 3.7, 1.3, 1.5],
    [33.4, 3.3, 1.5, 1.6],
    [39.6, 3.4, 1.4, 1.7],
    [42.6, 3.2, 1.7, 2],
    [54.8, 3, 1.1, 0.68],
    [56.6, 3.4, 1.3, 0.83],
    [60.4, 3.2, 1.3, 1.6],
    [62.6, 3.2, 1.6, 2.2],
  ]) {
    const [x, z] = spot(s, out)
    bush(k, r, x, z, w, h, laurel, 'foliage:#5d7f45')
  }
  // The dark evergreen before the low part of no. 9, in 2010 and 2020.
  const [x, z] = spot(39.1, 3.1)
  yewClump(k, [[x, z, 5.6, 0.95]])
}

export function newnhamTerrace(k: Kit, site: Feature) {
  const yaw = (h: House) => yawOf(spot(h.from + 0.01), spot(h.to))
  houses.slice(0, 4).forEach((_, i) => uniform(k, site, i))
  fifth(k, site)
  lowWing(k, site)
  sixth(k, site)
  seventh(k, site)
  eighth(k, site)
  riverSide(k, site)
  wingBehind(k, site)
  for (const h of houses) if (h !== wing) slopes(k, h, party(h.from, h), party(h.to, h))

  const south = (h: House, low: number) => gable(k, h, party(h.to, h), 'south', low, clean),
    northern = (h: House, low: number, brick = clean) => gable(k, h, party(h.from, h), 'north', low, brick)
  northern(n1, -0.2, sooty)
  northern(n5, 9.5, brown)
  south(n5, -0.2)
  northern(n6, -0.2)
  northern(n7, 9.5)
  south(n7, 9.5)
  south(n8, -0.2)

  for (const h of houses.slice(0, 4))
    stack(
      k,
      party(h.to, h),
      yaw(h),
      [2.9, 5.9],
      [10.6, h === n4 ? 14.4 : 13.9],
      h === n4 ? brown : sooty,
      7,
      buff
    )
  const five = party(n5.to, n5)
  stack(k, five, yaw(n5), [1.7, 3.6], [11, 14.7], brown, 5, [...red, buff[3]], -0.31)
  const six = party(n7.from, n7),
    last = party(n7.to, n7),
    end = party(n8.to, n8)
  stack(k, six, yaw(n7), [1.9, 3.8], [13.6, 17], worn, 4, buff, 0.31)
  stack(k, six, yaw(n7), [5.6, 7.5], [13.6, 17], clean, 4, buff, 0.31)
  stack(k, last, yaw(n7), [1.7, 3.7], [10, 17.1], clean, 5, red, -0.31)
  stack(k, last, yaw(n7), [5.7, 7.7], [10, 17.1], clean, 5, buff, -0.31)
  stack(k, end, yaw(n8), [1.6, 3.5], [8, 14.3], clean, 4, buff, -0.31)
  stack(k, end, yaw(n8), [6, 7.9], [8, 14.5], clean, 4, [buff[0], red[0], buff[2]], -0.31)

  if (k.scope === 'district') {
    doors.forEach((_, i) => steps(k, i))
    k.absolute(() => gardens(k))
  }
}
