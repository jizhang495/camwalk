import type { Feature, Vec2 } from '../../geo'
import { panel, sheet, type Point } from '../blocks/botolphMasonry'
import { terrain, type Kit } from '../kit'
import { coat, face, panel as brickPanel } from './homeFinish'
import { gardenRail, nameBoard, portHead, ports } from './janesCourtPlan'
import { both, onFront, wall } from './parkerParts'

// Janes Court, flats and houses finished in 2013 between Seymour Street and Brookfields.
// https://www.geograph.org.uk/photo/3383002 (26 March 2013), rear and side of the first tower finished
// https://www.geograph.org.uk/photo/3835545 (3 February 2014), south flats from Brookfields
// https://www.geograph.org.uk/photo/3835551 (3 February 2014), north flats and No. 2 from the west
// https://www.geograph.org.uk/photo/4803294 (24 January 2016), along the court from the north
// https://www.geograph.org.uk/photo/6066873 (22 February 2019), south flats from the north-east
// https://www.geograph.org.uk/photo/6066877 (22 February 2019), south entrance, No. 14 and the arm to 27
// Openings were measured in these photographs with the eaves and ridges of the 1 m height survey
// flown on 11 December 2019. Walls that face the inner lawn and the back gardens are estimates.
const buff = coat('gault:#c5a373'),
  soldier = coat('gault:#b8945f'),
  reveal = '#96794e',
  sheetZinc = 'zinc:#6f757a',
  slates = 'slate:#74797e',
  edge = 'metal:#3e4245',
  box = '#62686c',
  boxDark = '#4b5054',
  joint = 'metal:#3f4447',
  frame = 'enamel:#33383c',
  plank = 'enamel:#475158',
  groove = 'enamel:#2f373c',
  steel = 'metal:#a9adae',
  cedar = '#a96f4b',
  red = '#6f4234',
  rail = 'metal:#24272a'
/** First-floor level, where a thin shadow line runs round every building over one soldier course. */
const line = 2.72
const upper = 2.75

type Kind = 'tall' | 'pair' | 'small' | 'glazed' | 'plank' | 'gate' | 'port'
type Hole = { x: number; w: number; sill: number; head: number; depth: number; kind: Kind }
type Side = 'front' | 'rear' | 'left' | 'right'
export const hole = (kind: Kind, x: number, w: number, sill: number, head: number, depth = 0.13): Hole => ({
  x,
  w,
  sill,
  head,
  depth,
  kind,
})
/** One bay of windows, a tall one on each upper floor over a shorter one at the ground. */
export const bay = (x: number, floors: number, w = 1.05, kind: Kind = 'tall', ground = true) => [
  ...(ground ? [hole(kind === 'pair' ? 'pair' : 'small', x, w, 1.06, 2.42)] : []),
  ...Array.from({ length: floors - 1 }, (_, i) => hole(kind, x, w, 3.16 + i * upper, 5.18 + i * upper)),
]

/** Grey frame round the windows of two floors, standing out from the wall. */
type Box = {
  side: Side
  x: number
  w: number
  low: number
  top: number
  style: 'rails' | 'cedar left' | 'cedar right' | 'slot' | 'stair' | 'one'
}
/** A rectangle under two slopes. `along` keeps the ridge parallel to the front, `deep` runs it back. */
type Block = {
  box: [l: number, r: number, near: number, far: number]
  run?: 'along' | 'deep'
  /** Eaves at the front and the rear, or at the left and the right of a deep ridge. */
  eaves: [number, number]
  ridge: number
  at?: number
  cover?: string
  /** Walls that other parts or neighbours hide. */
  skip?: Side[]
  holes?: Partial<Record<Side, Hole[]>>
  boxes?: Box[]
  /** Downpipes by side and distance from its left end. */
  pipes?: [Side, number][]
  /** Extends the ridge into the roof of a neighbour at the left end. */
  valley?: number
  /** Metres which the sides move to the right for each metre towards the front, on a skewed plan. */
  lean?: number
  roof?: false
}

/** Brickwork of one wall from its left end, with openings cut out so that the courses run through. */
function masonry(k: Kit, w: number, base: number, top: number, holes: Hole[]) {
  // The splashed foot of the wall is darker and fades out below the sills.
  const light = (y: number) => 0.72 + 0.28 * Math.min(1, (y - base) / 0.6)
  const levels = [...new Set([base, base + 0.6, top, ...holes.flatMap((o) => [o.sill, o.head])])]
    .filter((y) => y >= base && y <= top)
    .sort((a, b) => a - b)
  const sorted = [...holes].sort((a, b) => a.x - b.x)
  for (let i = 1; i < levels.length; i++) {
    const [lo, hi] = [levels[i - 1], levels[i]]
    let left = -w / 2
    const pier = (right: number) => {
      if (right > left + 0.001) brickPanel(k, left, right, lo, hi, 0, buff, 0, light(lo), light(hi))
    }
    for (const o of sorted) {
      if (o.sill >= hi || o.head <= lo) continue
      pier(o.x - o.w / 2)
      left = o.x + o.w / 2
    }
    pier(w / 2)
  }
  for (const { x, w, sill: a, head: b, depth } of holes) {
    const [l, r, z] = [x - w / 2, x + w / 2, -depth]
    sheet(k, [l, b, 0], [l, a, 0], [l, a, z], [l, b, z], reveal, 1, 0.54)
    sheet(k, [r, a, 0], [r, b, 0], [r, b, z], [r, a, z], reveal, 1, 0.54)
    sheet(k, [l, a, 0], [r, a, 0], [r, a, z], [l, a, z], reveal, 1, 0.65)
    sheet(k, [r, b, 0], [l, b, 0], [l, b, z], [r, b, z], reveal, 0.78, 0.4)
  }
}

