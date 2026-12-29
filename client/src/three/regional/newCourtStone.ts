import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { fill, headLine, light, parallel, pierced, quad, type Light, type Point } from './selwynStone'

// Masonry in the Perpendicular manner of Rickman and Hutchinson, shared by
// the ranges, tower and cloister of New Court. Heights are metres above the
// datum of the plan. +Z faces out of a wall and X runs from left to right.
export const both = [-1, 1]
/** Ketton stone, cream on the walls and greyer where the weather reaches it. */
export const ketton = 'stone:#f0eef0'
export const pale = 'stone:#fffaf6'
export const parapet = 'stone:#cdc9c4'
export const dressed = 'stone:#dcd6cd'
export const aged = 'stone:#a79e90'
export const deep = 'stone:#8d7a62'
export const gault = 'stock:#b9bbb8'
// The slate behind the pale crenellations reads as a narrow charcoal band.
export const slates = 'slate:#736b61'
export const lead = 'matte:#62686d'
export const pipe = 'enamel:#5c6468'
export const iron = 'enamel:#20231f'
export const glass = 'glass:#3b4654'
export const casementGlass = 'glass:#57534f'
const paintedBars = '#cec8bd'
// Across North Paddock one step of a 24-bit depth buffer can exceed
// 20 mm. Seat the glazing behind the front edges of the painted bars.
export const barDepth = 0.045
export const white = '#dedcd3'
export const oak = 'matte:#33291f'

export type Profile = [out: number, y: number][]

/**
 * A moulding along a plan, which runs from left to right as seen from outside.
 * Each point of the profile lies a distance out from the plan, at its height.
 */
export function course(
  k: Kit,
  plan: Vec2[],
  profile: Profile,
  tint: string,
  { closed = false, caps = !closed, shade }: { closed?: boolean; caps?: boolean; shade?: number[] } = {}
) {
  const n = plan.length,
    sides = closed ? n : n - 1
  const normal = (i: number): Vec2 => {
    const [a, b] = plan[(i + n) % n],
      [c, d] = plan[(i + 1 + n) % n],
      l = Math.hypot(c - a, d - b)
    return [-(d - b) / l, (c - a) / l]
  }
  const mitre = (i: number): Vec2 => {
    const before = closed || i > 0 ? normal(i - 1) : normal(i),
      after = closed || i < n - 1 ? normal(i) : normal(i - 1),
      f = 1 + before[0] * after[0] + before[1] * after[1]
    return [(before[0] + after[0]) / f, (before[1] + after[1]) / f]
  }
  const ways = plan.map((_, i) => mitre(i))
  const point = (i: number, [out, y]: Profile[number]): Point => {
    const j = i % n
    return [plan[j][0] + out * ways[j][0], y, plan[j][1] + out * ways[j][1]]
  }
  let run = 0
  for (let i = 0; i < sides; i++) {
    const a = plan[i],
      b = plan[(i + 1) % n],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    let up = profile[0][1]
    for (let j = 1; j < profile.length; j++) {
      const p = profile[j - 1],
        q = profile[j],
        next = up + Math.hypot(q[0] - p[0], q[1] - p[1])
      const s = shade && ([shade[j - 1], shade[j]] as const)
      const corners = [point(i, p), point(i + 1, p), point(i + 1, q), point(i, q)] as const
      const uv: Vec2[] = [
        [run, up],
        [run + w, up],
        [run + w, next],
        [run, next],
      ]
      k.tri(corners[0], corners[1], corners[2], tint, [uv[0], uv[1], uv[2]], s && [s[0], s[0], s[1]])
      k.tri(corners[0], corners[2], corners[3], tint, [uv[0], uv[2], uv[3]], s && [s[0], s[1], s[1]])
      up = next
    }
    run += w
  }
  if (caps && !closed)
    for (const i of [0, n - 1]) {
      const at = profile.map((p) => point(i, p))
      const uv = profile.map(([o, y]): Vec2 => [o, y])
      for (let j = 2; j < at.length; j++) {
        if (i) k.tri(at[0], at[j], at[j - 1], tint, [uv[0], uv[j], uv[j - 1]])
        else k.tri(at[0], at[j - 1], at[j], tint, [uv[0], uv[j - 1], uv[j]])
      }
    }
}

