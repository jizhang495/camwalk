import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { strip } from './barnabasChurch'
import { face, shaded, type Coat } from './homeFinish'
import type { P3 } from './placeParts'
import { run } from './romseyShopParts'
import type { Front } from './romseyLandmarksPlan'
import { triangles } from './stEdmundsChapelStone'

// Walls with real openings, brick arches and roofs for the church, the clubs and the pub on Mill
// Road in Romsey. Plans are given as [u, d], see romseyLandmarksPlan.ts. In a wall X runs from its
// left end as seen from outside, Y up from the building floor and Z towards the viewer.

export const inFront = (k: Kit, { origin, yaw }: Front, paint: () => void) =>
  k.at(origin[0], 0, origin[1], yaw, paint)

/** Triangle of a coat, which may be brighter than its scan and have a pattern of another size. */
function tri(k: Kit, a: P3, b: P3, c: P3, coat: Coat, uv?: [Vec2, Vec2, Vec2]) {
  const { gain, scale, turn = 0, drop = 0 } = coat
  if (scale !== 1 || turn || drop) {
    const [x, y] = [scale * Math.cos(turn), scale * Math.sin(turn)]
    const [p, q, r] = (uv ?? [a, b, c].map(([u, v]): Vec2 => [u, v])).map(
      ([u, v]): Vec2 => [u * x - (v - drop) * y, u * y + (v - drop) * x]
    )
    uv = [p, q, r]
  }
  k.tri(a, b, c, coat.tint, uv, gain === 1 ? undefined : [gain, gain, gain])
}
/** Four corners in order from the lower left, with the courses along the first edge. */
export function quad(k: Kit, a: P3, b: P3, c: P3, d: P3, coat: Coat, start = 0) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]),
    h = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2])
  tri(k, a, b, c, coat, [
    [start, 0],
    [start + w, 0],
    [start + w, h],
  ])
  tri(k, a, c, d, coat, [
    [start, 0],
    [start + w, h],
    [start, h],
  ])
}
/** Flat face in the plane of the wall. */
export function sheet(k: Kit, [l, r]: Vec2, [b, t]: Vec2, z: number, coat: Coat) {
  tri(k, [l, b, z], [r, b, z], [r, t, z], coat)
  tri(k, [l, b, z], [r, t, z], [l, t, z], coat)
}
/** Flat face of any outline with holes. */
export function cut(k: Kit, outline: Vec2[], holes: Vec2[][], coat: Coat, z = 0) {
  for (const [p, q, r] of triangles(outline, holes)) tri(k, [...p, z], [...q, z], [...r, z], coat)
}
/** Block of brick or stone standing out from the wall, seen from all sides but the back. */
export function block(k: Kit, [l, r]: Vec2, [b, t]: Vec2, [back, front]: Vec2, coat: Coat, lids = 'tb') {
  sheet(k, [l, r], [b, t], front, coat)
  quad(k, [l, b, back], [l, b, front], [l, t, front], [l, t, back], shaded(coat, 0.9))
  quad(k, [r, b, front], [r, b, back], [r, t, back], [r, t, front], shaded(coat, 0.9))
  if (lids.includes('t')) quad(k, [l, t, front], [r, t, front], [r, t, back], [l, t, back], coat)
  if (lids.includes('b')) quad(k, [l, b, back], [r, b, back], [r, b, front], [l, b, front], shaded(coat, 0.6))
}

