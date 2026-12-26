import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { masonry, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel, wallFooting } from '../foundations'
import { terrain, type Kit } from '../kit'
import { length, nearest, roadWidth, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { fanlight, houseSash, outline, paint, panelledDoor, roundHead } from './jesusLaneHouses'
import { frontFrame } from './parkerPlan'
import { footWidth } from './roadSection'
import { slope } from './wesleyCourt'

// Finishes and details shared by the houses of Parker Street, 1838 to about
// 1850. All tints are estimates from photographs of 2006 to 2021.
export const gault = 'stock:#b6bbba',
  sooty = 'stock:#9da3a5',
  yellow = 'stock:#e4d6ac',
  white = 'paintedStock:#ecebe4',
  cream = 'paintedStock:#e6e5cb',
  mixed = 'stock:#d6d7d2',
  slate = 'slate:#8b8c90',
  lead = 'metal:#8a8d8f',
  iron = 'metal:#272722',
  pipe = 'metal:#2c2b29',
  sill = '#e2dccd',
  dark = '#34332f',
  coping = 'stone:#b3ac9c',
  red = '#a05b45',
  buff = '#cdaa7c'
/** Weathered gault of the garden walls. */
export const garden = 'stock:#b4b5a9'
export const both = [-1, 1]
export type Grade = (x: number, z: number) => number

/** Work from the left end of a mapped front, with x along it and z out from it. */
export function onFront(
  k: Kit,
  site: Feature,
  edge: number,
  draw: (w: number, base: number, grade: Grade) => void
) {
  const p = site.points,
    a = p[edge],
    b = p[(edge + 1) % p.length],
    level = foundationLevel(site),
    at = frontFrame(p, edge),
    street = k.scope === 'district'
  const base = street
    ? Math.min(...p.map((q, i) => wallFooting(q, p[(i + 1) % p.length], level, -0.16)))
    : -0.02
  const grade: Grade = (x, z) => (street ? walkHeight(...at(x, z)) - level : 0)
  k.at(a[0], 0, a[1], yawOf(a, b), () => draw(length(a, b), base, grade))
}

/** Draw on a wall between two points of the same frame, its left end first as seen from outside. */
export function wall(k: Kit, a: Vec2, b: Vec2, draw: (w: number) => void) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => draw(length(a, b)))
}

/** Brickwork with openings. Their positions run from the left end of the wall. */
export function brick(
  k: Kit,
  a: Vec2,
  b: Vec2,
  base: number,
  top: number,
  tint: string,
  holes: Opening[] = [],
  draw?: (o: Opening) => void,
  lining = paint
) {
  wall(k, a, b, (w) => {
    const moved = holes.map((o) => ({ ...o, x: o.x - w / 2 }))
    masonry(k, w, base, top, tint, moved, lining)
    if (draw) for (const o of moved) draw(o)
  })
}

/** Flat brick strip standing out from a wall, with its courses in line with those behind. */
export function strip(k: Kit, x: number, w: number, proud: number, base: number, top: number, tint: string) {
  k.at(x, 0, proud, 0, () => masonry(k, w, base, top, tint))
  for (const s of both) {
    const u = x + (s * w) / 2,
      [a, b]: Vec2[] =
        s > 0
          ? [
              [u, proud],
              [u, 0],
            ]
          : [
              [u, 0],
              [u, proud],
            ]
    wall(k, a, b, (d) => panel(k, 0, (base + top) / 2, 0, d, top - base, tint, 0.86))
  }
}

/** A wall whose top follows [distance from its left end, height]. */
export function gable(
  k: Kit,
  a: Vec2,
  b: Vec2,
  base: number,
  top: [number, number][],
  tint: string,
  cap?: string
) {
  wall(k, a, b, (w) => outline(k, w, base, top, tint, cap))
}

