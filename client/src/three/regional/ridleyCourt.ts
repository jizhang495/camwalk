import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { quatrefoil, bar, headAt, pitch } from './selwynStone'
import { ring } from './newCourtStone'
import {
  aged,
  band,
  battlements,
  both,
  brick,
  buttress,
  coping,
  course,
  cover,
  downpipe,
  dress,
  face,
  fill,
  gothic,
  gothicHole,
  hole,
  hoodMould,
  iron,
  lead,
  light,
  orders,
  parallel,
  pierced,
  plane,
  plinth,
  quad,
  ridgeTile,
  skyline,
  stack,
  tile,
  wall,
  window,
  type Crown,
  type Gable,
  type Gothic,
  type Light,
  type Line,
  type Point,
  type Win,
} from './ridleyEast'
import type { Span } from './ridleyEastPlan'
import { chapel, chapelPiers, north, northCourt, stairBays, turret, west } from './ridleyCourtPlan'
import { climber } from './newnhamPlanting'

// The court buildings of Ridley Hall by William Wallace, in the red brick
// and stone of the east range: the chapel with its bell turret (1891-92), the
// North Block (1891-92) and the West Block (1912). Heights are metres above
// the foundation. Sources and estimates stand in the building files.
const door = 'matte:#8d6239',
  black = 'matte:#38322d',
  copper = 'matte:#93c3b0',
  grey = 'metal:#8d949a',
  white = '#f1efe8'

/** A moulding along a wall that stops at the windows in its way. */
function along(k: Kit, l: number, r: number, y: number, blocks: Vec2[], h = 0.17, out = 0.12) {
  let from = l
  for (const [a, b] of [...blocks.filter(([a, b]) => b > l && a < r), [r, r] as Vec2].sort(
    (p, q) => p[0] - q[0]
  )) {
    if (a - from > 0.05) band(k, from, a, y, h, out)
    from = Math.max(from, b)
  }
}
const width = ({ n, w = 0.5 }: Win) => (n * w + (n - 1) * 0.11) / 2 + 0.3
const across = (list: Win[], y: number): Vec2[] =>
  list.filter((o) => o.sill - 0.1 < y + 0.1 && o.top + 0.2 > y).map((o) => [o.x - width(o), o.x + width(o)])

/** Two slopes of tiles over four corners, from the south-west or north-west corner of the first eave. */
function saddle(k: Kit, [a, b, c, d]: Vec2[], inset: number, eave: number, ridge: number) {
  const towards = (p: Vec2, q: Vec2): Vec2 => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1])
    return [p[0] + ((q[0] - p[0]) * inset) / l, p[1] + ((q[1] - p[1]) * inset) / l]
  }
  const up = ([x, z]: Vec2, y: number): Point => [x, y, z],
    m: Point = [(b[0] + c[0]) / 2, ridge, (b[1] + c[1]) / 2],
    n: Point = [(a[0] + d[0]) / 2, ridge, (a[1] + d[1]) / 2]
  pitch(k, up(towards(a, d), eave), up(towards(b, c), eave), m, n, tile)
  pitch(k, up(towards(c, b), eave), up(towards(d, a), eave), n, m, tile)
  k.rod(n[0], ridge + 0.03, n[2], m[0], ridge + 0.03, m[2], 0.1, ridgeTile, 5)
}

// ---------------------------------------------------------------- North and West Blocks
const top = 8.45,
  crown: Crown = { foot: 8.42, gap: 8.95, top: 9.42 },
  inset = 0.15,
  eave = 8.78,
  ridge = 13,
  half = 4.25,
  rise = (ridge - eave) / (half - inset)
const strings = [3.75, 6.6]
const small = (x: number, wide = 1.14, apex = 11): Gable => ({ x, half: wide, foot: 9.42, apex })

const attic = { n: 2, w: 0.5, sill: 6.86, top: 8.76, bars: [8.1] },
  second = { n: 2, w: 0.5, sill: 6.86, top: 8.12, bars: [] },
  first = { n: 2, w: 0.5, sill: 4.08, top: 5.72, bars: [5.12], drip: true },
  ground = { n: 2, w: 0.5, sill: 1.08, top: 2.72, bars: [2.12], drip: true },
  // The stair windows stand between the floors.
  upperStair = { n: 2, w: 0.52, sill: 5.9, top: 8.12, bars: [6.68, 7.42] },
  lowerStair = { n: 2, w: 0.52, sill: 2.75, top: 4.85, bars: [3.5, 4.2], drip: true }
const col = (x: number, ...list: Omit<Win, 'x'>[]): Win[] => list.map((o) => ({ x, ...o }))

