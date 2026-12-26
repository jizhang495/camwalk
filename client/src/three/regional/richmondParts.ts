import type { Feature, Vec2 } from '../../geo'
import { masonry, opening, panel, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import { plainSash, sashWindow, type SashLights } from '../blocks/sashWindow'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { roundHead } from './jesusLaneHouses'
import { cut, downpipe, leaves, stack } from './tenisonMasonry'

// Parts for the two terraces that stand back to back between Richmond Terrace and
// St John's Road. Heights are metres above the pavement in front of each terrace.
// A row is drawn from its left end: x runs along the front, d is the depth behind it.
export const bare = 'stock:#b3b8ae',
  painted = 'paintedStock:#e4decf',
  cream = 'paintedStock:#ddd1b2',
  white = '#ece9df',
  black = 'enamel:#1f2123',
  lead = 'metal:#aeb6bd',
  slates = 'slate:#c4c1be',
  warmSlates = 'slate:#d6cdc4',
  darkGreen = '#1f3b30',
  stoneSlates = 'slate:#e2d3b4'
const dullLead = 'metal:#8b9094'
const both = [-1, 1]
export const eaves = 5.9,
  ridge = 8.55,
  over = 0.2,
  /** Underside of the rooms over the passage. */
  ceiling = 2.95
const deep = 0.12

export type Row = ReturnType<typeof rowOf>
/** The frame of a front from a to b, seen from the street from left to right. */
export function rowOf(a: Vec2, b: Vec2, ground: number) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1])
  const dx = (b[0] - a[0]) / length,
    dz = (b[1] - a[1]) / length
  return {
    a,
    b,
    ground,
    length,
    map: (x: number, d: number): Vec2 => [a[0] + x * dx + d * dz, a[1] + x * dz - d * dx],
    local: ([x, z]: Vec2): Vec2 => [(x - a[0]) * dx + (z - a[1]) * dz, (x - a[0]) * dz - (z - a[1]) * dx],
  }
}

/** Paint a wall from a to b. The local origin is the left end at pavement level. */
export function onFace(
  k: Kit,
  site: Feature,
  ground: number,
  a: Vec2,
  b: Vec2,
  paint: (w: number, base: number, grade: (x: number) => number) => void
) {
  const level = foundationLevel(site),
    street = k.scope === 'district',
    lift = street ? ground - level : 0,
    yaw = yawOf(a, b)
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  const base = street ? wallProfile(a, b, level, -0.12).base - lift : -0.12
  const grade = (x: number) =>
    street ? walkHeight(a[0] + x * c + 0.3 * s, a[1] - x * s + 0.3 * c) - ground : 0
  k.at(a[0], lift, a[1], yaw, () => paint(Math.hypot(b[0] - a[0], b[1] - a[1]), base, grade))
}

/** A flat face of any slope. The hint points out of the building, the courses lie level. */
export function skin(k: Kit, points: Point[], hint: Point, tint: string) {
  let n: Point = [0, 0, 0]
  points.forEach((p, i) => {
    const q = points[(i + 1) % points.length]
    n[0] += (p[1] - q[1]) * (p[2] + q[2])
    n[1] += (p[2] - q[2]) * (p[0] + q[0])
    n[2] += (p[0] - q[0]) * (p[1] + q[1])
  })
  const size = Math.hypot(...n)
  if (size < 1e-6) return
  const flip = n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0 ? -1 : 1
  n = n.map((v) => (v * flip) / size) as Point
  const flat = Math.hypot(n[0], n[2])
  const h: Point = flat > 1e-4 ? [n[2] / flat, 0, -n[0] / flat] : [1, 0, 0]
  const t: Point = [n[1] * h[2] - n[2] * h[1], n[2] * h[0] - n[0] * h[2], n[0] * h[1] - n[1] * h[0]]
  const uv = (p: Point): [number, number] => [
    p[0] * h[0] + p[1] * h[1] + p[2] * h[2],
    p[0] * t[0] + p[1] * t[1] + p[2] * t[2],
  ]
  const ring = flip > 0 ? points : points.slice().reverse()
  for (let i = 2; i < ring.length; i++)
    k.tri(ring[0], ring[i - 1], ring[i], tint, [uv(ring[0]), uv(ring[i - 1]), uv(ring[i])])
}

/** Brickwork between two points along the front, with real openings. */
export function wall(
  k: Kit,
  l: number,
  r: number,
  base: number,
  top: number,
  tint: string,
  holes: Opening[],
  lining = white
) {
  const mid = (l + r) / 2
  k.at(mid, 0, 0, 0, () =>
    masonry(
      k,
      r - l,
      base,
      top,
      tint,
      holes.map((o) => ({ ...o, x: o.x - mid })),
      lining
    )
  )
}

