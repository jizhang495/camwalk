import type { Feature, Vec2 } from '../../geo'
import { panel, sheet, type Point } from '../blocks/botolphMasonry'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { archLine, haunches, moulding } from './jesusWork'
import { darkBricks } from './wesleyBricks'
import { burnt, header, slope, wesleyBrick, wesleyStone } from './wesleyCourt'
import { rangeFloor } from './wesleyRangesPlan'

// Shared masonry of the ranges of Wesley House of 1925 to 1930, by Maurice Webb
// of Sir Aston Webb and Son. Historic England list the bricks, the string
// under the top windows, the slates and the moulded stacks. Levels and bays
// come from the sections and plans that Níall McLaughlin Architects published
// for West Court, checked against the public laser survey.
// https://historicengland.org.uk/listing/the-list/list-entry/1416617
// https://produzione.divisare.com/projects/379119-niall-mclaughlin-nick-kane-jesus-college (2017)
export const both = [-1, 1]
export const rangeSlate = 'slate:#c9bfab',
  dressing = wesleyStone,
  /** Sills, plinths and the tops of walls, bleached by the rain. */
  pale = 'portland:#ded6c5',
  lichen = 'portland:#a59c89',
  iron = 'enamel:#26282a',
  pane = 'glass:#44525b',
  came = '#50565a',
  soffit = '#54483c',
  oak = '#94632f',
  stackBrick = 'brick:#a5958d',
  pot = '#a85a40'

/** Foot and head of the glass on the three floors, the string and the eaves, above the floor of the range. */
export const storeys = {
  ground: [0.95, 2.36],
  first: [4, 5.4],
  second: [6.88, 7.84],
} as const satisfies Record<string, Vec2>
export const string = 6.66,
  eaves = 8.05,
  /** The service side has lower eaves, over the corridors. */
  lowEaves = 7.62,
  pitch = 0.95,
  overhang = 0.55

/** Paint one side of an outline in metres from its left end, as seen from
 * outdoors. The wall is at z = 0, heights count from the floor of the range. */
export function rangeEdge(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  paint: (w: number, base: number, step: (x: number) => number) => void,
  datum = rangeFloor
) {
  const shift = datum - foundationLevel(site),
    w = length(a, b),
    yaw = yawOf(a, b),
    alone = k.scope === 'building'
  const base = (alone ? -0.1 : wallProfile(a, b, foundationLevel(site), -0.12).base) - shift
  const step = (x: number) => {
    if (alone) return -shift
    const u = a[0] + ((b[0] - a[0]) * x) / w + 0.3 * Math.sin(yaw),
      v = a[1] + ((b[1] - a[1]) * x) / w + 0.3 * Math.cos(yaw)
    return walkHeight(u, v) - datum
  }
  k.at(a[0], shift, a[1], yaw, () => paint(w, base, step))
}
/** Heights from the floor of the range in map space, for roofs and stacks. */
export const above = (k: Kit, site: Feature, paint: () => void, datum = rangeFloor) =>
  k.at(0, datum - foundationLevel(site), 0, 0, paint)

export type Hole = { l: number; r: number; low: number; high: number }

/** Brickwork of one plane with holes. Courses line up across the pieces. The
 * splashed foot is dull. A few whole bricks are burnt dark, up to `mixed`. */
export function brickwork(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  holes: Hole[] = [],
  { tint = wesleyBrick, mixed = 0, foot = false }: { tint?: string; mixed?: number; foot?: boolean } = {}
) {
  const splash = low + 0.7
  const rows = [
    ...new Set(
      [low, high, ...(foot && splash < high ? [splash] : []), ...holes.flatMap((h) => [h.low, h.high])].filter(
        (y) => y >= low && y <= high
      )
    ),
  ].sort((a, b) => a - b)
  const sorted = [...holes].sort((a, b) => a.l - b.l)
  const light = (y: number) => (foot ? 0.68 + 0.32 * Math.min(1, (y - low) / 0.7) : 1)
  for (let i = 1; i < rows.length; i++) {
    const [a, b] = [rows[i - 1], rows[i]]
    let left = l
    const pier = (right: number) => {
      if (right - left > 0.002)
        panel(k, (left + right) / 2, (a + b) / 2, 0, right - left, b - a, tint, light(a), light(b))
    }
    for (const h of sorted) {
      if (h.low >= b - 1e-6 || h.high <= a + 1e-6 || h.r <= l || h.l >= r) continue
      pier(Math.min(r, h.l))
      left = Math.max(left, h.r)
    }
    pier(r)
  }
  if (!mixed) return
  const tile = 3
  let seed = Math.round((r - l) * 977) + 31
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = Math.floor(l / tile); i * tile < r; i++)
    for (let j = Math.floor(low / tile); j * tile < Math.min(high, mixed); j++)
      for (const [u, v, wide, tall] of darkBricks) {
        const pick = next()
        if (pick > 0.42) continue
        const x = i * tile + u / 1000,
          y = j * tile + v / 1000,
          [w, h] = [wide / 1000, tall / 1000]
        if (x - w / 2 < l + 0.02 || x + w / 2 > r - 0.02 || y - h < low || y + h > Math.min(high, mixed))
          continue
        if (
          holes.some((o) => x + w / 2 > o.l - 0.02 && x - w / 2 < o.r + 0.02 && y + h > o.low && y - h < o.high)
        )
          continue
        panel(k, x, y, 0.004, w, h, pick < 0.14 ? header : burnt)
      }
}