/** Brick gable whose top follows [distance from its left end, height]. */
function gable(k: Kit, a: Vec2, b: Vec2, base: number, top: [number, number][]) {
  wall(k, a, b, (w) => {
    for (let i = 1; i < top.length; i++) {
      const [x, h] = top[i - 1],
        [u, v] = top[i],
        [l, r] = [x - w / 2, u - w / 2]
      const ring: Point[] = [
        [l, base, 0],
        [r, base, 0],
        [r, v, 0],
        [l, h, 0],
      ]
      if (u - x > 0.001)
        face(
          k,
          ring,
          buff,
          ring.map(([x, y]) => [x, y])
        )
    }
  })
}

/** One plane of a roof or a floor from its eaves, with the courses along them. */
function slope(k: Kit, finish: string, ...points: Point[]) {
  const [[x, y, z], [u, , v]] = points,
    w = Math.hypot(u - x, v - z),
    [dx, dz] = [(u - x) / w, (v - z) / w]
  const coords = points.map(([a, b, c]): [number, number] => {
    const s = (a - x) * dx + (c - z) * dz
    return [s, Math.hypot(a - x - s * dx, b - y, c - z - s * dz)]
  })
  const known = /^(slate|zinc):/.test(finish)
  const paint = known ? coat(finish) : { tint: finish, gain: 1, scale: 1 }
  const [p, , q] = points,
    [m] = points.slice(1)
  // Wind the plane so that it faces up.
  if ((m[2] - p[2]) * (q[0] - p[0]) - (m[0] - p[0]) * (q[2] - p[2]) < 0)
    return face(k, [...points].reverse(), paint, [...coords].reverse())
  face(k, points, paint, coords)
}

const glasses = ['glass:#39444c', 'glass:#55626a', 'glass:#808d92']
/** Window or door in an opening of the brickwork, or on the face behind a grey frame. */
function fill(k: Kit, o: Hole) {
  const { x, w, sill, head, depth, kind } = o,
    h = head - sill,
    y = (sill + head) / 2,
    z = 0.02 - depth
  if (kind === 'port') return
  if (kind === 'plank' || kind === 'gate') {
    k.box(x, y, z, w, h, 0.05, plank)
    const n = Math.round(w / 0.16)
    for (let i = 1; i < n; i++) k.box(x + (i / n - 0.5) * w, y, z + 0.027, 0.014, h - 0.08, 0.008, groove)
    for (const s of both) k.box(x + s * (w / 2 - 0.034), y, z + 0.02, 0.06, h - 0.008, 0.07, frame)
    k.box(x, head - 0.03, z + 0.02, w - 0.12, 0.06, 0.07, frame)
    if (kind === 'gate') k.box(x, y, z + 0.03, 0.02, h - 0.06, 0.012, groove)
    k.box(x + w * 0.18, sill + 1.12, z + 0.075, 0.03, 0.42, 0.04, steel)
    return
  }
  const tint = glasses[Math.abs(Math.round(x * 7.3 + sill * 3.1 + w * 11)) % 3]
  panel(k, x, y, z, w, h, tint, 1, 0.78)
  for (const s of both) k.box(x + s * (w / 2 - 0.039), y, z + 0.03, 0.07, h - 0.008, 0.07, frame)
  for (const v of [sill + 0.039, head - 0.039]) k.box(x, v, z + 0.03, w - 0.14, 0.07, 0.07, frame)
  if (kind === 'tall') k.box(x, sill + h * 0.34, z + 0.028, w - 0.14, 0.075, 0.06, frame)
  if (kind === 'pair') {
    k.box(x + w * 0.15, y, z + 0.028, 0.1, h - 0.14, 0.066, frame)
    if (h > 1.6) k.box(x - w * 0.19, sill + h * 0.34, z + 0.026, w * 0.58, 0.075, 0.06, frame)
  }
  if (kind === 'glazed') {
    k.box(x, y, z + 0.028, 0.13, h - 0.14, 0.066, frame)
    if (sill < 0.3) k.box(x, sill + 0.14, z + 0.026, w - 0.14, 0.16, 0.06, frame)
    k.box(x - 0.11, sill + 1.02, z + 0.07, 0.022, 0.13, 0.03, steel)
  }
  if (sill > 0.3) k.box(x, sill - 0.012, 0.035 - depth / 2, w + 0.06, 0.028, depth + 0.07, frame)
}

/** Steel rails before the full-height windows of a grey frame. */
function rails(k: Kit, x: number, w: number, foot: number, z: number, high = 1.08) {
  for (const y of [foot + 0.07, foot + high - 0.13, foot + high]) k.box(x, y, z, w, 0.035, 0.035, rail)
  const n = Math.round(w / 0.115)
  for (let i = 1; i < n; i++)
    k.box(x + (i / n - 0.5) * w, foot + high / 2 - 0.03, z, 0.014, high - 0.2, 0.014, rail)
  for (const t of [-0.5, 0, 0.5]) k.box(x + t * (w - 0.05), foot + high / 2, z + 0.003, 0.05, high, 0.02, rail)
}