function sill(k: Kit, x: number, w: number, y: number, tint = white) {
  k.box(x, y - 0.07, 0.03, w + 0.24, 0.14, 0.2, tint)
}
const hung = (k: Kit, x: number, w: number, low: number, head: number, lights: SashLights = 1) =>
  sashWindow(k, x, (low + head) / 2, -deep, w, head - low, lights, white)

/** Painted head with a shallow curve over each light and an ear at each end. */
export function hump(k: Kit, x: number, w: number, head: number, lights: 1 | 2, tint = white, z = 0.03) {
  const span = w / lights
  for (let i = 0; i < lights; i++) {
    const c = x + (i - (lights - 1) / 2) * span
    const l = c - span / 2 - (i ? 0 : 0.12),
      r = c + span / 2 + (i === lights - 1 ? 0.12 : 0)
    const stops = [l, ...[-1, -0.6, -0.2, 0.2, 0.6, 1].map((t) => c + (t * span) / 2), r].filter(
      (v, j, all) => !j || v - all[j - 1] > 0.001
    )
    const lower = (v: number) => {
      const t = ((v - c) * 2) / span
      return Math.abs(t) > 1.001 ? head - 0.16 : head - 0.09 * t * t
    }
    const upper = (v: number) => {
      const t = (v - (l + r) / 2) / ((r - l) / 2)
      return head + 0.25 - 0.09 * t * t
    }
    for (let j = 1; j < stops.length; j++) {
      const [u, v] = [stops[j - 1], stops[j]]
      const ear = j === 1 && !i ? lower(u) : j === stops.length - 1 && i === lights - 1 ? lower(v) : undefined
      const [a, b] = [ear ?? lower(u), ear ?? lower(v)]
      sheet(k, [u, a, z], [v, b, z], [v, upper(v), z], [u, upper(u), z], tint)
      sheet(k, [u, upper(u), z], [v, upper(v), z], [v, upper(v), 0], [u, upper(u), 0], tint)
      sheet(k, [v, b, z], [u, a, z], [u, a, -0.06], [v, b, -0.06], tint, 0.8, 0.5)
    }
    for (const [e, on] of [
      [l, !i],
      [r, i === lights - 1],
    ] as const)
      if (on) k.box(e, head + 0.0, z / 2, 0.012, 0.32, z, tint)
  }
}

/** Sash or pair of sashes under the humped heads of the south end of St John's Road. */
export function humped(k: Kit, x: number, w: number, low: number, head: number, lights: 1 | 2, tint = white) {
  const each = lights === 2 ? (w - 0.14) / 2 : w
  for (let i = 0; i < lights; i++) hung(k, x + (i - (lights - 1) / 2) * (each + 0.14), each, low, head)
  if (lights === 2) k.box(x, (low + head) / 2, -0.04, 0.14, head - low, 0.15, white)
  hump(k, x, w, head, lights, tint)
  sill(k, x, w, low)
  return opening(x, w, low, head, deep)
}

/** White flat arch cut to a splay, with ears, key and the small moulded block above. */
export function splayed(k: Kit, x: number, w: number, head: number, tint = white) {
  const z = 0.028,
    l = w / 2 + 0.05,
    t = w / 2 + 0.17,
    top = head + 0.36
  sheet(k, [x - l, head, z], [x + l, head, z], [x + t, top, z], [x - t, top, z], tint)
  sheet(k, [x - t, top, z], [x + t, top, z], [x + t, top, 0], [x - t, top, 0], tint)
  sheet(k, [x + l, head, z], [x - l, head, z], [x - l, head, 0], [x + l, head, 0], tint, 0.8)
  for (const s of both) k.box(x + s * (w / 2 + 0.005), head - 0.045, 0.008, 0.09, 0.1, 0.04, tint)
  k.box(x, head + 0.17, 0.02, 0.17, 0.42, 0.034, tint)
  k.box(x, top + 0.035, 0.03, 0.2, 0.05, 0.06, tint)
  k.box(x, top + 0.085, 0.05, 0.3, 0.06, 0.1, tint)
}

