import type { Feature, Vec2 } from '../../geo'
import { rng } from '../../art/pixel'
import { sheet as shaded } from '../blocks/botolphMasonry'
import { roofHeight, type Pitch } from '../blocks/roofPitches'
import { foundationLevel, roofProfiles, wallProfile } from '../foundations'
import { rigid, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { broadTree } from './castleEndTrees'
import { wallFaces } from './laneMasonry'
import {
  backLine,
  backOf,
  bollards,
  fence,
  fences,
  frontLine,
  frontOf,
  hedge,
  hedgeLine,
  homes,
  kerbWall,
  kerbWalls,
  lamps,
  outTo,
  passageWide,
  pavement,
  stretches,
  tall,
  tallId,
  trees,
  wallOf,
  type Home,
  type Wall,
} from './lowerParkPlan'
import { along, hedge as clipped, pave, sheet } from './placeParts'
import { cut, downpipe, face } from './tenisonMasonry'

// 19 to 43 Lower Park Street. Sources and dates are in lowerParkPlan.ts.
type P = [number, number, number]
// From Jesus Green the weathered buff stock reads cooler than the arches,
// with pale sashes and distinct red pots against the trees. Bill Boaden,
// 23 May 2014, https://www.geograph.org.uk/photo/4027559. Tints estimated
// in different light, retaining the soot at the foot and on the stacks.
const brick = 'stock:#f0edf9:#c2b6aa:0.89',
  arches = 'stock:#f5ede0',
  sooty = 'stock:#bcbfd1',
  slates = 'slate:#8b8c90',
  crest = '#76746f',
  lead = 'metal:#9aa1a8',
  black = 'metal:#282a28',
  white = '#faf9f4',
  green = 'enamel:#285843',
  clay = ['matte:#d47855', 'matte:#c8694b', 'matte:#da7553'],
  flags = 'pavement:#c9c2b4',
  stone = 'stone:#b8ad99',
  timber = 'matte:#4a443c'

/** Eaves and ridge over the Cam. One roof runs from 19 to 42, though the ground rises by 0.3 m. */
const eaves = 6.62,
  ridge = 8.38
const highEaves = 7.26,
  highRidge = 8.97
/** The slates reach this far over the walls. */
const over = 0.15

type Arched = { x: number; w: number; low: number; spring: number; crown: number }
const steps = 6
/** Outline of an opening under a curved head, from the bottom left. A margin moves the sides and the head out. */
function outline({ x, w, low, spring, crown }: Arched, margin = 0): Vec2[] {
  const rise = Math.max(0.001, crown - spring),
    r = (w * w) / 8 / rise + rise / 2,
    reach = Math.asin(Math.min(1, w / 2 / r))
  const out: Vec2[] = [
    [x - w / 2 - margin, low],
    [x + w / 2 + margin, low],
  ]
  for (let i = 0; i <= steps; i++) {
    const t = reach * (1 - (2 * i) / steps)
    out.push([x + (r + margin) * Math.sin(t), crown - r + (r + margin) * Math.cos(t)])
  }
  return out
}
/** Only the lower half of the upper arches shows under the gutter. */
const underEaves = 0.09
/** Bricks on end over an opening, with their joints towards the centre of the curve. */
function soldiers(k: Kit, o: Arched, deep = 0.225) {
  const inner = outline(o).slice(2),
    outer = outline(o, deep).slice(2),
    z = 0.007
  let run = 0
  for (let i = 1; i < inner.length; i++) {
    const [a, b, c, d] = [inner[i - 1], inner[i], outer[i], outer[i - 1]]
    const l = Math.hypot(c[0] - d[0], c[1] - d[1])
    k.tri([...a, z], [...d, z], [...c, z], arches, [
      [0, run],
      [deep, run],
      [deep, run + l],
    ])
    k.tri([...a, z], [...c, z], [...b, z], arches, [
      [0, run],
      [deep, run + l],
      [0, run + l],
    ])
    run += l
  }
}

/**
 * Brick face from the foot to the eaves with its openings. Those which start below the lower
 * window sills are doors. The bottom courses are dark.
 */
function brickwork(k: Kit, l: number, r: number, base: number, top: number, holes: Arched[], tint = brick) {
  const sill = Math.min(...holes.map((o) => o.low).filter((y) => y > base + 0.4), top - 0.1),
    y = Math.min(base + 0.75, sill - 0.02)
  const doors = holes.filter((o) => o.low < y).sort((a, b) => a.x - b.x)
  let from = l
  for (const [a, b] of [...doors.map((o) => [o.x - o.w / 2, o.x + o.w / 2]), [r, r]]) {
    if (a > from) shaded(k, [from, base, 0], [a, base, 0], [a, y, 0], [from, y, 0], tint, 0.6, 1)
    from = b
  }
  const ring: Vec2[] = [[l, y]]
  for (const o of doors) {
    const [, , ...head] = outline(o)
    ring.push([o.x - o.w / 2, y], ...head.reverse(), [o.x + o.w / 2, y])
  }
  ring.push([r, y], [r, top], [l, top])
  cut(
    k,
    ring,
    holes.filter((o) => o.low >= y).map((o) => outline(o)),
    tint
  )
}

const glass = ['glass:#586774', 'glass:#71818a', 'glass:#454f5e', 'glass:#97a2a6']
/** White sash of twelve panes in a flat box, which lies flush with the brick. */
function boxSash(k: Kit, o: Arched, seed: number, paint = white) {
  const { x, w, low, spring } = o
  const side = 0.1,
    [l, r, b, t] = [x - w / 2 + side, x + w / 2 - side, low + 0.075, spring - 0.015]
  cut(
    k,
    outline(o, 0.015),
    [
      [
        [l, b],
        [r, b],
        [r, t],
        [l, t],
      ],
    ],
    paint,
    -0.012
  )
  k.box(x, low + 0.005, 0.005, w + 0.13, 0.06, 0.15, paint)
  const mid = (b + t) / 2,
    wide = r - l
  for (const upper of [true, false]) {
    const z = upper ? -0.06 : -0.1,
      [y0, y1] = upper ? [mid - 0.02, t] : [b, mid + 0.02],
      y = (y0 + y1) / 2,
      h = y1 - y0,
      pane = glass[(seed * 5 + (upper ? 0 : 1)) % 7 === 3 ? 3 : seed % 3]
    k.box(x, y, z, wide, h, 0.02, pane)
    for (const s of [-1, 1]) k.box(x + s * (wide / 2 - 0.018), y, z + 0.015, 0.04, h, 0.045, paint)
    k.box(x, upper ? y1 - 0.02 : y0 + 0.035, z + 0.017, wide, upper ? 0.04 : 0.07, 0.045, paint)
    for (const s of [-1, 1]) k.box(x + (s * wide) / 6, y, z + 0.018, 0.025, h, 0.022, paint)
    k.box(x, y + (upper ? -0.005 : 0.015), z + 0.019, wide, 0.025, 0.022, paint)
  }
  k.box(x, mid, -0.052, wide, 0.042, 0.07, paint)
  // Sides and sill of the box behind the flat front, and a dark room, so that no daylight shows past the sashes.
  for (const s of [-1, 1]) k.box(x + s * (wide / 2 + 0.012), (b + t) / 2, -0.065, 0.024, t - b, 0.1, paint)
  k.box(x, b - 0.012, -0.065, wide + 0.04, 0.024, 0.1, paint)
  k.box(x, (low + o.crown) / 2, -0.13, w, o.crown - low, 0.02, '#23262b')
}

/** Leaf with two long panels over two short ones, or with a pane over one panel. Z is its back. */
function leaf(k: Kit, x: number, low: number, w: number, h: number, z: number, paint: string, glazed: boolean) {
  const shade = paint === white ? '#bdb6a6' : 'enamel:#173a2b'
  // The dark box behind closes the joints beside the leaf.
  k.box(x, low + h / 2, z - 0.045, w + 0.12, h + 0.06, 0.03, '#1b1d1c')
  k.box(x, low + h / 2, z, w - 0.008, h, 0.045, paint)
  const wide = w - 0.2
  for (const [a, b, glass] of [
    [0.2, 0.76, false],
    [0.94, h - 0.12, glazed],
  ] as const)
    for (const s of glazed ? [0] : [-1, 1]) {
      const pw = glazed ? wide : wide / 2 - 0.035,
        px = x + (s * (wide / 2 + 0.035)) / 2,
        y = low + (a + b) / 2
      k.box(px, y, z + 0.022, pw, b - a, 0.008, glass ? white : shade)
      k.box(px, y, z + 0.027, pw - 0.022, b - a - 0.022, 0.008, glass ? 'glass:#39444f' : paint)
    }
}

/** Panelled door in its own frame under a curved head board. Glazed ones open to the garden. */
function door(k: Kit, o: Arched, paint: string, glazed = false) {
  const { x, w, low, spring } = o
  const post = 0.065,
    [l, r, t] = [x - w / 2 + post, x + w / 2 - post, spring - 0.03]
  // Posts and head board in one piece.
  const ring = outline(o, 0.015)
  const [, , ...head] = ring
  face(
    k,
    [
      [ring[0][0], low],
      [l, low],
      [l, t],
      [head[head.length - 1][0], t],
    ],
    -0.02,
    paint
  )
  face(
    k,
    [
      [r, low],
      [ring[1][0], low],
      [head[0][0], t],
      [r, t],
    ],
    -0.02,
    paint
  )
  face(k, [[head[head.length - 1][0], t], [head[0][0], t], ...head], -0.02, paint)
  const deep = glazed ? 0.07 : 0.12
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - post - 0.004), (low + t) / 2, -0.024 - deep / 2, 0.02, t - low, deep, paint)
  k.box(x, t + 0.004, -0.024 - deep / 2, r - l, 0.012, deep, paint)
  const z = -deep - 0.02,
    high = t - low
  leaf(k, x, low, r - l, high, z, paint, glazed)
  if (glazed) k.ball(l + 0.06, low + 0.98, z + 0.05, 0.028, 0.028, 0.028, black)
  else {
    k.ball(x + 0.02, low + 0.98, z + 0.055, 0.035, 0.035, 0.035, black)
    k.box(x - 0.14, low + 0.86, z + 0.012, 0.22, 0.045, 0.02, black)
    k.cyl(x, high * 0.79 + low, z + 0.015, 0.055, 0.055, 0.018, black, 10, Math.PI / 2)
    k.cyl(x, high * 0.79 + low, z + 0.022, 0.034, 0.034, 0.02, paint, 10, Math.PI / 2)
  }
  k.box(x, low - 0.09, 0.02, w + 0.14, 0.18, 0.34, stone)
}
/** Scattered dark headers and paler mended places in the brick, clear of the openings. */
function weathering(
  k: Kit,
  seed: number,
  l: number,
  r: number,
  low: number,
  top: number,
  holes: Arched[],
  n: number
) {
  const random = rng(seed * 131)
  const free = (x: number, y: number, w: number, h: number) =>
    x > l + w &&
    x < r - w &&
    holes.every((o) => Math.abs(x - o.x) > (o.w + w) / 2 + 0.03 || y > o.crown + 0.28 || y + h < o.low - 0.06)
  for (let i = 0; i < n; i++) {
    const w = i % 3 ? 0.108 : 0.222,
      x = l + random(r - l),
      y = low + Math.floor(random((top - low) / 0.075)) * 0.075
    if (!free(x, y, w, 0.068)) continue
    shaded(
      k,
      [x - w / 2, y, 0.004],
      [x + w / 2, y, 0.004],
      [x + w / 2, y + 0.066, 0.004],
      [x - w / 2, y + 0.066, 0.004],
      i % 5 ? 'stock:#8f8d86' : 'stock:#fbf4d6'
    )
  }
}