/** Tiles and cheeks of a small gable, back to where the main slope meets its ridge. */
function crossRoof(k: Kit, { x, half, foot, apex }: Gable) {
  const back = (y: number) => -inset - (y - eave) / rise
  for (const s of both) {
    const u = x + s * half
    plane(
      k,
      [
        [u, foot, -0.12],
        [x, apex - 0.05, -0.12],
        [x, apex - 0.05, back(apex)],
        [u, foot, back(foot)],
      ],
      tile
    )
    quad(
      k,
      [u, eave - 0.3, -0.02],
      [u, foot, -0.02],
      [u, foot, back(foot)],
      [u, eave - 0.3, back(eave)],
      face,
      [
        [0, eave - 0.3],
        [0, foot],
        [back(foot), foot],
        [back(eave), eave - 0.3],
      ]
    )
  }
  k.rod(x, apex - 0.02, -0.3, x, apex - 0.02, back(apex), 0.075, ridgeTile, 5)
}

type Bay = { windows?: Win[]; gables?: Gable[]; holes?: Light[]; pipes?: number[]; clear?: Vec2[] }
/** One face of a block: brick, windows, strings, plinth, battlements and gables. */
function bay(
  k: Kit,
  a: Vec2,
  b: Vec2,
  base: number,
  { windows = [], gables = [], holes = [], pipes = [], clear = [] }: Bay
) {
  wall(k, a, b, (w) => {
    pierced(k, 0, w, base, skyline(w, top, gables), face, [...windows.map(hole), ...holes])
    for (const o of windows) window(k, o)
    for (const g of gables) {
      coping(k, g, { finial: 0 })
      crossRoof(k, g)
      along(
        k,
        g.x - g.half - 0.05,
        g.x + g.half + 0.05,
        crown.foot - 0.02,
        across(windows, crown.foot),
        0.2,
        0.15
      )
    }
    for (const y of strings) along(k, 0, w, y, across(windows, y))
    const gaps: Vec2[] = [...holes.map(({ x, w }): Vec2 => [x - w / 2 - 0.35, x + w / 2 + 0.35]), ...clear]
    let from = 0
    for (const [l, r] of [...gaps, [w, w] as Vec2]) {
      if (l - from > 0.05) plinth(k, from, l, base, 0.8)
      from = r
    }
    from = 0
    for (const [l, r] of [
      ...gables.map(({ x, half }): Vec2 => [x - half - 0.05, x + half + 0.05]),
      ...clear,
      [w, w] as Vec2,
    ].sort((p, q) => p[0] - q[0])) {
      // prettier-ignore
      if (l - from > 0.35) battlements(k, Math.max(from, 0.012), Math.min(l, w - 0.012), crown)
      from = Math.max(from, r)
    }
    for (const x of pipes) downpipe(k, x, 8.2, -0.1)
  })
}

/** End wall between twin stacks, with a small window high up between them. */
function end(k: Kit, a: Vec2, b: Vec2, base: number, high: number, flanks: boolean) {
  wall(k, a, b, (w) => {
    const m = w / 2,
      wide = 4.9,
      line: Line = [
        [0, 9.42],
        [m - 0.62, 12.62],
        [m, 13.45],
        [m + 0.62, 12.62],
        [w, 9.42],
      ]
    const up: Win = { x: m, n: flanks ? 1 : 2, w: flanks ? 0.5 : 0.38, sill: 9.35, top: 10.85, bars: [10.2] }
    const side: Win[] = flanks
      ? [0.78, w - 0.78].flatMap((x): Win[] => [
          { x, n: 1, w: 0.42, sill: 7.05, top: 8.2, heads: 'top' },
          { x, n: 1, w: 0.42, sill: 4.3, top: 5.4 },
        ])
      : []
    pierced(k, 0, w, base, line, face, [up, ...side].map(hole))
    for (const o of [up, ...side]) window(k, o)
    // The breast of the flues stands forward up to the shoulders of the stacks.
    k.box(m, (base + 8.5) / 2, -0.1, wide, 8.5 - base, 0.5, brick)
    k.box(m, 8.72, 0.02, 1.1, 0.5, 0.2, aged, -0.5)
    k.at(0, 0, 0.15, 0, () => {
      plinth(k, m - wide / 2, m + wide / 2, base, 0.8)
      for (const y of [...strings, crown.foot - 0.02]) band(k, m - wide / 2 - 0.05, m + wide / 2 + 0.05, y)
    })
    for (const [l, r] of [
      [0, m - wide / 2],
      [m + wide / 2, w],
    ]) {
      plinth(k, l, r, base, 0.8)
      for (const y of [...strings, crown.foot - 0.02]) along(k, l, r, y, across(side, y))
    }
    for (const s of both) {
      stack(k, m + s * 1.5, -0.36, 1.86, 0.98, 8.45, high, 0)
      // Coping from the parapet up to the stack, and on the point between the two.
      const [p, q] = [m + s * m, m + s * 2.5]
      k.box((p + q) / 2, 10.12, -0.13, Math.hypot(p - q, 1.45) + 0.1, 0.14, 0.44, aged, 0, 0, -s * Math.atan2(1.45, Math.abs(p - q))) // prettier-ignore
      k.box(p - s * 0.14, 9.42, -0.12, 0.4, 0.26, 0.46, dress)
      k.box(m + s * 0.31, 13.08, -0.13, 1.06, 0.13, 0.42, aged, 0, 0, -s * Math.atan2(0.83, 0.62))
    }
    k.box(m, 13.46, -0.13, 0.26, 0.26, 0.44, dress)
  })
}

