import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { coat, dim, on, panel, sheet, slope, spandrels, type Coat, type Point } from './defrevilleParts'
import { face } from './homeFinish'
import { apart } from './matthewsCornerPlan'
import { black, both, deep, lead, sash, white, type Opening } from './matthewsCornerParts'

// Brickwork, eaves, canopies and joinery which the entrance blocks, the south-west
// corner and the garden pavilions of St Matthew's Gardens have in common. The
// photographs are listed in matthewsLodges.ts.

export const buff = coat('painted:#cfb38c'),
  rendered = coat('render:#e6e0cf'),
  slates = coat('slate:#6b6a68')
export const trim = '#e2d8b8',
  stone = '#ebe7dc',
  tile = '#5f5850'
const frame = '#f0efea'

/** Walls of one building on the ground of the game. */
export class Shell {
  readonly level: number
  readonly street: boolean
  constructor(
    readonly k: Kit,
    site: Feature,
    /** The walk round the building runs from right to left, seen from outside. */
    readonly turned = false
  ) {
    this.level = foundationLevel(site)
    this.street = k.scope === 'district'
  }
  /** Height of the ground at a place in the plan. */
  ground([x, y]: Vec2) {
    return this.street ? walkHeight(x, -y) - this.level : 0
  }
  foot([a, b]: Vec2, [c, d]: Vec2) {
    return this.street ? wallProfile([a, -b], [c, -d], this.level, -0.12).base : 0
  }
  /** Draw a wall. `at` turns the distance from p into the place seen from outside. */
  wall(p: Vec2, q: Vec2, paint: (w: number, at: (t: number) => number) => void) {
    const [a, b] = this.turned ? [q, p] : [p, q]
    on(this.k, a, b, (w) => paint(w, (t) => (this.turned ? w - t : t)))
  }
  /** A wall with openings cut out of it, darker close to the ground. */
  skin(
    [from, to]: Vec2,
    [base, top]: Vec2,
    holes: Opening[] = [],
    paint: Coat = buff,
    phase = 0,
    soiled = true
  ) {
    const { k } = this
    const ys = [base, ...(soiled ? [Math.min(top, base + 0.7)] : []), top]
      .concat(holes.flatMap((h) => [h.low, h.top]))
      .filter((y) => y >= base && y <= top)
      .sort((a, b) => a - b)
    const light = (y: number) => (soiled ? 0.84 + 0.16 * Math.min(1, (y - base) / 0.7) : 1)
    const sorted = holes.slice().sort((a, b) => a.x - b.x)
    for (let i = 1; i < ys.length; i++) {
      const [low, high] = [ys[i - 1], ys[i]]
      if (high - low < 1e-4) continue
      let left = from
      const pier = (end: number) => {
        if (end - left > 1e-3) panel(k, left, end, low, high, 0, paint, phase, light(low), light(high))
      }
      for (const h of sorted) {
        if (h.low >= high - 1e-4 || h.top <= low + 1e-4) continue
        pier(h.x - h.w / 2)
        left = h.x + h.w / 2
      }
      pier(to)
    }
    const inner = { ...paint, gain: paint.gain * 0.7 }
    for (const { x, w, low, top: head, rise = 0 } of holes) {
      for (const s of both)
        k.at(x + (s * w) / 2, 0, 0, (-s * Math.PI) / 2, () =>
          panel(k, s > 0 ? -deep : 0, s > 0 ? 0 : deep, low, head - rise, 0, inner)
        )
      if (rise) spandrels(k, { x, w, sill: low, head, rise }, paint, deep)
      else k.box(x, head + 0.004, -deep / 2 - 0.003, w, 0.012, deep, dim('#b8a478', 0.8))
    }
  }
}

/** An upright piece of wall with any outline, and openings in it. */
export function sheetOf(k: Kit, outline: Vec2[], holes: Vec2[][], paint: Coat, z = 0, phase = 0) {
  const rings = [outline, ...holes].map((r) => r.map((p) => new Vector2(...p)))
  const all = [outline, ...holes].flat()
  for (const [i, j, l] of ShapeUtils.triangulateShape(rings[0], rings.slice(1))) {
    const [a, b, c] = [all[i], all[j], all[l]]
    const turn = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(turn) < 1e-9) continue
    const order = turn > 0 ? [a, b, c] : [a, c, b]
    face(
      k,
      order.map(([x, y]): Point => [x, y, z]),
      paint,
      order.map(([x, y]): Vec2 => [x + phase, y])
    )
  }
}