type Frame = { level: number; ground: (wall: Wall, u: number, v?: number) => number; base: (w: Wall) => number }
function frame(k: Kit, site: Feature): Frame {
  const level = foundationLevel(site),
    street = k.scope === 'district'
  return {
    level,
    ground: (wall, u, v = 0.3) => (street ? walkHeight(...wall.at(u, v)) - level : 0),
    base: ({ a, b }) => (street ? wallProfile(a, b, level, -0.12).base : -0.12),
  }
}
const onto = (k: Kit, { a, yaw }: Wall, paint: () => void) => k.at(a[0], 0, a[1], yaw, paint)

/** Window and door of one floor plan, over the ground just in front of them. */
const lower = (x: number, ground: number): Arched => ({
  x,
  w: 1.08,
  low: ground + 0.66,
  spring: ground + 2.27,
  crown: ground + 2.36,
})
const upper = (x: number, top: number): Arched => ({
  x,
  w: 1.08,
  low: top - 1.84,
  spring: top - 0.23,
  crown: top - 0.14,
})
const doorway = (x: number, ground: number): Arched => ({
  x,
  w: 0.94,
  low: ground + 0.07,
  spring: ground + 2.02,
  crown: ground + 2.1,
})
const passageway = (x: number, ground: number, w: number): Arched => ({
  x,
  w,
  low: ground - 0.12,
  spring: ground + 2.02,
  crown: ground + 2.11,
})