/** Lead flat behind the battlements of a projecting bay, from its front back into the main slope. */
function flat(k: Kit, a: Vec2, b: Vec2, deep: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [nx, nz] = [((b[1] - a[1]) / l) * (deep + 0.5), (-(b[0] - a[0]) / l) * (deep + 0.5)]
  cover(k, [a, b, [b[0] + nx, b[1] + nz], [a[0] + nx, a[1] + nz]], 8.9, lead)
}
/** Grey metal dormer of 2001 with white windows, behind the battlements of a stair bay. */
function dormer(k: Kit, a: Vec2, b: Vec2) {
  wall(k, a, b, (w) => {
    const z = -1.05,
      deep = 2.4,
      n = 3,
      step = (w - 0.5) / n
    k.box(w / 2, 9.85, z - deep / 2, w - 0.3, 1.9, deep, grey)
    k.box(w / 2, 10.84, z - deep / 2 + 0.08, w - 0.1, 0.1, deep + 0.2, grey)
    for (let i = 0; i < n; i++) {
      const x = 0.25 + (i + 0.5) * step
      k.box(x, 10.16, z + 0.012, step - 0.2, 1.02, 0.05, white)
      k.box(x, 10.16, z + 0.03, step - 0.36, 0.84, 0.03, 'glass:#4a5865')
    }
  })
}

const side = (ring: Vec2[], i: number): [Vec2, Vec2] => [ring[i], ring[(i + 1) % ring.length]]
/** Pointed stone doorway under a square label, with two steps. */
function doorway(k: Kit, x: number, base: number, tint: string) {
  const o = light(x, 1.06, base, 1.95, 0.62, 0.34, dress)
  orders(k, o, 0.2, 0, 0.26, 2, [dress, aged])
  fill(k, o, -0.32, tint)
  for (let i = -2; i <= 2; i++) k.box(x + i * 0.19, 1.2, -0.31, 0.016, 2, 0.012, '#6f6a61')
  k.box(x + 0.36, 1.12, -0.3, 0.05, 0.1, 0.05, iron)
  // Stone surround with sunk spandrels and a label.
  for (const s of both) {
    k.box(x + s * 0.86, (base + 2.7) / 2, -0.02, 0.26, 2.7 - base, 0.12, dress)
    k.box(x + s * 1.02, 2.62, 0.07, 0.12, 0.62, 0.12, aged)
    k.box(x + s * 1.1, 2.32, 0.07, 0.26, 0.13, 0.13, aged)
  }
  k.box(x, 2.9, 0.07, 2.16, 0.13, 0.14, aged)
  k.box(x, 3.3, 0.03, 0.17, 0.3, 0.06, '#3a3f44')
  k.box(x, 0.02, 0.36, 1.7, 0.24, 0.74, dress)
  k.box(x, -0.04, 0.56, 2, 0.2, 0.86, dress)
}
/** Hole for a doorway, wide enough for its mouldings. */
const doorHole = (x: number, base: number) => ({
  ...parallel(light(x, 1.06, base, 1.95, 0.62, 0, dress), 0.2),
  depth: 0,
})