type Head = 'splay' | 'flat' | 'key' | 'curve'
/** One sash, or three sashes side by side, in a painted reveal. */
export function window(
  k: Kit,
  x: number,
  w: number,
  low: number,
  head: number,
  {
    top = 'flat',
    three = false,
    lights = 1,
    tint = white,
  }: { top?: Head; three?: boolean; lights?: SashLights; tint?: string } = {}
) {
  if (three) {
    const side = 0.24
    for (const s of both) {
      hung(k, x + s * (w / 2 - side / 2), side, low, head)
      k.box(x + s * (w / 2 - side - 0.04), (low + head) / 2, -0.055, 0.08, head - low, 0.12, white)
    }
    hung(k, x, w - 2 * side - 0.16, low, head)
  } else hung(k, x, w, low, head, lights)
  if (top === 'splay') splayed(k, x, w, head, tint)
  else if (top === 'curve') hump(k, x, w, head, 1, tint, 0.014)
  else k.box(x, head + 0.12, 0.006, w + 0.2, 0.24, 0.03, tint)
  if (top === 'key') {
    k.box(x, head + 0.26, 0.018, 0.11, 0.46, 0.036, tint)
    k.box(x, head + 0.52, 0.04, 0.2, 0.06, 0.08, tint)
  }
  sill(k, x, w, low)
  return opening(x, w, low, head, deep)
}

/** Two sashes with a carved shaft standing in front of the middle post. */
export function colonnette(
  k: Kit,
  x: number,
  w: number,
  low: number,
  head: number,
  tint: string,
  shaft = white
) {
  const each = (w - 0.17) / 2
  for (const s of both) hung(k, x + s * (each / 2 + 0.085), each, low, head)
  k.box(x, (low + head) / 2, -0.07, 0.17, head - low, 0.1, shaft)
  k.cyl(x, (low + head) / 2, -0.01, 0.05, 0.055, head - low - 0.3, shaft, 8)
  k.box(x, head - 0.09, -0.01, 0.17, 0.18, 0.13, shaft)
  k.box(x, head - 0.21, -0.01, 0.13, 0.06, 0.12, shaft)
  k.box(x, low + 0.09, -0.01, 0.15, 0.18, 0.13, shaft)
  k.box(x, head + 0.12, 0.006, w + 0.2, 0.24, 0.03, tint)
  sill(k, x, w, low)
  return opening(x, w, low, head, deep)
}

type DoorHead = 'round' | 'splay' | 'hump' | 'plain'
/** Front door with its step, light above and head. */
export function door(
  k: Kit,
  x: number,
  floor: number,
  colour: string,
  head: DoorHead,
  {
    tint = white,
    w = 0.9,
    high = 2.5,
    flush = false,
    panels,
  }: { tint?: string; w?: number; high?: number; flush?: boolean; panels?: string } = {}
) {
  const z = -deep,
    step = floor + 0.1
  const spring = high - (head === 'round' ? w / 2 : 0),
    leaf = head === 'round' ? spring - 0.05 : high - 0.4
  for (const s of both)
    k.box(x + s * (w / 2 - 0.035), (step + spring) / 2, z + 0.035, 0.07, spring - step, 0.09, white)
  k.box(x, leaf + 0.035, z + 0.04, w - 0.14, 0.07, 0.1, white)
  if (head === 'round') {
    roundHead(k, x, spring, w / 2, w / 2, deep, tint, white)
    const n = 8
    for (let i = 0; i < n; i++) {
      const at = (j: number): Point => [
        x + (w / 2) * Math.cos((j * Math.PI) / n),
        spring + (w / 2) * Math.sin((j * Math.PI) / n),
        z + 0.01,
      ]
      k.tri([x, spring, z + 0.01], at(i), at(i + 1), 'glass:#354153')
    }
    for (const s of both) k.box(x + s * (w / 2 + 0.1), spring - 0.02, 0.03, 0.21, 0.15, 0.1, tint)
    k.box(x, high + 0.2, 0.02, 0.1, 0.44, 0.06, tint)
    k.box(x, high + 0.44, 0.035, 0.17, 0.06, 0.09, tint)
  } else {
    panel(k, x, (leaf + 0.07 + high) / 2, z + 0.012, w - 0.14, high - leaf - 0.07, 'glass:#354153')
    if (head === 'splay') k.box(x, (leaf + 0.07 + high) / 2, z + 0.03, 0.045, high - leaf - 0.07, 0.04, white)
    k.box(x, high - 0.02, z + 0.035, w, 0.05, 0.09, white)
    if (head === 'splay') splayed(k, x, w, high, tint)
    if (head === 'hump') hump(k, x, w, high, 1, tint)
  }
  if (flush) {
    k.box(x, (step + leaf) / 2, z + 0.02, w - 0.14, leaf - step, 0.05, colour)
    // Two sunk panels, one shade darker than the paint.
    if (panels)
      for (const [low, high] of [
        [0.2, 0.84],
        [1.04, leaf - step - 0.14],
      ])
        for (const s of both)
          k.box(x + s * 0.165, step + (low + high) / 2, z + 0.044, 0.23, high - low, 0.012, panels)
  } else
    leaves(k, x, step, w - 0.14, leaf - step, z + 0.05, 1, colour, [
      [0.16, 0.82, false],
      [1, leaf - step - 0.13, false],
    ])
  k.box(x, step + 0.92, z + 0.065, 0.25, 0.055, 0.02, 'metal:#c9c5ba')
  k.ball(x - w * 0.32, step + 1.02, z + 0.085, 0.032, 0.032, 0.032, 'metal:#cbab66')
  k.box(x, step - 0.1, 0.02, w + 0.02, 0.2, 0.42, 'stone:#a9a294')
  return opening(x, w, step - 0.2, high, deep)
}