/** Homes with a rainwater pipe beside the front door, or beside the passage. */
const pipes = [19, 22, 25, 28, 31, 33, 35, 39],
  backPipes = [20, 22, 25, 27, 30, 32, 34, 37, 40, 42]

function front(k: Kit, f: Frame, i: number, own: Home[]) {
  const wall = frontOf(i),
    top = eaves - f.level,
    base = f.base(wall)
  onto(k, wall, () => {
    const all: Arched[] = []
    for (const h of own) {
      const g = f.ground(wall, h.door)
      const [low, high, way] = [
        lower(h.window, f.ground(wall, h.window)),
        upper(h.window, top),
        doorway(h.door, g),
      ]
      all.push(low, high, way)
      for (const o of [low, way]) soldiers(k, o)
      soldiers(k, high, underEaves)
      boxSash(k, low, h.no)
      boxSash(k, high, h.no + 3)
      door(k, way, green)
      if (h.passage !== undefined) {
        const o = passageway(h.passage, f.ground(wall, h.passage), passageWide(h.no))
        all.push(o)
        soldiers(k, o)
      }
      if (pipes.includes(h.no)) {
        const u = h.passage === undefined ? h.door + 0.62 : h.to - (h.no === 39 ? 0.12 : 0.05)
        downpipe(k, u, top - 0.08, f.ground(wall, u) - 0.05, black)
      }
    }
    brickwork(k, 0, wall.wide, base, top, all)
    weathering(k, i + 3, 0, wall.wide, base + 0.25, top - 0.1, all, i ? 16 * own.length : 40)
  })
}

function back(k: Kit, f: Frame, i: number, own: Home[]) {
  const wall = backOf(i),
    top = eaves - f.level,
    base = f.base(wall)
  onto(k, wall, () => {
    const all: Arched[] = []
    for (const { no, back: h } of own) {
      const low = lower(h.window, f.ground(wall, h.window)),
        high = upper(h.window, top),
        way = doorway(h.door, f.ground(wall, h.door))
      all.push(low, high, way)
      for (const o of [low, way]) soldiers(k, o)
      soldiers(k, high, underEaves)
      boxSash(k, low, no + 1)
      boxSash(k, high, no + 5)
      door(k, way, white, true)
      if (h.passage !== undefined) {
        const o = passageway(h.passage, f.ground(wall, h.passage), passageWide(no))
        all.push(o)
        soldiers(k, o)
      }
      // Bulkhead lamp beside the door.
      const y = way.crown - 0.18,
        x = h.door - 0.66
      if (h.passage === undefined || no === 39) {
        k.box(x, y, 0.045, 0.13, 0.26, 0.09, black)
        k.box(x, y + 0.01, 0.094, 0.09, 0.19, 0.02, '#d8c793')
      }
      if (backPipes.includes(no)) {
        const u = h.to - 0.12
        downpipe(k, u, top - 0.08, f.ground(wall, u) - 0.05, black)
      }
    }
    brickwork(k, 0, wall.wide, base, top, all)
  })
}