/** Slates from a point or a ridge down to each stretch of the eaves. */
export function fan(k: Kit, apex: Point, rim: Point[], tint = slate) {
  for (let i = 1; i < rim.length; i++) slope(k, tint, rim[i - 1], rim[i], apex)
}

/** Hipped roof with its ridge parallel to the longer side. */
export function hip(k: Kit, [l, r, near, far]: number[], eaves: number, ridge: number, tint = slate) {
  const w = r - l,
    d = near - far,
    half = Math.min(w, d) / 2,
    a: Point = w > d ? [l + half, ridge, far + half] : [l + half, ridge, near - half],
    b: Point = w > d ? [r - half, ridge, far + half] : [l + half, ridge, far + half]
  const [p, q, s, t]: Point[] = [
    [l, eaves, near],
    [r, eaves, near],
    [r, eaves, far],
    [l, eaves, far],
  ]
  if (w > d) {
    slope(k, tint, p, q, b, a)
    slope(k, tint, q, s, b)
    slope(k, tint, s, t, a, b)
    slope(k, tint, t, p, a)
  } else {
    slope(k, tint, p, q, a)
    slope(k, tint, q, s, b, a)
    slope(k, tint, s, t, b)
    slope(k, tint, t, p, a, b)
  }
  return [a, b]
}

type Glazing = Parameters<typeof houseSash>[2]
export const sixes: Glazing = { columns: 3, rows: 2 }
export const pairs: Glazing = { columns: 2, rows: 1 }
export const ones: Glazing = { columns: 1, rows: 1 }

/** Brick vault of radius r between two depths, its courses running inwards. */
export function vault(
  k: Kit,
  x: number,
  spring: number,
  r: number,
  [near, far]: Vec2,
  tint: string,
  [light, dim]: Vec2
) {
  const n = 9,
    at = (i: number, z: number): Point => [
      x + r * Math.cos((i * Math.PI) / n),
      spring + r * Math.sin((i * Math.PI) / n),
      -z,
    ]
  for (let i = 0; i < n; i++) {
    const u = (i * r * Math.PI) / n,
      v = ((i + 1) * r * Math.PI) / n,
      [p, q, s, t] = [at(i, near), at(i + 1, near), at(i + 1, far), at(i, far)]
    k.tri(
      p,
      q,
      s,
      tint,
      [
        [near, u],
        [near, v],
        [far, v],
      ],
      [light, light, dim]
    )
    k.tri(
      p,
      s,
      t,
      tint,
      [
        [near, u],
        [far, v],
        [far, u],
      ],
      [light, dim, dim]
    )
  }
}

/** Jambs of a deep opening, and its round head, with the brick bond turned inwards. */
export function reveal(k: Kit, o: Opening, tint: string, round = true) {
  const { x, w, sill: low, head, depth } = o,
    r = w / 2 - 0.004,
    spring = round ? head - w / 2 : head
  for (const s of both) {
    const u = x + s * r,
      ends: Vec2[] = [
        [u, -depth],
        [u, 0],
      ]
    if (s < 0) ends.reverse()
    wall(k, ends[0], ends[1], (d) => panel(k, 0, (low + spring) / 2, 0, d, spring - low, tint, 0.86, 0.8))
  }
  if (round) vault(k, x, spring, r, [0, depth], tint, [0.86, 0.6])
}

/** The paint of a door in the shadow of its mouldings. */
export const groove = (tint: string) =>
  'enamel:#' +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(tint.slice(tint.indexOf('#') + i).slice(0, 2), 16) * 0.55)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')