/** The black band at the foot of the painted houses, left open at the doors. */
export function plinth(k: Kit, l: number, r: number, base: number, top: number, gaps: [number, number][]) {
  let from = l
  for (const [a, b] of [...gaps, [r, r]].sort((p, q) => p[0] - q[0])) {
    if (a - from > 0.02) k.box((from + a) / 2, (base + top) / 2, 0.004, a - from, top - base, 0.024, black)
    from = b
  }
}

export const airBrick = (k: Kit, x: number, y = 0.62) => k.box(x, y, 0.006, 0.34, 0.15, 0.02, '#26282b')

/** Small bricks on end along a string or under the gutter. */
export function dentils(k: Kit, l: number, r: number, y: number, tint: string, pitch = 0.19) {
  const n = Math.max(1, Math.round((r - l) / pitch))
  for (let i = 0; i < n; i++) k.box(l + ((r - l) * (i + 0.5)) / n, y, 0.024, 0.09, 0.085, 0.05, tint)
}

/** Gutter with the dark board behind it. */
export function gutter(k: Kit, l: number, r: number, z = 0.13) {
  k.box((l + r) / 2, eaves - 0.035, z - 0.06, r - l, 0.05, 0.16, black)
  k.box((l + r) / 2, eaves - 0.01, z + 0.05, r - l, 0.11, 0.12, black)
}
export const pipe = (k: Kit, x: number, floor: number) => downpipe(k, x, eaves - 0.05, floor + 0.02, black)

export type Slope = { depth: number; rise: number }
export const frontSlope = (depth: number): Slope => ({ depth, rise: (ridge - eaves) / (depth + over) })

/** Attic window with a white gable close to the eaves. Its cheeks and roof run back into the slates. */
export function dormer(k: Kit, x: number, { rise }: Slope, back = 0.8, w = 1.12, roof = stoneSlates) {
  const roofAt = (d: number) => eaves + rise * (d + over),
    reach = (y: number) => (y - eaves) / rise - over
  const low = roofAt(back) - 0.02,
    top = low + 1.06,
    apex = top + 0.5
  const z = -back,
    half = w / 2
  for (const s of both)
    skin(
      k,
      [
        [x + s * half, low, z],
        [x + s * half, top, z],
        [x + s * half, top, -reach(top)],
      ],
      [s, 0, 0],
      dullLead
    )
  k.box(x, (low + top) / 2, z - 0.02, w + 0.02, top - low, 0.07, white)
  skin(
    k,
    [
      [x - half, top, z + 0.012],
      [x + half, top, z + 0.012],
      [x, apex, z + 0.012],
    ],
    [0, 0, 1],
    white
  )
  const pane = (w - 0.32) / 2
  for (const s of both) {
    panel(k, x + s * (pane / 2 + 0.04), low + 0.6, z + 0.018, pane, 0.68, 'glass:#46525d')
    k.box(x + s * (pane / 2 + 0.04), low + 0.68, z + 0.026, pane, 0.035, 0.03, white)
  }
  k.box(x, low + 0.03, z + 0.05, w + 0.14, 0.09, 0.13, dullLead)
  k.box(x, low + 0.2, z + 0.035, w - 0.12, 0.05, 0.09, white)
  // The slabs overhang the cheeks a little and the front by a hand.
  const lap = half + 0.1,
    fall = (0.5 * lap) / half,
    foot = apex + 0.05 - fall
  for (const s of both) {
    skin(
      k,
      [
        [x + s * lap, foot, z + 0.13],
        [x + s * lap, foot, -reach(foot)],
        [x, apex + 0.05, -reach(apex + 0.05)],
        [x, apex + 0.05, z + 0.13],
      ],
      [s, 1, 0],
      roof
    )
    k.box(
      x + (s * lap) / 2,
      apex + 0.02 - fall / 2,
      z + 0.1,
      Math.hypot(lap, fall),
      0.1,
      0.05,
      white,
      0,
      0,
      -s * Math.atan2(fall, lap)
    )
    // Soffit of the front overhang, so the slabs are not seen from inside.
    skin(
      k,
      [
        [x + s * lap, foot - 0.01, z + 0.12],
        [x + s * lap, foot - 0.01, z],
        [x, apex + 0.04, z],
        [x, apex + 0.04, z + 0.12],
      ],
      [-s, -1, 0],
      white
    )
  }
  k.box(x, apex + 0.06, (z + 0.13 - reach(apex)) / 2, 0.1, 0.06, reach(apex) + z + 0.13, dullLead)
}