export type Gap = {
  /** Centre, sill, width and height to the springing. */
  x: number
  y: number
  w: number
  h: number
  /** Height of the head over the springing. */
  rise?: number
  form?: 'round' | 'point'
  deep?: number
  fit?: (k: Kit, o: Gap) => void
  /** Bricks round the head, or a flat arch over a level one. */
  head?: Coat
  high?: number
  sill?: string
  lining?: Coat
}
/** Points of the head from right to left, `by` metres outside the opening. */
export function headLine({ x, y, w, h, rise = 0, form = 'round' }: Gap, by = 0, n = 10): Vec2[] {
  const s = y + h,
    half = w / 2
  if (!rise)
    return [
      [x + half + by, s + by],
      [x - half - by, s + by],
    ]
  if (form === 'point') {
    const c = (rise * rise - half * half) / w,
      r = half + c + by,
      end = Math.acos(Math.max(-1, Math.min(1, c / r)))
    const side = Array.from({ length: n / 2 + 1 }, (_, i): Vec2 => {
      const a = (end * i) / (n / 2)
      return [r * Math.cos(a) - c, r * Math.sin(a)]
    })
    return [
      ...side.map(([u, v]): Vec2 => [x + u, s + v]),
      ...side
        .slice(0, -1)
        .reverse()
        .map(([u, v]): Vec2 => [x - u, s + v]),
    ]
  }
  const r = half ** 2 / (2 * rise) + rise / 2,
    end = Math.asin(Math.min(1, half / r))
  return Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const a = Math.PI / 2 - end + (2 * end * i) / n
    return [x + (r + by) * Math.cos(a), s + rise - r + (r + by) * Math.sin(a)]
  })
}
export const ringOf = (o: Gap): Vec2[] => [[o.x - o.w / 2, o.y], [o.x + o.w / 2, o.y], ...headLine(o)]
/** Height of the head over any point of the opening. */
export function crown(o: Gap, x: number) {
  const line = headLine(o)
  for (let i = 1; i < line.length; i++) {
    const [[a, p], [b, q]] = [line[i - 1], line[i]]
    if (x <= a && x >= b) return a - b < 1e-6 ? p : p + ((q - p) * (a - x)) / (a - b)
  }
  return o.y + o.h
}
/** Half the clear width at a height. */
export function reach(o: Gap, y: number) {
  const line = headLine(o).filter(([x]) => x >= o.x - 1e-6)
  if (y <= o.y + o.h || !o.rise) return o.w / 2
  for (let i = 1; i < line.length; i++) {
    const [[a, p], [b, q]] = [line[i - 1], line[i]]
    if (y >= p && y <= q) return a + ((b - a) * (y - p)) / (q - p || 1) - o.x
  }
  return 0
}

/** Curved row of bricks between two distances from the head of an opening. */
export function arch(k: Kit, o: Gap, from: number, to: number, coat: Coat, z = 0.008, deep = 0) {
  const a = headLine(o, from),
    b = headLine(o, to)
  let s = 0
  for (let i = 1; i < a.length; i++) {
    const [p, q, r, t] = [a[i - 1], a[i], b[i], b[i - 1]],
      d = Math.hypot(q[0] - p[0], q[1] - p[1])
    // The bricks stand on end, so their courses run out from the opening.
    const uv: Vec2[] = [
      [0, s],
      [0, s + d],
      [to - from, s + d],
      [to - from, s],
    ]
    tri(k, [...p, z], [...r, z], [...q, z], coat, [uv[0], uv[2], uv[1]])
    tri(k, [...p, z], [...t, z], [...r, z], coat, [uv[0], uv[3], uv[2]])
    if (deep) {
      quad(k, [...t, z - deep], [...r, z - deep], [...r, z], [...t, z], coat)
      quad(k, [...q, z - deep], [...p, z - deep], [...p, z], [...q, z], shaded(coat, 0.7))
    }
    s += d
  }
}
/** Lining, arch, sill and fittings of openings in the current plane. */
export function openings(k: Kit, gaps: Gap[], wall: Coat) {
  for (const o of gaps) {
    const ring = ringOf(o),
      { deep = 0.1 } = o,
      inside = shaded(o.lining ?? wall, 0.72)
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % ring.length]
      if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 1e-4)
        quad(k, [...p, 0], [...q, 0], [...q, -deep], [...p, -deep], inside)
    })
    if (o.head) {
      const { high = 0.23 } = o
      if (o.rise) arch(k, o, 0, high, o.head)
      else {
        const [l, r, t] = [o.x - o.w / 2 - 0.08, o.x + o.w / 2 + 0.08, o.y + o.h]
        tri(k, [l, t, 0.008], [r, t, 0.008], [r + 0.07, t + high, 0.008], o.head, [
          [0, 0],
          [0, r - l],
          [high, r - l],
        ])
        tri(k, [l, t, 0.008], [r + 0.07, t + high, 0.008], [l - 0.07, t + high, 0.008], o.head, [
          [0, 0],
          [high, r - l],
          [high, 0],
        ])
      }
    }
    if (o.sill) k.box(o.x, o.y - 0.042, 0.035 - deep / 2, o.w + 0.18, 0.1, deep + 0.09, o.sill)
    o.fit?.(k, o)
  }
}