/** A square-headed door with a light over it. */
export function door(k: Kit, o: Opening, tint: string, { light = 0.3, bars = 3, frame = paint } = {}) {
  const { x, w, sill: low, head, depth } = o,
    z = -depth,
    leaf = head - light - 0.04
  for (const s of both)
    k.box(x + s * (w / 2 - 0.035), (low + head) / 2, z + 0.04, 0.07, head - low, 0.12, frame)
  k.box(x, head - 0.03, z + 0.04, w - 0.12, 0.06, 0.12, frame)
  k.box(x, leaf + 0.035, z + 0.045, w - 0.12, 0.07, 0.12, frame)
  panel(k, x, head - light / 2, z + 0.02, w - 0.14, light, 'glass:#2c3337', 0.9, 0.6)
  for (let i = 1; i < bars; i++)
    panel(k, x + (i / bars - 0.5) * (w - 0.14), head - light / 2, z + 0.04, 0.025, light, frame)
  panelledDoor(
    k,
    x,
    low + 0.02,
    w - 0.14,
    leaf - low - 0.02,
    z,
    tint,
    [
      [0.06, 0.38],
      [0.48, 0.74],
      [0.79, 0.95],
    ],
    groove(tint)
  )
}

/** Round head, stone imposts, fan and six-panel door in an opening whose top is the crown. */
export function archedDoor(
  k: Kit,
  o: Opening,
  tint: string,
  door: string,
  { ribs = 7, impost = paint, wide = 0.36 } = {}
) {
  const { x, w, sill: low, head, depth } = o,
    a = w / 2,
    spring = head - a
  roundHead(k, x, spring, a, a, depth, tint, tint)
  reveal(k, o, tint)
  fanlight(k, x, spring + 0.02, a - 0.02, a - 0.04, -depth + 0.02, ribs)
  k.box(x, spring - 0.035, -depth + 0.05, w - 0.02, 0.11, 0.14, paint)
  for (const s of both) {
    k.box(x + s * (a - 0.04), (low + spring) / 2, -depth + 0.05, 0.08, spring - low, 0.13, paint)
    k.box(x + s * (a + wide / 2 - 0.05), spring - 0.03, 0.015, wide, 0.13, 0.09, impost)
  }
  panelledDoor(
    k,
    x,
    low + 0.02,
    w - 0.16,
    spring - 0.1 - low,
    -depth,
    door,
    [
      [0.06, 0.38],
      [0.48, 0.74],
      [0.79, 0.95],
    ],
    groove(door)
  )
}

/** Brick stack with two oversailing courses and a row of pots along its longer side. */
export function stack(
  k: Kit,
  [x, z]: Vec2,
  [w, d]: Vec2,
  low: number,
  top: number,
  tint: string,
  row: string[],
  tall = 0.6
) {
  k.box(x, (low + top) / 2, z, w, top - low, d, tint)
  k.box(x, top - 0.27, z, w + 0.09, 0.08, d + 0.09, tint)
  k.box(x, top - 0.06, z, w + 0.13, 0.13, d + 0.13, tint)
  const long = Math.max(w, d)
  row.forEach((colour, i) => {
    const s = ((i + 0.5) / row.length - 0.5) * (long - 0.1),
      h = tall * (i % 3 === 1 ? 1.15 : i % 4 === 2 ? 0.9 : 1),
      [u, v] = d > w ? [x, z + s] : [x + s, z]
    k.cyl(u, top + h / 2, v, 0.105, 0.14, h, colour, 8)
    k.cyl(u, top + h - 0.04, v, 0.135, 0.135, 0.08, colour, 8)
    k.cyl(u, top + h + 0.003, v, 0.09, 0.09, 0.01, '#2d2825', 8)
  })
}

/** Spear-headed railings between two points, with a stouter post every bay. */
export function railings(k: Kit, a: Vec2, b: Vec2, foot: number, high = 1.05, step = 0.125) {
  wall(k, a, b, (w) => {
    for (const y of [0.1, high - 0.17]) k.box(0, foot + y, 0, w, 0.032, 0.036, iron)
    const n = Math.max(1, Math.round(w / step))
    for (let i = 0; i <= n; i++) {
      const x = (i / n - 0.5) * w,
        post = i === 0 || i === n || i % 16 === 0,
        h = high + (post ? 0.06 : 0)
      k.box(x, foot + h / 2, 0, post ? 0.036 : 0.019, h, post ? 0.036 : 0.019, iron)
      k.cyl(x, foot + h + 0.045, 0, 0.002, post ? 0.036 : 0.026, 0.09, iron, 4)
    }
  })
}