/** A straight moulding on a wall. The profile measures out from the plane at z. */
export const strip = (k: Kit, l: number, r: number, z: number, profile: Profile, tint: string, caps = true) =>
  course(
    k,
    [
      [l, z],
      [r, z],
    ],
    profile,
    tint,
    { caps }
  )

/** A regular outline, with the middle of its first side towards +Z. */
export const ring = (x: number, z: number, reach: number, sides = 8, turn = 0): Vec2[] =>
  Array.from({ length: sides }, (_, i) => {
    const t = (2 * Math.PI * (i - 0.5)) / sides + turn,
      r = reach / Math.cos(Math.PI / sides)
    return [x + r * Math.sin(t), z + r * Math.cos(t)]
  })

/** A flat or pointed cover over an outline. */
export function cover(k: Kit, plan: Vec2[], y: number, tint: string, rise = 0) {
  const n = plan.length,
    x = plan.reduce((s, p) => s + p[0], 0) / n,
    z = plan.reduce((s, p) => s + p[1], 0) / n
  plan.forEach(([a, b], i) => {
    const [c, d] = plan[(i + 1) % n]
    k.tri([a, y, b], [c, y, d], [x, y + rise, z], tint)
  })
}

/** Run a painter along a wall from its left end to its right end in the plan. */
export function wall(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  k.at(a[0], 0, a[1], Math.atan2(-dz, dx), () => paint(Math.hypot(dx, dz)))
}

/** String courses and labels throw water off a slope over a hollow. */
export const string = (low: number, high: number, out = 0.13): Profile => [
  [0, low],
  [out * 0.45, low + 0.02],
  [out, low + (high - low) * 0.42],
  [out, low + (high - low) * 0.6],
  [0, high],
]

/** A battlemented parapet from its string up to the copings, with a coped return in each gap. */
export function battlements(
  k: Kit,
  w: number,
  {
    foot,
    head,
    gap,
    top,
    back = head,
  }: { foot: number; head: number; gap: number; top: number; back?: number },
  { pitch = 0.96, slot = 0.32, thick = 0.3, tint = parapet, start = 0 } = {}
) {
  if (head > foot) {
    // A hollow under the projecting drip separates the merlons from the
    // wall. Carry the shadow round the court even beyond the shadow map.
    const h = head - foot
    course(
      k,
      [
        [start, 0],
        [w, 0],
      ],
      [
        [0, foot],
        [0.04, foot + 0.14 * h],
        [0.17, foot + 0.42 * h],
        [0.17, foot + 0.65 * h],
        [0.09, foot + 0.9 * h],
        [0, head],
      ],
      dressed,
      { shade: [0.25, 0.36, 0.47, 0.98, 1, 0.84] }
    )
  }
  const n = Math.max(1, Math.round((w - start) / pitch)),
    p = (w - start) / n
  const rear = -thick
  quad(k, [start, head, 0], [w, head, 0], [w, gap - 0.05, 0], [start, gap - 0.05, 0], tint)
  quad(k, [w, back, rear], [start, back, rear], [start, gap - 0.05, rear], [w, gap - 0.05, rear], tint)
  // The copings follow the outline of each merlon. They are plain blocks,
  // as nothing stands closer to them than the ground below.
  const mid = rear / 2
  for (let i = 0; i < n; i++) {
    const m = start + (i + 0.5) * p,
      half = (p - slot) / 2
    k.box(m, (gap + top - 0.17) / 2, mid, half * 2, top - gap - 0.07, thick, tint)
    k.box(m, top - 0.06, mid + 0.02, half * 2 + 0.11, 0.12, thick + 0.1, dressed)
    if (i) k.box(m - p / 2, gap - 0.05, mid + 0.02, slot, 0.09, thick + 0.1, aged)
  }
  for (const x of [start + slot / 4, w - slot / 4])
    k.box(x, gap - 0.05, mid + 0.02, slot / 2, 0.09, thick + 0.1, aged)
}

/** One stage of a buttress ends in a weathering that leads back to the next. */
export type Stage = { top: number; out: number }

/** A buttress standing out of the wall plane, with drips below each set-off.
 * One across a corner runs `back` to meet both walls. */