type Face = {
  foot: number
  /** A level top, or the line of a gable from its right end to its left one. */
  top: number | ((w: number) => Vec2[])
  coat: Coat
  gaps?: Gap[]
}
/** Wall from A to B in plan, left to right as seen from outside, with its openings. */
export function wall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  { foot, top, coat, gaps = [] }: Face,
  more?: (w: number) => void
) {
  run(k, a, b, (w) => {
    const line: Vec2[] =
      typeof top === 'number'
        ? [
            [w, top],
            [0, top],
          ]
        : top(w)
    cut(k, [[0, foot], [w, foot], ...line], gaps.map(ringOf), coat)
    openings(k, gaps, coat)
    more?.(w)
  })
}
/** Level courses of another brick, which stop at the openings. */
export function course(k: Kit, [l, r]: Vec2, y: number, high: number, coat: Coat, gaps: Gap[] = [], z = 0.006) {
  let from = l
  for (const o of [...gaps].sort((p, q) => p.x - q.x)) {
    if (o.y > y + high || o.y + o.h + (o.rise ?? 0) < y) continue
    const half = reach(o, y) + (o.head && o.rise && y > o.y + o.h ? (o.high ?? 0.23) : 0)
    if (o.x - half > from) sheet(k, [from, Math.min(r, o.x - half)], [y, y + high], z, coat)
    from = Math.max(from, o.x + half)
  }
  if (r > from) sheet(k, [from, r], [y, y + high], z, coat)
}
/** Toothed corner of coloured bricks from X towards `dir`. */
export function quoin(
  k: Kit,
  x: number,
  dir: 1 | -1,
  [foot, top]: Vec2,
  coat: Coat,
  [short, long] = [0.22, 0.34]
) {
  const step = 0.225,
    n = Math.max(1, Math.round((top - foot) / step))
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? short : long,
      y = foot + ((top - foot) * i) / n
    sheet(k, dir > 0 ? [x, x + w] : [x - w, x], [y, y + (top - foot) / n], 0.007, coat)
  }
}

type Panes = {
  cols?: number
  /** Heights of glazing bars as shares of the opening up to its springing, and heavier rails. */
  bars?: number[]
  rails?: number[]
  frame?: string
  glass?: string
  /** Width of the frame and of the bars. */
  wide?: number
  thin?: number
}
/** Glass in a frame at the back of an opening. */
export const panes =
  ({
    cols = 1,
    bars = [],
    rails = [],
    frame = '#ebe9e1',
    glass = 'glass:#35404a',
    wide = 0.06,
    thin = 0.026,
  }: Panes = {}) =>
  (k: Kit, o: Gap) => {
    const ring = ringOf(o),
      z = -(o.deep ?? 0.1)
    for (let i = 2; i < ring.length; i++)
      k.tri([...ring[0], z + 0.012], [...ring[i - 1], z + 0.012], [...ring[i], z + 0.012], glass)
    strip(k, [...ring, ring[0]], wide, z, 0.06, frame)
    const heavy = cols > 0 ? thin : wide * 0.8
    for (let i = 1; i < Math.abs(cols); i++) {
      const x = o.x + (i / Math.abs(cols) - 0.5) * o.w,
        top = crown(o, x)
      k.box(x, (o.y + top) / 2, z + 0.03, heavy, top - o.y - 0.03, 0.045, frame)
    }
    for (const [list, high] of [
      [bars, thin],
      [rails, wide * 0.9],
    ] as const)
      for (const t of list) {
        const y = o.y + t * o.h
        k.box(o.x, y, z + 0.031, 2 * reach(o, y) - 0.05, high, high > thin ? 0.055 : 0.042, frame)
      }
  }