export function northBlock(k: Kit, base: number) {
  const { a, b } = northCourt
  const [p, q] = stairBays.runs
  // Court: four gables, and two stair bays with the doors of the E and F staircases.
  const spots = [2.75, 10.05, 14.85, 22.05]
  bay(k, a, b, base, {
    gables: spots.map((x) => small(x)),
    windows: spots.flatMap((x) => col(x, attic, first, ground)),
    clear: [p, q],
    pipes: [12.3],
  })
  wall(k, a, b, () => {
    stairBays.runs.forEach(([l, r], i) =>
      k.at(l, 0, stairBays.out, 0, () => {
        const w = r - l,
          x = stairBays.doors[i] - l,
          u = i ? 1.95 : 1.62
        const windows = col(u, second, { ...first, sill: 4.02 })
        pierced(k, 0, w, base, top, face, [...windows.map(hole), doorHole(x, base)])
        for (const o of windows) window(k, o)
        doorway(k, x, base, i ? '#d8dad6' : '#dfe6ea')
        for (const [m, n] of [
          [0, x - 1.02],
          [x + 1.02, w],
        ])
          plinth(k, m, n, base, 0.8)
        for (const y of strings) band(k, 0, w, y)
        battlements(k, 0, w, crown)
        for (const s of [0, w])
          k.box(s + (s ? -0.1 : 0.1), (base + crown.gap) / 2, -stairBays.out / 2 - 0.02, 0.2, crown.gap - base, stairBays.out - 0.02, brick) // prettier-ignore
        quad(k, [0, 8.9, -0.1], [w, 8.9, -0.1], [w, 8.9, -1], [0, 8.9, -1], lead)
      })
    )
    // Boston ivy over the ground floor, cut back from the windows and doors.
    const open = [
      ...spots.map((x): [number, number, number, number] => [x - 0.76, x + 0.76, 0.95, 2.95]),
      ...stairBays.doors.map((x): [number, number, number, number] => [x - 1, x + 1, 0, 3]),
    ]
    const growth = (x: number) => 3.35 + 0.35 * Math.sin(x * 1.7) + 0.25 * Math.sin(x * 4.1 + 1)
    const leaves = ['#8fa878', '#7f9a6c', '#9fb584', '#86a566']
    for (const [i, [l, r]] of [
      [0.1, p[0]],
      [p[1], 12],
      [12.6, q[0]],
      [q[1], 24.6],
    ].entries())
      climber(k, 31 + i, [l, r], (x) => growth(x) + (i === 3 ? 0.5 : 0), open, leaves, {
        z: 0.05,
        density: 46,
        size: 0.5,
      })
    for (const [i, [l, r]] of [p, q].entries())
      climber(k, 41 + i, [l + 0.1, r - 0.1], (x) => 3.5 + 0.3 * Math.sin(x * 2.3), open, leaves, {
        z: stairBays.out + 0.04,
        foot: 0.9,
        density: 40,
        size: 0.5,
      })
  })
  // Avenue side, from the east.
  const s = (i: number, o: Bay) => bay(k, ...side(north, i), base, o)
  s(1, { gables: [small(3.1)], windows: col(3.1, attic, first, ground) })
  s(5, {
    gables: [small(1.95), small(6.3)],
    windows: [1.95, 6.3].flatMap((x) => col(x, attic, first, ground)),
    pipes: [4.15],
  })
  s(9, { gables: [small(1.65)], windows: col(1.65, attic, first, ground), pipes: [4.1] })
  for (const i of [3, 7]) {
    s(i, { windows: col(1.72, upperStair, lowerStair), pipes: i === 7 ? [3.45] : [] })
    s(i - 1, {})
    s(i + 1, {})
    flat(k, ...side(north, i), 0.8)
    dormer(k, ...side(north, i))
  }
  end(k, ...side(north, 0), base, 15.9, false)
  end(k, ...side(north, 10), base, 15.3, true)
  saddle(k, [north[11], north[0], [-458.6, 413.7], [-483.4, 413.3]], inset, eave, ridge)
  stack(k, -471.6, 417.8, 2.05, 1.05, 11.8, 15.7, 0)
}

export function westBlock(k: Kit, base: number) {
  const s = (i: number, o: Bay) => bay(k, ...side(west, i), base, o)
  // Court, from the south. The listing gives the bays, the windows are estimates after the North Block.
  s(2, { gables: [small(2.6)], windows: col(2.6, attic, first, ground) })
  s(14, { gables: [small(2.1)], windows: col(2.1, attic, first, ground) })
  for (const i of [4, 12]) {
    const [a, b] = side(west, i),
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    s(i, { windows: col(w / 2, second, { ...first, sill: 4.02 }), holes: [doorHole(w / 2, base)] })
    wall(k, a, b, () => doorway(k, w / 2, base, '#d9d8d0'))
    flat(k, a, b, 0.8)
  }
  const wide = { n: 3, w: 0.5 }
  s(8, {
    gables: [small(1.95, 1.5, 11.9)],
    windows: col(1.95, { ...attic, ...wide }, { ...first, ...wide }, { ...ground, ...wide }),
  })
  for (const i of [6, 10]) s(i, { windows: col(1.25, second, first, ground), pipes: [i === 6 ? 0.2 : 2.35] })
  // Garden side, from the north, like the avenue side of the North Block.
  s(16, { gables: [small(2.7)], windows: col(2.7, attic, first, ground), pipes: [0.3] })
  s(20, {
    gables: [small(2.1), small(6.5)],
    windows: [2.1, 6.5].flatMap((x) => col(x, attic, first, ground)),
    pipes: [4.3],
  })
  s(0, { gables: [small(2.1)], windows: col(2.1, attic, first, ground), pipes: [4.4] })
  for (const i of [18, 22]) {
    s(i, { windows: col(1.85, upperStair, lowerStair) })
    flat(k, ...side(west, i), 1)
  }
  for (const i of [3, 5, 7, 9, 11, 13, 17, 19, 21, 23]) s(i, {})
  end(k, ...side(west, 1), base, 16.2, true)
  end(k, ...side(west, 15), base, 16.2, true)
  saddle(k, [west[1], [-503.6, 433.9], [-495.6, 434.1], west[2]].reverse() as Vec2[], inset, eave, ridge)
  stack(k, -499.8, 447.2, 2.3, 1.1, 11.8, 16.1, 0, Math.PI / 2)
}

// ---------------------------------------------------------------- Chapel
const parapet: Crown = { foot: 5.68, gap: 6.2, top: 6.66 },
  string = 2.42
const pair = (x: number): Gothic => ({ x, half: 0.57, sill: 2.66, spring: 4.36, rise: 0.5, n: 2, bar: 3.98 })
const single = (x: number): Gothic => ({ x, half: 0.34, sill: 2.66, spring: 4.45, rise: 0.38, n: 1, bar: 3.98 })

