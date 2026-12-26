import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { plate, tileSlope, type Pt } from './bodleyMasonry'
import { sheet, type Point } from './jesusWork'

// North block of Manor Place, by Ivor Smith and Cailey Hutton for the King
// Street Housing Society of Jesus College, 1970 to 1978. Three storeys of flats
// step back towards the garden between raking brick walls, above a raised walk.
// Glazed stairs cut through the steps. The rear is a plain brick wall below a
// slate mansard.
// https://www.jesus.cam.ac.uk/articles/archive-month-manor-place-development
// https://www.geograph.org.uk/photo/8221978 (26 December 2025, rear wall)
// https://www.geograph.org.uk/photo/5377252 (14 January 2017, rear wall and west end)
// The college’s own undated colour view of the garden side gives the flats, the
// parapets and the stairs. Depths and heights are from the public laser
// survey: roof 10.3 m, parapets at 8.2, 5.7 and 3.2 m, with 1.4 m between their
// fronts. The mapped outline is one unit: a flat, a stair, and another flat.
export const manorBrick = 'stock:#f0dcbb',
  manorSlate = 'slate:#c3c8cc',
  manorCap = '#8c8d8a'
const edge = 'stock:#c9b393',
  concrete = '#cfc8b8',
  frame = '#454c4f',
  panel = '#7c8386',
  pane = 'glass:#3d474c',
  curtain = 'glass:#a7aca7',
  white = '#e9e9e4',
  tread = 'stock:#e6d3b4',
  pot = 'matte:#b5694a'
const greens = ['#5f7a42', '#7c8d4b', '#8a9a5a']

/** All heights count from one level above the sea, so that the bands of the
 * units meet although their foundations differ by up to 0.4 m. */
export const manorDatum = 2.83
/** Distance from the rear wall, and height, of the steps in the section. */
export const tiers = [
  { floor: 7.45, glass: 8.7, front: 10.7, low: 7.25, top: 8.15, over: 9.62 },
  { floor: 4.95, glass: 10.1, front: 12.1, low: 4.75, top: 5.65, over: 7.25 },
  { floor: 2.45, glass: 11.5, front: 13.5, low: 0, top: 3.15, over: 4.75 },
]
export const roofTop = 10.27,
  gutter = 8.6
const fascia = 9.3,
  setback = 1.25
/** Clear width of the stair between two flats. */
export const stair = 2
const party = 0.15,
  pier = 0.23
/** The glass over the stair, from under the roof to its white sill. */
const slope: Pt[] = [
  [7.35, 9.5],
  [11.5, 4.55],
]

/** Outline of a raking wall, as [distance from the rear, height]. */
export const outline = (base: number, from: number): Pt[] => [
  [from, base],
  [tiers[2].front, base],
  [tiers[2].front, tiers[2].top],
  [tiers[1].front, tiers[1].low],
  [tiers[1].front, tiers[1].top],
  [tiers[0].front, tiers[0].low],
  [tiers[0].front, tiers[0].top],
  [fascia, tiers[0].over],
  [fascia, roofTop - 0.1],
]

export type ManorUnit = {
  /** Blank stepped wall at the end of the terrace. */
  end?: 'east' | 'west'
  /** Which parapets carry flower boxes, counted from the top left. */
  pots?: number[]
  seed?: number
}

/** One mapped unit. Its corners run from the south-east to the north-east,
 * north-west and south-west. */
export function manorUnit(k: Kit, site: Feature, { end, pots = [], seed = 0 }: ManorUnit = {}) {
  const [se, ne, nw, sw] = site.points as Vec2[]
  const level = foundationLevel(site),
    lift = manorDatum - level,
    inside = k.scope === 'building'
  const foot = (a: Vec2, b: Vec2) => (inside ? -0.12 : wallProfile(a, b, level, -0.12).base) - lift
  const on = (a: Vec2, b: Vec2, paint: (w: number, base: number) => void) =>
    k.at(a[0], lift, a[1], yawOf(a, b), () => paint(length(a, b), foot(a, b)))

  on(sw, se, (w, base) => {
    const yaw = yawOf(sw, se),
      deep = length(se, ne)
    // The far corners lie a little out of square in one unit.
    const skew = (p: Vec2, x: number) => (p[0] - sw[0]) * Math.cos(yaw) - (p[1] - sw[1]) * Math.sin(yaw) - x
    const [l, r] = [skew(nw, 0), skew(ne, w)]
    const u = (x: number, d: number) => x + (x < w / 2 ? l : r) * (1 - d / deep)
    const at = (x: number, y: number, d: number): Point => [u(x, d), y, d - deep]
    const step = inside
      ? 0.1
      : walkHeight((sw[0] + se[0]) / 2 + 0.3 * Math.sin(yaw), (sw[1] + se[1]) / 2 + 0.3 * Math.cos(yaw)) -
        manorDatum
    garden(k, w, deep, base, step, at, pots, seed)
  })
  on(ne, nw, (w, base) => rear(k, w, base, !!end))
  const roof = (p: Vec2, q: Vec2, d: number): Vec2 => {
    const t = d / length(p, q)
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  }
  k.at(0, lift, 0, 0, () => {
    const at = ([x, z]: Vec2, y: number): Point => [x, y, z]
    const [a, b] = [roof(ne, se, setback), roof(nw, sw, setback)]
    const top = roofTop + 0.02
    tileSlope(k, at(ne, gutter), at(nw, gutter), at(b, top), at(a, top), manorSlate)
  })
  if (end === 'west') on(nw, sw, (w, base) => gable(k, w, base, (d) => (d * w) / tiers[2].front))
  if (end === 'east') on(se, ne, (w, base) => gable(k, w, base, (d) => w - (d * w) / tiers[2].front))
}