export function chimney(k: Kit, x: number, depth: number, pots: number, clay = '#c29a68', long = 1.5) {
  stack(k, x, -depth, ridge - 0.9, ridge + 1, 0.62, long, bare, pots, clay, 'stock:#a59d90')
}

/** Main roof from one end to the other. Each end is its own list of corners. */
export function mainRoof(
  k: Kit,
  front: Vec2[],
  rear: Vec2[],
  crest: [Vec2, Vec2],
  tint: string,
  ends: Vec2[][] = []
) {
  const low = ([x, d]: Vec2): Point => [x, eaves, -d],
    high = ([x, d]: Vec2): Point => [x, ridge, -d]
  const [l, r] = crest
  skin(k, [...front.map(low), high(r), high(l)], [0, 1, 0], tint)
  // The rear eaves follow the slight bends of the back wall.
  for (let i = 1; i < rear.length; i++) {
    const at = (x: number): Vec2 => {
      const f = Math.min(1, Math.max(0, (x - l[0]) / (r[0] - l[0])))
      return [l[0] + f * (r[0] - l[0]), l[1] + f * (r[1] - l[1])]
    }
    const p = at(i === 1 ? l[0] : rear[i - 1][0]),
      q = at(i === rear.length - 1 ? r[0] : rear[i][0])
    skin(k, [low(rear[i - 1]), low(rear[i]), high(q), high(p)], [0, 1, 0], tint)
  }
  for (const end of ends)
    skin(
      k,
      end.map((p, i) => (i === end.length - 1 ? high(p) : low(p))),
      [0, 1, 0],
      tint
    )
  const w = Math.hypot(r[0] - l[0], r[1] - l[1])
  k.box(
    (l[0] + r[0]) / 2,
    ridge + 0.03,
    -(l[1] + r[1]) / 2,
    w,
    0.09,
    0.2,
    'slate:#8f9198',
    0,
    Math.atan2(r[1] - l[1], r[0] - l[0])
  )
}

export type Wing = { l: number; r: number; far: number; eaves: number; top: number }

/** The end or side of a house, following its roof. Points are [depth, height] from the street back. */
export function gable(k: Kit, site: Feature, row: Row, edge: number, top: Vec2[], tint: string) {
  const a = site.points[edge],
    b = site.points[(edge + 1) % site.points.length]
  const near = row.local(a)[1],
    far = row.local(b)[1]
  onFace(k, site, row.ground, a, b, (w, base) => {
    const at = ([d, y]: Vec2): Vec2 => [Math.min(w, Math.max(0, ((d - near) / (far - near)) * w)), y]
    const line = top.map(at)
    if (far > near) line.reverse()
    cut(k, [[0, base], [w, base], ...line], [], tint)
  })
}