/** Pale walls and a boarded ceiling between the street and the garden. */
function tunnel(k: Kit, f: Frame, h: Home) {
  const [fore, rear] = [frontOf(h.i), backOf(h.i)],
    w = passageWide(h.no) / 2
  const g = f.ground(fore, h.passage!),
    low = g - 0.2,
    high = g + 2.12
  // Left and right as seen from the street.
  const [a, b] = [fore.at(h.passage! - w, 0), fore.at(h.passage! + w, 0)],
    [c, d] = [rear.at(h.back.passage! - w, 0), rear.at(h.back.passage! + w, 0)]
  const side = (p: Vec2, q: Vec2, tint: string, near: number, far: number) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1])
    const ring: P[] = [
      [p[0], low, p[1]],
      [q[0], low, q[1]],
      [q[0], high, q[1]],
      [p[0], high, p[1]],
    ]
    const uv: Vec2[] = [
      [0, low],
      [l, low],
      [l, high],
      [0, high],
    ]
    const light = [near, far, far, near]
    for (const [i, j, m] of [
      [0, 1, 2],
      [0, 2, 3],
    ])
      k.tri(ring[i], ring[j], ring[m], tint, [uv[i], uv[j], uv[m]], [light[i], light[j], light[m]])
  }
  // Bare brick at both ends, as in photograph 6833058. Daylight does not reach the middle.
  for (const [from, to, near, far] of [
    [0, 0.17, 0.82, 0.5],
    [0.17, 0.5, 0.5, 0.3],
    [0.5, 0.83, 0.3, 0.5],
    [0.83, 1, 0.5, 0.82],
  ]) {
    side(middle(a, d, from), middle(a, d, to), brick, near, far)
    side(middle(b, c, to), middle(b, c, from), brick, far, near)
  }
  const at = ([x, z]: Vec2): P => [x, high, z]
  k.tri(at(a), at(b), at(c), 'matte:#7d7362')
  k.tri(at(a), at(c), at(d), 'matte:#7d7362')
  k.tri(at(c), at(b), at(a), 'matte:#7d7362')
  k.tri(at(d), at(c), at(a), 'matte:#7d7362')
  if (k.scope === 'district') pave(k, [a, b, c, d], 0.034, flags)
}

/** Points of a line of walls moved outwards, or inwards for a negative distance. */
function moved(line: Vec2[], d: number): Vec2[] {
  const side = (a: Vec2, b: Vec2): Vec2 => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
  }
  return line.map((p, i) => {
    const m = side(line[Math.max(0, i - 1)], line[i || 1]),
      n = i < line.length - 1 ? side(p, line[i + 1]) : m
    const s = d / (1 + m[0] * n[0] + m[1] * n[1])
    return [p[0] + (m[0] + n[0]) * s, p[1] + (m[1] + n[1]) * s]
  })
}
const middle = (a: Vec2, b: Vec2, t = 0.5): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
// Both lines run from west to east, with the street on the left hand.
const eaveFront = moved(frontLine, -over),
  eaveBack = moved(backLine, over),
  crestLine = frontLine.map((p, i) => middle(p, backLine[i]))
// The west end is hipped.
const hipAt = (() => {
  const [a, b] = crestLine,
    l = Math.hypot(b[0] - a[0], b[1] - a[1])
  const along: Vec2 = [((b[0] - a[0]) / l) * over, ((b[1] - a[1]) / l) * over]
  for (const line of [eaveFront, eaveBack]) line[0] = [line[0][0] - along[0], line[0][1] - along[1]]
  return middle(a, b, 3.2 / l)
})()
crestLine[0] = hipAt

function roof(k: Kit, f: Frame, i: number, pitches: Pitch[]) {
  const low = eaves - 0.05 - f.level,
    high = ridge - f.level
  const at = ([x, z]: Vec2, y: number): P => [x, y, z]
  const [a, b, c, d] = [eaveFront[i + 1], eaveFront[i], crestLine[i], crestLine[i + 1]],
    [m, n] = [eaveBack[i], eaveBack[i + 1]]
  const slope = (...ring: P[]) => {
    sheet(k, ring, slates)
    for (let j = 2; j < ring.length; j++) pitches.push([ring[0], ring[j - 1], ring[j]])
  }
  slope(at(a, low), at(b, low), at(c, high), at(d, high))
  slope(at(m, low), at(n, low), at(d, high), at(c, high))
  if (!i) {
    slope(at(b, low), at(m, low), at(c, high))
    for (const p of [b, m]) k.rod(...at(p, low + 0.02), ...at(c, high + 0.02), 0.055, crest, 6)
  }
  k.rod(...at(c, high + 0.015), ...at(d, high + 0.015), 0.075, crest, 6)
  gutter(k, a, b, low)
  gutter(k, m, n, low)
  if (!i) gutter(k, b, m, low)
}
/** Black gutter on a dark board under the edge of the slates. Seen from outside, it runs from a to b. */
function gutter(k: Kit, a: Vec2, b: Vec2, y: number) {
  const { yaw, wide } = wallOf(a, b)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yaw, () => {
    k.box(0, y - 0.02, 0.02, wide + 0.04, 0.09, 0.11, black)
    k.box(0, y - 0.045, -0.09, wide + 0.02, 0.1, 0.14, '#33312d')
  })
}

/**
 * Stack across the ridge on a party wall, with three tall pots in a row. It stands a little
 * towards the street. Local +Z faces it.
 */