/** A level face which looks down. */
export function down(k: Kit, points: Point[], tint: string) {
  const [a, b, c] = points
  const turn = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
  const order = turn > 0 ? points.slice().reverse() : points
  for (let i = 2; i < order.length; i++) k.tri(order[0], order[i - 1], order[i], tint)
}
/** Slates over plan points with their heights. */
export const roofFace = (k: Kit, points: [Vec2, number][], paint = slates) =>
  slope(
    k,
    points.map(([[x, y], h]): Point => [x, h, -y]),
    paint
  )
export const ridge = (k: Kit, [a, b]: Vec2, y: number, [c, d]: Vec2, z: number, r = 0.075, tint = tile) =>
  k.rod(a, y, -b, c, z, -d, r, tint, 6)

export type Eaves = {
  /** Heights of the soffit and of the lower edge of the slates. */
  soffit: number
  edge: number
  /** Height of the pale board under the soffit, and whether brackets stand before it. */
  board?: number
  brackets?: boolean
}
/** Boxed eaves from the wall p-q out to the line e-f, with a black gutter. */
export function eaves(
  b: Shell,
  [p, q]: Vec2[],
  [e, f]: Vec2[],
  { soffit, edge, board = 0.32, brackets = true }: Eaves
) {
  const { k } = b
  down(
    k,
    [p, q, f, e].map(([x, y]): Point => [x, soffit, -y]),
    dim(trim, 0.86)
  )
  b.wall(e, f, (w) => {
    k.box(w / 2, (soffit + edge) / 2 - 0.02, -0.014, w + 0.02, edge - soffit + 0.05, 0.028, trim)
    k.rod(-0.03, edge - 0.03, 0.05, w + 0.03, edge - 0.03, 0.05, 0.058, black, 8)
  })
  b.wall(p, q, (w) => {
    k.box(w / 2, soffit - board / 2, 0.012, w, board, 0.024, trim)
    if (!brackets || w < 0.5) return
    const over = Math.min(0.5, apart(p, e))
    const n = Math.max(1, Math.round(w / 0.6))
    for (let i = 0; i < n; i++) bracket(k, ((i + 0.5) * w) / n, soffit, board - 0.04, over * 0.74)
  })
}
/** A wedge-shaped wooden bracket. */
function bracket(k: Kit, x: number, top: number, high: number, reach: number) {
  const [l, r] = [x - 0.036, x + 0.036],
    [y, z] = [top - high, 0.024]
  const tint = '#d8cda9'
  k.tri([r, y, z], [r, top, z + reach], [r, top, z], tint)
  k.tri([l, y, z], [l, top, z], [l, top, z + reach], tint)
  k.tri([l, y, z], [l, top, z + reach], [r, top, z + reach], tint)
  k.tri([l, y, z], [r, top, z + reach], [r, y, z], tint)
}
/** Black pipe from the gutter down a wall. X is its place, `out` the distance of the gutter. */
export function pipe(k: Kit, x: number, lean: number, top: number, base: number, out: number) {
  const head = top - 0.62
  k.rod(x + lean, top - 0.08, out, x, head, 0.065, 0.038, black, 7)
  k.cyl(x, (head + base) / 2, 0.065, 0.04, 0.04, head - base, black, 8)
  for (let y = head - 0.02; y > base + 0.3; y -= 1.8) k.cyl(x, y, 0.065, 0.052, 0.052, 0.08, black, 8)
}

/** White lintel, a straight slab with its ends in the brickwork. */
export const lintel = (k: Kit, x: number, y: number, w: number) =>
  k.box(x, y + 0.112, 0.012, w, 0.2, 0.066, stone)
