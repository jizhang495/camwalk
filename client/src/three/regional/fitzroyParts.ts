import type { Feature, Vec2 } from '../../geo'
import { displayCase, glazedEntrance, type Display } from '../blocks/shopDisplays'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { pitch, plate, type Point } from './magdaleneRiver'
import { axes } from './quaysidePlan'
import { along, strip } from './wallFrame'

// Construction shared by the north side of Fitzroy Street and the corner of
// Fair Street. Everything is drawn in the frame of one front: X from its left
// end as seen from the street, +Z towards the street, Y above the foundation.
// Points of a plan are [metres along the front, metres behind it].
// Colours are read from Geograph photographs of 2008 to 2026.
export const buff = 'stock:#e4d6bd',
  tile = 'slate:#aaa098',
  cream = 'portland:#e6dcc6',
  brown = 'enamel:#4a3b33',
  black = 'enamel:#23262a',
  gutter = 'metal:#2b2d2e',
  deck = 'metal:#8d8f8d'
export const sides = [-1, 1]

export type Plot = {
  /** Width of the front. */
  w: number
  /** The mapped outline from the left end of the front, anticlockwise from above. */
  ring: Vec2[]
  /** Pavement above the foundation, at a place along the front. */
  grade: (x: number) => number
  /** Foot of every wall, below the lowest ground. */
  base: number
  /** Map position to a point of the plan. */
  local: (p: Vec2) => Vec2
}

export function plot(k: Kit, site: Feature, edge: number, paint: (p: Plot) => void) {
  const p = site.points,
    n = p.length,
    a = p[edge],
    b = p[(edge + 1) % n],
    f = axes(a, b),
    level = foundationLevel(site),
    live = k.scope === 'district'
  const base = live
    ? Math.min(...p.map((q, i) => wallFooting(q, p[(i + 1) % n], level, -0.16)))
    : -0.12
  along(k, a, b, (w) =>
    paint({
      w,
      base,
      local: f.local,
      ring: p.map((_, i) => f.local(p[(edge + i) % n])),
      grade: (x) => (live ? walkHeight(...f.map([x, -0.3])) - level : 0),
    })
  )
}

/** The wall between two points of the plan, A at its left as seen from outside. */
export const side = (k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) =>
  along(k, [a[0], -a[1]], [b[0], -b[1]], paint)

/** A plain wall under a line of points [metres from A, height], with a coping on request. */
export function profile(
  k: Kit,
  a: Vec2,
  b: Vec2,
  base: number,
  line: Vec2[],
  tint: string,
  coping?: string,
  holes: Vec2[][] = []
) {
  side(k, a, b, (w) => {
    plate(k, [[0, base], [w, base], ...line.slice().reverse()], holes, tint)
    if (!coping) return
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]]
      if (Math.abs(p[0] - q[0]) > 0.05) strip(k, [...p, -0.1], [...q, -0.1], 0.1, 0.34, coping)
    }
  })
}

/** A point of the plan at a height, for roofs. */
export const over = ([s, d]: Vec2, h: number): Point => [s, h, -d]

type End = { run: number; at?: number }
/**
 * Pitched roof along the front, from the eaves at depth D0 over the ridge to
 * the eaves at D1. An end is a gable, a hip, or a hip that starts at a height.
 */
export function ridged(
  k: Kit,
  x0: number,
  x1: number,
  [d0, h0]: Vec2,
  [dr, hr]: Vec2,
  [d1, h1]: Vec2,
  tint: string,
  left?: End,
  right?: End
) {
  const front = (x: number, h: number): Point => [x, h, -(d0 + ((dr - d0) * (h - h0)) / (hr - h0))],
    back = (x: number, h: number): Point => [x, h, -(d1 + ((dr - d1) * (h - h1)) / (hr - h1))]
  const l = x0 + (left?.run ?? 0),
    r = x1 - (right?.run ?? 0)
  const cut = (end: End | undefined, x: number, f: typeof front) => (end?.at ? [f(x, end.at)] : [])
  pitch(
    k,
    [front(x0, h0), front(x1, h0), ...cut(right, x1, front), [r, hr, -dr], [l, hr, -dr], ...cut(left, x0, front)],
    tint
  )
  pitch(
    k,
    [back(x1, h1), back(x0, h1), ...cut(left, x0, back), [l, hr, -dr], [r, hr, -dr], ...cut(right, x1, back)],
    tint
  )
  for (const [end, x, top] of [
    [left, x0, l],
    [right, x1, r],
  ] as const) {
    if (!end) continue
    pitch(k, [front(x, end.at ?? h0), back(x, end.at ?? h1), [top, hr, -dr]], tint)
    for (const f of [front, back])
      strip(k, f(x, end.at ?? (f === front ? h0 : h1)), [top, hr, -dr], 0.09, 0.2, tint, 0)
  }
  k.box((l + r) / 2, hr + 0.03, -dr, r - l + 0.1, 0.12, 0.26, tint)
}