/** Stone kerb below the railings. */
export function kerb(k: Kit, a: Vec2, b: Vec2, base: number, top: number, wide = 0.24, tint = coping) {
  wall(k, a, b, (w) => k.box(0, (base + top) / 2, 0, w, top - base, wide, tint))
}

/** Level paving inside a front area. */
export function floor(k: Kit, [l, r, far, near]: number[], y: number, tint = 'pavement:#a9a294') {
  k.tri([l, y, near], [r, y, near], [r, y, far], tint)
  k.tri([l, y, near], [r, y, far], [l, y, far], tint)
}

/** Steps falling from a door at z = back towards the street. */
export function flight(
  k: Kit,
  x: number,
  wide: number,
  back: number,
  top: number,
  foot: number,
  run = 0.25,
  tint = 'stone:#bdb5a5'
) {
  const n = Math.max(1, Math.round((top - foot) / 0.18)),
    rise = (top - foot) / n
  for (let i = 0; i < n; i++) {
    const y = top - i * rise,
      deep = 0.34 + (i ? 0 : 0.12)
    k.box(x, (y + foot - 0.2) / 2, back + i * run + deep / 2 - 0.12, wide, y - foot + 0.2, deep, tint)
  }
  return back + n * run
}

/** Rainwater pipe with brackets, beside a wall that faces +z. */
export function downpipe(k: Kit, x: number, z: number, low: number, high: number, tint = pipe, hopper = false) {
  k.box(x, (low + high) / 2, z + 0.07, 0.085, high - low, 0.085, tint)
  for (let y = low + 0.7; y < high - 0.3; y += 1.8) k.box(x, y, z + 0.05, 0.14, 0.05, 0.1, tint)
  if (hopper) k.box(x, high, z + 0.09, 0.24, 0.24, 0.17, tint)
}

/** Dark gutter over a board and small iron brackets. */
export function eaves(k: Kit, a: Vec2, b: Vec2, y: number, tint = pipe, board = '#cfc8b8', brackets = true) {
  wall(k, a, b, (w) => {
    k.box(0, y - 0.03, 0.08, w + 0.02, 0.05, 0.2, board)
    k.box(0, y + 0.035, 0.2, w + 0.04, 0.09, 0.11, tint)
    const n = brackets ? Math.floor(w / 0.8) : 0
    for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, y - 0.06, 0.12, 0.03, 0.06, 0.16, tint)
  })
}

// The mapped fronts stand further back than the public footway. Lay the same slabs
// between them: level with the raised footway of Clarendon Street, but under the
// paving that parkerStreets.ts lays on Parker Street from its kerb to the walls.
export const raised = 0.045
const under = -0.035
const streets = region.roads.filter((f) => f.id === 'w172879649' || f.id === 'w3986857' || f.id === 'w3986751')
const paving = 'pavement:#cbc5b9'
/** Metres from a point to the back of the footway, straight along a heading. */
function reach(x: number, z: number, [u, v]: Vec2) {
  const clear = (x: number, z: number) =>
    Math.min(
      ...streets.flatMap((f) =>
        f.points
          .slice(1)
          .map((q, i) => Math.sqrt(nearest(x, z, f.points[i], q)) - roadWidth(f) / 2 - footWidth(f))
      )
    )
  let d = 0
  while (d < 5 && clear(x + d * u, z + d * v) > -0.04) d += 0.05
  return d < 5 ? d : 0
}