/** Everything behind the row: the back wall, the wings with their roofs and plain sashes. */
export function backs(
  k: Kit,
  site: Feature,
  row: Row,
  skip: number[],
  depth: (x: number) => number,
  storeys: (x: number) => 1 | 2,
  tint: string,
  roof: string
) {
  const n = site.points.length
  const edges = site.points.map((p, i) => ({
    i,
    a: p,
    b: site.points[(i + 1) % n],
    p: row.local(p),
    q: row.local(site.points[(i + 1) % n]),
  }))
  const wings: Wing[] = []
  for (const { p, q } of edges) {
    const mid = (p[0] + q[0]) / 2,
      far = (p[1] + q[1]) / 2
    if (Math.abs(p[1] - q[1]) > 0.9 || far < depth(mid) + 1.8) continue
    const wide = Math.abs(q[0] - p[0]),
      tall = storeys(mid) === 2
    const low = tall ? 5 : 2.55
    wings.push({
      l: Math.min(p[0], q[0]),
      r: Math.max(p[0], q[0]),
      far,
      eaves: low,
      top: low + Math.min(1.15, wide * (tall ? 0.2 : 0.27)),
    })
  }
  const wingAt = (x: number, near = 0.3) => wings.find((w) => x > w.l - near && x < w.r + near)
  const paintDoor = (x: number, floor: number, colour: string) => {
    k.box(x, floor + 1.03, 0.01, 0.96, 2.14, 0.06, white)
    k.box(x, floor + 1, 0.035, 0.8, 1.98, 0.05, colour)
    k.box(x, floor + 1.5, 0.056, 0.52, 0.72, 0.02, 'glass:#414c5a')
  }
  const ledge = (x: number, y: number, w: number) => k.box(x, y - 0.05, 0.04, w + 0.14, 0.09, 0.14, white)
  const light = (x: number, w: number, low: number, head: number) => {
    plainSash(k, x, (low + head) / 2, 0.005, w, head - low)
    ledge(x, low, w)
    k.box(x, head + 0.1, 0.008, w + 0.24, 0.2, 0.03, tint === bare ? 'stock:#e0d8c4' : tint)
  }
  for (const { i, a, b, p, q } of edges) {
    if (skip.includes(i)) continue
    const mid = (p[0] + q[0]) / 2,
      far = (p[1] + q[1]) / 2
    const along = Math.abs(p[1] - q[1]) < 0.9
    const wing = wingAt(mid)
    onFace(k, site, row.ground, a, b, (w, base, grade) => {
      const rect = (h: number): Vec2[] => [
        [0, base],
        [w, base],
        [w, h],
        [0, h],
      ]
      const door = i % 2 ? darkGreen : '#4b5a66'
      if (along && far < depth(mid) + 1.8) {
        cut(k, rect(eaves + 0.09), [], tint)
        if (w < 1.4) return
        gutter(k, 0, w)
        const parts = Math.max(1, Math.round(w / 3.4))
        for (let j = 0; j < parts; j++) {
          const x = (w * (j + 0.5)) / parts
          light(x, 0.86, 3.55, 5.05)
          if (j % 2) paintDoor(x, grade(x) + 0.05, door)
          else light(x, 0.96, 0.95, 2.4)
        }
        if (w > 2.4) pipe(k, w - 0.16, grade(w - 0.16))
      } else if (along && wing) {
        cut(
          k,
          [
            [0, base],
            [w, base],
            [w, wing.eaves],
            [w / 2, wing.top],
            [0, wing.eaves],
          ],
          [],
          tint
        )
        const parts = w > 5 ? 2 : 1
        for (let j = 0; j < parts; j++) {
          const x = (w * (j + 0.5)) / parts
          light(x, 0.9, 0.95, 2.15)
          if (wing.eaves > 4) light(x, 0.8, 3.45, 4.75)
        }
      } else if (wing) {
        cut(k, rect(wing.eaves), [], tint)
        k.box(w / 2, wing.eaves - 0.03, 0.13, w, 0.1, 0.12, black)
        if (w < 2) return
        paintDoor(w * 0.5, grade(w * 0.5) + 0.05, door)
        if (wing.eaves > 4) light(w * 0.5, 0.72, 3.5, 4.7)
      }
    })
  }
  // The house wall goes on above each wing. Over a low one it has a sash of its own.
  for (const w of wings)
    onFace(k, site, row.ground, row.map(w.r, depth(w.r)), row.map(w.l, depth(w.l)), (wide) => {
      cut(
        k,
        [
          [0, w.eaves - 0.35],
          [wide, w.eaves - 0.35],
          [wide, eaves + 0.09],
          [0, eaves + 0.09],
        ],
        [],
        tint
      )
      gutter(k, 0, wide)
      if (w.eaves > 4) return
      const parts = wide > 5 ? 2 : 1
      for (let j = 0; j < parts; j++) light((wide * (j + 0.5)) / parts, 0.86, 3.75, 5.15)
    })
  onFace(k, site, row.ground, row.a, row.b, () => {
    for (const w of wings) {
      const mid = (w.l + w.r) / 2,
        half = (w.r - w.l) / 2,
        slope = (w.top - w.eaves) / half
      const near = depth(mid)
      const inside = w.top > eaves ? near - 0.55 : near - 0.02
      for (const s of both)
        skin(
          k,
          [
            [mid + s * (half + 0.14), w.eaves - 0.14 * slope + 0.02, -near + 0.35],
            [mid + s * (half + 0.14), w.eaves - 0.14 * slope + 0.02, -w.far - 0.14],
            [mid, w.top + 0.02, -w.far - 0.14],
            [mid, w.top + 0.02, -inside],
          ],
          [s, 1.5, 0],
          roof
        )
      k.box(mid, w.top + 0.04, -(inside + w.far + 0.14) / 2, 0.18, 0.08, w.far + 0.14 - inside, 'slate:#8f9198')
    }
  })
  return wings
}