/** A window of the chapel, with a small mullion over the head of each light. */
function chapelWindow(k: Kit, o: Gothic) {
  gothic(k, o)
  for (let i = 0; i < o.n; i++) {
    const u = ((2 * i + 1) / o.n - 1) * o.half,
      high = o.spring + headAt(u / o.half, o.half, o.rise)
    k.box(o.x + u, (o.bar + high) / 2, -0.15, 0.055, high - o.bar, 0.09, dress)
  }
}
/** Stepped buttress with a stone gablet on its upper stage. */
function pier(k: Kit, x: number, w: number, base: number, out: number) {
  buttress(k, x, w, base, [
    [2.72, out],
    [3.98, out * 0.8],
    [5.5, out * 0.58],
  ])
  const z = out * 0.58 + 0.05,
    [l, r] = [x - w / 2 - 0.02, x + w / 2 + 0.02],
    [low, peak] = [4.66, 5.42]
  k.tri([l, low, z], [r, low, z], [x, peak, z], dress)
  quad(k, [l, low, z], [x, peak, z], [x, peak, 0], [l, low, 0], aged)
  quad(k, [x, peak, z], [r, low, z], [r, low, 0], [x, peak, 0], aged)
  k.box(x, (base + 0.82) / 2, out / 2, w + 0.18, 0.82 - base, out + 0.18, brick)
  k.box(x, 0.86, out / 2, w + 0.22, 0.1, out + 0.22, dress)
}
function chapelSide(
  k: Kit,
  span: Span,
  base: number,
  windows: Gothic[],
  piers: [number, number, number][],
  clear: Vec2[],
  from = 0,
  holes: Light[] = []
) {
  wall(k, span.a, span.b, (w) => {
    pierced(k, 0, w, base, 5.72, face, [...windows.map(gothicHole), ...holes])
    for (const o of windows) chapelWindow(k, o)
    const gaps = [...piers.map(([x, w]): Vec2 => [x - w / 2, x + w / 2]), ...clear]
    along(k, from, w, string, gaps, 0.15)
    let l = from
    for (const [a, b] of [...gaps, [w, w] as Vec2].sort((p, q) => p[0] - q[0])) {
      if (a - l > 0.05) plinth(k, l, a, base, 0.82)
      l = Math.max(l, b)
    }
    for (const [x, wide, out] of piers) pier(k, x, wide, base, out)
    // Carved cornice under a brick parapet.
    band(k, 0, w, parapet.foot - 0.22, 0.12, 0.1)
    for (let x = 0.2; x < w; x += 0.36) k.box(x, parapet.foot - 0.05, 0.07, 0.15, 0.14, 0.13, aged, 0, 0, 0.6)
    battlements(k, 0, w, parapet, 1.12, 0.3)
  })
}
/** Coped gable with a cross on its point. */
function chapelGable(k: Kit, span: Span, base: number, windows: Gothic[], extra: (w: number) => void) {
  wall(k, span.a, span.b, (w) => {
    const g: Gable = { x: w / 2, half: w / 2 - 0.02, foot: 6.55, apex: 9.95 }
    const louvre: Win = { x: w / 2, n: 1, w: 0.34, sill: 7.75, top: 8.75, heads: 'top' }
    pierced(k, 0, w, base, skyline(w, 6.55, [g]), face, [...windows.map(gothicHole), hole(louvre)])
    window(k, louvre)
    // The east slot is divided by dark sloping louvres above a long stone band.
    if (span === chapel.east)
      for (const y of [7.94, 8.15, 8.36, 8.56]) k.box(w / 2, y, -0.1, 0.34, 0.042, 0.14, aged, 0.49)
    coping(k, g, { finial: 0, thick: 0.18 })
    // Cross with a ring.
    const y = g.apex + 0.62
    k.box(w / 2, g.apex + 0.28, -0.13, 0.22, 0.3, 0.22, dress)
    k.box(w / 2, y, -0.13, 0.11, 0.8, 0.11, dress)
    k.box(w / 2, y + 0.12, -0.13, 0.56, 0.11, 0.1, dress)
    for (let i = 0; i < 8; i++) {
      const t = ((i + 0.5) * Math.PI) / 4
      k.box(w / 2 + 0.2 * Math.sin(t), y + 0.12 + 0.2 * Math.cos(t), -0.13, 0.17, 0.05, 0.08, dress, 0, 0, -t)
    }
    const reach = span === chapel.east ? 2.42 : 1.42
    band(k, w / 2 - reach, w / 2 + reach, 7.28, 0.17, 0.08, dress)
    along(k, 0, w, parapet.foot - 0.22, windows.filter((o) => o.spring + o.rise > 5.2).map((o): Vec2 => [o.x - o.half - 0.32, o.x + o.half + 0.32])) // prettier-ignore
    extra(w)
  })
}