/** The same slabs around the corner of a house between two streets. */
export function cornerApron(k: Kit, before: Vec2, p: Vec2, after: Vec2, level = under) {
  if (k.scope === 'building') return
  const from = yawOf(before, p),
    turn = Math.atan2(Math.sin(yawOf(p, after) - from), Math.cos(yawOf(p, after) - from)),
    n = 10
  const rim = Array.from({ length: n + 1 }, (_, i): Point => {
    const a = from + (turn * i) / n,
      out: Vec2 = [Math.sin(a), Math.cos(a)],
      d = reach(...p, out)
    return [p[0] + d * out[0], level, p[1] + d * out[1]]
  })
  terrain(k, () => {
    for (let i = 1; i <= n; i++) k.tri([p[0], level, p[1]], rim[i - 1], rim[i], paving)
  })
}

export function apron(k: Kit, a: Vec2, b: Vec2, level = under) {
  if (k.scope === 'building') return
  const yaw = yawOf(a, b),
    out: Vec2 = [Math.sin(yaw), Math.cos(yaw)]
  const n = Math.ceil(length(a, b) / 1.6)
  const row = Array.from({ length: n + 1 }, (_, i) => {
    const x = a[0] + (i / n) * (b[0] - a[0]),
      z = a[1] + (i / n) * (b[1] - a[1])
    return [x, z, reach(x, z, out)]
  })
  terrain(k, () => {
    for (let i = 1; i <= n; i++) {
      const [x, z, d] = row[i - 1],
        [u, v, e] = row[i]
      if (!d && !e) continue
      const p: Point[] = [
        [x, level, z],
        [x + d * out[0], level, z + d * out[1]],
        [u + e * out[0], level, v + e * out[1]],
        [u, level, v],
      ]
      if (d) k.tri(p[0], p[1], p[2], paving)
      if (e) k.tri(p[0], p[2], p[3], paving)
    }
  })
}

/** A lower range at the back: three walls and a gabled, lean-to or flat roof. */
export function wing(
  k: Kit,
  [l, r, near, far]: number[],
  base: number,
  [left, ridge, right]: [number, number | undefined, number],
  tint: string,
  holes: { left?: Opening[]; right?: Opening[]; rear?: Opening[] } = {},
  finish = slate
) {
  const mid = (l + r) / 2
  const light = (o: Opening) =>
    o.sill < 0.4 ? door(k, o, 'enamel:#3a4a44') : houseSash(k, o, { ...pairs, sill })
  if (left > base + 0.3) brick(k, [l, far], [l, near], base, left, tint, holes.left, light)
  if (right > base + 0.3) brick(k, [r, near], [r, far], base, right, tint, holes.right, light)
  brick(k, [r, far], [l, far], base, Math.min(left, right), tint, holes.rear, light)
  // Close the wall above the lower eaves.
  const low = Math.min(left, right)
  gable(
    k,
    [r, far],
    [l, far],
    low,
    ridge === undefined
      ? [
          [0, right],
          [r - l, left],
        ]
      : [
          [0, right],
          [r - mid, ridge],
          [r - l, left],
        ],
    tint
  )
  const o = 0.12,
    back = far - 0.12
  if (ridge === undefined) {
    slope(
      k,
      finish,
      [l - (left < right ? o : 0), left + 0.04, near],
      [l - (left < right ? o : 0), left + 0.04, back],
      [r + (right < left ? o : 0), right + 0.04, back],
      [r + (right < left ? o : 0), right + 0.04, near]
    )
    return
  }
  const drop = (y: number) => y + 0.04 - (ridge - y) * (o / (mid - l))
  slope(
    k,
    finish,
    [l - o, drop(left), near],
    [l - o, drop(left), back],
    [mid, ridge + 0.04, back],
    [mid, ridge + 0.04, near]
  )
  slope(
    k,
    finish,
    [r + o, drop(right), near],
    [r + o, drop(right), back],
    [mid, ridge + 0.04, back],
    [mid, ridge + 0.04, near]
  )
  k.box(mid, ridge + 0.05, (near + back) / 2, 0.2, 0.07, near - back, 'slate:#6f7072')
}