/** A wall with a round arch through it, and the lining of the arch. */
export function archway(
  k: Kit,
  site: Feature,
  ground: number,
  a: Vec2,
  b: Vec2,
  top: number,
  thick: number,
  tint: string,
  lining: string,
  crown = 2.85
) {
  onFace(k, site, ground, a, b, (w, base) => {
    const wide = Math.min(1.5, w - 0.16),
      r = wide / 2,
      spring = crown - r,
      n = 12
    const curve = Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const t = Math.PI - (i * Math.PI) / n
      return [w / 2 + r * Math.cos(t), spring + r * Math.sin(t)]
    })
    const line: Vec2[] = [[w / 2 - r, base], ...curve, [w / 2 + r, base]]
    cut(k, [[0, base], ...line, [w, base], [w, top], [0, top]], [], tint)
    let run = 0
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]],
        l = Math.hypot(q[0] - p[0], q[1] - p[1])
      const c = (u: number, v: number): [number, number] => [v, u]
      const [A, B, C, D]: Point[] = [
        [...p, 0],
        [...p, -thick],
        [...q, -thick],
        [...q, 0],
      ]
      k.tri(A, B, C, lining, [c(run, 0), c(run, thick), c(run + l, thick)])
      k.tri(A, C, D, lining, [c(run, 0), c(run + l, thick), c(run + l, 0)])
      run += l
    }
    // One ring of bricks on edge, a little proud of the wall.
    for (let i = 0; i < n; i++) {
      const at = (j: number, e: number): Point => {
        const t = Math.PI - (j * Math.PI) / n
        return [w / 2 + (r + e) * Math.cos(t), spring + (r + e) * Math.sin(t), 0.012]
      }
      const wideRing = Math.min(0.23, (w - wide) / 2 + 0.12)
      const s = (i * Math.PI * r) / n,
        t = ((i + 1) * Math.PI * r) / n
      k.tri(at(i, 0), at(i + 1, 0), at(i + 1, wideRing), lining, [
        [0, s],
        [0, t],
        [wideRing, t],
      ])
      k.tri(at(i, 0), at(i + 1, wideRing), at(i, wideRing), lining, [
        [0, s],
        [wideRing, t],
        [wideRing, s],
      ])
    }
  })
}

/** Corner oriel of five sides of an octagon under a lead spire. Drawn in the frame of the
 * cut-off corner: the middle of that short wall is the origin, z points to the street. */
export function turret(k: Kit, base: { moulding: string; relief: string }) {
  const r = 0.82,
    face = 2 * r * Math.tan(Math.PI / 8),
    ring = 1 / Math.cos(Math.PI / 8)
  k.at(0, 0, 0, Math.PI / 8, () => {
    // Moulded foot: a boss, a swelling bowl and two rings.
    k.ball(0, 2.86, 0, 0.17, 0.12, 0.17, base.moulding)
    k.cyl(0, 2.98, 0, 0.42 * ring, 0.17, 0.16, base.moulding, 8)
    k.cyl(0, 3.14, 0, 0.72 * ring, 0.42 * ring, 0.18, base.moulding, 8)
    k.cyl(0, 3.28, 0, 0.85 * ring, 0.72 * ring, 0.12, base.moulding, 8)
    k.cyl(0, 3.36, 0, 0.88 * ring, 0.88 * ring, 0.05, base.moulding, 8)
    k.cyl(0, 3.6, 0, r * ring, r * ring, 0.46, base.moulding, 8)
    k.cyl(0, 3.86, 0, 0.9 * ring, 0.86 * ring, 0.09, white, 8)
    k.cyl(0, 5.72, 0, 0.87 * ring, 0.83 * ring, 0.24, white, 8)
    k.cyl(0, 5.88, 0, 0.98 * ring, 0.94 * ring, 0.14, black, 8)
  })
  for (let i = -2; i <= 2; i++) {
    const t = (i * Math.PI) / 4
    k.at(r * Math.sin(t), 0, r * Math.cos(t), t, () => {
      k.box(0, 3.6, -0.005, face * 0.74, 0.34, 0.03, base.relief)
      if (Math.abs(i) === 2) {
        k.box(0, 4.75, -0.03, face, 1.74, 0.06, white)
        return
      }
      for (const s of both) {
        k.box(s * (face / 2 - 0.045), 4.75, -0.04, 0.1, 1.74, 0.1, white)
        k.cyl(s * (face / 2), 4.75, -0.01, 0.035, 0.035, 1.74, white, 6)
      }
      k.box(0, 5.57, -0.04, face, 0.1, 0.09, white)
      k.box(0, 3.95, -0.03, face, 0.12, 0.12, white)
      sashWindow(k, 0, 4.765, -0.07, face - 0.17, 1.52, 1, white)
    })
  }
  // Lead sheets on eight sides, turned out at the foot, with a roll on each edge.
  const tiers: [number, number][] = [
    [1.05 * ring, 5.93],
    [0.88 * ring, 6.2],
    [0.13 * ring, 8.42],
    [0.02, 8.52],
  ]
  for (let i = 0; i < 8; i++) {
    const at = (radius: number, y: number, j: number): Point => {
      const t = ((j + 0.5) * Math.PI) / 4
      return [radius * Math.sin(t), y, radius * Math.cos(t)]
    }
    const out = ((i + 1) * Math.PI) / 4
    for (let j = 1; j < tiers.length; j++) {
      const [a, y] = tiers[j - 1],
        [b, Y] = tiers[j]
      skin(
        k,
        [at(a, y, i), at(a, y, i + 1), at(b, Y, i + 1), at(b, Y, i)],
        [Math.sin(out), 0.4, Math.cos(out)],
        lead
      )
      if (j < 3) k.rod(...at(a, y, i), ...at(b, Y, i), 0.016, lead, 5)
    }
    // Laps between the sheets sit at different heights from side to side.
    const f = i % 2 ? 0.44 : 0.6
    const y = 6.2 + f * 2.22,
      radius = (0.88 + f * (0.13 - 0.88)) * ring
    const [p, q] = [at(radius, y, i), at(radius, y, i + 1)]
    k.rod(p[0], p[1], p[2], q[0], q[1], q[2], 0.011, 'metal:#8f979d', 4)
  }
}