export function ridleyChapel(k: Kit, base: number) {
  const { south, east, north, west } = chapel
  chapelSide(
    k,
    south,
    base,
    [pair(4.6), pair(7.28), pair(9.98), pair(12.68), single(15.55)],
    chapelPiers.south,
    [[0.9, 2.84]],
    0.9,
    [{ ...parallel(chapelDoorway(base), 0.24), depth: 0 }]
  )
  chapelSide(k, north, base, [single(1.35), ...[4.1, 6.8, 9.5, 12.2, 15.1].map(pair)], chapelPiers.north, [])
  chapelDoor(k, base)
  chapelGable(k, east, base, [great], (w) => {
    greatWindow(k)
    for (const [x, wide, out] of chapelPiers.east) pier(k, x, wide, base, out)
    plinth(k, 0.8, w - 0.8, base, 0.82)
    band(k, 0.8, w - 0.8, string, 0.15)
    for (const x of [0.92, w - 0.92]) downpipe(k, x, 5.75, -0.1)
    // Pinnacles on the two corners.
    for (const x of [0.3, w - 0.3]) {
      k.box(x, 6.45, -0.18, 0.54, 1.7, 0.54, dress)
      k.box(x, 7.32, -0.18, 0.66, 0.12, 0.66, aged)
      k.cyl(x, 7.68, -0.18, 0.02, 0.36, 0.62, dress, 4, 0, Math.PI / 4)
      k.box(x, 8.06, -0.18, 0.07, 0.4, 0.07, dress)
      k.box(x, 8.12, -0.18, 0.26, 0.07, 0.07, dress)
    }
  })
  const lancets = [
    [2.15, 4.7],
    [3.6, 5.3],
    [5.05, 4.7],
  ].map(([x, spring]): Gothic => ({ x, half: 0.44, sill: 2.7, spring, rise: 0.5, n: 1, bar: 3.9 }))
  chapelGable(k, west, base, lancets, (w) => {
    for (const o of lancets) chapelWindow(k, o)
    for (const [x, wide, out] of chapelPiers.west) pier(k, x, wide, base, out)
    plinth(k, 0.8, w - 1.2, base, 0.82)
    band(k, 0.8, w - 1.2, string, 0.15)
  })
  saddle(k, [south.a, south.b, north.a, north.b], inset, 5.98, 9.38)
  bellTurret(k, base)
}

const chapelDoorway = (base: number) => light(1.92, 1.24, base, 1.95, 0.82, 0.3, dress)
/** Stone bay beside the turret: pointed doorway, blind arches and two slits below the cornice. */
function chapelDoor(k: Kit, base: number) {
  wall(k, chapel.south.a, chapel.south.b, () => {
    const [l, r] = [0.88, 2.82],
      z = 0.1,
      o = chapelDoorway(base),
      { x } = o
    k.at(0, 0, z, 0, () => {
      pierced(k, l, r, base, 5.46, dress, [{ ...parallel(o, 0.24), depth: 0 }])
      orders(k, o, 0.24, 0, 0.32, 3, [dress, aged, dress])
      hoodMould(k, o, 0.3, 0, 0.1, 0.13, aged, 0.06)
      fill(k, o, -0.31, door)
      for (let i = -3; i <= 3; i++) k.box(x + i * 0.17, 1.35, -0.3, 0.014, 2.2, 0.012, '#5a3d22')
      k.box(x + 0.36, 1.3, -0.28, 0.1, 0.12, 0.04, iron)
      // Finial of the hood, and blind panels on both sides of it.
      k.box(x, 3.28, 0.09, 0.1, 0.46, 0.1, dress)
      k.box(x, 3.34, 0.1, 0.3, 0.1, 0.1, dress)
      for (const s of both)
        for (const u of [0.32, 0.68]) {
          const c = x + s * u,
            foot = u > 0.5 ? 2.75 : 3.02
          bar(k, [[c - 0.15, foot], [c - 0.15, 3.42], [c, 3.56], [c + 0.15, 3.42], [c + 0.15, foot]], 0.05, 0.05, 0.05, dress) // prettier-ignore
        }
      band(k, l, r, 3.68, 0.26, 0.2)
      for (const s of both) {
        const c = x + s * 0.48
        bar(k, [[c - 0.4, 4.05], [c - 0.4, 4.85], [c - 0.2, 5.18], [c, 5.28], [c + 0.2, 5.18], [c + 0.4, 4.85], [c + 0.4, 4.05]], 0.06, 0.07, 0.06, dress) // prettier-ignore
        quatrefoil(k, c, 5.02, 0.12, 0.03, dress)
        k.box(c, 4.52, 0.004, 0.09, 0.58, 0.02, '#39332c')
      }
    })
    for (const [i, y] of [0.2, 0.1, 0].entries())
      k.box((l + r) / 2, y - 0.02, 0.5 + i * 0.16, r - l - 0.05, 0.16, 0.8 + i * 0.32, dress)
  })
}