export type Unit = {
  l: number
  r: number
  goods: Display
  trim: string
  /** Middle and width of the door, and whether it has two leaves. */
  door?: [x: number, w: number]
  clearDoor?: boolean
}
/** Shop window and door set back between the piers, standing on the pavement. */
export function shop(k: Kit, u: Unit, grade: (x: number) => number, head: number, i: number, z = -0.44) {
  const parts: [number, number, boolean][] = []
  if (u.door) {
    const [x, w] = u.door
    if (x - w / 2 - u.l > 0.5) parts.push([u.l, x - w / 2, false])
    parts.push([x - w / 2, x + w / 2, true])
    if (u.r - x - w / 2 > 0.5) parts.push([x + w / 2, u.r, false])
    // A strip too narrow for a window is closed with a panel.
    for (const [a, b] of [
      [u.l, x - w / 2],
      [x + w / 2, u.r],
    ])
      if (b - a > 0.02 && b - a <= 0.5) k.box((a + b) / 2, (grade((a + b) / 2) + head) / 2 - 0.1, z - 0.06, b - a, head - grade((a + b) / 2) + 0.2, 0.2, u.trim)
  } else parts.push([u.l, u.r, false])
  // Ceiling of the recess behind the board.
  k.box((u.l + u.r) / 2, head + 0.02, z - 0.02, u.r - u.l, 0.05, 0.6, u.trim)
  parts.forEach(([l, r, door], j) => {
    const x = (l + r) / 2,
      foot = door ? grade(x) : Math.min(grade(l), grade(r))
    k.at(x, foot, door ? z - 0.12 : z, 0, () => {
      if (door) {
        glazedEntrance(k, r - l - 0.02, head - foot, u.trim, r - l > 1.3, u.clearDoor)
        if (u.clearDoor) {
          // Return the jambs to the recessed leaves, including the fanlight.
          for (const s of sides) k.box(s * ((r - l) / 2 - 0.012), (head - foot) / 2, 0.238, 0.049, head - foot, 0.369, u.trim)
        }
        k.box(0, -0.12, 0.22, r - l, 0.24, 0.72, 'stone:#aaa396')
      } else {
        displayCase(k, r - l, head - foot, u.trim, u.goods, i * 2 + j)
        k.box(0, -0.2, 0.15, r - l, 0.42, 0.3, u.trim)
      }
    })
  })
}

/** A window of plain panes: one sheet of glass behind square bars. */
export function panes(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  paint: string,
  { stile = 0.08, bar = 0.028, glass = 'glass:#3c4650', meet = [] as number[] } = {}
) {
  k.box(x, y, z, w - 0.02, h - 0.02, 0.03, glass)
  for (const s of sides) {
    k.box(x + (s * (w - stile)) / 2, y, z + 0.03, stile, h, 0.08, paint)
    k.box(x, y + (s * (h - stile)) / 2, z + 0.03, w - 2 * stile, stile, 0.08, paint)
  }
  for (let i = 1; i < cols; i++)
    k.box(x + (i / cols - 0.5) * (w - stile), y, z + 0.028, bar, h - 2 * stile, 0.04, paint)
  for (let i = 1; i < rows; i++) {
    const thick = meet.includes(i)
    k.box(
      x,
      y + (i / rows - 0.5) * (h - stile),
      z + 0.026,
      w - 2 * stile,
      thick ? 0.075 : bar,
      thick ? 0.07 : 0.036,
      paint
    )
  }
}

/** Round rainwater pipe with its brackets. */
export function pipe(k: Kit, x: number, low: number, high: number, z = 0.1, paint = gutter) {
  k.cyl(x, (low + high) / 2, z, 0.05, 0.05, high - low, paint, 7)
  for (let y = low + 1.1; y < high - 0.2; y += 1.9) k.box(x, y, z - 0.03, 0.17, 0.06, 0.12, paint)
}