export function buttress(
  k: Kit,
  x: number,
  w: number,
  base: number,
  stages: Stage[],
  tint = pale,
  slope = 0.42,
  back = 0
) {
  const l = x - w / 2,
    r = x + w / 2
  let low = base
  stages.forEach(({ top, out }, i) => {
    const next = stages[i + 1]?.out ?? 0,
      foot = top - Math.min(slope, top - low)
    quad(k, [l, low, out], [r, low, out], [r, foot, out], [l, foot, out], tint)
    for (const s of both) {
      const u = s < 0 ? l : r,
        a: Point = [u, low, s < 0 ? -back : out],
        b: Point = [u, low, s < 0 ? out : -back]
      const uv: Vec2[] = [
        [a[2], low],
        [b[2], low],
        [b[2], foot],
        [a[2], foot],
      ]
      quad(k, a, b, [u, foot, b[2]], [u, foot, a[2]], tint, uv)
      const side: Vec2[] = [
        [-back, foot],
        [out, foot],
        [next, top],
        [-back, top],
      ]
      if (s > 0) side.reverse()
      const [o, p, q, t] = side.map(([z, y]): Point => [u, y, z])
      quad(k, o, p, q, t, tint, side)
    }
    // A steep slope between two rolls, as on every buttress of the front.
    strip(
      k,
      l - 0.035,
      r + 0.035,
      0,
      [
        [out, foot - 0.09],
        [out + 0.06, foot - 0.03],
        [out + 0.06, foot + 0.01],
        [next + (out - next) * 0.45 + 0.03, foot + (top - foot) * 0.6],
        [next + (out - next) * 0.45 + 0.05, foot + (top - foot) * 0.72],
        [next, top],
      ],
      aged,
      false
    )
    low = top
  })
}

/** A leaf on an edge: a block that leans out and up. */
function crocket(k: Kit, [x, y, z]: Point, [u, v]: Vec2, size: number, tint: string) {
  const turn = Math.atan2(u, v)
  k.box(
    x + u * size * 0.36,
    y + size * 0.3,
    z + v * size * 0.36,
    size * 0.6,
    size * 0.6,
    size * 0.95,
    tint,
    -0.75,
    turn
  )
}

/** A knop of leaves with a bud on it. */
export function finial(k: Kit, x: number, y: number, z: number, size: number, tint = dressed) {
  for (let i = 0; i < 4; i++) {
    const t = (i * Math.PI) / 2
    k.box(
      x + Math.sin(t) * size * 0.42,
      y + size * 0.42,
      z + Math.cos(t) * size * 0.42,
      size * 0.52,
      size * 0.36,
      size * 0.7,
      tint,
      -0.5,
      t
    )
  }
  k.cyl(x, y + size * 0.4, z, size * 0.44, size * 0.2, size * 0.8, tint, 8)
  k.cyl(x, y + size * 1.15, z, size * 0.05, size * 0.3, size * 0.8, tint, 8)
}
export const square = (x: number, z: number, half: number): Vec2[] => [
  [x - half, z + half],
  [x + half, z + half],
  [x + half, z - half],
  [x - half, z - half],
]

/** A crocketed pinnacle on a square shaft, with a gablet to each face. */
export function pinnacle(
  k: Kit,
  x: number,
  z: number,
  { foot, neck, top, half }: { foot: number; neck: number; top: number; half: number },
  { tint = dressed, levels = 5, turn = 0 } = {}
) {
  k.at(x, 0, z, turn, () => {
    const seat = neck - half * 0.4
    k.box(0, (foot + seat) / 2, 0, half * 2, seat - foot, half * 2, pale)
    const cap = top - (top - neck) * 0.13,
      a = half * 0.84
    // Gablets with an ogee outline stand clear of the spirelet.
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        const y = neck - half * 0.4,
          h = half * 3.1
        const line: Vec2[] = [
          [-half * 1.16, y],
          [-half * 0.62, y + h * 0.3],
          [-half * 0.24, y + h * 0.62],
          [0, y + h],
          [half * 0.24, y + h * 0.62],
          [half * 0.62, y + h * 0.3],
          [half * 1.16, y],
        ]
        const f = half * 1.08
        for (let j = 1; j < line.length; j++)
          k.tri([0, y, f], [line[j][0], line[j][1], f], [line[j - 1][0], line[j - 1][1], f], tint)
        k.tri(
          [-half * 0.62, y + 0.02, f + 0.006],
          [half * 0.62, y + 0.02, f + 0.006],
          [0, y + h * 0.62, f + 0.006],
          deep
        )
        crocket(k, [0, y + h * 0.9, f - 0.02], [0, 1], half * 0.7, tint)
      })
    // The spirelet itself. Its four corners stand on the diagonals.
    k.cyl(0, (seat + cap) / 2, 0, a * 0.24, a * 1.414, cap - seat, tint, 4, 0, Math.PI / 4)
    const rise = cap - neck
    for (let j = 0; j < levels; j++) {
      const f = 0.24 + (0.7 * j) / levels,
        y = neck + rise * f,
        r = a * (1 - f * 0.84)
      for (let i = 0; i < 4; i++) {
        const t = Math.PI / 4 + (i * Math.PI) / 2
        crocket(
          k,
          [Math.sin(t) * r * 1.3, y - half * 0.2, Math.cos(t) * r * 1.3],
          [Math.sin(t), Math.cos(t)],
          half * (0.8 - 0.3 * f),
          tint
        )
      }
    }
    finial(k, 0, cap - half * 0.2, 0, (top - cap) * 0.68, tint)
  })
}