function greyBox(k: Kit, w: number, b: Box) {
  const { low, top, style } = b,
    out = style === 'one' ? 0.2 : 0.4,
    rim = style === 'one' ? 0.1 : 0.24,
    y = (low + top) / 2,
    h = top - low,
    inner = b.w - 2 * rim
  k.at(b.x - w / 2, 0, 0, 0, () => {
    for (const s of both) k.box(s * (b.w - rim) * 0.5, y, out / 2, rim, h, out, box)
    k.box(0, top - rim / 2, out / 2, inner, rim, out, box)
    k.box(0, low + rim / 2, out / 2, inner, rim, out, box)
    // Folded cap over the frame.
    k.box(0, top + 0.012, out / 2 - 0.01, b.w + 0.05, 0.024, out + 0.05, joint)
    const lo = low + rim,
      hi = top - rim
    panel(k, 0, (lo + hi) / 2, 0.075, inner, hi - lo, boxDark, 1, 0.72)
    if (h > 3)
      for (const t of [1 / 3, 2 / 3])
        for (const s of both) k.box((s * b.w) / 2, low + h * t, out / 2, 0.008, 0.012, out - 0.02, joint)
    const pane = (kind: Kind, x: number, wide: number, sill: number, head: number) =>
      k.at(0, 0, 0.085, 0, () => fill(k, hole(kind, x, wide, sill, head, 0)))
    if (style === 'one') return pane('pair', 0, inner - 0.06, lo + 0.03, hi - 0.03)
    if (style === 'slot') {
      // One high pane from floor to floor in the deep frame.
      pane('tall', -inner * 0.12, inner * 0.7, lo + 0.04, lo + (hi - lo) * 0.47)
      pane('tall', -inner * 0.12, inner * 0.7, lo + (hi - lo) * 0.53, hi - 0.04)
      return
    }
    if (style === 'stair') {
      pane('tall', -inner * 0.24, inner * 0.46, lo + 0.28, hi - 0.34)
      k.box(inner * 0.27, (lo + hi) / 2, 0.075, 0.014, hi - lo, 0.02, joint)
      return
    }
    if (style === 'rails') {
      // A band at the second floor, with the head panels of the photographs over each window.
      const mid = low + 2.62
      k.box(0, mid + rim / 2 - 0.02, out / 2, inner, rim, out, box)
      for (const sill of [lo + 0.02, mid + rim]) {
        pane('glazed', 0, inner - 0.03, sill, sill + 2)
        rails(k, 0, inner - 0.02, sill - 0.02, out - 0.07)
      }
      return
    }
    // Cedar on one side of two windows, with a grey panel between them.
    const s = style === 'cedar left' ? -1 : 1,
      strip = inner * 0.32,
      wide = inner - strip - 0.03,
      x = (-s * (inner - wide)) / 2
    k.box((s * (inner - strip)) / 2, (lo + hi) / 2, 0.1, strip, hi - lo, 0.05, cedar)
    for (const t of [-0.17, 0.17])
      k.box(
        (s * (inner - strip)) / 2 + t * strip * 2 * 0.98,
        (lo + hi) / 2,
        0.126,
        0.01,
        hi - lo,
        0.006,
        '#6d4630'
      )
    pane('tall', x, wide, lo + 0.03, lo + 2.12)
    pane('tall', x, wide, hi - 2.12, hi - 0.03)
  })
}

/** Standing seams or slates on one slope, with the eaves first, a gutter and dark verges. */
function cover(
  k: Kit,
  tint: string,
  [a, b, c, d]: Point[],
  ends = [true, true],
  frames: [number, number][] = []
) {
  slope(k, tint, a, b, c, d)
  const mix = (p: Point, q: Point, t: number): Point => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t,
    p[2] + (q[2] - p[2]) * t,
  ]
  if (tint.startsWith('zinc')) {
    const n = Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.6)
    for (let i = 1; i < n; i++) {
      const p = mix(a, b, i / n),
        q = mix(d, c, i / n)
      k.rod(p[0], p[1] + 0.012, p[2], q[0], q[1] + 0.012, q[2], 0.017, '#5f6569', 4)
    }
  }
  for (const [p, q, on] of [
    [a, d, ends[0]],
    [b, c, ends[1]],
  ] as const)
    if (on) k.rod(p[0], p[1] - 0.02, p[2], q[0], q[1] - 0.02, q[2], 0.075, edge, 4)
  // Grey frames that rise above the eaves cut the gutter.
  const w = Math.hypot(b[0] - a[0], b[2] - a[2])
  let from = 0
  for (const [l, r] of [...frames, [w, w]]) {
    const [p, q] = [mix(a, b, from / w), mix(a, b, l / w)]
    k.rod(p[0], p[1] - 0.05, p[2], q[0], q[1] - 0.05, q[2], 0.08, edge, 6)
    from = r
  }
}

/** Blue panels on part of a slope, given as fractions along the eaves and up the slope. */
export function solar(
  k: Kit,
  [a, b, c, d]: Point[],
  [u, U, v, V]: [number, number, number, number],
  columns: number,
  rows: number
) {
  const lift = 0.1
  const at = (s: number, t: number): Point => {
    const p = [0, 1, 2].map((i) => (1 - t) * ((1 - s) * a[i] + s * b[i]) + t * ((1 - s) * d[i] + s * c[i]))
    return [p[0], p[1] + lift, p[2]]
  }
  slope(k, 'glass:#26344c', at(u, v), at(U, v), at(U, V), at(u, V))
  const bar = (p: Point, q: Point, r: number) => k.rod(...p, ...q, r, 'metal:#b4b9bd', 4)
  for (let i = 0; i <= columns; i++) {
    const s = u + ((U - u) * i) / columns
    bar(at(s, v), at(s, V), 0.018)
  }
  for (let i = 0; i <= rows; i++) {
    const t = v + ((V - v) * i) / rows
    bar(at(u, t), at(U, t), 0.018)
  }
}
/** Dark flue through a slope. */
export const flue = (k: Kit, x: number, y: number, z: number) => {
  k.cyl(x, y + 0.1, z, 0.06, 0.06, 0.8, edge, 8)
  k.cyl(x, y + 0.53, z, 0.095, 0.095, 0.1, edge, 8)
}

/** Shadow line and soldier course across a wall, left out where an opening or a frame crosses them. */
function course(k: Kit, w: number, free: [number, number][]) {
  let from = -w / 2
  const put = (to: number) => {
    if (to - from > 0.05) {
      const [l, r] = [from, to],
        [lo, hi] = [line - 0.235, line - 0.018],
        z = 0.004
      const p: Point[] = [
        [l, lo, z],
        [r, lo, z],
        [r, hi, z],
        [l, hi, z],
      ]
      face(
        k,
        p,
        soldier,
        p.map(([x, y]) => [y, x])
      )
      panel(k, (l + r) / 2, line - 0.006, 0.006, r - l, 0.02, '#6d5636')
    }
  }
  for (const [l, r] of free.sort((p, q) => p[0] - q[0])) {
    put(l - w / 2)
    from = Math.max(from, r - w / 2)
  }
  put(w / 2)
}