/** Blank end wall with a brick edge along the slopes. */
function gable(k: Kit, w: number, base: number, x: (d: number) => number) {
  const line: Pt[] = [
    [0, base],
    ...outline(base, 0).slice(1, -1),
    [fascia, roofTop - 0.3],
    [setback + 0.1, roofTop - 0.02],
    [0, gutter],
  ]
  const lights: Pt[][] = [
    [6.25, 2.55],
    [3.75, 2.55],
  ].map(([y, d]) => {
    const [a, b] = [x(d) - 0.3, x(d) + 0.3]
    casement(k, x(d), y, 0.6, 0.95, 1, -0.09)
    return [
      [a, y],
      [b, y],
      [b, y + 0.95],
      [a, y + 0.95],
    ]
  })
  plate(
    k,
    line.map(([d, y]): Pt => [x(d), y]),
    lights,
    0,
    manorBrick
  )
  const [m, n] = [x(setback), x(fascia)]
  k.box((m + n) / 2, roofTop - 0.12, 0.03, Math.abs(n - m) + 0.1, 0.34, 0.12, manorCap)
  k.cyl(x(0.4), (base + gutter) / 2, 0.08, 0.05, 0.05, gutter - base, '#a9acab', 8)
}

function casement(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  leaves: number,
  z: number,
  blind = false
) {
  sheet(
    k,
    [x - w / 2, y, z],
    [x + w / 2, y, z],
    [x + w / 2, y + h, z],
    [x - w / 2, y + h, z],
    blind ? curtain : pane
  )
  const t = 0.065
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - t / 2), y + h / 2, z + 0.03, t, h, 0.07, frame)
    k.box(x, y + h / 2 + s * (h / 2 - t / 2), z + 0.03, w, t, 0.07, frame)
  }
  for (let i = 1; i < leaves; i++)
    k.box(x - w / 2 + (w * i) / leaves, y + h / 2, z + 0.03, 0.09, h, 0.07, frame)
}