/** Five lights below flowing tracery, drawn from arcs that spring from every mullion. */
const great: Gothic = { x: 3.7, half: 1.68, sill: 2.72, spring: 4.75, rise: 1.72, n: 5, bar: 4.55 }
function greatWindow(k: Kit) {
  const o = great,
    { x } = o
  gothic(k, o)
  // The tracery and the outer arch share a springing line. Intersect
  // their circles so every bar meets the arch, including the short outer
  // branches that used to stop as much as 33 cm below it.
  const radius = 1.75,
    head = (o.half ** 2 + o.rise ** 2) / (2 * o.half),
    axis = o.half - head
  for (let i = 1; i < o.n; i++) {
    const centre = radius - o.half + (i * 2 * o.half) / o.n,
      meet = (centre + axis + (head ** 2 - radius ** 2) / (centre - axis)) / 2,
      end = Math.acos((centre - meet) / radius)
    for (const s of both) {
      const line: Vec2[] = []
      for (let j = 0; j <= 8; j++) {
        const t = (j / 8) * end
        line.push([x + s * (centre - radius * Math.cos(t)), o.spring + radius * Math.sin(t)])
      }
      bar(k, line, -0.12, 0.06, 0.08, dress)
    }
  }
  for (const [u, y] of [
    [0, 5.92],
    [-0.66, 5.62],
    [0.66, 5.62],
  ])
    quatrefoil(k, x + u, y, 0.17, -0.1, dress)
}