export function block(k: Kit, base: number, b: Block) {
  const {
    box: [l, r, near, far],
    run = 'along',
    eaves: [e, f],
    ridge,
    at = 0.5,
    cover: tint = sheetZinc,
    skip = [],
    holes = {},
    boxes = [],
    pipes = [],
    valley = 0,
    lean = 0,
  } = b
  const corner = (x: number, z: number): Vec2 => [x + lean * z, z]
  const low = Math.min(e, f),
    along = run === 'along'
  const ends: Record<Side, [Vec2, Vec2]> = {
    front: [corner(l, near), corner(r, near)],
    rear: [corner(r, far), corner(l, far)],
    left: [corner(l, far), corner(l, near)],
    right: [corner(r, near), corner(r, far)],
  }
  const tops: Record<Side, number> = along
    ? { front: e, rear: f, left: low, right: low }
    : { front: low, rear: low, left: e, right: f }
  for (const side of ['front', 'rear', 'left', 'right'] as const) {
    if (skip.includes(side)) continue
    const [p, q] = ends[side],
      own = boxes.filter((g) => g.side === side)
    wall(k, p, q, (w) => {
      const moved = (holes[side] ?? []).map((o) => ({ ...o, x: o.x - w / 2 }))
      masonry(k, w, base, tops[side], moved)
      for (const o of moved) fill(k, o)
      for (const g of own) greyBox(k, w, g)
      if (tops[side] > line + 0.3)
        course(k, w, [
          ...(holes[side] ?? [])
            .filter((o) => o.sill < line && o.head > line - 0.24)
            .map((o): [number, number] => [o.x - o.w / 2, o.x + o.w / 2]),
        ])
      for (const [s, x] of pipes)
        if (s === side) {
          k.box(x - w / 2, (tops[side] + base) / 2, 0.065, 0.085, tops[side] - base - 0.1, 0.085, edge)
          for (const y of [1.2, 3.4, 5.6]) if (y < tops[side]) k.box(x - w / 2, y, 0.04, 0.13, 0.05, 0.08, edge)
        }
    })
  }
  const span = along ? near - far : r - l,
    m = span * at
  const profile: [number, number][] = [
    [0, e],
    [m, ridge],
    [span, f],
  ]
  const back = profile.map(([x, y]): [number, number] => [span - x, y]).reverse()
  const [first, last] = along ? (['right', 'left'] as const) : (['front', 'rear'] as const)
  if (!skip.includes(first)) gable(k, ...ends[first], low, profile)
  if (!skip.includes(last)) gable(k, ...ends[last], low, back)
  if (b.roof === false) return
  const o = 0.05,
    y = 0.03
  const slopes: Point[][] = along
    ? [
        [
          [l - o, e, near + o],
          [r + o, e, near + o],
          [r + o, ridge + y, near - m],
          [l - o - valley, ridge + y, near - m],
        ],
        [
          [l - o, f, far - o],
          [r + o, f, far - o],
          [r + o, ridge + y, near - m],
          [l - o - valley, ridge + y, near - m],
        ],
      ]
    : [
        [
          [l - o, e, near + o],
          [l - o, e, far - o],
          [l + m, ridge + y, far - o],
          [l + m, ridge + y, near + o],
        ],
        [
          [r + o, f, near + o],
          [r + o, f, far - o],
          [l + m, ridge + y, far - o],
          [l + m, ridge + y, near + o],
        ],
      ]
  if (lean) for (const plane of slopes) for (const p of plane) p[0] += lean * p[2]
  const open = along ? [!skip.includes('left'), !skip.includes('right')] : [true, true]
  const high = boxes.filter((g) => g.side === 'front' && along && g.top > e - 0.1)
  slopes.forEach((plane, i) =>
    cover(k, tint, plane, open, i ? [] : high.map((g) => [g.x - g.w / 2 + o, g.x + g.w / 2 + o]))
  )
  // The frames run back into the slope behind them.
  if (along)
    for (const { x, w, top } of high.filter((g) => g.top > e + 0.15)) {
      const back = ((top - e) * m) / (ridge - e)
      k.box(l + x, (e + top) / 2 - 0.1, near - back / 2 + 0.02, w - 0.02, top - e + 0.17, back + 0.1, box)
    }
  const [, , c, d] = slopes[0]
  k.rod(c[0], c[1] + 0.01, c[2], d[0], d[1] + 0.01, d[2], 0.06, edge, 6)
  return slopes
}

/** Flat storey with a roof terrace behind its parapet. Its walls are named as those of a block. */
export function terrace(
  k: Kit,
  base: number,
  [l, r, near, far]: [number, number, number, number],
  top: number,
  walls: Partial<Record<Side, Hole[]>>,
  deck = 3.05
) {
  const ends: Record<Side, [Vec2, Vec2]> = {
    front: [
      [l, near],
      [r, near],
    ],
    rear: [
      [r, far],
      [l, far],
    ],
    left: [
      [l, far],
      [l, near],
    ],
    right: [
      [r, near],
      [r, far],
    ],
  }
  for (const [side, holes] of Object.entries(walls) as [Side, Hole[]][])
    wall(k, ...ends[side], (w) => {
      const moved = holes.map((o) => ({ ...o, x: o.x - w / 2 }))
      masonry(k, w, base, top, moved)
      for (const o of moved) fill(k, o)
      course(
        k,
        w,
        holes.filter((o) => o.head > line - 0.24).map((o) => [o.x - o.w / 2, o.x + o.w / 2])
      )
      k.box(0, top + 0.02, -0.12, w, 0.05, 0.3, edge)
      brickPanel(k, -w / 2, w / 2, deck, top, -0.24, buff, 0, 0.8)
    })
  slope(k, 'pavers:#a39e93', [l, deck, near], [r, deck, near], [r, deck, far], [l, deck, far])
}

/** Red-brown rafters on slim posts over a roof terrace. They run from the first depth to the second. */
export function pergola(k: Kit, l: number, r: number, near: number, far: number, deck: number, y = 4.98) {
  for (const z of [near - 0.35, far + 0.35]) {
    k.box((l + r) / 2, y - 0.17, z, r - l, 0.14, 0.09, red)
    for (const x of [l + 0.12, r - 0.12]) k.box(x, (deck + y - 0.24) / 2, z, 0.1, y - 0.24 - deck, 0.1, red)
  }
  const n = Math.max(2, Math.round((r - l) / 0.45))
  for (let i = 0; i <= n; i++) {
    const x = l + 0.05 + ((r - l - 0.1) * i) / n
    k.box(x, y, (near + far) / 2, 0.06, 0.2, near - far, red)
  }
}