export function lintelled(k: Kit, o: Opening) {
  sash(k, o, 2)
  lintel(k, o.x, o.top, o.w + 0.34)
}
/** Pair of white glazed doors. */
export function pair(k: Kit, { x, w, low, top }: Opening) {
  const y = (low + top) / 2,
    h = top - low,
    leaf = (w - 0.12) / 2
  for (const s of both) k.box(x + s * (w / 2 - 0.03), y, -deep + 0.04, 0.06, h, 0.09, frame)
  k.box(x, top - 0.03, -deep + 0.04, w - 0.12, 0.06, 0.09, frame)
  for (const s of both) {
    const u = x + (s * leaf) / 2
    for (const t of both) k.box(u + t * (leaf / 2 - 0.05), y - 0.03, -deep + 0.03, 0.1, h - 0.06, 0.055, frame)
    k.box(u, low + 0.11, -deep + 0.028, leaf - 0.2, 0.22, 0.05, frame)
    k.box(u, top - 0.12, -deep + 0.028, leaf - 0.2, 0.12, 0.05, frame)
    sheet(k, u - leaf / 2 + 0.09, u + leaf / 2 - 0.09, low + 0.2, top - 0.17, -deep + 0.012, 'glass:#4a5662')
  }
  k.box(x - 0.05, low + 1.02, -deep + 0.075, 0.025, 0.14, 0.03, '#b9b6ae')
  k.box(x, low - 0.035, 0.02, w + 0.1, 0.07, 0.2, stone)
}

/** A strip of iron trellis: two bars with a chain of rings between them. */
function trellis(k: Kit, x: number, z: number, yaw: number, foot: number, top: number) {
  k.at(x, 0, z, yaw, () => {
    for (const s of both) k.box(s * 0.13, (foot + top) / 2, 0, 0.026, top - foot, 0.026, black)
    const n = Math.round((top - foot - 0.08) / 0.215),
      high = (top - foot - 0.08) / n
    const [a, c] = [0.115, high / 2]
    for (let i = 0; i < n; i++) {
      const y = foot + 0.05 + (i + 0.5) * high
      for (let j = 0; j < 6; j++) {
        const [s, t] = [(j * Math.PI) / 3, ((j + 1) * Math.PI) / 3]
        const [u, v, w, h] = [a * Math.cos(s), c * Math.sin(s), a * Math.cos(t), c * Math.sin(t)]
        k.box(
          (u + w) / 2,
          y + (v + h) / 2,
          0,
          Math.hypot(w - u, h - v) + 0.008,
          0.014,
          0.014,
          black,
          0,
          0,
          Math.atan2(h - v, w - u)
        )
      }
    }
  })
}
/** Hollow curve of the lead: the part of the reach which is left, and the height over the edge. */
const curve: Vec2[] = [
  [1, 0],
  [0.79, 0.07],
  [0.58, 0.17],
  [0.38, 0.31],
  [0.21, 0.49],
  [0.09, 0.65],
  [0, 0.76],
]
/**
 * Lead canopy on trellis posts between two places along a wall. `head` is its lower
 * edge, `reach` the distance of the edge and `post` that of the trellis from the wall.
 */