/** Octagonal flues on a moulded block. The row runs along X. */
export function chimneys(
  k: Kit,
  x: number,
  z: number,
  turn: number,
  { count, foot, base, cap, top }: { count: number; foot: number; base: number; cap: number; top: number },
  spacing = 0.62,
  r = 0.25
) {
  k.at(x, 0, z, turn, () => {
    const w = (count - 1) * spacing + 0.84
    k.box(0, (foot + base) / 2 - 0.05, 0, w, base - foot - 0.1, 0.84, dressed)
    k.box(0, foot + 0.18, 0, w + 0.12, 0.36, 0.96, dressed)
    k.box(0, base - 0.09, 0, w + 0.12, 0.1, 0.96, aged)
    k.box(0, base - 0.02, 0, w - 0.1, 0.05, 0.74, aged)
    const across = r / Math.cos(Math.PI / 8)
    for (let i = 0; i < count; i++) {
      const u = ((1 - count) * spacing) / 2 + i * spacing
      const ringed = (low: number, high: number, by: number, tint: string, lean = 0) =>
        k.cyl(u, (low + high) / 2, 0, across + by + lean, across + by, high - low, tint, 8, 0, Math.PI / 8)
      ringed(base - 0.02, cap, 0, dressed)
      ringed(base, base + 0.12, 0.04, dressed)
      ringed(cap - 0.04, cap + 0.06, 0.02, dressed, 0.05)
      ringed(cap + 0.12, top - 0.05, 0.05, aged, 0.05)
      ringed(cap + 0.05, cap + 0.13, 0.03, dressed)
      ringed(top - 0.06, top + 0.01, -0.09, '#2b2825')
    }
  })
}

// Half of the head of a light, with a lobe on either side of each cusp. The
// second number rises from the springing in half widths.
const lobes: Vec2[] = [
  [1, 0],
  [0.94, 0.28],
  [0.7, 0.38],
  [0.72, 0.74],
  [0.38, 0.94],
  [0.28, 1.2],
  [0, 1.38],
]

/** Pierced stone with a cusped arch below and a square top, sunk in each spandrel. */
export function cinquefoil(
  k: Kit,
  x: number,
  spring: number,
  r: number,
  top: number,
  z: number,
  tint = dressed,
  double = true
) {
  const tall = Math.min(1, (top - spring - 0.02) / (1.38 * r))
  const layer = (f: number, d: number, finish: string) => {
    for (const s of both) {
      const corner: Point = [x + s * r, top, d]
      const line = lobes.map(([u, v]): Point => [x + s * u * r * f, spring + v * r * tall * f, d])
      line.push([x, top, d])
      if (f < 1) line.unshift([x + s * r, spring, d])
      for (let i = 1; i < line.length; i++)
        if (s > 0) k.tri(corner, line[i], line[i - 1], finish)
        else k.tri(corner, line[i - 1], line[i], finish)
    }
  }
  if (double) layer(0.88, z - 0.06, aged)
  layer(1, z, tint)
  for (const s of both) {
    const a: Point = [x + s * r * 0.92, top - 0.02, z + 0.004],
      b: Point = [x + s * r * 0.92, spring + r * tall * 0.62, z + 0.004],
      c: Point = [x + s * r * 0.3, top - 0.02, z + 0.004]
    if (s > 0) k.tri(a, c, b, deep)
    else k.tri(a, b, c, deep)
  }
}