/** Upright face through any ring of corners given anticlockwise from outside. */
export function gableFace(k: Kit, ring: Vec2[], z: number, tint: string) {
  const at = ([x, y]: Vec2): Point => [x, y, z]
  for (let i = 2; i < ring.length; i++) k.tri(at(ring[0]), at(ring[i - 1]), at(ring[i]), tint)
}

export type Light = {
  /** Middle of the window, foot and head of its glass. */
  x: number
  sill: number
  head: number
  lights: number
  /** Heights of the transoms. */
  bars?: number[]
  /** A wider stone in the middle, as between two rooms. */
  king?: boolean
  wide?: number
  /** Long and short stones that bond the jambs into the brick. */
  tooth?: boolean
  /** Small arched heads in the top row. */
  cusped?: boolean
  /** Stone hood over the head. */
  hood?: boolean
  /** Without the outer stones, for a window that fills its stone wall. */
  bare?: boolean
}
const mullion = 0.11,
  kingpost = 0.26,
  jamb = 0.15,
  cap = 0.15,
  sillDepth = 0.13,
  back = -0.16
const single = 0.49
export function lightWidth({ lights, king, wide = single }: Light) {
  return lights * wide + (lights - 1) * mullion + (king ? kingpost - mullion : 0)
}
export const lightHole = (o: Light): Hole => {
  const half = lightWidth(o) / 2 + jamb
  return { l: o.x - half, r: o.x + half, low: o.sill - sillDepth, high: o.head + cap }
}
/** Leaded casements between stone mullions. The hole must be cut in the wall first. */
export function mullioned(k: Kit, o: Light, stone = dressing, glass = pane) {
  const { x, sill, head, lights, king, wide = single, bars = [] } = o,
    w = lightWidth(o),
    h = head - sill,
    y = (sill + head) / 2
  // The stones stand flush with the brick. Everything inside them is set back.
  if (!o.bare) {
    for (const s of both) k.box(x + s * (w / 2 + jamb / 2), y, back / 2 + 0.004, jamb, h, -back + 0.016, stone)
    k.box(x, head + cap / 2, back / 2 + 0.006, w + 2 * jamb, cap, -back + 0.02, stone)
    if (o.tooth !== false) {
      const n = Math.max(2, Math.round((h + cap) / 0.31))
      for (let i = 0; i < n; i += 2)
        for (const s of both)
          k.box(
            x + s * (w / 2 + jamb + 0.05),
            sill - 0.06 + ((h + cap) * (i + 0.5)) / n,
            -0.045,
            0.12,
            (h + cap) / n - 0.012,
            0.114,
            stone
          )
    }
  }
  k.box(x, sill - sillDepth / 2, back / 2 + 0.03, w + 2 * jamb + 0.03, sillDepth, -back + 0.09, pale)
  if (o.hood) k.box(x, head + cap + 0.03, 0.02, w + 2 * jamb + 0.16, 0.075, 0.2, lichen)
  const lefts: number[] = []
  let left = x - w / 2
  for (let i = 0; i < lights; i++) {
    lefts.push(left)
    const post = king && i === lights / 2 - 1 ? kingpost : mullion
    if (i < lights - 1) k.box(left + wide + post / 2, y, back / 2 - 0.012, post, h, 0.15, stone)
    left += wide + post
  }
  for (const b of bars) k.box(x, b, back / 2 - 0.004, w, 0.1, 0.17, o.bare ? stone : lichen)
  // Dark cames in front of the glass, about six panes to the metre.
  const rows = [sill, ...bars, head]
  const z = back + 0.006
  for (const l of lefts) {
    panel(k, l + wide / 2, y, back, wide, h, glass, 1, 0.82)
    for (let j = 1; j < rows.length; j++) {
      const low = rows[j - 1] + (j > 1 ? 0.05 : 0),
        high = rows[j] - (j < rows.length - 1 ? 0.05 : 0),
        n = Math.max(2, Math.round((high - low) / 0.27))
      for (const f of [1 / 3, 2 / 3]) panel(k, l + wide * f, (low + high) / 2, z, 0.014, high - low, came)
      for (let i = 1; i < n; i++) panel(k, l + wide / 2, low + ((high - low) * i) / n, z, wide, 0.014, came)
      // The iron casement around them.
      for (const s of both)
        panel(k, l + wide / 2 + s * (wide / 2 - 0.014), (low + high) / 2, z, 0.028, high - low, came)
    }
    if (o.cusped) cusp(k, l + wide / 2, wide, head, back + 0.07, stone)
  }
}
/** Trefoiled head of one light, cut from a plate. */
function cusp(k: Kit, x: number, w: number, top: number, z: number, stone: string) {
  const r = w / 2,
    h = 0.42
  const curve: Vec2[] = [
    [r, 0],
    [r * 0.9, h * 0.34],
    [r * 0.46, h * 0.42],
    [r * 0.56, h * 0.7],
    [0, h * 0.95],
  ]
  for (const s of both)
    for (let i = 1; i < curve.length; i++) {
      const [a, b] = curve[i - 1],
        [c, d] = curve[i]
      const p: Point[] = [
        [x + s * a, top - h + b, z],
        [x + s * a, top, z],
        [x + s * c, top, z],
        [x + s * c, top - h + d, z],
      ]
      if (s < 0) p.reverse()
      sheet(k, p[0], p[1], p[2], p[3], stone)
    }
}