/** Paved floor, brick walls and boarded ceiling of an open car port. */
function carPorts(k: Kit, site: Feature, base: number) {
  const { deep, spans } = ports[site.id]
  const from = 0.13
  for (const [l, r] of spans) {
    const x = (l + r) / 2
    const inside = (a: Vec2, b: Vec2, light: number) =>
      wall(k, a, b, (w) => brickPanel(k, -w / 2, w / 2, base, portHead, 0, buff, 0, light, light * 0.85))
    inside([l, -deep], [r, -deep], 0.45)
    inside([l, -from], [l, -deep], 0.62)
    inside([r, -deep], [r, -from], 0.62)
    slope(k, '#3a3935', [l, portHead, -from], [r, portHead, -from], [r, portHead, -deep], [l, portHead, -deep])
    terrain(k, () =>
      k.convexGround(
        [
          [l, 0.06],
          [r, 0.06],
          [r, -deep],
          [l, -deep],
        ],
        0.014,
        'pavers:#8d8c8a'
      )
    )
    // White lamp under the ceiling.
    k.box(x, portHead - 0.04, -deep / 2, 0.3, 0.06, 0.3, '#d9dbd6')
  }
}

/** Slim tower of three storeys with its narrow end to the court, and the low storey beside it. */
type Tower = {
  edge: number
  w: number
  deep: number
  /** Low part: its side, its width and how far behind the front it begins and ends. */
  low: { side: 'left' | 'right'; wide: number; from: number; to: number }
  cedar: 'left' | 'right'
  /** Tall grey frame on the gable away from the low part, by its middle from the left end. */
  slot?: number
  solar: 'front' | 'rear'
  rear: 'band' | 'garden'
}
const towers: Record<string, Tower> = {
  w245288031: {
    edge: 2,
    w: 4,
    deep: 11.8,
    low: { side: 'left', wide: 3.9, from: 5.92, to: 11.95 },
    cedar: 'right',
    slot: 6.6,
    solar: 'front',
    rear: 'band',
  },
  w895736593: {
    edge: 0,
    w: 4.5,
    deep: 11.7,
    low: { side: 'right', wide: 3.55, from: 6, to: 11.8 },
    cedar: 'left',
    slot: 5.2,
    solar: 'front',
    rear: 'band',
  },
  w895736588: {
    edge: 3,
    w: 4.55,
    deep: 11.8,
    low: { side: 'left', wide: 4.05, from: 6.2, to: 11.75 },
    cedar: 'right',
    solar: 'rear',
    rear: 'garden',
  },
  w895736589: {
    edge: 3,
    w: 4.4,
    deep: 12.1,
    low: { side: 'left', wide: 3.6, from: 6.5, to: 12.2 },
    cedar: 'right',
    solar: 'rear',
    rear: 'garden',
  },
  w895736590: {
    edge: 3,
    w: 4.7,
    deep: 12.4,
    low: { side: 'left', wide: 3.35, from: 6.6, to: 12.4 },
    cedar: 'right',
    solar: 'rear',
    rear: 'garden',
  },
}

export function janesTower(k: Kit, site: Feature) {
  const { edge: e, w, deep, low, cedar: strip, slot, solar: panels, rear } = towers[site.id]
  onFront(k, site, e, (_, base, grade) => {
    const outer: Side = low.side === 'left' ? 'right' : 'left',
      inner: Side = low.side
    // Distance from the left end of the gable above the terrace to the terrace door.
    const door = low.side === 'left' ? deep - 8.3 : 8.3
    const slopes = block(k, base, {
      box: [0, w, 0, -deep],
      eaves: [7.75, 7.7],
      ridge: 9.35,
      cover: slates,
      holes: {
        front: [hole('pair', w * 0.47, 1.7, 0.95, 2.37)],
        [inner]: [hole('glazed', door, 1.5, 3.1, 5.2)],
        rear:
          rear === 'band'
            ? [
                hole('pair', w / 2, w - 1.1, 0.95, 2.42),
                hole('pair', 1.75, 1.35, 3.72, 4.9),
                hole('pair', 1.75, 1.35, 6.15, 7.25),
              ]
            : [
                hole('glazed', 2.5, 1.86, 0.08, 2.42),
                hole('pair', 2.5, 1.86, 3.2, 4.85),
                hole('pair', 2.5, 1.86, 5.95, 7.6),
              ],
      },
      boxes: [
        {
          side: 'front',
          x: w * 0.47,
          w: 2.35,
          low: 2.62,
          top: 8.02,
          style: strip === 'left' ? 'cedar left' : 'cedar right',
        },
        ...(slot ? [{ side: outer, x: slot, w: 2.4, low: 2.66, top: 7.95, style: 'slot' } as const] : []),
      ],
      pipes: [
        ['front', 0.22],
        ['front', w - 0.2],
        ['rear', 0.4],
      ],
    })!
    // The gable that rises over a lower neighbour or the terrace has no more openings.
    const [front, back] = slopes
    if (panels === 'front') solar(k, front, [0.12, 0.9, 0.3, 0.93], 4, 2)
    else solar(k, back, [0.12, 0.9, 0.3, 0.93], 4, 2)
    flue(k, w * 0.62, 9.35, -deep / 2 + (panels === 'front' ? -0.5 : 0.5))
    // Meter box beside the frame, high under the eaves as in the photographs.
    k.box(low.side === 'left' ? w - 0.62 : 0.6, 7.35, 0.05, 0.22, 0.3, 0.1, '#e4e4df')
    const [l, r] = low.side === 'left' ? [-low.wide, 0] : [w, w + low.wide]
    const threshold = grade((l + r) / 2, 0.3 - low.from) + 0.02
    const at = low.side === 'left' ? low.wide - 0.95 : 0.95
    terrace(k, base, [l, r, -low.from, -low.to], 4.02, {
      front: [hole('plank', at, 1, threshold, threshold + 2.12, 0.16)],
      [inner]: [],
      rear: [hole('glazed', low.wide / 2, 1.8, 0.08, 2.4)],
    })
    k.box(low.side === 'left' ? -1.7 : w + 1.7, 2.05, 0.05 - low.from, 0.16, 0.24, 0.1, '#dcdcd4')
    pergola(k, l + 0.15, r - 0.15, -low.from - 0.35, -low.from - 3, 3.05)
    k.box(
      low.side === 'left' ? -0.95 : w + 0.95,
      threshold - 0.05,
      0.14 - low.from,
      1.2,
      0.08,
      0.5,
      'pavers:#a39e93'
    )
  })
  return true
}