function chimney(k: Kit, [x, z]: Vec2, yaw: number, high: number, seed: number, pots = 3) {
  const w = 0.7,
    d = 1.38,
    out = 0.2,
    top = high + 1
  k.at(x, 0, z, yaw, () => {
    k.at(0, 0, out, 0, () => {
      // Real faces keep the bond of the bricks at the scale of the wall.
      for (let i = 0; i < 4; i++) {
        const [l, r] = i % 2 ? [d, w] : [w, d]
        k.at(0, 0, 0, (i * Math.PI) / 2, () => {
          shaded(
            k,
            [-l / 2, high - 0.75, r / 2],
            [l / 2, high - 0.75, r / 2],
            [l / 2, top - 0.3, r / 2],
            [-l / 2, top - 0.3, r / 2],
            sooty
          )
          const [m, n] = [l / 2 + 0.045, r / 2 + 0.045]
          shaded(k, [-m, top - 0.3, n], [m, top - 0.3, n], [m, top - 0.09, n], [-m, top - 0.09, n], sooty)
          shaded(
            k,
            [-m, top - 0.3, n - 0.05],
            [m, top - 0.3, n - 0.05],
            [m, top - 0.3, n],
            [-m, top - 0.3, n],
            '#4a453d'
          )
        })
      }
      k.box(0, top - 0.055, 0, w + 0.02, 0.08, d + 0.02, 'stock:#a7a89f')
      k.box(0, top - 0.1, 0, w + 0.09, 0.02, d + 0.09, '#6d675c')
      k.box(0, top - 0.005, 0, w - 0.1, 0.05, d - 0.1, '#7d786f')
    })
    // The exposed pots are just under half the height of the upper
    // sashes in the view from the Green. Keep their narrow rolled lip.
    for (let i = 0; i < pots; i++) {
      const v = out + (i - (pots - 1) / 2) * (1.26 / pots),
        n = seed * 3 + i,
        h = 0.74 + (n % 4) * 0.03,
        pot = clay[(seed + i) % clay.length]
      k.cyl(0, top + h / 2, v, 0.106, 0.12, h, pot, 10)
      k.cyl(0, top + h - 0.02, v, 0.132, 0.132, 0.05, pot, 10)
      k.cyl(0, top + h + 0.008, v, 0.094, 0.094, 0.01, '#2f2a27', 10)
      if (n % 7 === 2)
        for (const y of [0.3, 0.38, 0.46]) k.cyl(0, top + y, v, 0.124, 0.124, 0.03, 'matte:#8d4a35', 10)
    }
    // Lead in steps up both sides, and an apron in front.
    const fall = (ridge - eaves) / 3.35,
      [e, r] = [out + d / 2, out - d / 2]
    for (const s of [-1, 1]) {
      const u = s * (w / 2 + 0.012)
      for (const [p, q] of [
        [0, e + 0.03],
        [r - 0.03, 0],
      ]) {
        const y = (v: number) => high - Math.abs(v) * fall
        const ring: P[] = [
          [u, y(p) - 0.03, p],
          [u, y(q) - 0.03, q],
          [u, y(q) + 0.15, q],
          [u, y(p) + 0.15, p],
        ]
        if (s > 0) ring.reverse()
        sheet(k, ring, lead)
      }
    }
    k.box(0, high - e * fall + 0.03, e + 0.03, w + 0.12, 0.02, 0.2, lead, Math.atan(fall))
  })
}
/** Small zinc cowl on the slates over the garden. */
function cowl(k: Kit, wall: Wall, u: number, level: number) {
  const back = 1.05,
    [x, z] = wall.at(u, -back),
    y = eaves - level + (back * (ridge - eaves)) / 3.35
  k.cyl(x, y + 0.14, z, 0.055, 0.055, 0.34, lead, 8)
  k.cyl(x, y + 0.35, z, 0.02, 0.13, 0.1, lead, 8)
}

/** Slab path from every front door to the pavement, gravel along the wall and slabs behind the house. */
function ground(k: Kit, i: number, own: Home[]) {
  if (k.scope !== 'district') return
  const wall = frontOf(i),
    rear = backOf(i)
  for (const { no, door } of own) {
    const far = outTo(wall, door, pavement - 0.05)
    if (far < 0.35) continue
    const [l, r] = [door - 0.46, door + 0.46]
    // Uneven slabs with grass in the joints.
    const n = Math.max(1, Math.round((far - 0.12) / 0.92))
    for (let j = 0; j < n; j++) {
      const [p, q] = [0.12 + ((far - 0.12) * j) / n, 0.12 + ((far - 0.12) * (j + 1)) / n - 0.025],
        shift = (((no * 7 + j * 5) % 5) - 2) * 0.012
      pave(
        k,
        [wall.at(l + shift, p), wall.at(r + shift, p), wall.at(r + shift, q), wall.at(l + shift, q)],
        0.03,
        ['pavement:#c9c2b4', 'pavement:#bdb6a8', 'pavement:#d0cabd'][(no + j) % 3]
      )
    }
  }
  let from = 0
  for (const end of [...own.map((h) => h.door).sort((a, b) => a - b), wall.wide + 0.46]) {
    const to = end - 0.46
    const deep = Math.min(0.32, outTo(wall, (from + to) / 2, pavement + 0.05))
    if (to > from + 0.1 && deep > 0.12)
      pave(
        k,
        [wall.at(from, 0), wall.at(to, 0), wall.at(to, deep), wall.at(from, deep)],
        0.018,
        'aggregate:#c4ae8c'
      )
    from = end + 0.46
  }
  const n = Math.round(rear.wide / 0.9)
  for (let j = 0; j < n; j++) {
    const [p, q] = [(rear.wide * j) / n, (rear.wide * (j + 1)) / n]
    pave(
      k,
      [rear.at(p, 0), rear.at(q - 0.02, 0), rear.at(q - 0.02, 1.5), rear.at(p, 1.5)],
      0.026,
      ['pavement:#b9b2a2', 'pavement:#c2baaa', 'pavement:#aea797'][(i + j * 2) % 3]
    )
  }
}