/** Sliding sashes with a meeting rail. */
export const sashes = (cols = 2, frame = '#ebe9e1', glass = 'glass:#35404a') => {
  const fit = panes({ cols, rails: [0.5], frame, glass })
  return (k: Kit, o: Gap) => {
    fit(k, o)
    const z = -(o.deep ?? 0.1)
    k.box(o.x, o.y + 0.055, z + 0.034, o.w - 0.1, 0.07, 0.05, frame)
  }
}
type Doors = {
  paint: string
  frame?: string
  leaves?: number
  /** Height of the leaves. The rest is a light, or boards of the same paint up to `solid`. */
  high: number
  solid?: number
  /** Rows of small panels in the boards over the leaves. */
  boards?: number
  /** Panels as shares of the height, from the foot. */
  rows?: Vec2[]
  light?: string
  /** Rays of a fanlight. */
  rays?: number
  glazed?: string
}
/** Panelled leaves in a frame, with a light over them. */
export const doors =
  ({
    paint,
    frame = '#ebe9e1',
    leaves = 1,
    high,
    solid = high,
    boards = 1,
    rows = [
      [0.06, 0.4],
      [0.47, 0.94],
    ],
    light = 'glass:#35404a',
    rays = 0,
    glazed,
  }: Doors) =>
  (k: Kit, o: Gap) => {
    panes({ frame, glass: light, wide: 0.055 })(k, o)
    const z = -(o.deep ?? 0.1),
      w = o.w - 0.11,
      dark = '#23262b'
    // Where the light continues down behind the leaves, cut out their
    // top panels. The solid lower panels and muntins retain their relief.
    const clear = glazed?.startsWith('plateGlass:')
    if (clear) {
      const [a, b] = rows[rows.length - 1]
      k.box(o.x, o.y + (a * high) / 2, z + 0.03, w, a * high, 0.03, paint)
      k.box(o.x, o.y + (solid + b * high) / 2, z + 0.03, w, solid - b * high, 0.03, paint)
      for (let i = 0; i < leaves; i++)
        for (const side of [-1, 1]) {
          const x = o.x + ((i + 0.5) / leaves - 0.5) * w + side * (w / leaves / 2 - 0.06)
          k.box(x, o.y + ((a + b) * high) / 2, z + 0.03, 0.12, (b - a) * high, 0.03, paint)
        }
    } else k.box(o.x, o.y + solid / 2, z + 0.03, w, solid, 0.03, paint)
    if (solid > high) {
      k.box(o.x, o.y + high, z + 0.055, w, 0.06, 0.05, paint)
      for (let i = 0; i < 2 * leaves; i++)
        for (let j = 0; j < boards; j++) {
          const tall = (solid - high - 0.08) / boards,
            x = o.x + ((i + 0.5) / (2 * leaves) - 0.5) * w,
            y = o.y + high + 0.06 + (j + 0.5) * tall,
            [a, b] = [w / (2 * leaves) - 0.1, tall - 0.08]
          k.box(x, y, z + 0.047, a, b, 0.012, dark)
          k.box(x, y - 0.012, z + 0.052, a - 0.03, b - 0.05, 0.014, paint)
        }
    } else k.box(o.x, o.y + high, z + 0.045, w, 0.07, 0.05, frame)
    for (let i = 0; i < leaves; i++) {
      const x = o.x + ((i + 0.5) / leaves - 0.5) * w,
        one = w / leaves
      if (i) k.box(x - one / 2, o.y + high / 2, z + 0.047, 0.014, high - 0.02, 0.008, dark)
      rows.forEach(([a, b], j) => {
        const tall = (b - a) * high,
          y = o.y + ((a + b) / 2) * high
        if (glazed && j === rows.length - 1) {
          if (!clear) k.box(x, y, z + 0.047, one - 0.24, tall, 0.014, glazed)
          return
        }
        k.box(x, y, z + 0.047, one - 0.2, tall, 0.012, dark)
        k.box(x, y, z + 0.051, one - 0.23, tall - 0.03, 0.014, paint)
        k.box(x, y, z + 0.058, one - 0.36, tall - 0.16, 0.012, paint)
      })
      k.box(
        x + (leaves > 1 && !i ? 1 : -1) * (one / 2 - 0.07),
        o.y + high * 0.46,
        z + 0.085,
        0.03,
        0.2,
        0.045,
        'metal:#b8a473'
      )
    }
    for (let i = 1; i < rays; i++) {
      const a = (i / rays) * Math.PI,
        s = o.y + o.h,
        r = 0.97
      const [x, y] = [Math.cos(a) * (o.w / 2) * r, Math.sin(a) * (o.rise ?? 0) * r]
      k.rod(o.x + x * 0.22, s + y * 0.22, z + 0.05, o.x + x, s + y, z + 0.05, 0.013, frame, 4)
    }
    if (rays)
      strip(k, headLine({ ...o, w: o.w * 0.3, rise: (o.rise ?? 0) * 0.3 }, 0, 6), 0.02, z + 0.03, 0.03, frame)
  }