/** Flats at the north end: two storeys at the court and three towards the corner tower. */
export function janesNorth(k: Kit, site: Feature) {
  onFront(k, site, 10, (_, base) => {
    block(k, base, {
      box: [0, 9.25, 0, -9.05],
      eaves: [8.1, 8.1],
      ridge: 9.45,
      skip: ['left'],
      holes: {
        front: [
          ...bay(1.9, 3),
          ...bay(4.7, 3),
          hole('small', 7.5, 0.95, 1.3, 2.42),
          hole('small', 7.5, 0.95, 4.15, 5.18),
          hole('small', 7.5, 0.95, 6.9, 7.93),
        ],
        rear: bay(7.05, 3),
      },
      pipes: [
        ['front', 9.05],
        ['front', 0.3],
        ['rear', 0.35],
      ],
    })
    // The stair behind stands out by 1.3 m over all three floors.
    block(k, base, {
      box: [4.4, 8.25, -9, -10.6],
      eaves: [8.1, 7.85],
      ridge: 8.12,
      at: 0.05,
      skip: ['front'],
      holes: {
        rear: [
          hole('glazed', 1.92, 1.9, 0.08, 2.42),
          hole('pair', 1.92, 1.6, 3.3, 5.18),
          hole('pair', 1.92, 1.6, 6, 7.6),
        ],
      },
    })
    block(k, base, {
      box: [9.25, 22.12, 0, -8.72],
      eaves: [5.36, 5.36],
      ridge: 6.75,
      skip: ['left'],
      holes: {
        front: [
          hole('glazed', 2.1, 1.95, 0.06, 2.42),
          ...bay(4.95, 2),
          ...bay(7.95, 2),
          hole('small', 10.7, 1, 1.35, 2.42),
          hole('small', 10.7, 1, 4.08, 5.18),
        ],
        rear: [...bay(5.8, 2), ...bay(8.4, 2), ...bay(11.2, 2)],
      },
      boxes: [{ side: 'front', x: 1.68, w: 3, low: 2.5, top: 5.98, style: 'stair' }],
      pipes: [
        ['front', 9.2],
        ['front', 12.68],
        ['right', 8.5],
        ['rear', 4.6],
      ],
    })
    // Bay towards the court.
    block(k, base, {
      box: [17.9, 21.35, -8.7, -10.18],
      eaves: [5.36, 5.12],
      ridge: 5.4,
      at: 0.05,
      skip: ['front'],
      holes: { rear: [hole('glazed', 1.72, 2.2, 0.08, 2.42), hole('pair', 1.72, 2, 3.16, 4.95)] },
    })
    flue(k, 19.6, 6.35, -3.2)
    flue(k, 16.4, 6.35, -5.6)
    for (const x of [8.55, 20.9]) k.box(x, 2.92, 0.05, 0.16, 0.12, 0.1, '#e2e2dc')
  })
  return true
}

/** Railings, clipped shrubs and the two name boards at the south entrance. */
function southGarden(k: Kit) {
  gardenRail.slice(1).forEach((b, i) => {
    const a = gardenRail[i]
    wall(k, a, b, (w) => {
      for (const y of [0.16, 0.9]) k.box(0, y, 0, w, 0.035, 0.03, rail)
      const n = Math.max(1, Math.round(w / 0.12)),
        bays = Math.max(1, Math.round(w / 2.4))
      for (let j = 1; j < n; j++) k.box((j / n - 0.5) * w, 0.52, 0, 0.016, 0.86, 0.016, rail)
      for (let j = i ? 1 : 0; j <= bays; j++) k.box((j / bays - 0.5) * w, 0.54, 0, 0.055, 1.08, 0.055, rail)
    })
  })
  const shrubs: [number, number, number, string][] = [
    [2564.3, 686.7, 0.36, '#6d6a45'],
    [2565.2, 686.75, 0.34, '#7b7049'],
    [2569, 685.9, 0.5, '#4f6236'],
    [2569.9, 684.4, 0.48, '#5a6b3b'],
    [2570.6, 681.6, 0.46, '#4c5f35'],
    [2571.1, 679.4, 0.42, '#66703f'],
  ]
  for (const [x, z, r, tint] of shrubs) {
    k.ball(x, r * 0.75, z, r, r * 0.85, r, 'foliage:' + tint)
    k.ball(x + r * 0.5, r * 0.6, z - r * 0.4, r * 0.7, r * 0.62, r * 0.7, 'foliage:' + tint)
  }
  const letters = {
    font: 'Georgia,serif',
    weight: 600,
    height: 0.62,
    border: true,
    tracking: 0.05,
    pixelsPerMetre: 420,
  }
  const board = (y: number, z: number, w: number, h: number, text: string, height = 0.62) => {
    k.box(0, y, z, w + 0.012, h + 0.012, 0.02, '#e9eae6')
    k.sign(0, y, z + 0.0115, w, h, text, '#f2f3ef', '#1d1e20', 0, { ...letters, height })
  }
  // On the rails, facing the court.
  k.at(2565.75, 0, 687.38, -0.195, () => board(0.84, 0.035, 0.72, 0.13, 'JANES COURT'))
  const { at, yaw, posts } = nameBoard
  k.at(at[0], 0, at[1], yaw, () => {
    for (const s of both) k.cyl((s * posts) / 2, 0.6, 0, 0.026, 0.026, 1.24, 'metal:#d3d6d6', 8)
    board(0.88, 0.04, 0.96, 0.15, 'JANES COURT')
    k.box(0, 1.12, 0.04, 0.61, 0.27, 0.02, '#e9eae6')
    ;['PARKING FOR', 'RESIDENTS', 'ONLY'].forEach((text, i) =>
      k.sign(0, 1.202 - i * 0.082, 0.0515, 0.58, 0.078, text, '#f2f3ef', '#1d1e20', 0, {
        ...letters,
        border: false,
        height: 0.72,
      })
    )
  })
}