// The stone hood shades the top of the glazing. Use plain reflective glass
// behind the physical lozenges to avoid a second, conflicting diamond pattern.
export function latticePane(
  k: Kit,
  l: number,
  r: number,
  sill: number,
  head: number,
  z: number,
  blind = false
) {
  quad(
    k,
    [l, head, z],
    [l, sill, z],
    [r, sill, z],
    [r, head, z],
    blind ? ketton : casementGlass,
    undefined,
    blind ? undefined : [0.56, 1]
  )
}

/** Panes like long lozenges between two narrow borders, in white painted bars. */
export function lattice(
  k: Kit,
  x: number,
  low: number,
  high: number,
  w: number,
  z: number,
  tint = paintedBars,
  bar = 0.022,
  ties = true
) {
  const line = (a: number, b: number, c: number, d: number, t = bar) => {
    const l = Math.hypot(c - a, d - b),
      p = ((d - b) / l) * t * 0.5,
      q = ((c - a) / l) * t * 0.5
    quad(k, [a + p, b - q, z], [c + p, d - q, z], [c - p, d + q, z], [a - p, b + q, z], tint)
  }
  const h = high - low,
    n = Math.max(2, Math.round(h / 0.47)),
    p = h / n,
    side = w * 0.31
  for (const s of both) {
    line(x + (s * w) / 2, low, x + (s * w) / 2, high, 0.05)
    line(x + s * side, low, x + s * side, high)
  }
  line(x - w / 2, low + 0.02, x + w / 2, low + 0.02, 0.05)
  for (let i = 0; i < n; i++) {
    const y = low + i * p
    for (const s of both) {
      line(x, y, x + s * side, y + p / 2)
      line(x + s * side, y + p / 2, x, y + p)
    }
    // One bar crosses both borders at the wide part of each lozenge.
    if (ties) for (const s of both) line(x + s * side, y + p / 2, x + (s * w) / 2, y + p / 2)
  }
}

export type Casement = {
  x: number
  /** Number of lights side by side. */
  n: number
  sill: number
  top: number
  /** Height of the label over the window. */
  label?: number
  /** Width of one light. */
  w?: number
  /** A blind window keeps its tracery over a stone bed. */
  blind?: boolean
}
const mull = 0.15
export const across = ({ n, w = 0.54 }: Casement) => n * w + (n - 1) * mull
/** The opening to cut in the wall for a window. */
export const hole = (c: Casement): Light =>
  light(c.x, across(c) + 0.26, c.sill - 0.13, c.top + 0.11, 0, 0, dressed)

/** A label with returns, turned out at the foot. */
export function label(k: Kit, x: number, half: number, y: number, drop: number, tint = aged) {
  const m = half + 0.09
  k.box(x, y - 0.065, 0.045, 2 * m + 0.1, 0.13, 0.11, tint)
  for (const s of both) {
    k.box(x + s * m, y - 0.1 - drop / 2, 0.04, 0.1, drop, 0.09, tint)
    k.box(x + s * (m + 0.06), y - drop - 0.02, 0.045, 0.22, 0.11, 0.11, tint)
  }
}

