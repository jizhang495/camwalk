import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { chalk, chimney, lead, plainLight, slates, type Section } from './earlStreetParts'
import { houseSash } from './jesusLaneHouses'
import { both, brick, door, gable, wing } from './parkerParts'
import { slope } from './wesleyCourt'

// Parts of the terraces at the south and east of New Square and in Jesus Terrace: the pediment
// over the middle pair, brick rear walls and the many small rooms in the yards.
export const sooty = 'stock:#b1a68c',
  arches = 'stock:#d6c69b',
  clean = 'stock:#d3c5a0',
  dark = '#2c2b29',
  white = 'plaster:#efece2'
export type Vec = [number, number]

/** A rear room: its left and right ends, where it begins and ends behind the front, then its heights. */
export type Room = { l: number; r: number; from: number; to: number; eaves: number; ridge?: number }

/** Rear walls and rooms. Openings that a room covers are left out. */
export function yardSide(
  k: Kit,
  l: number,
  r: number,
  depth: number,
  base: number,
  top: number,
  places: { upper: number[]; lower: number[]; doors: number[] },
  rooms: Room[],
  heights: { upper: Vec; lower: Vec; floor: number },
  tint = sooty
) {
  const holes = [
    ...places.upper.map((u) => opening(r - u, 0.92, ...heights.upper, 0.1)),
    ...places.lower.map((u) => opening(r - u, 0.95, ...heights.lower, 0.1)),
    ...places.doors.map((u) => opening(r - u, 0.88, heights.floor, heights.floor + 2.05, 0.1)),
  ].filter((o) => {
    const u = r - o.x
    return (
      u - o.w / 2 > l + 0.1 &&
      u + o.w / 2 < r - 0.1 &&
      o.head < top - 0.08 &&
      !rooms.some(
        (v) =>
          v.to > depth + 0.3 &&
          u + o.w / 2 > v.l - 0.1 &&
          u - o.w / 2 < v.r + 0.1 &&
          o.sill < (v.ridge ?? v.eaves + 0.25) + 0.08
      )
    )
  })
  brick(k, [r, -depth], [l, -depth], base, top, tint, holes, (o) =>
    o.sill === heights.floor ? door(k, o, 'enamel:#4d564f', { light: 0.32, bars: 1 }) : plainLight(k, o)
  )
}

export function yardRooms(k: Kit, rooms: Room[], base: number, tint = sooty) {
  for (const { l, r, from, to, eaves, ridge } of rooms) {
    const w = r - l,
      n = Math.max(1, Math.round(w / 3.6))
    const holes: Opening[] = Array.from({ length: n }, (_, i) => {
      const x = ((i + 0.5) / n) * w
      return [
        opening(x, 0.92, 0.95, 2.15, 0.1),
        ...(eaves > 4.2 ? [opening(x, 0.86, 3.1, Math.min(4.4, eaves - 0.2), 0.1)] : []),
      ]
    }).flat()
    if (ridge) {
      wing(k, [l, r, -from + 0.03, -to + 0.1], base, [eaves, ridge, eaves], tint, { rear: holes }, slates)
      continue
    }
    const far = -to + 0.05
    brick(k, [r, -from], [r, far], base, eaves, tint)
    brick(k, [r, far], [l, far], base, eaves, tint, holes, (o) => plainLight(k, o))
    brick(k, [l, far], [l, -from], base, eaves, tint)
    const o = 0.07
    slope(
      k,
      'matte:#6b6d70',
      [l - o, eaves + 0.03, far - o],
      [r + o, eaves + 0.03, far - o],
      [r + o, eaves + 0.2, -from],
      [l - o, eaves + 0.2, -from]
    )
    k.box((l + r) / 2, eaves + 0.01, far - o, w + 0.14, 0.12, 0.05, '#4a4a48')
    for (const x of [l - 0.05, r + 0.05])
      k.box(x, eaves + 0.08, (far - from) / 2, 0.05, 0.22, -from - far, '#4a4a48')
  }
}

export type Pediment = {
  /** Middle, half the width at the wall, its lower and upper line and how far the wall face stands out. */
  at: number
  g: number
  line: number
  apex: number
  z: number
  /** The roof behind it: eaves, ridge and the distance back to it, then the rear eaves. */
  eaves: number
  ridge: number
  back: number
  rear: Vec
  /** The cross roof runs through to a gable over the yard, or ends in a hip behind the ridge. */
  through: boolean
  tint: string
}