/** Height of 26 courses of the roof scan, which has a ridge at its top. */
const courses = 2.689
/** Piece of roof through places [u, d, y]. The courses start at the first two. */
export function slope(k: Kit, coat: Coat, ...points: P3[]) {
  type Corner = [place: P3, uv: Vec2]
  const at = points.map(([u, d, y]): P3 => [u, y, -d]),
    [a, b] = at,
    long = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
  const ring = at.map((p): Corner => {
    const d = p.map((c, i) => c - a[i]),
      along = d.reduce((sum, c, i) => sum + (c * (b[i] - a[i])) / long, 0)
    return [p, [along, Math.sqrt(Math.max(0, Math.hypot(...d) ** 2 - along ** 2))]]
  })
  // Seen from above the corners have to run anticlockwise.
  const turn = at.reduce((sum, p, i) => {
    const q = at[(i + 1) % at.length]
    return sum + p[2] * q[0] - p[0] * q[2]
  }, 0)
  if (turn < 0) ring.reverse()
  /** The part of an outline above or below a line across the slope. */
  const part = (list: Corner[], v: number, side: 1 | -1) =>
    list.flatMap((p, i): Corner[] => {
      const q = list[(i + 1) % list.length],
        [e, f] = [side * (p[1][1] - v), side * (q[1][1] - v)],
        t = e / (e - f)
      const mix = (m: number, n: number) => m + (n - m) * t
      return [
        ...(e >= 0 ? [p] : []),
        ...(e * f < 0
          ? [
              [
                [mix(p[0][0], q[0][0]), mix(p[0][1], q[0][1]), mix(p[0][2], q[0][2])],
                [mix(p[1][0], q[1][0]), v],
              ] as Corner,
            ]
          : []),
      ]
    })
  // A long slope starts the scan again before it comes to its ridge.
  const step = courses / coat.scale,
    n = Math.max(1, Math.ceil(Math.max(...ring.map(([, uv]) => uv[1])) / step - 0.01))
  for (let i = 0; i < n; i++) {
    let band = ring
    if (i) band = part(band, i * step, 1)
    if (i < n - 1) band = part(band, (i + 1) * step, -1)
    if (band.length > 2)
      face(
        k,
        band.map(([p]) => p),
        coat,
        band.map(([, [u, v]]): Vec2 => [u, v - i * step])
      )
  }
}
type Ridge = {
  half: number | Vec2
  eaves: number
  top: number
  over?: number
  /** How far the slates pass each end. */
  ends?: Vec2
}
/** Two slopes along a ridge from A to B in plan. The first half width lies on its left. */
export function saddle(k: Kit, coat: Coat, [u, d]: Vec2, [s, e]: Vec2, r: Ridge) {
  const { eaves, top, over = 0.22, ends = [0.1, 0.1] } = r,
    [left, right] = typeof r.half === 'number' ? [r.half, r.half] : r.half
  const long = Math.hypot(s - u, e - d),
    [x, y] = [(s - u) / long, (e - d) / long]
  const at = (t: number, off: number, h: number): P3 => [u + x * t - y * off, d + y * t + x * off, h]
  for (const [side, half] of [
    [1, left],
    [-1, right],
  ]) {
    if (!half) continue
    const drop = eaves - ((top - eaves) / half) * over,
      off = side * (half + over)
    slope(
      k,
      coat,
      at(-ends[0], off, drop),
      at(long + ends[1], off, drop),
      at(long + ends[1], 0, top),
      at(-ends[0], 0, top)
    )
  }
}
/** Hipped roof over a rectangle. The ridge runs along U, or along D where `deep` is set. */
export function hipped(
  k: Kit,
  coat: Coat,
  [l, r]: Vec2,
  [n, f]: Vec2,
  {
    eaves,
    top,
    hips,
    over = 0.35,
    deep = false,
    tint,
  }: { eaves: number; top: number; hips: Vec2; over?: number; deep?: boolean; tint?: string }
) {
  const [[a, b], [p, q]] = deep
      ? [
          [n, f],
          [l, r],
        ]
      : [
          [l, r],
          [n, f],
        ],
    mid = (p + q) / 2,
    half = (q - p) / 2,
    drop = eaves - ((top - eaves) / half) * over
  const at = (along: number, across: number, y: number): P3 => (deep ? [across, along, y] : [along, across, y])
  // A gable end keeps its slates near the wall.
  const [i, j] = [hips[0] ? over : 0.1, hips[1] ? over : 0.1],
    [c, d] = [hips[0] ? a + hips[0] : a - 0.1, hips[1] ? b - hips[1] : b + 0.1]
  slope(k, coat, at(a - i, p - over, drop), at(b + j, p - over, drop), at(d, mid, top), at(c, mid, top))
  slope(k, coat, at(b + j, q + over, drop), at(a - i, q + over, drop), at(c, mid, top), at(d, mid, top))
  if (hips[0]) slope(k, coat, at(a - i, q + over, drop), at(a - i, p - over, drop), at(c, mid, top))
  if (hips[1]) slope(k, coat, at(b + j, p - over, drop), at(b + j, q + over, drop), at(d, mid, top))
  if (!tint) return
  ridge(k, at(c, mid, top), at(d, mid, top), tint, 0.08)
  if (hips[0]) for (const e of [p - over, q + over]) ridge(k, at(a - i, e, drop), at(c, mid, top), tint, 0.07)
  if (hips[1]) for (const e of [p - over, q + over]) ridge(k, at(b + j, e, drop), at(d, mid, top), tint, 0.07)
}
/** Half round ridge tiles from A to B, as [u, d, y]. */
export const ridge = (k: Kit, [u, d, y]: P3, [s, e, t]: P3, tint: string, r = 0.09) =>
  k.rod(u, y + 0.01, -d, s, t + 0.01, -e, r, tint, 6)