/** Everything inside and around a square-headed window. The wall is cut with `hole`. */
export function casement(
  k: Kit,
  c: Casement,
  { fine = true, drop = 0.42, ties = fine }: { fine?: boolean; drop?: number; ties?: boolean } = {}
) {
  const w = c.w ?? 0.54,
    all = across(c),
    l = c.x - all / 2,
    r = c.x + all / 2,
    back = -0.22
  const L = l - 0.13,
    R = r + 0.13,
    low = c.sill - 0.13,
    high = c.top + 0.11
  // Hollow jambs and head, and a sill that sheds the rain.
  quad(k, [L, low, 0], [l, c.sill, back], [l, c.top, back], [L, high, 0], dressed, undefined, [1, 0.6])
  quad(k, [r, c.sill, back], [R, low, 0], [R, high, 0], [r, c.top, back], dressed, undefined, [0.6, 1])
  quad(k, [l, c.top, back], [r, c.top, back], [R, high, 0], [L, high, 0], aged, undefined, [0.7, 0.8])
  quad(k, [L, low, 0], [R, low, 0], [r, c.sill, back], [l, c.sill, back], pale)
  k.box(c.x, low - 0.04, 0.02, R - L + 0.08, 0.08, 0.08, dressed)
  // Clear the second row of cusps, 60 mm behind the head.
  const recess = c.blind ? 0.07 : 0.085 + barDepth,
    pane = back - recess,
    rise = Math.min(w * 0.7, (c.top - c.sill) * 0.42)
  // Keep the same angular cover behind the stone on the oblique returns.
  latticePane(k, l - 3.2 * recess, r + 3.2 * recess, c.sill - 2 * recess, c.top + 4.3 * recess, pane, c.blind)
  for (let i = 0; i < c.n; i++) {
    const x = l + w / 2 + i * (w + mull)
    // High on the plainer fronts the short ties of the lozenges are too thin to see.
    if (!c.blind) lattice(k, x, c.sill, c.top - rise * 0.2, w - 0.02, pane + barDepth, paintedBars, 0.022, ties)
    cinquefoil(k, x, c.top - rise, w / 2, c.top, back, dressed, fine)
    if (i) mullion(k, x - w / 2 - mull / 2, c.sill, c.top, back + 0.055, mull, pane, pale)
  }
  if (c.label !== undefined) label(k, c.x, all / 2 + 0.13, c.label, drop)
}

/** An upright with a narrow face between two splays. */
export function mullion(
  k: Kit,
  x: number,
  low: number,
  high: number,
  z: number,
  w: number,
  back: number,
  tint = dressed
) {
  const f = w * 0.24,
    b = w / 2
  quad(k, [x - f, low, z], [x + f, low, z], [x + f, high, z], [x - f, high, z], tint)
  quad(k, [x - b, low, back], [x - f, low, z], [x - f, high, z], [x - b, high, back], tint, undefined, [0.7, 1])
  quad(k, [x + f, low, z], [x + b, low, back], [x + b, high, back], [x + f, high, z], tint, undefined, [1, 0.7])
}

/** Tracery with an arris to the front and a flat back. */
export function rib(k: Kit, line: Vec2[], z: number, w: number, d: number, tint = dressed) {
  const n = line.length
  const side = (i: number, reach: number): Vec2 => {
    const [a, b] = line[Math.max(0, i - 1)],
      [c, e] = line[Math.min(n - 1, i + 1)],
      l = Math.hypot(c - a, e - b) || 1
    return [line[i][0] - (reach * (e - b)) / l, line[i][1] + (reach * (c - a)) / l]
  }
  for (let i = 1; i < n; i++) {
    const [a, b] = [i - 1, i]
    const at = (j: number, s: number): Point => [...side(j, (s * w) / 2), z - d / 2],
      arris = (j: number): Point => [...line[j], z + d / 2]
    quad(k, arris(a), arris(b), at(b, 1), at(a, 1), tint)
    quad(k, at(a, -1), at(b, -1), arris(b), arris(a), tint)
    quad(k, at(b, -1), at(a, -1), at(a, 1), at(b, 1), tint)
  }
}

/** A flat bar on a panelled wall, seen from the front alone. */
export function fillet(k: Kit, line: Vec2[], z: number, w: number, d: number, tint = dressed) {
  const n = line.length
  const side = (i: number, reach: number): Vec2 => {
    const [a, b] = line[Math.max(0, i - 1)],
      [c, e] = line[Math.min(n - 1, i + 1)],
      l = Math.hypot(c - a, e - b) || 1
    return [line[i][0] - (reach * (e - b)) / l, line[i][1] + (reach * (c - a)) / l]
  }
  for (let i = 1; i < n; i++) {
    const at = (j: number, s: number, y: number): Point => [...side(j, (s * w) / 2), y]
    const [a, b] = [i - 1, i],
      top: Point = [...line[a], z + d],
      end: Point = [...line[b], z + d]
    quad(k, top, end, at(b, 1, z), at(a, 1, z), tint)
    quad(k, at(a, -1, z), at(b, -1, z), end, top, tint)
  }
}