/** Flats at the south end: three storeys along Seymour Street and the arm that meets 27. */
export function janesSouth(k: Kit, site: Feature) {
  // The south part stands half a metre further out and one step higher than the north part.
  onFront(k, site, 3, (_, base) => {
    const tall = block(k, base, {
      box: [-10.68, 0.12, 0.08, -8.55],
      eaves: [9, 9],
      ridge: 10.1,
      holes: {
        front: [hole('glazed', 2.55, 2.05, 0.06, 2.42), ...bay(5.95, 3), ...bay(8.6, 3, 1)],
        left: [
          hole('gate', 2.4, 1.46, 0.02, 2.42),
          hole('pair', 2.4, 1.46, 3.18, 5.2),
          hole('pair', 2.4, 1.46, 5.93, 7.93),
          hole('glazed', 6.43, 1.86, 0.06, 2.42),
        ],
      },
      boxes: [
        { side: 'front', x: 2.55, w: 2.75, low: 2.9, top: 8.7, style: 'rails' },
        { side: 'left', x: 6.36, w: 2.55, low: 2.9, top: 8.66, style: 'rails' },
      ],
      pipes: [
        ['front', 0.24],
        ['front', 9.85],
        ['rear', 10.5],
      ],
    })!
    solar(k, tall[0], [0.08, 0.92, 0.35, 0.92], 9, 2)
    const near = block(k, base, {
      box: [0.12, 5.95, -0.38, -11.3],
      eaves: [8.1, 8.1],
      ridge: 9.6,
      skip: ['left'],
      holes: {
        front: [...bay(1.6, 3), ...bay(4.87, 3, 1.1)],
        rear: [...bay(1.5, 3), ...bay(4.2, 3)],
      },
      pipes: [['front', 0.12]],
    })!
    solar(k, near[0], [0.1, 0.98, 0.35, 0.92], 5, 2)
    const far = block(k, base, {
      box: [5.95, 11.05, -0.38, -8.6],
      eaves: [8.1, 8.84],
      ridge: 9.6,
      at: 0.663,
      skip: ['left'],
      holes: {
        front: [hole('glazed', 2.8, 2.2, 0.06, 2.42)],
        rear: [
          hole('glazed', 2.55, 1.9, 0.06, 2.42),
          hole('tall', 2.55, 1.1, 3.3, 5.18),
          hole('tall', 2.55, 1.1, 6.05, 7.93),
        ],
      },
      boxes: [{ side: 'front', x: 2.85, w: 2.75, low: 2.85, top: 8.64, style: 'rails' }],
      pipes: [
        ['front', 4.72],
        ['rear', 0.25],
      ],
    })!
    solar(k, far[0], [0.02, 0.86, 0.35, 0.92], 4, 2)
    flue(k, -4, 10.05, -5)
    flue(k, 3.4, 9.5, -6.6)
    // Link with the stores, and a terrace under red rafters on top.
    terrace(k, base, [11.05, 15, -0.38, -8.5], 4.2, {
      front: [hole('plank', 1.86, 1.22, 0.03, 2.43), hole('plank', 3.32, 1.2, 0.03, 2.43)],
      rear: [hole('plank', 1.4, 1, 0.03, 2.2), hole('small', 2.9, 1, 1.3, 2.42)],
    })
    pergola(k, 11.3, 14.85, -1, -5, 3.05, 5.1)
  })
  onFront(k, site, 10, (_, base) => {
    block(k, base, {
      box: [0, 11.8, 0, -8.42],
      eaves: [5.36, 5.36],
      ridge: 7.32,
      skip: ['left', 'right'],
      valley: 3.5,
      holes: {
        front: [...bay(2.5, 2, 1.45, 'pair'), ...bay(6.5, 2), ...bay(10.2, 2, 1.1)],
        rear: [
          hole('small', 4.6, 1.05, 1.06, 2.42),
          hole('pair', 4.6, 1.3, 3.7, 5),
          hole('glazed', 7.4, 1.7, 0.08, 2.42),
          hole('pair', 7.4, 1.3, 3.7, 5),
          hole('pair', 10.1, 1.1, 3.7, 5),
        ],
      },
      pipes: [
        ['front', 0.2],
        ['rear', 11.1],
      ],
    })
    // Meter cupboards at the foot of the wall.
    for (const x of [8.2, 8.75]) k.box(x, 0.62, 0.05, 0.45, 0.62, 0.1, 'enamel:#c9b48c')
  })
  if (k.scope === 'district') terrain(k, () => southGarden(k))
  return true
}