/** Octagonal bell turret: brick with stone corners, a stone clock stage, a timber lantern and a copper dome. */
function bellTurret(k: Kit, base: number) {
  const { at, reach, yaw } = turret,
    turn = Math.PI / 8,
    plan = ring(0, 0, reach, 8, turn)
  const each = (r: number, paint: (w: number, i: number) => void) => {
    const p = ring(0, 0, r, 8, turn)
    p.forEach((a, i) => wall(k, a, p[(i + 1) % 8], (w) => paint(w, i)))
  }
  const moulding = (profile: Vec2[], tint = aged) => course(k, plan, profile, tint, { closed: true })
  k.at(at[0], 0, at[1], yaw, () => {
    each(reach, (w, i) => {
      // Slits light the stair on the open sides.
      const slit = i === 7 ? 4.0 : i === 0 ? 4.95 : i === 6 ? 2.95 : 0
      const o = slit ? light(w / 2, 0.13, slit, slit + 0.44, 0, 0.14, dress) : undefined
      pierced(k, 0, w, base, 5.62, face, o ? [o] : [])
      if (o) {
        quad(k, [o.x - 0.07, slit, -0.13], [o.x + 0.07, slit, -0.13], [o.x + 0.07, slit + 0.44, -0.13], [o.x - 0.07, slit + 0.44, -0.13], '#23262a') // prettier-ignore
        for (const s of both) k.box(o.x + s * 0.13, slit + 0.22, -0.01, 0.13, 0.7, 0.05, dress)
        for (const y of [slit - 0.07, slit + 0.51]) k.box(o.x, y, -0.01, 0.13, 0.13, 0.05, dress)
      }
      // Long and short stones on every corner.
      for (let j = 0; j < 17; j++) {
        const y = 0.9 + j * 0.275,
          long = j % 2 ? 0.2 : 0.12
        for (const [l, r] of [
          [0, long],
          [w - (0.32 - long), w],
        ])
          quad(k, [l, y, 0.01], [r, y, 0.01], [r, y + 0.275, 0.01], [l, y + 0.275, 0.01], dress)
      }
      // Clock stage with sunk panels.
      pierced(k, 0, w, 5.75, 7.2, dress)
      if (i === 7) dial(k, w / 2, 6.5)
      else
        for (const s of both) {
          const c = w / 2 + s * w * 0.21
          bar(k, [[c - 0.16, 5.95], [c - 0.16, 7.0], [c + 0.16, 7.0], [c + 0.16, 5.95]], 0.035, 0.045, 0.04, aged) // prettier-ignore
        }
    })
    moulding([[0.09, base], [0.09, 0.66], [0.11, 0.68], [0.12, 0.8], [0.04, 0.9], [0, 0.94]], dress) // prettier-ignore
    moulding([
      [0, string],
      [0.09, string + 0.04],
      [0.09, string + 0.1],
      [0, string + 0.17],
    ])
    moulding([
      [0, 5.42],
      [0.05, 5.5],
      [0.14, 5.56],
      [0.14, 5.64],
      [0.04, 5.76],
      [0, 5.8],
    ])
    moulding([
      [0, 7.12],
      [0.06, 7.2],
      [0.2, 7.28],
      [0.2, 7.36],
      [0.08, 7.5],
      [0.02, 7.54],
    ])
    cover(k, ring(0, 0, reach + 0.03, 8, turn), 7.53, lead)
    // Timber lantern, open on every side.
    each(1.06, (w, i) => {
      k.box(0, 8.35, 0, 0.15, 1.66, 0.15, black, 0, Math.PI / 8)
      for (const [y, h] of [
        [7.6, 0.14],
        [8.22, 0.06],
        [9.08, 0.16],
      ])
        k.box(w / 2, y, -0.02, w, h, 0.1, black)
      k.box(w / 2, 8.4, -0.02, 0.07, 1.4, 0.08, black)
      for (const s of both) {
        const c = w / 2 + s * w * 0.24,
          r = w * 0.21
        bar(k, [[c - r, 8.5], [c - r * 0.75, 8.75], [c, 8.88], [c + r * 0.75, 8.75], [c + r, 8.5]], 0.02, 0.05, 0.06, black) // prettier-ignore
        // Pierced crosses in the lower panels.
        for (const y of [7.8, 8.04]) {
          k.box(c, y, -0.02, 0.04, 0.24, 0.03, black)
          k.box(c, y, -0.02, 2 * r, 0.04, 0.03, black)
          for (const t of both) k.box(c + t * r * 0.5, y, -0.02, 0.03, 0.12, 0.03, black)
        }
        if (i % 2) k.box(c, 8.62, -0.02, 0.03, 0.4, 0.03, black)
      }
    })
    course(k, ring(0, 0, 1.06, 8, turn), [[0, 9.12], [0.16, 9.18], [0.17, 9.26], [-0.3, 9.36]], '#b9bdbc', { closed: true }) // prettier-ignore
    cover(k, ring(0, 0, 0.77, 8, turn), 9.35, lead)
    each(0.68, (w) => {
      k.box(0, 9.75, 0, 0.11, 0.86, 0.11, black)
      k.box(w / 2, 10.08, 0, w, 0.16, 0.09, black)
      bar(k, [[0.05, 9.72], [w * 0.25, 9.94], [w / 2, 10.0], [w * 0.75, 9.94], [w - 0.05, 9.72]], 0.03, 0.05, 0.06, black) // prettier-ignore
    })
    // Pinnacles on the corners of the lead, each with a brace to the upper stage.
    for (const [x, z] of ring(0, 0, 1.02, 8, turn)) {
      k.box(x, 9.7, z, 0.09, 0.76, 0.09, black)
      k.cyl(x, 10.22, z, 0.005, 0.06, 0.32, black, 4)
      k.rod(x, 9.82, z, x * 0.68, 10.06, z * 0.68, 0.03, black, 4)
    }
    // Bell inside.
    k.cyl(0, 8.42, 0, 0.16, 0.36, 0.5, 'metal:#5d5038', 10)
    k.box(0, 8.78, 0, 1.9, 0.1, 0.1, black)
    const dome: Vec2[] = [[0.78, 10.1], [0.92, 10.14], [0.95, 10.26], [0.93, 10.44], [0.86, 10.66], [0.7, 10.88], [0.48, 11.06], [0.27, 11.2], [0.14, 11.34], [0.08, 11.5]] // prettier-ignore
    course(
      k,
      ring(0, 0, 0.5, 16),
      dome.map(([r, y]): Vec2 => [r - 0.5, y]),
      copper,
      { closed: true }
    )
    for (let i = 0; i < 16; i++) {
      const t = ((i - 0.5) * Math.PI) / 8
      for (let j = 3; j < dome.length - 1; j++) {
        const [r, y] = dome[j - 1],
          [s, u] = dome[j]
        k.rod(r * 1.02 * Math.sin(t), y, r * 1.02 * Math.cos(t), s * 1.02 * Math.sin(t), u, s * 1.02 * Math.cos(t), 0.014, '#a8d2c1', 3) // prettier-ignore
      }
    }
    k.ball(0, 11.56, 0, 0.13, 0.11, 0.13, copper)
    k.rod(0, 11.5, 0, 0, 12.75, 0, 0.025, iron, 5)
    k.ball(0, 12.0, 0, 0.07, 0.07, 0.07, iron)
    // Vane: a thin arrow with a small tail.
    k.box(0, 12.5, 0, 0.5, 0.022, 0.015, iron)
    k.box(-0.2, 12.5, 0, 0.13, 0.11, 0.012, iron)
    k.box(0.22, 12.5, 0, 0.06, 0.06, 0.012, iron, 0, 0, Math.PI / 4)
  })
}

/** Dark dial with gilt marks. The photograph of April 2011 shows about twenty past four. */
function dial(k: Kit, x: number, y: number) {
  const gilt = '#c9b37a'
  k.cyl(x, y, 0.03, 0.42, 0.45, 0.06, '#8c7a52', 20, Math.PI / 2)
  k.cyl(x, y, 0.045, 0.39, 0.39, 0.06, '#2f3236', 20, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const t = (i * Math.PI) / 6
    k.box(
      x + 0.31 * Math.sin(t),
      y + 0.31 * Math.cos(t),
      0.08,
      i % 3 ? 0.025 : 0.045,
      0.1,
      0.012,
      gilt,
      0,
      0,
      -t
    )
  }
  for (const [t, long, wide] of [
    [(4.33 / 12) * 2 * Math.PI, 0.2, 0.04],
    [(20 / 60) * 2 * Math.PI, 0.3, 0.03],
  ])
    k.box(x + (long / 2) * Math.sin(t), y + (long / 2) * Math.cos(t), 0.09, wide, long, 0.012, gilt, 0, 0, -t)
}