/** Four cusps within a circle, on a sunk bed or as open tracery. */
export function roundel(
  k: Kit,
  x: number,
  y: number,
  r: number,
  z: number,
  d = 0.05,
  tint = dressed,
  bed?: string
) {
  const n = 8,
    at = (i: number, f: number, h: number): Point => {
      const t = (2 * Math.PI * (i + 0.5)) / n
      return [x + r * f * Math.sin(t), y + r * f * Math.cos(t), h]
    }
  // The bed stands a little clear of the wall behind it, or the two would flicker.
  const face = z + 0.012
  if (bed) for (let i = 2; i < n; i++) k.tri(at(0, 0.95, face), at(i, 0.95, face), at(i - 1, 0.95, face), bed)
  for (let i = 0; i < n; i++) {
    quad(k, at(i, 0.86, z + d), at(i, 1, z + d * 0.4), at(i + 1, 1, z + d * 0.4), at(i + 1, 0.86, z + d), tint)
    quad(
      k,
      at(i + 1, 0.78, z),
      at(i, 0.78, z),
      at(i, 0.86, z + d),
      at(i + 1, 0.86, z + d),
      tint,
      undefined,
      [0.65, 1]
    )
  }
  for (let i = 0; i < 4; i++) {
    const t = Math.PI / 4 + (i * Math.PI) / 2,
      p = (f: number, a: number, h: number): Point => [
        x + r * f * Math.sin(t + a),
        y + r * f * Math.cos(t + a),
        h,
      ]
    k.tri(p(0.84, -0.5, z + d * 0.7), p(0.3, 0, z + d * 0.9), p(0.84, 0.5, z + d * 0.7), tint)
  }
}

/** Two centred arch: rise from the springing for a half width, as steep as the original. */
export const arch = (
  x: number,
  half: number,
  sill: number,
  spring: number,
  rise: number,
  depth: number,
  lining = dressed
) => light(x, half * 2, sill, spring, rise, depth, lining)

/** Recessed orders of an arch from the wall face inwards. Each is a flat and a splay. */
export function orders(
  k: Kit,
  o: Light,
  reach: number,
  z: number,
  depth: number,
  count: number,
  tints: string[]
) {
  const line = (by: number): Vec2[] => {
    const p = parallel(o, by),
      head = headLine(p, 6)
    return [[p.x - p.w / 2, o.sill], ...head, [p.x + p.w / 2, o.sill]]
  }
  for (let i = 0; i < count; i++) {
    const outer = line(reach * (1 - i / count)),
      mid = line(reach * (1 - (i + 0.45) / count)),
      inner = line(reach * (1 - (i + 1) / count)),
      a = z - (depth * i) / count,
      b = a - (depth / count) * 0.25,
      c = z - (depth * (i + 1)) / count,
      tint = tints[i % tints.length]
    for (let j = 1; j < outer.length; j++) {
      const at = (l: Vec2[], n: number, y: number): Point => [...l[n], y]
      const run = j * 0.4,
        uv = (s: number, t: number): Vec2[] => [
          [run, s],
          [run + 0.4, s],
          [run + 0.4, t],
          [run, t],
        ]
      quad(
        k,
        at(mid, j - 1, b),
        at(mid, j, b),
        at(outer, j, a),
        at(outer, j - 1, a),
        tint,
        uv(0, 0.1),
        [0.92, 1]
      )
      quad(
        k,
        at(inner, j - 1, c),
        at(inner, j, c),
        at(mid, j, b),
        at(mid, j - 1, b),
        tint,
        uv(0.1, 0.3),
        [0.6, 0.92]
      )
    }
  }
}

/** A hood mould around a pointed head, with a stop at each end. */
export function hoodMould(
  k: Kit,
  o: Light,
  by: number,
  z: number,
  w: number,
  d: number,
  tint = aged,
  drop = 0
) {
  const p = parallel(o, by),
    head = headLine(p, 7)
  const line: Vec2[] = drop
    ? [[p.x - p.w / 2, p.spring - drop], ...head, [p.x + p.w / 2, p.spring - drop]]
    : head
  fillet(k, line, z, w, d, tint)
  for (const s of both)
    k.box(p.x + s * (p.w / 2 + 0.05), p.spring - drop - 0.05, z + d * 0.45, 0.24, 0.13, d, tint)
}

export { fill, headLine, light, parallel, pierced, quad, type Light, type Point }