function rear(k: Kit, w: number, base: number, end: boolean) {
  type Light = { x: number; y: number; w: number; h: number }
  const flats = [w / 4, (3 * w) / 4]
  const lights = flats.flatMap((c): Light[] => [
    { x: c + 0.35, y: 6, w: 1.15, h: 1.1 },
    { x: c - 0.9, y: 3.7, w: 1.15, h: 1.15 },
    { x: c + 0.65, y: 3.7, w: 1.15, h: 1.15 },
    { x: c + 2.3, y: 3.7, w: 0.6, h: 1.15 },
  ])
  const holes = lights.map((o): Pt[] => [
    [o.x - o.w / 2, o.y],
    [o.x + o.w / 2, o.y],
    [o.x + o.w / 2, o.y + o.h],
    [o.x - o.w / 2, o.y + o.h],
  ])
  plate(
    k,
    [
      [0, base],
      [w, base],
      [w, gutter],
      [0, gutter],
    ],
    holes,
    0,
    manorBrick
  )
  lights.forEach((o, i) => {
    casement(k, o.x, o.y, o.w, o.h, o.w > 1 ? 2 : 1, -0.1, i % 3 === 1)
    k.box(o.x, o.y - 0.04, 0.0, o.w + 0.02, 0.08, 0.2, '#8f8a7d')
    for (const s of [-1, 1]) k.box(o.x + s * (o.w / 2 + 0.005), o.y + o.h / 2, -0.05, 0.02, o.h, 0.1, edge)
    k.box(o.x, o.y + o.h + 0.005, -0.05, o.w, 0.02, 0.1, edge)
  })
  // Two courses stand forward at the upper floor.
  for (const y of [5.12, 5.3]) k.box(w / 2, y, 0.01, w, 0.075, 0.08, edge)
  k.box(w / 2, gutter - 0.02, 0.06, w + (end ? 0.1 : 0), 0.16, 0.2, '#4b4e50')
  for (const c of flats) {
    k.cyl(c - 2.75, (base + gutter) / 2, 0.08, 0.055, 0.055, gutter - base, white, 8)
    for (const y of [5.75, 3.35]) k.cyl(c - 1.75, y, 0.08, 0.05, 0.05, 2, white, 8, 0, 0, Math.PI / 2)
    // Airbricks of the store rooms under the flats.
    for (const x of [c - 1.6, c + 1.6]) k.box(x, 1.75, 0.005, 0.44, 0.15, 0.02, '#6d6a62')
    for (const s of [-1, 1]) rooflight(k, c + s * 1.5)
  }
}
function rooflight(k: Kit, x: number) {
  const rise = Math.atan2(roofTop - gutter, setback),
    t = 0.36,
    lean = -(Math.PI / 2 - rise)
  // Set the light into the slates, one step above the gutter.
  const y = gutter + (roofTop - gutter) * (t + 0.1),
    z = -setback * (t + 0.1)
  const out = (n: number): Pt => [y + n * Math.cos(rise), z + n * Math.sin(rise)]
  const [a, b] = out(0.05),
    [c, d] = out(0.1),
    [e, f] = out(0.11)
  k.box(x, a, b, 1.05, 1.1, 0.14, white, lean)
  k.box(x, c, d, 0.85, 0.9, 0.06, 'glass:#66757e', lean)
  k.box(x, e, f, 0.85, 0.04, 0.05, white, lean)
}

type At = (x: number, y: number, d: number) => Point
function garden(
  k: Kit,
  w: number,
  deep: number,
  base: number,
  step: number,
  at: At,
  pots: number[],
  seed: number
) {
  const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => sheet(k, a, b, c, d, tint)
  const [sl, sr] = [w / 2 - stair / 2, w / 2 + stair / 2]
  /** A wall that faces east (1) or west (-1), drawn in the section. */
  const slab = (x: number, facing: 1 | -1, line: Pt[]) =>
    k.at(x, 0, -deep, (facing * Math.PI) / 2, () =>
      plate(
        k,
        line.map(([d, y]): Pt => [-facing * d, y]),
        [],
        0,
        manorBrick
      )
    )
  const spans: Vec2[] = [
    [0, sl],
    [sr, w],
  ]
  spans.forEach(([l, r], flat) => {
    const [a, b] = flat ? [l + pier, r - party] : [l + party, r - pier]
    tiers.forEach((t, i) => {
      const low = t.low || base
      // Brick parapet, brick-on-edge coping and the pale beam below it.
      quad(at(l, low, t.front), at(r, low, t.front), at(r, t.top, t.front), at(l, t.top, t.front), manorBrick)
      const [p, q] = [at(l, 0, t.front)[0], at(r, 0, t.front)[0]]
      const z = t.front - deep
      k.box((p + q) / 2, t.top + 0.03, z - 0.13, q - p + 0.02, 0.1, 0.32, edge)
      quad(
        at(b, t.floor, t.front - 0.26),
        at(a, t.floor, t.front - 0.26),
        at(a, t.top, t.front - 0.26),
        at(b, t.top, t.front - 0.26),
        manorBrick
      )
      quad(
        at(a, t.floor, t.front - 0.26),
        at(b, t.floor, t.front - 0.26),
        at(b, t.floor, t.glass),
        at(a, t.floor, t.glass),
        'flags:#bfb6a6'
      )
      // The soffit runs back from the front of the flat above.
      const above = i ? tiers[i - 1].front : fascia
      if (i) k.box((p + q) / 2, t.over + 0.07, above - deep - 0.12, q - p, 0.16, 0.26, concrete)
      // It ends behind the metal edge of the roof.
      const lip = i ? above : above - 0.065
      quad(at(b, t.over, lip), at(a, t.over, lip), at(a, t.over, t.glass), at(b, t.over, t.glass), concrete)
      glazing(
        k,
        a + (at(a, 0, t.glass)[0] - a),
        b + (at(b, 0, t.glass)[0] - b),
        t.floor,
        t.over,
        t.glass - deep,
        seed + i + 3 * flat
      )
      // Raking walls on both sides of the balcony.
      const line: Pt[] = [
        [t.glass, t.floor],
        [t.front - 0.02, t.floor],
        [t.front - 0.02, t.top],
        [above, t.over],
        [t.glass, t.over],
      ]
      slab(at(a, 0, t.front)[0], 1, line)
      slab(at(b, 0, t.front)[0], -1, line)
      const run = Math.hypot(t.front - above, t.over - t.top),
        tilt = Math.atan2(t.over - t.top, t.front - above)
      for (const [x, wide] of [
        [(l + a) / 2, a - l],
        [(b + r) / 2, r - b],
      ])
        k.box(
          at(x, 0, t.front)[0],
          (t.over + t.top) / 2 + 0.03,
          (above + t.front) / 2 - deep + 0.03,
          wide + 0.03,
          0.1,
          run + 0.05,
          edge,
          tilt
        )
      if (pots.includes(i + 3 * flat)) planters(k, a + 0.5, b - 0.7, t.top + 0.08, z - 0.13, seed + i)
    })
    // Lead-coloured roof edge in tall panels.
    const [p, q] = [at(l, 0, fascia)[0], at(r, 0, fascia)[0]]
    const high = roofTop - tiers[0].over
    k.box((p + q) / 2, roofTop - high / 2, fascia - deep, q - p + 0.04, high, 0.12, manorCap)
    const n = Math.round((q - p) / 0.62)
    for (let i = 1; i < n; i++)
      k.box(p + ((q - p) * i) / n, roofTop - high / 2, fascia - deep + 0.065, 0.02, high, 0.012, '#6f716f')
    const inner = flat ? p : q
    k.box(
      inner,
      roofTop - high / 2,
      (fascia + slope[0][0]) / 2 - deep,
      0.12,
      high,
      fascia - slope[0][0],
      manorCap
    )
    quad(
      at(l, roofTop, fascia),
      at(r, roofTop, fascia),
      at(r, roofTop, slope[0][0]),
      at(l, roofTop, slope[0][0]),
      'matte:#7b7d7c'
    )
  })
  // One flat roof behind, with the edge carried across the stair.
  quad(
    at(0, roofTop, slope[0][0]),
    at(w, roofTop, slope[0][0]),
    at(w, roofTop, setback),
    at(0, roofTop, setback),
    'matte:#7b7d7c'
  )
  k.box(w / 2, roofTop - 0.33, slope[0][0] - deep, stair, 0.66, 0.12, manorCap)
  stairs(k, w, deep, base, step, slab)
}