/** The cut-off corner under a turret, with its toothed surround round a sash or a door. */
export function splay(
  k: Kit,
  w: number,
  base: number,
  brick: string,
  dressing: string,
  entrance?: { colour: string; floor: number }
) {
  const half = w / 2
  let hole: Opening
  if (entrance)
    hole = door(k, 0, entrance.floor, entrance.colour, 'plain', { high: 2.42, w: 0.88, flush: true })
  else {
    hole = opening(0, 0.74, 0.88, 2.3, deep)
    hung(k, 0, 0.74, 0.88, 2.3)
    k.box(0, 0.81, 0.04, 1.08, 0.14, 0.2, dressing)
  }
  wall(k, -half, half, base, eaves + 0.05, brick, [hole], dressing)
  const jamb = hole.w / 2
  // The legs run to the ground, the cross pieces tie them to the opening.
  for (const s of both) {
    k.box(s * (half - 0.1), (base + 2.62) / 2, 0.012, 0.24, 2.62 - base, 0.05, dressing)
    if (entrance) {
      for (let i = 0; i < 6; i++)
        k.box(
          s * (jamb + 0.05 + (i % 2 ? 0.02 : 0)),
          0.22 + i * 0.4,
          0.008,
          0.14,
          0.36,
          0.04,
          i % 3 ? dressing : 'stone:#a08c70'
        )
      continue
    }
    k.box(s * (jamb + 0.02), 1.6, 0.01, 0.05, 1.44, 0.045, dressing)
    for (const [low, high] of [
      [0.74, 1.0],
      [1.38, 1.7],
      [2.06, 2.36],
    ])
      k.box((s * (jamb + half)) / 2, (low + high) / 2, 0.01, half - jamb, high - low, 0.046, dressing)
  }
  k.box(0, (hole.head + 2.62) / 2, 0.012, w, 2.62 - hole.head, 0.05, dressing)
  k.box(0, 2.72, 0.05, w * 0.86, 0.12, 0.12, dressing)
  k.box(0, 2.64, 0.03, w * 0.8, 0.06, 0.09, dressing)
  // Carved leaves below the boss, kept to a row of small swellings.
  for (let i = 0; i < 9; i++) k.ball((i - 4) * w * 0.092, 2.72, 0.11, 0.06, 0.045, 0.02, dressing)
}

/** Teeth of the corner surround on the wall next to it. Side 1 grows towards +x. */
export function cornerTeeth(k: Kit, x: number, side: number, base: number, dressing: string) {
  for (const [low, high, w] of [
    [base, 0.3, 0.16],
    [0.3, 0.72, 0.06],
    [0.72, 1.16, 0.14],
    [1.16, 1.5, 0.06],
    [1.5, 1.92, 0.14],
    [1.92, 2.24, 0.06],
    [2.24, 2.48, 0.14],
  ])
    k.box(x + (side * w) / 2, (low + high) / 2, 0.012, w, high - low, 0.05, dressing)
}