export type Door = { x: number; step: number; half?: number; spring?: number; tint?: string; fan?: boolean }
export const doorHole = ({ x, step, half = 0.55, spring = 1.72 }: Door): Hole => ({
  l: x - half - 0.24,
  r: x + half + 0.24,
  low: step - 0.12,
  high: Math.max(step, 0) + spring + half + 0.24,
})
/** Round-arched oak door in a square stone surround. */
export function archedDoor(k: Kit, o: Door, stone = dressing) {
  const { x, step, half = 0.55, spring = 1.72, tint = oak } = o,
    top = Math.max(step, 0) + spring + half + 0.24,
    at = Math.max(step, 0) + spring
  const line = (grow: number) => archLine({ half, spring: at, rise: half }, step - 0.12, grow, 5)
  k.at(x, 0, 0, 0, () => {
    moulding(k, [line(0.17), line(0.06), line(0)], [0.014, 0.014, -0.2], stone)
    // The square stones run out to the edge of the opening.
    haunches(k, 0, line(0.17), top, stone, 0.014)
    for (const s of both) {
      panel(k, s * (half + 0.205), (top + step - 0.12) / 2, 0.014, 0.07, top - step + 0.12, stone)
      for (const y of [0.24, 0.82, 1.4, 1.98]) k.box(s * (half + 0.29), step + y, -0.03, 0.13, 0.28, 0.1, stone)
    }
    k.box(0, top + 0.05, 0.03, 2 * half + 0.64, 0.1, 0.2, lichen)
    k.box(0, at + half + 0.1, 0.03, 0.16, 0.26, 0.1, stone, 0.05)
    if (o.fan) return fanDoor(k, line(0), half, step, at)
    // Leaves with a rib over the meeting line and two rails.
    const inner = line(0),
      z = -0.17
    for (let i = 2; i < inner.length - 1; i++) {
      const [a, b] = [inner[i - 1], inner[i]]
      k.tri([0, at, z], [b[0], b[1], z], [a[0], a[1], z], tint)
    }
    panel(k, 0, (at + step) / 2, z, 2 * half, at - step, tint, 0.86, 1)
    k.box(0, (at + step) / 2 + 0.2, z + 0.02, 0.05, at - step + 0.5, 0.05, '#6b4522')
    for (const y of [step + 0.12, step + 1.02, at])
      k.box(0, y, z + 0.015, 2 * half - 0.04, 0.13, 0.04, '#835426')
    for (const s of both)
      for (const [y, h] of [
        [step + 0.57, 0.68],
        [(step + 1.1 + at) / 2, at - step - 1.25],
      ] as Vec2[])
        k.box((s * half) / 2 + s * 0.01, y, z + 0.008, half * 0.62, h, 0.03, '#9a6a34')
    k.ball(0.1, step + 1.05, z + 0.07, 0.035, 0.035, 0.035, 'metal:#a58a52')
    k.box(0, step - 0.05, 0.12, 2 * half + 0.3, 0.12, 0.5, pale)
  })
}