export function verandah(
  k: Kit,
  { from, to, head, reach, post }: { from: number; to: number; head: number; reach: number; post: number },
  foot: (x: number, z: number) => number
) {
  const metal = coat('zinc:#8d979b'),
    run = 1.12
  const at = (s: -1 | 1, [f, h]: Vec2, front: boolean): Point => [
    s < 0 ? from + (1 - f) * run : to - (1 - f) * run,
    head + 0.07 + h,
    front ? 0.02 + (reach - 0.02) * f : 0.012,
  ]
  const tone = [0.84, 0.9, 0.97, 1, 0.94, 0.88]
  for (let i = 1; i < curve.length; i++) {
    const [p, q] = [curve[i - 1], curve[i]]
    const paint = { ...metal, gain: metal.gain * tone[i - 1] }
    const quads: Point[][] = [
      [at(-1, p, true), at(1, p, true), at(1, q, true), at(-1, q, true)],
      [at(-1, p, false), at(-1, p, true), at(-1, q, true), at(-1, q, false)],
      [at(1, p, true), at(1, p, false), at(1, q, false), at(1, q, true)],
    ]
    for (const quad of quads)
      face(
        k,
        quad,
        paint,
        quad.map(([u, v, z]): Vec2 => [u + z, v])
      )
    // Welts across the lead, closer together at the top.
    for (const t of [0.02, 0.27, 0.5, 0.73, 0.98]) {
      const [a, b] = [p, q].map((m): Point => {
        const [l, r] = [at(-1, m, true), at(1, m, true)]
        return [l[0] + (r[0] - l[0]) * t, l[1] + 0.006, l[2] + 0.004]
      })
      k.rod(...a, ...b, 0.016, dim('#8d979b', 0.86), 5)
    }
  }
  // Lead dressed up the wall beside it, in a step for every course of brick.
  for (let h = 0; h < 0.76; h += 0.075) {
    const y = Math.min(h + 0.06, 0.76),
      i = curve.findIndex((c) => c[1] >= y),
      [p, q] = [curve[i - 1], curve[i]]
    const f = p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1])
    const side = (1 - f) * run
    for (const u of [from + side - 0.03, to - side + 0.03])
      k.box(u, head + 0.07 + h + 0.0375, 0.008, 0.16, 0.075, 0.014, '#7b868b')
  }
  const wide = to - from,
    x = (from + to) / 2
  k.box(x, head + 0.86, 0.01, wide - 2 * run + 0.2, 0.09, 0.02, '#7b868b')
  // Edge of the roof, its underside and the iron beam.
  k.box(x, head + 0.045, reach - 0.012, wide + 0.03, 0.06, 0.03, lead)
  for (const u of [from, to]) k.box(u, head + 0.045, reach / 2, 0.03, 0.06, reach, lead)
  down(
    k,
    [
      [from, head + 0.03, 0],
      [to, head + 0.03, 0],
      [to, head + 0.03, reach],
      [from, head + 0.03, reach],
    ],
    '#a3a294'
  )
  k.box(x, head, post, wide - 0.1, 0.045, 0.045, black)
  k.box(x, head - 0.17, post, wide - 0.1, 0.02, 0.02, black)
  const n = Math.round((wide - 0.2) / 0.19)
  for (let i = 0; i < n; i++)
    k.box(
      from + 0.1 + ((i + 0.5) * (wide - 0.2)) / n,
      head - 0.09,
      post,
      0.21,
      0.013,
      0.013,
      black,
      0,
      0,
      i % 2 ? 0.72 : -0.72
    )
  for (const s of both) {
    const u = s < 0 ? from + 0.06 : to - 0.06
    k.box(u, head, post / 2, 0.045, 0.045, post, black)
    trellis(k, u - s * 0.15, post, 0, foot(u, post), head)
    if (post > 0.6) trellis(k, u, post - 0.16, Math.PI / 2, foot(u, post), head)
  }
  trellis(k, x, post, 0, foot(x, post), head)
}
/** Round white lamp on a black back. */
export function globe(k: Kit, x: number, y: number) {
  k.cyl(x, y, 0.03, 0.09, 0.09, 0.05, black, 10)
  k.ball(x, y, 0.12, 0.13, 0.13, 0.12, '#efece2')
}

/** Black louvres in a frame. Y runs from the foot to the head of the opening. */
export function louvres(k: Kit, x: number, w: number, low: number, top: number, z = -0.05) {
  sheet(k, x - w / 2, x + w / 2, low, top, z - 0.035, '#15171a')
  for (const s of both)
    k.box(x + s * (w / 2 - 0.025), (low + top) / 2, z + 0.02, 0.05, top - low, 0.08, '#24272b')
  for (const y of [low + 0.025, top - 0.025]) k.box(x, y, z + 0.02, w - 0.1, 0.05, 0.08, '#24272b')
  const n = Math.round((top - low - 0.1) / 0.105)
  for (let i = 0; i < n; i++)
    k.box(x, low + 0.05 + ((i + 0.5) * (top - low - 0.1)) / n, z, w - 0.1, 0.085, 0.012, '#30343a', 0.6)
}
export { black, both, deep, lead, white, coat, dim, panel, sheet, on, type Coat, type Opening, type Point }