/** Sliding pair, a window over a low transom and a solid panel. */
function glazing(k: Kit, l: number, r: number, floor: number, head: number, z: number, seed: number) {
  const w = r - l,
    h = head - floor
  sheet(k, [l, floor, z], [r, floor, z], [r, head, z], [l, head, z], pane)
  const xs = [0, 0.24, 0.48, 0.755, 1].map((t) => l + t * w)
  k.box((xs[3] + xs[4]) / 2, floor + h / 2, z + 0.03, xs[4] - xs[3], h, 0.05, panel)
  const veil = seed % 4
  if (veil < 3)
    sheet(
      k,
      [xs[veil] + 0.05, floor + 0.05, z + 0.006],
      [xs[veil] + 0.05 + (xs[1] - xs[0]) * 0.62, floor + 0.05, z + 0.006],
      [xs[veil] + 0.05 + (xs[1] - xs[0]) * 0.62, head - 0.08, z + 0.006],
      [xs[veil] + 0.05, head - 0.08, z + 0.006],
      curtain
    )
  xs.forEach((x, i) =>
    k.box(
      x + (i ? (i === 4 ? -0.04 : 0) : 0.04),
      floor + h / 2,
      z + 0.045,
      i === 1 ? 0.1 : 0.08,
      h,
      0.09,
      frame
    )
  )
  for (const y of [floor + 0.04, head - 0.05]) k.box((l + r) / 2, y, z + 0.045, w, 0.09, 0.09, frame)
  k.box((xs[2] + xs[3]) / 2, floor + 0.72, z + 0.045, xs[3] - xs[2], 0.07, 0.09, frame)
  k.box(xs[1] - 0.12, floor + 1.02, z + 0.1, 0.03, 0.3, 0.04, white)
}