/** Glass in a slope: its middle in plan, size and pitch. `turn` faces it. */
export function rooflight(
  k: Kit,
  [u, d, y]: P3,
  [w, h]: Vec2,
  pitch: number,
  turn: number,
  glass = 'glass:#8fa3b0',
  frame = '#c9cccb'
) {
  k.at(u, y, -d, turn, () => {
    k.box(0, 0.02, 0, w + 0.14, 0.09, h + 0.14, frame, pitch)
    k.box(0, 0.045, 0.012, w, 0.06, h, glass, pitch)
  })
}
/** Stack with two oversailing courses and pots along its long side. */
export function chimney(
  k: Kit,
  [u, d]: Vec2,
  [foot, top]: Vec2,
  [w, long]: Vec2,
  {
    shaft,
    cap = shaft,
    head = 0.5,
    pots = 2,
    pot = '#b5673f',
  }: { shaft: Coat; cap?: Coat; head?: number; pots?: number; pot?: string }
) {
  const box = (bottom: number, high: number, by: number, coat: Coat) =>
    k.at(u, 0, -d, 0, () => {
      const [x, z] = [w / 2 + by, long / 2 + by]
      for (let i = 0; i < 4; i++)
        k.at(0, 0, 0, (i * Math.PI) / 2, () => {
          const [half, out] = i % 2 ? [z, x] : [x, z]
          sheet(k, [-half, half], [bottom, high], out, coat)
        })
      if (by || high === top) quad(k, [-x, high, z], [x, high, z], [x, high, -z], [-x, high, -z], coat)
      if (by) quad(k, [-x, bottom, -z], [x, bottom, -z], [x, bottom, z], [-x, bottom, z], shaded(coat, 0.6))
    })
  box(foot, top - head, 0, shaft)
  box(top - head, top, 0.012, cap)
  box(top - head + 0.12, top - head + 0.2, 0.05, cap)
  box(top - 0.2, top - 0.02, 0.07, cap)
  for (let i = 0; i < pots; i++)
    k.cyl(u, top + 0.19, -d + ((i + 0.5) / pots - 0.5) * (long - 0.05), 0.1, 0.125, 0.42, pot, 8)
}
/** Paving from the walls out to the mapped footway, which covers its far edge. */
export function pave(k: Kit, [l, r]: Vec2, [from, to]: Vec2, tint: string) {
  if (k.scope === 'building') return
  const [n, m] = [r - l, to - from].map((w) => Math.max(1, Math.ceil(w / 1.6)))
  terrain(k, () => {
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        const [a, b] = [i, i + 1].map((t) => l + ((r - l) * t) / n),
          [p, q] = [j, j + 1].map((t) => from + ((to - from) * t) / m)
        k.convexGround(
          [
            [a, p],
            [a, q],
            [b, q],
            [b, p],
          ],
          -0.034,
          tint
        )
      }
  })
}
/** Pier of brick in raised bands, with a joint between them. */
export function banded(k: Kit, [l, r]: Vec2, [b, t]: Vec2, out: number, coat: Coat, back = 0) {
  const n = Math.max(1, Math.round((t - b) / 0.375)),
    step = (t - b) / n
  for (let i = 0; i < n; i++) block(k, [l, r], [b + i * step, b + (i + 1) * step - 0.07], [back, out], coat)
}
/** Coping of stone along the top of the current wall. */
export const cope = (k: Kit, w: number, y: number, tint = 'stone:#a39a88', wide = 0.34, high = 0.08) =>
  k.box(w / 2, y + high / 2, 0.05 - wide / 2, w + 0.1, high, wide, tint)