/** Rooflight lying on the front slope. D is the depth of its middle and TILT the pitch. */
export function rooflight(k: Kit, x: number, d: number, y: number, w: number, long: number, tilt: number) {
  const [s, c] = [Math.sin(tilt), Math.cos(tilt)]
  k.box(x, y + 0.05 * c, -d + 0.05 * s, w + 0.14, 0.1, long + 0.14, 'metal:#4a4b4b', tilt)
  k.box(x, y + 0.095 * c, -d + 0.095 * s, w - 0.02, 0.03, long - 0.02, 'glass:#a7bac4', tilt)
}

/**
 * Flats over shops of the early 1980s: buff brick, canted balconies on brick
 * corbels, and one brown tiled slope that comes down over them in hoods.
 */
export function flatsOverShops(
  k: Kit,
  p: Plot,
  o: { count: number; eaves: number; slope: number; shops: Unit[]; head?: number }
) {
  const { w, base, grade } = p,
    { count, eaves, slope, head = 3.5 } = o,
    u = w / count,
    beam = 3.95,
    tilt = Math.atan(slope),
    roof = (d: number) => eaves + slope * d
  // Piers, the brick beam over the shop windows and what stands behind them.
  const piers = [...new Set(o.shops.flatMap((s) => [s.l, s.r]))]
  for (const x of piers.filter((x) => x < 0.6 || x > w - 0.6)) {
    const [l, r] = x < 0.6 ? [0, x] : [x, w]
    k.box((l + r) / 2, (base + head) / 2, -0.28, r - l, head - base, 0.56, buff)
  }
  o.shops.forEach((s, i) => {
    const next = o.shops[i + 1]
    if (next) k.box((s.r + next.l) / 2, (base + head) / 2, -0.28, next.l - s.r, head - base, 0.56, buff)
    shop(k, s, grade, head, i)
  })
  k.box(w / 2, (head + beam) / 2, -0.3, w, beam - head, 0.6, buff)
  k.box(w / 2, head + 0.02, -0.2, w - 0.4, 0.05, 0.36, black)
  for (let i = 0; i < count; i++)
    k.at(i * u, 0, 0, 0, () => {
      const [l, m, r] = [0.3, u * 0.66, u * 0.79],
        deep = 0.75
      // Recessed wall behind the balcony, its canted end and the pier beside it.
      side(k, [0, 0], [l, deep], (q) => plate(k, rect(0, beam, q, eaves), [], buff))
      k.at(0, 0, -deep, 0, () => {
        plate(k, rect(l, beam, m, roof(deep)), [], buff)
        panes(k, 1.45, 5.55, 0.02, 1.6, 2, 2, 1, brown, { stile: 0.09, bar: 0.09 })
        panes(k, 2.75, 5.4, 0.02, 0.62, 1.8, 1, 1, brown)
      })
      side(k, [m, deep], [r, 0], (q) =>
        plate(k, [[0, beam], [q, beam], [q, eaves], [0, roof(deep)]], [], buff)
      )
      plate(k, rect(r, beam, u, eaves), [], buff)
      panes(k, (r + u) / 2, 5.35, 0.02, 0.5, 1.5, 1, 1, brown)
      balcony(k, u * 0.75)
      hood(k, u, eaves, slope)
      pipe(k, u - 0.16, beam + 0.05, eaves - 0.4, 0.09)
      // Two low rooflights, a higher one, and a long one near the ridge.
      const glass: Vec2[] = [
        [0.24, 1.5],
        [0.42, 1.9],
        [0.72, 2.5],
        [i % 2 ? 0.3 : 0.55, 4.6],
      ]
      for (const [t, d] of glass) rooflight(k, u * t, d, roof(d), 0.72, d > 4 ? 1.5 : 1.15, tilt)
      if (i % 2) k.cyl(u * 0.86, roof(5.4) + 0.3, -5.4, 0.06, 0.06, 0.7, gutter, 6)
    })
}
export const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]