function planters(k: Kit, l: number, r: number, y: number, z: number, seed: number) {
  const n = Math.floor((r - l) / 0.62)
  for (let i = 0; i < n; i++) {
    if ((i * 7 + seed * 3) % 5 === 0) continue
    const x = l + 0.31 + i * 0.62
    k.box(x, y + 0.09, z, 0.56, 0.18, 0.2, pot)
    // Upright leaves in tufts, some with a few flowers.
    const foot = y + 0.17
    for (let j = 0; j < 9; j++) {
      const t = (i * 5 + j * 3 + seed) % 7,
        u = x - 0.24 + j * 0.06,
        h = 0.16 + t * 0.03,
        lean = 0.05 * ((t % 3) - 1),
        v = z + 0.05 * ((j % 3) - 1)
      k.tri([u - 0.055, foot, v], [u + 0.055, foot, v + 0.02], [u + lean, foot + h, v + lean], greens[t % 3])
      k.tri(
        [u, foot + h * 0.25, v - 0.05],
        [u + lean * 2, foot + h * 0.9, v],
        [u, foot + h * 0.3, v + 0.07],
        greens[(t + 1) % 3]
      )
      if ((i + seed) % 3 === 0 && j % 2) k.box(u + lean, foot + h, v + lean, 0.05, 0.05, 0.05, '#c8516a')
    }
  }
}

function stairs(
  k: Kit,
  w: number,
  deep: number,
  base: number,
  step: number,
  slab: (x: number, facing: 1 | -1, line: Pt[]) => void
) {
  const [l, r] = [w / 2 - stair / 2, w / 2 + stair / 2]
  const [[d0, y0], [d1, y1]] = slope
  // Brick side walls, from the glass outwards.
  const line = [[d0, base] as Pt, ...outline(base, d0).slice(1)]
  const side: Pt[] = [...line, [d0, roofTop - 0.1]]
  slab(l, 1, side)
  slab(r, -1, side)
  sheet(k, [l, y1, d1 - deep], [r, y1, d1 - deep], [r, y0, d0 - deep], [l, y0, d0 - deep], 'glass:#8c9a9c')
  const run = Math.hypot(d1 - d0, y1 - y0),
    tilt = Math.atan2(y0 - y1, d1 - d0)
  const bar = (x: number, wide: number) =>
    k.box(x, (y0 + y1) / 2 + 0.03, (d0 + d1) / 2 - deep + 0.03, wide, 0.06, run, '#dcdfdd', tilt)
  for (let i = 0; i <= 3; i++) bar(l + 0.04 + ((stair - 0.08) * i) / 3, i % 3 ? 0.05 : 0.08)
  for (const t of [0.03, 0.34, 0.67, 0.97])
    k.box(
      w / 2,
      y0 + (y1 - y0) * t + 0.045,
      d0 + (d1 - d0) * t - deep + 0.03,
      stair,
      0.05,
      0.08,
      '#dcdfdd',
      tilt
    )
  // White sill, soffit and the recessed entrance.
  const back = 10.05
  k.box(w / 2, y1 - 0.07, d1 - deep + 0.12, stair + 0.12, 0.15, 0.5, white)
  sheet(
    k,
    [r, y1 - 0.12, d1 - deep],
    [l, y1 - 0.12, d1 - deep],
    [l, y1 - 0.12, back - deep],
    [r, y1 - 0.12, back - deep],
    concrete
  )
  const floor = tiers[2].floor,
    z = back - deep
  sheet(k, [l, floor, z], [r, floor, z], [r, y1 - 0.1, z], [l, y1 - 0.1, z], 'glass:#4b555a')
  const head = y1 - 0.12
  for (const x of [l + 0.05, l + 0.62, r - 0.45, r - 0.05])
    k.box(x, (floor + head) / 2, z + 0.04, 0.09, head - floor, 0.09, frame)
  for (const y of [floor + 0.05, head - 0.05]) k.box(w / 2, y, z + 0.04, stair, 0.1, 0.09, frame)
  k.box(l + 1.09, floor + 0.5, z + 0.04, 0.86, 0.9, 0.05, panel)
  k.box(l + 0.75, floor + 1.05, z + 0.1, 0.035, 0.35, 0.05, white)
  // Brick steps climb from the raised walk, or from the ground where that is not modelled.
  const count = Math.max(1, Math.ceil((floor - step) / 0.178)),
    rise = (floor - step) / count,
    going = Math.min(0.27, (deep - back - 0.6) / count)
  for (let i = 0; i < count; i++) {
    const top = floor - i * rise,
      front = back + 0.6 + i * going
    k.box(w / 2, (top + base) / 2, (back + front) / 2 - deep, stair - 0.02, top - base, front - back, tread)
  }
  for (const s of [-1, 1]) {
    const x = w / 2 + s * (stair / 2 - 0.09)
    k.rod(
      x,
      tiers[1].low - 0.35,
      tiers[1].front - deep - 0.35,
      x,
      tiers[2].top + 0.05,
      tiers[2].front - deep - 0.12,
      0.028,
      '#c9cdcb',
      6
    )
  }
}