/** All that belongs to one outline of the low terrace. */
export function cottages(k: Kit, site: Feature) {
  const mine = stretches.flatMap((s, i) => (s.id === site.id ? [i] : []))
  if (!mine.length) return false
  const f = frame(k, site)
  const pitches: Pitch[] = []
  for (const i of mine) {
    const own = homes.filter((h) => h.i === i)
    front(k, f, i, own)
    back(k, f, i, own)
    roof(k, f, i, pitches)
    ground(k, i, own)
    const wall = frontOf(i),
      high = ridge - f.level
    for (const h of own) {
      if (h.passage !== undefined) tunnel(k, f, h)
      const t = h.from / wall.wide
      // The stack of 42 keeps clear of the gable of 43.
      const u = h.no === 42 ? 0.45 / wall.wide : t
      chimney(
        k,
        middle(
          i ? crestLine[i + 1] : middle(frontLine[1], backLine[1]),
          i ? crestLine[i] : middle(frontLine[0], backLine[0]),
          u
        ),
        wall.yaw,
        high,
        h.no
      )
      if (h.no % 3) cowl(k, backOf(i), h.back.from + 2.6, f.level)
    }
    if (!i) {
      // Blank wall to Park Street. It has been mended many times.
      const end = wallOf(frontLine[0], backLine[0])
      onto(k, end, () => {
        const top = eaves - f.level,
          base = f.base(end)
        brickwork(k, 0, end.wide, base, top, [])
        weathering(k, 77, 0, end.wide, base + 0.3, top - 0.1, [], 150)
      })
    }
  }
  if (k.scope === 'district') {
    roofProfiles.set(site, roofHeight(f.level, pitches))
    if (site.id === 'w100417628') bollards.forEach((p, i) => bollard(k, p, i))
    if (site.id === 'w100417621') {
      for (const line of kerbWalls) lowWall(k, line)
      trees.forEach((at, i) => maple(k, at, i))
      heritageLamp(k, lamps[0])
    }
    if (site.id === 'w100417644') heritageLamp(k, lamps[1])
  }
  return true
}