/** Boarded door of dark oak below a glazed arch. */
function fanDoor(k: Kit, arch: Vec2[], half: number, step: number, at: number) {
  const z = -0.17,
    dark = '#6d4028'
  for (let i = 2; i < arch.length - 1; i++) {
    const [a, b] = [arch[i - 1], arch[i]]
    k.tri([0, at, z], [b[0], b[1], z], [a[0], a[1], z], pane)
  }
  for (const u of [-0.5, 0, 0.5])
    k.box(u * half, at + half * 0.4, z + 0.02, 0.03, half * (u ? 0.75 : 1.1), 0.03, dark)
  k.box(0, at, z + 0.03, 2 * half, 0.1, 0.08, dark)
  panel(k, 0, (at + step) / 2, z, 2 * half, at - step, dark, 0.86, 1)
  for (let i = 1; i < 6; i++)
    k.box((i / 3 - 1) * half, (at + step) / 2, z + 0.004, 0.012, at - step, 0.012, '#4d2c1c')
  k.box(half * 0.62, step + 1.35, z + 0.02, 0.16, 0.62, 0.03, pane)
  k.ball(half * 0.78, step + 0.98, z + 0.06, 0.03, 0.03, 0.03, 'metal:#a58a52')
  k.box(0, step - 0.05, 0.12, 2 * half + 0.3, 0.12, 0.5, pale)
}

/** Stone plinth under the ground-floor windows. */
export function plinth(k: Kit, l: number, r: number, base: number, gaps: Hole[] = [], top = 0.82) {
  let left = l
  const run = (right: number) => {
    if (right - left < 0.02) return
    const x = (left + right) / 2,
      w = right - left
    k.box(x, (base + top - 0.06) / 2, -0.02, w, top - 0.06 - base, 0.12, pale)
    k.box(x, top - 0.03, -0.035, w, 0.06, 0.12, pale)
  }
  for (const g of [...gaps].sort((a, b) => a.l - b.l)) {
    if (g.r <= l || g.l >= r) continue
    run(g.l)
    left = g.r
  }
  run(r)
}
export function stringCourse(k: Kit, l: number, r: number, y = string) {
  k.box((l + r) / 2, y, 0.02, r - l, 0.1, 0.12, lichen)
}

/** Boarded eaves on a wall, seen from left to right, with a cast gutter. The
 * roof reaches `out` beyond the wall. */
export function eavesRun(k: Kit, l: number, r: number, y = eaves, out = overhang) {
  sheet(k, [l, y - 0.07, 0], [l, y - 0.07, out], [r, y - 0.07, out], [r, y - 0.07, 0], soffit, 0.62, 0.9)
  const x = (l + r) / 2
  k.box(x, y - 0.02, out + 0.03, r - l, 0.13, 0.12, iron)
  k.box(x, y - 0.12, 0.05, r - l, 0.12, 0.09, soffit)
}
export function downpipe(k: Kit, x: number, base: number, top: number) {
  k.box(x, (base + top) / 2, 0.1, 0.1, top - base, 0.1, iron)
  for (const y of [1.2, 3.2, 5.2]) if (y < top - 0.6) k.box(x, y, 0.08, 0.17, 0.07, 0.13, iron)
  // Moulded hopper with a small crest.
  k.box(x, top + 0.1, 0.13, 0.34, 0.24, 0.24, iron)
  k.box(x, top - 0.06, 0.12, 0.22, 0.12, 0.18, iron)
  k.box(x, top + 0.25, 0.13, 0.44, 0.07, 0.3, iron)
  for (const u of [-0.17, 0, 0.17]) k.box(x + u, top + 0.32, 0.15, 0.08, 0.09, 0.24, iron)
}