/** 27, a flat over three car ports, with a balcony in a grey case at its south gable. */
export function janesFlat(k: Kit, site: Feature) {
  const { edge: e, spans } = ports[site.id]
  onFront(k, site, e, (_, base, grade) => {
    block(k, base, {
      box: [0, 15.35, 0, -8],
      eaves: [5.36, 5.36],
      ridge: 7.6,
      holes: {
        front: [
          ...spans.map(([l, r]) => hole('port', (l + r) / 2, r - l, base, portHead)),
          hole('plank', 4.75, 1, grade(4.75, 0.3) + 0.02, 2.2),
          hole('plank', 9.95, 1, grade(9.95, 0.3) + 0.02, 2.2),
          hole('small', 2.06, 1.15, 3.35, 4.8),
          hole('small', 6.95, 0.95, 3.72, 4.8),
          hole('small', 9.75, 1, 3.72, 4.8),
          hole('tall', 12.8, 0.95, 2.95, 4.95),
        ],
        left: [hole('tall', 3.96, 1.12, 2.92, 4.95)],
        rear: [hole('tall', 10.2, 1, 2.95, 4.95), hole('tall', 13.2, 1, 2.95, 4.95)],
        right: [hole('glazed', 4.25, 2.6, 2.86, 4.95)],
      },
      pipes: [
        ['front', 9.05],
        ['front', 15.1],
        ['right', 7.8],
      ],
    })
    carPorts(k, site, base)
    // The balcony opens to the south, cedar inside and on two slim posts.
    k.at(15.35, 0, -4.25, Math.PI / 2, () => {
      const [w, out, lo, hi] = [3.6, 1.85, 2.56, 6.05]
      for (const s of both) {
        k.box(s * (w / 2 - 0.06), (lo + hi) / 2, out / 2, 0.12, hi - lo, out, box)
        k.box(s * (w / 2 - 0.126), (lo + hi) / 2, out / 2 - 0.05, 0.02, hi - lo - 0.3, out - 0.12, cedar)
        for (const t of [1, 2, 3])
          k.box(s * (w / 2), lo + ((hi - lo) * t) / 4, out / 2, 0.008, 0.014, out - 0.02, joint)
        k.box(s * (w / 2 - 0.14), lo / 2 - 0.06, out - 0.14, 0.12, lo + 0.12, 0.12, rail)
      }
      k.box(0, hi - 0.08, out / 2, w - 0.24, 0.16, out, box)
      k.box(0, lo + 0.1, out / 2, w - 0.24, 0.2, out, box)
      k.box(0, hi + 0.012, out / 2, w + 0.05, 0.024, out + 0.05, joint)
      k.box(0, hi - 0.17, out / 2 - 0.05, w - 0.28, 0.02, out - 0.12, cedar)
      for (const s of both) k.box(s * 1.5, (lo + hi) / 2, 0.02, 0.36, hi - lo - 0.36, 0.03, cedar)
      k.box(0, 5.42, 0.02, 2.66, 0.9, 0.03, cedar)
      for (let y = lo + 0.42; y < hi - 0.2; y += 0.2)
        for (const s of both) k.box(s * (w / 2 - 0.137), y, out / 2 - 0.05, 0.004, 0.008, out - 0.12, '#7a4f36')
      rails(k, 0, w - 0.26, lo + 0.2, out - 0.08, 1.1)
    })
  })
  return true
}

/** 16, two storeys round the corner of the court. */
export function janesCorner(k: Kit, site: Feature) {
  onFront(k, site, 3, (_, base, grade) => {
    block(k, base, {
      box: [0, 5.1, 0, -9.1],
      eaves: [5.5, 5.4],
      ridge: 6.65,
      at: 0.42,
      cover: slates,
      holes: {
        front: [
          hole('plank', 1.05, 1, grade(1.05, 0.3) + 0.02, 2.2, 0.16),
          hole('small', 2.3, 0.6, 1.2, 2.2),
          hole('tall', 1.6, 1, 2.98, 5.05),
        ],
        right: [hole('tall', 6.6, 1, 3.16, 5.1)],
        rear: [
          hole('glazed', 1.7, 1.9, 0.08, 2.42),
          hole('pair', 1.6, 1.4, 3.2, 4.95),
          hole('small', 3.9, 0.95, 1.06, 2.42),
          hole('small', 3.9, 0.95, 3.7, 4.95),
        ],
      },
      pipes: [['front', 0.2]],
    })
    block(k, base, {
      box: [3.09, 7.87, 2.27, -5],
      eaves: [5.5, 6.35],
      ridge: 6.67,
      at: 0.835,
      cover: slates,
      holes: {
        front: [hole('small', 2.4, 1, 3.7, 4.95)],
        left: [hole('small', 6.1, 0.8, 1.2, 2.42), hole('small', 6.1, 0.8, 3.7, 4.95)],
        right: [
          hole('pair', 2.2, 1.4, 1.06, 2.42),
          hole('pair', 2.2, 1.4, 3.3, 5),
          hole('small', 5.4, 0.9, 3.7, 5),
        ],
      },
      pipes: [['right', 0.25]],
    })
    flue(k, 1.6, 6.6, -4.2)
  })
  return true
}

/** 18, two storeys over a car port beside the tower of 20, with a low slope behind. */
export function janesLink(k: Kit, site: Feature) {
  const { edge: e, spans } = ports[site.id]
  onFront(k, site, e, (_, base, grade) => {
    const [[l, r]] = spans
    block(k, base, {
      box: [-0.08, 7.74, 0, -7],
      eaves: [5.5, 5.4],
      ridge: 6.65,
      at: 0.54,
      cover: slates,
      skip: ['left', 'right'],
      holes: {
        front: [
          hole('port', (l + r) / 2, r - l, base, portHead),
          hole('plank', 3.9, 1, grade(3.9, 0.3) + 0.02, 2.2, 0.16),
          hole('tall', 1.27, 1, 2.98, 5.05),
          hole('small', 3.9, 0.75, 3.7, 5.05),
          hole('tall', 6.2, 1.1, 2.98, 5.05),
        ],
      },
      boxes: [{ side: 'front', x: 6.05, w: 1.75, low: 0.95, top: 2.42, style: 'one' }],
      pipes: [['front', 3.2]],
    })
    // Lower slope over the rooms behind.
    block(k, base, {
      box: [-0.08, 7.66, -6.95, -11.75],
      eaves: [4.28, 3.2],
      ridge: 4.3,
      at: 0.02,
      cover: slates,
      skip: ['front', 'left'],
      holes: {
        rear: [hole('glazed', 2.1, 2.1, 0.08, 2.42), hole('glazed', 5.4, 2.1, 0.08, 2.42)],
      },
    })
    flue(k, 5.2, 6.6, -4.4)
    carPorts(k, site, base)
  })
  return true
}