/** 43, taller than the row, with a white doorcase. Its pair, 44, is a building of its own. */
export function tallCottage(k: Kit, site: Feature) {
  if (site.id !== tallId || site.points.length !== 6) return false
  const f = frame(k, site)
  const [p0, p1, p2, p3, p4, p5] = site.points,
    top = highEaves - f.level,
    high = highRidge - f.level
  const fore = wallOf(p4, p5)
  onto(k, fore, () => {
    const g = f.ground(fore, tall.window),
      gd = f.ground(fore, tall.door)
    const lift = (o: Arched, d: number): Arched => ({
      ...o,
      low: o.low + d,
      spring: o.spring + d,
      crown: o.crown + d,
    })
    const windows = [
      lift(lower(tall.window, g), 0.12),
      upper(tall.window, top - 0.06),
      upper(tall.door, top - 0.06),
    ]
    for (const [i, o] of windows.entries()) {
      soldiers(k, o, i ? underEaves : 0.225)
      boxSash(k, o, 43 + i)
    }
    // Round head with three vanes over a white door.
    const r = 0.56,
      low = gd + 0.12,
      spring = low + 2.02
    const o: Arched = { x: tall.door, w: 2 * r, low, spring, crown: spring + r }
    soldiers(k, o)
    brickwork(k, 0, fore.wide, f.base(fore), top, [...windows, o])
    weathering(k, 43, 0, fore.wide, 0.3, top - 0.1, [...windows, o], 26)
    k.at(o.x, 0, 0, 0, () => {
      const arc = (from: number, to: number, z: number, tint: string) => {
        for (let i = 0; i < 12; i++) {
          const [s, t] = [i, i + 1].map((n) => (n * Math.PI) / 12)
          const p = (a: number, d: number): P => [d * Math.cos(a), spring + d * Math.sin(a), z]
          k.tri(p(s, from), p(s, to), p(t, to), tint)
          if (from) k.tri(p(s, from), p(t, to), p(t, from), tint)
        }
      }
      arc(0, r - 0.05, -0.09, 'glass:#39404a')
      arc(r - 0.12, r + 0.012, 0.012, white)
      for (let i = 1; i < 4; i++) {
        const t = (i * Math.PI) / 4
        k.rod(
          0,
          spring,
          -0.07,
          (r - 0.1) * Math.cos(t),
          spring + (r - 0.1) * Math.sin(t),
          -0.07,
          0.012,
          white,
          4
        )
      }
      for (const s of [-1, 1]) {
        k.box(s * (r - 0.05), (low + spring) / 2, -0.045, 0.13, spring - low, 0.15, white)
        k.box(s * (r - 0.02), spring - 0.02, 0.015, 0.22, 0.1, 0.13, white)
      }
      k.box(0, spring - 0.01, -0.06, 2 * r, 0.075, 0.07, white)
      leaf(k, 0, low, 2 * r - 0.23, spring - low - 0.045, -0.11, white, false)
      k.ball(0.02, low + 1.3, -0.05, 0.045, 0.045, 0.03, black)
      k.box(0, low + 0.88, -0.08, 0.24, 0.045, 0.02, black)
      k.box(0, low - 0.1, 0.05, 1.3, 0.2, 0.42, stone)
    })
    downpipe(k, fore.wide - 0.1, top - 0.08, f.ground(fore, fore.wide - 0.1) - 0.05, black)
  })

  // The party wall towards 44 is not parallel to the one towards 42. The main rear wall runs on to it.
  const meet = (() => {
    const [a, b, c, d] = [p0, p1, p4, p3],
      det = (b[0] - a[0]) * (c[1] - d[1]) - (b[1] - a[1]) * (c[0] - d[0]),
      s = ((c[0] - a[0]) * (c[1] - d[1]) - (c[1] - a[1]) * (c[0] - d[0])) / det
    return middle(a, b, s)
  })()
  const rear = wallOf(p0, meet),
    joint = rear.wide - Math.hypot(meet[0] - p1[0], meet[1] - p1[1])
  onto(k, rear, () => {
    const windows = [upper(1.25, top - 0.06), upper(3.6, top - 0.06), lower(3.6, f.ground(rear, 3.6))],
      way = doorway(1.5, f.ground(rear, 1.5))
    for (const o of [...windows, way]) soldiers(k, o, o.crown > top - 0.3 ? underEaves : 0.225)
    windows.forEach((o, i) => boxSash(k, o, i + 2))
    door(k, way, white, true)
    brickwork(k, 0, rear.wide, f.base(rear), top, [...windows, way])
    downpipe(k, joint - 0.12, top - 0.08, f.ground(rear, joint - 0.12) - 0.05, black)
  })
  // Gables on both party walls. The west one shows over the roof of 42.
  const crestWest = middle(p5, p0),
    crestEast = middle(p4, meet)
  const gable = (a: Vec2, b: Vec2, up = 0) => {
    const wall = wallOf(a, b)
    onto(k, wall, () => {
      const base = f.base(wall)
      cut(
        k,
        [
          [0, base],
          [wall.wide, base],
          [wall.wide, top],
          [wall.wide / 2, high + up],
          [0, top],
        ],
        [],
        brick
      )
    })
  }
  gable(p5, p0)
  gable(meet, p4)
  const at = ([x, z]: Vec2, y: number): P => [x, y, z],
    pitches: Pitch[] = []
  const slope = (...ring: P[]) => {
    sheet(k, ring, slates)
    for (let j = 2; j < ring.length; j++) pitches.push([ring[0], ring[j - 1], ring[j]])
  }
  const [e, w] = moved([p4, p5].reverse(), -over).reverse(),
    [m, n] = moved([p0, meet], over),
    y = top - 0.05
  slope(at(e, y), at(w, y), at(crestWest, high), at(crestEast, high))
  slope(at(m, y), at(n, y), at(crestEast, high), at(crestWest, high))
  k.rod(...at(crestWest, high + 0.015), ...at(crestEast, high + 0.015), 0.075, crest, 6)
  gutter(k, e, w, y)
  gutter(k, m, n, y)
  // Dark edge of the slates over the gable.
  for (const p of [w, m]) k.rod(...at(p, y + 0.01), ...at(crestWest, high + 0.01), 0.04, crest, 5)
  chimney(k, middle(crestEast, crestWest, 0.06), fore.yaw, high, 43, 4)

  // Low wing behind, which leans on the house. Only the height survey shows it.
  const [low, lean] = [2.75, 4.25]
  const side = wallOf(p1, p2),
    end = wallOf(p2, p3)
  onto(k, side, () => {
    const g = f.ground(side, 1.9)
    const o: Arched = { x: 1.9, w: 1, low: g + 0.95, spring: g + 1.95, crown: g + 2.05 }
    soldiers(k, o)
    boxSash(k, o, 9)
    cut(
      k,
      [
        [0, f.base(side)],
        [side.wide, f.base(side)],
        [side.wide, low],
        [0, lean],
      ],
      [outline(o)],
      brick
    )
  })
  onto(k, end, () => brickwork(k, 0, end.wide, f.base(end), low, []))
  const party = wallOf(p3, meet)
  onto(k, party, () =>
    cut(
      k,
      [
        [0, f.base(party)],
        [party.wide, f.base(party)],
        [party.wide, lean],
        [0, low],
      ],
      [],
      brick
    )
  )
  const [q, s] = moved([p2, p3], 0.12)
  slope(at(q, low - 0.03), at(s, low - 0.03), at(meet, lean + 0.04), at(p1, lean + 0.04))
  gutter(k, q, s, low - 0.03)
  if (k.scope !== 'district') return true
  roofProfiles.set(site, roofHeight(f.level, pitches))
  const { door: at43 } = tall,
    far = outTo(fore, at43, pavement - 0.05),
    [l, r] = [at43 - 0.5, at43 + 0.5]
  for (let j = 0, n = Math.round(far / 0.9); j < n; j++)
    pave(
      k,
      [
        fore.at(l, 0.2 + ((far - 0.2) * j) / n),
        fore.at(r, 0.2 + ((far - 0.2) * j) / n),
        fore.at(r, 0.175 + ((far - 0.2) * (j + 1)) / n),
        fore.at(l, 0.175 + ((far - 0.2) * (j + 1)) / n),
      ],
      0.03,
      j % 2 ? flags : 'pavement:#bdb6a8'
    )
  for (const line of fences) picket(k, line)
  for (let j = 0; j < 5; j++) {
    const w = joint / 5
    pave(
      k,
      [
        rear.at(j * w, 0),
        rear.at((j + 1) * w - 0.02, 0),
        rear.at((j + 1) * w - 0.02, 1.5),
        rear.at(j * w, 1.5),
      ],
      0.026,
      j % 2 ? 'pavement:#b9b2a2' : 'pavement:#c2baaa'
    )
  }
  clipped(k, hedgeLine, hedge.h, hedge.d, '#86a85c')
  heritageLamp(k, lamps[2])
  return true
}