export type Gable = {
  x: number
  /** Half width of the wall, level of its shoulders, length of each shoulder and the top of the brick. */
  half: number
  shoulder: number
  shelf: number
  apex: number
  /** Level at which the brickwork below ends. */
  from: number
  thick?: number
  tint?: string
  stone?: string
}
/** Brick gable with stone copings on kneelers. The slope behind it is a separate part. */
export function gable(k: Kit, g: Gable) {
  const { x, half, shoulder, shelf, apex, from, thick = 0.36, tint = wesleyBrick, stone = dressing } = g
  const run = half - shelf
  const wall: Vec2[] = [
      [x - half, from],
      [x + half, from],
      [x + half, shoulder],
      [x - half, shoulder],
    ],
    top: Vec2[] = [
      [x - run, shoulder],
      [x + run, shoulder],
      [x, apex],
    ]
  for (const ring of [wall, top]) {
    gableFace(k, ring, 0, tint)
    gableFace(k, [...ring].reverse(), -thick, tint)
  }
  for (const s of both) {
    // Upright ends of the parapet.
    if (shoulder > from + 0.01)
      k.box(x + s * (half - 0.02), (from + shoulder) / 2, -thick / 2, 0.04, shoulder - from, thick - 0.01, tint)
    k.box(
      x + s * (half - shelf / 2 + 0.03),
      shoulder + 0.05,
      -thick / 2 + 0.03,
      shelf + 0.14,
      0.13,
      thick + 0.16,
      stone
    )
    k.box(x + s * (half - 0.08), shoulder - 0.12, -thick / 2 + 0.05, 0.24, 0.22, thick + 0.12, stone)
    const rise = apex - shoulder,
      long = Math.hypot(run, rise),
      angle = Math.atan2(rise, run)
    k.box(
      x + (s * run) / 2 + s * 0.04 * Math.sin(angle),
      (apex + shoulder) / 2 + 0.05,
      -thick / 2 + 0.03,
      long + 0.16,
      0.12,
      thick + 0.16,
      stone,
      0,
      0,
      -s * angle
    )
    // Square stones tie the coping into the brick halfway up.
    k.box(x + s * (run * 0.44), shoulder + rise * 0.5 - 0.05, -0.04, 0.24, 0.2, 0.1, stone)
  }
  k.box(x, apex + 0.06, -thick / 2 + 0.03, 0.22, 0.16, thick + 0.17, stone)
  k.box(x, apex - 0.28, -0.045, 0.34, 0.2, 0.1, stone)
}

/** Several flues side by side with a moulded stone cap. The row runs along local X. */
export function stack(k: Kit, x: number, z: number, yaw: number, flues: number, low: number, top: number) {
  const pitch = 0.6,
    row = flues * pitch
  k.at(x, 0, z, yaw, () => {
    const h = top - low - 0.5
    k.box(0, low + 0.55, 0, row + 0.34, 1.1, 0.96, stackBrick)
    k.box(0, low + 1.14, 0, row + 0.36, 0.08, 1, dressing)
    k.box(0, low + h / 2 + 0.2, 0, row - 0.16, h - 0.4, 0.62, stackBrick)
    for (let i = 0; i < flues; i++) {
      const u = (i + 0.5) * pitch - row / 2
      // Each flue shows as a square set on its corner.
      k.box(u, low + h / 2 + 0.55, 0, 0.56, h - 1.1, 0.56, stackBrick, 0, Math.PI / 4)
      k.box(u, top - 0.5, 0, 0.66, 0.09, 0.66, dressing, 0, Math.PI / 4)
      k.box(u, top - 0.17, 0, 0.7, 0.13, 0.7, dressing, 0, Math.PI / 4)
      k.box(u, top - 0.33, 0, 0.6, 0.24, 0.6, stackBrick, 0, Math.PI / 4)
      k.cyl(u, top + 0.02, 0, 0.17, 0.14, 0.26, pot, 8)
    }
    k.box(0, top - 0.5, 0, row + 0.02, 0.09, 0.74, dressing)
    k.box(0, top - 0.17, 0, row + 0.06, 0.13, 0.8, dressing)
  })
}

/** Ridge tiles along the top of a roof, in map space. */
export function ridge(k: Kit, a: Point, b: Point) {
  const flat = Math.hypot(b[0] - a[0], b[2] - a[2])
  k.at(
    (a[0] + b[0]) / 2,
    (a[1] + b[1]) / 2 + 0.02,
    (a[2] + b[2]) / 2,
    Math.atan2(a[2] - b[2], b[0] - a[0]),
    () =>
      k.box(
        0,
        0,
        0,
        Math.hypot(flat, b[1] - a[1]),
        0.12,
        0.26,
        'slate:#cdc7ba',
        0,
        0,
        Math.atan2(b[1] - a[1], flat)
      )
  )
}
export const slates = (k: Kit, ...points: Point[]) => slope(k, rangeSlate, ...points)