/** Low gable over the middle pair, with its slates cut into the roof behind. */
export function pediment(
  k: Kit,
  { at: c, g, line, apex, z, eaves, ridge, back, rear, through, tint }: Pediment
) {
  const rise = apex - line,
    o = 0.32
  k.tri([c - g, line, z], [c + g, line, z], [c, apex, z], tint)
  /** Half the width of the cross roof where it has fallen to a height. */
  const wide = (y: number) => (g * (apex - y)) / rise
  const into = (y: number) => -((y - eaves) / (ridge - eaves)) * back
  const up = 0.06
  for (const s of both) {
    const e = g + 0.3,
      y = line - (rise * 0.3) / g
    const p: Point = [c + s * e, y + up, z + o],
      q: Point = [c, apex + up, z + o],
      a: Point = [c + s * wide(ridge), ridge + up, -back],
      t: Point = [c + s * e, y + up, Math.min(0.1, into(y))]
    const end: Point = [c, apex + up, through ? -rear[0] - 0.14 : -back + 0.12]
    if (s < 0) slope(k, slates, t, p, q, end, a)
    else slope(k, slates, p, t, a, end, q)
    if (through) {
      const f: Point = [c + s * wide(rear[1]), rear[1] + up, -rear[0] - 0.14]
      if (s < 0) slope(k, slates, f, a, end)
      else slope(k, slates, a, f, end)
    }
    // Pale raking boards under the slates, which stop at the level cornice.
    const turn = Math.atan2(q[1] - p[1], q[0] - p[0]),
      tilt = s < 0 ? turn : turn - Math.PI
    const board = (short: number, down: number, out: number, high: number, deep: number, finish: string) => {
      const f = short / e,
        [x, v] = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]
      const long = Math.hypot(q[0] - x, q[1] - v)
      k.box((x + q[0]) / 2, (v + q[1]) / 2 - down, out, long, high, deep, finish, 0, 0, tilt)
    }
    board(0.1, 0.07, z + o - 0.05, 0.11, 0.07, '#d9d6cc')
    board(0.4, 0.13, z + o / 2 - 0.02, 0.05, o, '#dedbd1')
    board(0.8, 0.24, z + 0.06, 0.16, 0.12, '#cfcbc0')
  }
  if (!through) {
    const h = wide(ridge)
    slope(k, slates, [c + h, ridge + up, -back], [c - h, ridge + up, -back], [c, apex + up, -back + 0.12])
  } else
    gable(
      k,
      [c + wide(rear[1]), -rear[0]],
      [c - wide(rear[1]), -rear[0]],
      rear[1] - 0.15,
      [
        [0, rear[1]],
        [wide(rear[1]), apex],
        [2 * wide(rear[1]), rear[1]],
      ],
      tint
    )
  const last = through ? -rear[0] - 0.14 : -back + 0.12
  k.rod(c, apex + 0.09, z + o, c, apex + 0.09, last, 0.07, 'slate:#77767a', 6)
  // Lead in the valleys.
  for (const s of both)
    k.rod(c + s * (g + 0.3), line + 0.02, -0.05, c + s * wide(ridge), ridge + up, -back, 0.05, lead, 5)
}

/** Two courses of tiny blocks under a cornice. */
export function dentils(k: Kit, c: number, half: number, y: number, z: number, tint = '#c9c5b8') {
  const n = Math.round((2 * half) / 0.24)
  for (let i = 0; i < n; i++) k.box(c - half + ((i + 0.5) * 2 * half) / n, y, z, 0.1, 0.09, 0.1, tint)
}

/** Board, small brackets in pairs and a black gutter along the eaves. */
export function bracketed(k: Kit, l: number, r: number, y: number, pitch = 0.8) {
  const w = r - l,
    x = (l + r) / 2
  k.box(x, y - 0.1, 0.13, w, 0.05, 0.28, '#b9b3a4')
  k.box(x, y - 0.09, 0.3, w, 0.11, 0.11, dark)
  const n = Math.round(w / pitch)
  for (let i = 0; i < n; i++)
    for (const s of both) k.box(l + ((i + 0.5) * w) / n + s * 0.09, y - 0.17, 0.11, 0.05, 0.1, 0.2, '#a9a392')
}

const pots = ['#a05b45', '#a8604a', '#c2a57f', '#8a4f3f']
/** One stack on a party wall with four to six pots. */
export function partyStack(
  k: Kit,
  x: number,
  back: number,
  low: number,
  top: number,
  seed: number,
  long = 1.35,
  wide = 0.62
) {
  const n = 4 + (seed % 3)
  chimney(
    k,
    x,
    back,
    [wide, long],
    low,
    top,
    Array.from({ length: n }, (_, i) => pots[(i * 3 + seed) % 7 === 2 ? 2 : (i + seed) % 5 === 1 ? 3 : i % 2]),
    seed % 3 === 1 ? 'stock:#c1b394' : sooty,
    0.52
  )
}

/** Sash with no arch, or a blind one painted black behind its bars. */
export function sash(k: Kit, o: Opening, { columns = 3, rows = 2, glass = 'glass:#354153' } = {}) {
  houseSash(k, o, { columns, rows, sill: chalk, glass })
}
/** Roof line of a row from the street to the yard. */
export const section = (eaves: number, ridge: number, back: number, depth: number, rear: number): Section => [
  [0, eaves],
  [back, ridge],
  [depth, rear],
]