/** Worn stock bricks under a course on edge. */
function lowWall(k: Kit, line: Vec2[]) {
  const { h, d } = kerbWall
  along(k, line, 1.4, (size, i) => {
    wallFaces(k, size, -0.2, h - 0.1, d, 'stock:#dcd8bf', i * size)
    const n = Math.round(size / 0.078)
    k.box(0, h - 0.055, 0, size, 0.09, d - 0.02, '#8f8468')
    for (let j = 0; j < n; j++)
      k.box(
        ((j + 0.5) / n - 0.5) * size,
        h - 0.05,
        0,
        size / n - 0.011,
        0.105,
        d + 0.012,
        ['#8f8264', '#82775d', '#9c8e6e', '#776d57'][(i * 5 + j * 3) % 4]
      )
    for (const s of [-1, 1]) k.box((s * (size - 0.012)) / 2, h / 2 - 0.1, 0, 0.01, h, d - 0.01, 'stock:#dcd8bf')
  })
}
/** Weathered pickets with pointed tops on two rails. */
function picket(k: Kit, line: Vec2[]) {
  const { h } = fence
  along(k, line, 1.8, (size, _, last) => {
    for (const y of [0.28, 0.76]) k.box(0, y, -0.03, size, 0.07, 0.035, timber)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, h / 2 - 0.1, -0.05, 0.08, h + 0.12, 0.08, timber)
    const n = Math.round(size / 0.135)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * size
      k.box(x, h / 2 + 0.01, 0, 0.07, h - 0.1, 0.02, timber)
      k.box(x, h - 0.04, 0, 0.05, 0.05, 0.018, timber, 0, 0, Math.PI / 4)
    }
  })
}
/** Black column with a square glazed lantern under a ball. */
export function heritageLamp(k: Kit, [x, z]: Vec2) {
  const post = 'metal:#1d2022'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.6, () => {
      k.cyl(0, 0.05, 0, 0.13, 0.15, 0.3, post, 10)
      k.cyl(0, 0.6, 0, 0.1, 0.115, 0.9, post, 10)
      k.cyl(0, 1.09, 0, 0.065, 0.115, 0.1, post, 10)
      k.cyl(0, 3.35, 0, 0.042, 0.062, 4.5, post, 10)
      k.cyl(0, 5.55, 0, 0.075, 0.075, 0.05, post, 10)
      k.cyl(0, 5.68, 0, 0.13, 0.05, 0.16, post, 8)
      k.cyl(0, 6.02, 0, 0.27, 0.15, 0.52, 'glass:#b9c3c2', 4, 0, Math.PI / 4)
      for (const [s, t] of [
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ])
        k.rod(s * 0.107, 5.76, t * 0.107, s * 0.192, 6.29, t * 0.192, 0.012, post, 4)
      k.cyl(0, 6.3, 0, 0.3, 0.3, 0.035, post, 4, 0, Math.PI / 4)
      k.cyl(0, 6.42, 0, 0.09, 0.29, 0.22, post, 4, 0, Math.PI / 4)
      k.cyl(0, 6.58, 0, 0.055, 0.08, 0.1, post, 8)
      k.ball(0, 6.68, 0, 0.055, 0.055, 0.055, post)
      k.cyl(0, 6.78, 0, 0.008, 0.03, 0.14, post, 6)
    })
  )
}
/** Black cast post with a ball on top. Two of them have white panels, one red ones and one two white bands. */
function bollard(k: Kit, [x, z]: Vec2, i: number) {
  const post = 'enamel:#1c1e20'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.1, () => {
      k.cyl(0, 0.08, 0, 0.1, 0.115, 0.36, post, 8)
      k.cyl(0, 0.29, 0, 0.076, 0.1, 0.07, post, 8)
      k.cyl(0, 0.62, 0, 0.068, 0.076, 0.66, post, 12)
      k.cyl(0, 0.97, 0, 0.088, 0.088, 0.045, post, 12)
      k.ball(0, 1.055, 0, 0.08, 0.075, 0.08, post)
      if (!i) for (const y of [0.4, 0.78]) k.cyl(0, y, 0, 0.074, 0.077, 0.13, '#e8e8e2', 12)
      else
        for (const s of [-1, 1])
          k.box(0, 0.63, s * 0.066, 0.075, 0.56, 0.018, i === 3 ? 'enamel:#c3222c' : '#d5d8d8')
    })
  )
}
function maple(k: Kit, at: Vec2, i: number) {
  broadTree(k, {
    at,
    h: i ? 7.4 : 7,
    r: i ? 2.6 : 2.4,
    clear: 2.4,
    girth: 0.13,
    tints: ['#7d9a50', '#6b8944', '#8ea95e', '#9ab067'],
    bark: '#6b6157',
    stems: 2,
    limbs: 12,
    sprays: 60,
    size: 0.62,
  })
}