/** Cream concrete front on a brick tray that tapers back to the wall. */
function balcony(k: Kit, w: number) {
  const plan = (inset: number, out: number): Vec2[] => [
    [0.12 + inset, 0],
    [0.7 + inset, out],
    [w - 0.7 - inset, out],
    [w - 0.12 - inset, 0],
  ]
  const [low, top] = [plan(0.24, 0.5), plan(0, 1)],
    [y0, y1] = [3.96, 4.52]
  for (let i = 1; i < 4; i++) {
    const [a, b, c, d] = [low[i - 1], low[i], top[i], top[i - 1]]
    const q: Point[] = [
      [a[0], y0, a[1]],
      [b[0], y0, b[1]],
      [c[0], y1, c[1]],
      [d[0], y1, d[1]],
    ]
    pitchOut(k, q, buff)
  }
  const flat = (ring: Vec2[], y: number, tint: string) => pitch(k, ring.map(([x, z]): Point => [x, y, z]), tint)
  flat(low, y0, brown)
  flat([[0.3, -0.75], ...top, [w - 0.12, -0.75]], y1, 'stone:#a69e90')
  for (let i = 1; i < 4; i++) {
    const [a, b] = [top[i - 1], top[i]]
    along(k, a, b, (l) => {
      k.box(l / 2, 5.02, -0.07, l + 0.02, 0.74, 0.14, cream)
      k.box(l / 2, 5.5, -0.07, l + 0.06, 0.13, 0.2, cream)
      k.box(l / 2, 4.55, -0.07, l, 0.1, 0.16, buff)
      for (const x of [0.12, l - 0.12]) k.box(x, 5.42, -0.07, 0.08, 0.1, 0.08, brown)
    })
  }
}

/** A flat or leaning face with brick courses that stay level. */
function pitchOut(k: Kit, q: Point[], tint: string) {
  const l = Math.hypot(q[1][0] - q[0][0], q[1][2] - q[0][2]),
    uv: Vec2[] = [
      [0, q[0][1]],
      [l, q[0][1]],
      [l, q[2][1]],
      [0, q[2][1]],
    ]
  k.tri(q[0], q[1], q[2], tint, [uv[0], uv[1], uv[2]])
  k.tri(q[0], q[2], q[3], tint, [uv[0], uv[2], uv[3]])
}

/** The slope carried forward, further at the right end, on a bent strut. */
function hood(k: Kit, u: number, eaves: number, slope: number) {
  const at = (x: number, d: number, drop = 0): Point => [x, eaves + slope * d - drop, -d]
  const [l, r, a, b] = [0.04, u - 0.06, -0.12, -0.95]
  const ring = (drop: number): Point[] => [at(l, a, drop), at(r, b, drop), at(r, 0.02, drop), at(l, 0.02, drop)]
  pitch(k, ring(0), tile)
  pitch(k, ring(0.13), brown)
  strip(k, at(l, a, 0.07), at(r, b, 0.07), 0.16, 0.05, brown)
  strip(k, at(r, b, 0.07), at(r, 0.02, 0.07), 0.16, 0.05, brown)
  strip(k, at(l, 0.02, 0.07), at(l, a, 0.07), 0.16, 0.05, brown)
  const y = eaves + slope * b - 0.2
  k.rod(r - 0.35, y + 0.04, 0.72, r - 0.35, y - 0.1, 0.4, 0.045, gutter, 6)
  k.rod(r - 0.35, y - 0.1, 0.4, r - 0.35, y - 0.75, 0.04, 0.045, gutter, 6)
}

/** Rear elevation in bands of one storey, with service doors at the foot. */
export function backFront(
  k: Kit,
  w: number,
  foot: number,
  top: number,
  { storey = 2.8, paint = brown, doors = true, every = 3.4, from = 0 } = {}
) {
  const n = Math.max(1, Math.round(w / every))
  for (let i = 0; i < n; i++) {
    const x = (w * (i + 0.5)) / n
    if (doors && !from) {
      if (i % 3 === 1) {
        k.box(x, foot + 1.35, 0.045, 2.3, 2.7, 0.06, 'grate:#7d8182')
        k.box(x, foot + 2.76, 0.05, 2.5, 0.14, 0.12, 'stone:#b7ac98')
      } else {
        k.box(x, foot + 1.05, 0.045, 1, 2.1, 0.06, paint)
        k.box(x, foot + 2.2, 0.05, 1.2, 0.14, 0.12, 'stone:#b7ac98')
      }
    }
    for (let y = Math.max(from, foot + 3.4); y + 1.5 < top; y += storey) {
      panes(k, x, y + 0.7, 0.02, 1.3, 1.25, 2, 1, paint)
      k.box(x, y, 0.06, 1.5, 0.09, 0.2, 'stone:#b7ac98')
    }
  }
}
