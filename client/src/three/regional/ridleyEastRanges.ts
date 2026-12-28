import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { limestone } from '../limestone'
import {
  aged,
  around,
  band,
  battlements,
  bayCrown,
  bayPlan,
  both,
  brick,
  buttress,
  canted,
  coping,
  course,
  cover,
  cross,
  downpipe,
  dress,
  face,
  fill,
  gabled,
  gothic,
  gothicHole,
  hole,
  hoodMould,
  iron,
  lead,
  light,
  oak,
  orders,
  parallel,
  pierced,
  plane,
  plinth,
  quad,
  round,
  shaft,
  shield,
  skyline,
  stack,
  tile,
  wall,
  window,
  type Crown,
  type Gable,
  type Point,
  type Gothic,
  type Light,
  type Win,
} from './ridleyEast'
import {
  arch,
  fronts,
  greatStack,
  hallOriel,
  landing,
  line,
  lodgeBays,
  piers,
  porch,
  steps,
  yard,
  type Span,
} from './ridleyEastPlan'

// The parts of the east range of Ridley Hall from south to north: the
// Principal's Lodge, the range with the gate tower, and the hall wing on
// Sidgwick Avenue. Sources and estimates stand in blocks/w26987102.ts.
const { east, west, tower, hall, lodge } = line
// The avenue stair and turret have quieter red brick than the hall bays
// and green staining along the projecting strings beneath the windows.
const stairBrick = 'brick:#cdbfb8:#86725e:0.86'
const stairStone = limestone('#75765b', 0.4)
const on = (k: Kit, { a, b }: Span, paint: (w: number) => void) => wall(k, a, b, paint)
const list = (span: Span) => piers.find((p) => p.on === span)?.list ?? []

type Front = {
  base: number
  top: number
  tint?: string
  windows?: Win[]
  gables?: Gable[]
  /** Further openings, painted by the caller. */
  holes?: Light[]
  finial?: number
}
/** One elevation from end to end with its windows, gables and their copings. */
function front(
  k: Kit,
  w: number,
  { base, top, windows = [], gables = [], holes = [], finial, tint = face }: Front
) {
  pierced(k, 0, w, base, skyline(w, top, gables), tint, [...windows.map(hole), ...holes])
  for (const o of windows) window(k, o)
  for (const g of gables) coping(k, g, { finial })
}
const row = (xs: number[], o: Omit<Win, 'x'>): Win[] => xs.map((x) => ({ x, ...o }))

// ---------------------------------------------------------------- Lodge
const lodgeEave = 8.8,
  lodgeRidge = 12.05
/** Levels of the strings that run round the lodge. */
const bands = [1.32, 3.98, 4.88, 7.16]
const rounds = (k: Kit, l: number, r: number, ys = bands) => ys.forEach((y) => band(k, l, r, y))

function lodgeBay(k: Kit, x: number) {
  const shape = { half: 2.15, front: 1.3, out: 0.8, n: 3, w: 0.62, clear: true }
  k.at(x, 0, 0, 0, () => {
    canted(k, shape, [
      { low: -0.7, high: 1.34, tint: face },
      { low: 1.34, high: 4, tint: dress, glass: { sill: 1.55, top: 3.78, bars: [2.95] } },
      { low: 4, high: 4.9, tint: face },
      { low: 4.9, high: 7.18, tint: dress, glass: { sill: 5.12, top: 6.92, bars: [6.25] } },
      { low: 7.18, high: 7.5, tint: face },
    ])
    around(k, shape, 0.5, 0.22, 0.12, dress)
    for (const y of bands) around(k, shape, y)
    bayCrown(k, shape, 7.5, 8.12, brick)
  })
}

export function principalsLodge(k: Kit, base: number) {
  // Two gables towards the road, each with a stone bay.
  on(k, fronts.lodgeEast, (w) => {
    const gables = lodgeBays.map(
      ({ x }): Gable => ({ x, half: 2.94, foot: lodgeEave, apex: lodgeRidge + 0.05 })
    )
    front(k, w, {
      base,
      top: lodgeEave,
      gables,
      windows: row([2.95, 8.85], { n: 2, w: 0.55, sill: 8.0, top: 9.75, bars: [9.1], drip: true, clear: true }),
    })
    for (const { x } of lodgeBays) lodgeBay(k, x)
    for (const [l, r] of [
      [0, 0.8],
      [5.1, 6.7],
      [11, w],
    ]) {
      plinth(k, l, r, base)
      rounds(k, l, r)
    }
    downpipe(k, 5.9, 8.75, -0.1)
  })
  // Newnham Walk: gabled bay, porch, a second gable and the great stack.
  on(k, fronts.bay, (w) => {
    const g = { x: w / 2, half: w / 2, foot: lodgeEave, apex: lodgeRidge }
    front(k, w, {
      base,
      top: lodgeEave,
      gables: [g],
      windows: [
        { x: w / 2, n: 4, w: 0.52, sill: 5.15, top: 6.95, bars: [6.3], clear: true },
        { x: w / 2, n: 3, w: 0.52, sill: 7.85, top: 9.6, bars: [8.95], clear: true },
        { x: w / 2, n: 5, w: 0.45, sill: 1.7, top: 3.55, bars: [2.95], clear: true },
      ],
    })
    plinth(k, 0, w, base)
    rounds(k, 0, w, [3.98, 7.16])
    battlements(k, 0.05, w - 0.05, { foot: 4.2, gap: 4.5, top: 4.86 }, 0.72, 0.28, 0.16)
  })
  on(k, { a: [-421.2, lodge.bay], b: [-421.2, lodge.south] }, (w) => {
    front(k, w, { base, top: lodgeEave })
    rounds(k, 0, w, [4.88, 7.16])
  })
  on(k, { a: [lodge.west, 480.9], b: [lodge.west, lodge.bay] }, (w) => {
    front(k, w, { base, top: lodgeEave })
    rounds(k, 0, w)
  })
  on(k, fronts.lodgeSouth, (w) => {
    const g = { x: 2.55, half: 2.15, foot: lodgeEave, apex: 11.95 }
    front(k, w, {
      base,
      top: lodgeEave,
      gables: [g],
      windows: [
        ...row([1.82, 3.28], { n: 2, w: 0.46, sill: 7.75, top: 9.55, bars: [8.9], clear: true }),
        ...row([1.02, 4.05], { n: 2, w: 0.5, sill: 5.1, top: 6.95, bars: [6.25], clear: true }),
        { x: 5.0, n: 2, w: 0.5, sill: 1.6, top: 3.6, bars: [2.95], clear: true },
      ],
    })
    cross(k, g, 2.75)
    const { x, w: wide, out } = greatStack
    const [l, r] = [x - wide / 2, x + wide / 2]
    plinth(k, porch.to, l, base)
    plinth(k, r, w, base)
    rounds(k, porch.to, l, [3.98, 4.88, 7.16])
    rounds(k, r, w, [3.98, 4.88, 7.16])
    band(k, 0, l, 7.16)
    band(k, 0, porch.to, 4.88)
    band(k, 4.75, l, lodgeEave - 0.1, 0.12, 0.1, dress)
    band(k, r, w, lodgeEave - 0.1, 0.12, 0.1, dress)
    // The stack rises from the ground and narrows on stone shoulders above the eaves.
    k.box(x, (base + 9.6) / 2, out / 2 - 0.5, wide, 9.6 - base, out + 1, brick)
    k.at(0, 0, out, 0, () => {
      rounds(k, l - 0.06, r + 0.06, [3.98, 4.88, 7.16, lodgeEave])
      plinth(k, l - 0.05, r + 0.05, base)
    })
    k.box(x, 11.6, out / 2 - 0.5, wide - 0.5, 4.2, out + 0.9, brick)
    for (const s of both)
      k.box(x + s * (wide / 2 - 0.13), 9.85, out / 2 - 0.5, 0.5, 0.16, out + 1.06, aged, 0, 0, s * -0.95)
    ;[0, 0.14, 0.3, 0.44].forEach((y, i) =>
      k.box(
        x,
        13.6 + y,
        out / 2 - 0.5,
        wide - (i % 2 ? 0.2 : 0.32),
        0.15,
        out + (i % 2 ? 1.2 : 1.06),
        i % 2 ? 'brick:#b98468' : brick
      )
    )
    for (const i of [-1, 0, 1]) {
      k.cyl(
        x + i * 0.42,
        14.5,
        out / 2 - 0.5,
        0.13,
        0.16,
        0.95 - 0.12 * Math.abs(i),
        i ? '#c3a27c' : '#8a8d8c',
        8
      )
    }
    for (const u of [5.6, 8.55]) downpipe(k, u, 8.4, -0.1)
    lodgePorch(k, base)
  })
  // Court side and the high wall above the low west wing. No photograph.
  on(k, { a: [west, lodge.north], b: [lodge.west, lodge.north] }, (w) => {
    front(k, w, {
      base,
      top: lodgeEave,
      windows: [
        ...row([1.6, 4.2, 6.7], { n: 2, w: 0.48, sill: 5.1, top: 6.9, bars: [6.25], clear: true }),
        ...row([1.6, 6.7], { n: 2, w: 0.48, sill: 1.6, top: 3.5, bars: [2.85], clear: true }),
      ],
      holes: [light(4.2, 1.1, base, 2.1, 0.35, 0.35, dress)],
    })
    door(k, 4.2, 1.1, 2.1, 0.35, base)
    plinth(k, 0, 3.4, base)
    plinth(k, 5, w, base)
    rounds(k, 0, w, [3.98, 7.16])
    band(k, 0, w, lodgeEave - 0.12, 0.14, 0.14, dress)
    downpipe(k, 2.9, 8.5, -0.1)
  })
  on(k, { a: [lodge.west, lodge.north], b: [lodge.west, 481] }, (w) =>
    front(k, w, {
      base: 1.5,
      top: lodgeEave,
      gables: [{ x: 2.95, half: 2.94, foot: lodgeEave, apex: lodgeRidge }],
      finial: 0,
    })
  )
  // Two ridges run west from the road to a cross ridge behind the south bay.
  const [n, m, s] = [lodge.north, 476.2, lodge.south]
  gabled(
    k,
    'x',
    [lodge.west + 0.1, east - 0.15],
    [n - 0.12, (n + m) / 2, m],
    [lodgeEave - 0.05, lodgeRidge, 8.95]
  )
  gabled(k, 'x', [-424, east - 0.15], [m, 479.05, s + 0.12], [8.95, lodgeRidge, lodgeEave - 0.05])
  gabled(k, 'z', [473.3, lodge.bay - 0.15], [lodge.west - 0.1, -424.03, -421.1], [lodgeEave - 0.05, lodgeRidge, lodgeEave - 0.05]) // prettier-ignore
  k.box((lodge.west + east) / 2 + 1.4, 8.97, m, east + 424 - 0.2, 0.06, 0.4, lead)
  stack(k, -424.3, 473.6, 2.5, 0.9, 10.8, 14.1, 5)
  stack(k, -427.7, 477.6, 0.95, 1.7, 7, 12.7, 3)
  shaft(k, -418.4, 476.3, 0.42, 8.6, 10.6, 14.7)
  stack(k, -415.2, 471.1, 2.5, 0.95, 9.4, 14.6, 5)
  westWing(k, base)
}

/** Battlemented porch in the angle, with its pointed arch and the boarded door inside. */
function lodgePorch(k: Kit, base: number) {
  const { from, to, out, top } = porch,
    crown: Crown = { foot: 4.02, gap: 4.38, top }
  k.at(0, 0, out, 0, () => {
    const o = light(from + 1.45, 1.5, base, 1.75, 1.05, 0.3, dress)
    const w: Win = { x: from + 3.15, n: 2, w: 0.36, sill: 1.9, top: 3.0, clear: true }
    pierced(k, from, to, base, 4.05, face, [parallel(o, 0.22), hole(w)])
    window(k, w)
    orders(k, o, 0.22, 0, 0.3, 2, [dress, aged])
    hoodMould(k, o, 0.36, 0, 0.11, 0.12, aged, 0.05)
    plinth(k, from, o.x - 1.02, base)
    plinth(k, o.x + 1.02, to, base)
    battlements(k, from, to, crown, 0.78, 0.3)
    quad(k, [from + 0.2, 0.02, -0.3], [to - 0.3, 0.02, -0.3], [to - 0.3, 0.02, -out], [from + 0.2, 0.02, -out], 'flags:#cfc4ae') // prettier-ignore
  })
  k.box(0.09, (base + 4.3) / 2, out - 0.16, 0.18, 4.3 - base, 0.3, brick)
  // Inner faces, ceiling and door, seen through the arch.
  const inner = from + 2.5
  quad(k, [inner, base, 0.02], [inner, base, out - 0.3], [inner, 3.4, out - 0.3], [inner, 3.4, 0.02], face)
  quad(k, [from, 3.4, 0.02], [inner, 3.4, 0.02], [inner, 3.4, out - 0.3], [from, 3.4, out - 0.3], '#8d8372')
  k.box(from + 1.45, 1.15, 0.05, 1.15, 2.3, 0.08, oak)
  for (let i = -2; i <= 2; i++) k.box(from + 1.45 + i * 0.2, 1.15, 0.095, 0.02, 2.25, 0.02, '#3b2b1f')
  wall(k, [to, out], [to, 0], (w) => {
    front(k, w, { base, top: 4.05 })
    plinth(k, 0, w, base)
    battlements(k, 0, w, crown, 0.8, 0.3)
  })
  quad(k, [from, 4.2, 0], [from, 4.2, out - 0.1], [to - 0.1, 4.2, out - 0.1], [to - 0.1, 4.2, 0], lead)
}

function door(k: Kit, x: number, w: number, spring: number, rise: number, base: number) {
  fill(k, { x, w, sill: base, spring, rise }, -0.34, oak)
  for (let i = -2; i <= 2; i++)
    k.box(x + i * w * 0.18, (base + spring) / 2, -0.325, 0.02, spring - base, 0.02, '#3b2b1f')
  hoodMould(k, light(x, w, base, spring, rise), 0.14, 0, 0.12, 0.1, aged, 0.05)
  for (const s of both)
    k.box(x + s * (w / 2 + 0.09), (base + spring) / 2, 0.01, 0.18, spring - base, 0.06, dress)
}

/** Kitchen wing under one tall slope of tiles, with a walled yard behind it. No photograph. */
function westWing(k: Kit, base: number) {
  const [foot, ridge] = [-436.8, -428.5],
    [n, s] = [470.35, 480.95],
    low = 2.7,
    high = 8.7,
    gutter = 7.9
  const side = (a: Vec2, b: Vec2, south: boolean) =>
    wall(k, a, b, (w) => {
      const u = (x: number) => (south ? x - a[0] : a[0] - x)
      const line: Vec2[] = (
        [
          [foot, low],
          [ridge, high],
          [lodge.west, gutter],
        ] as Vec2[]
      ).map(([x, y]) => [u(x), y])
      if (!south) line.reverse()
      const windows = south
        ? [
            { x: u(-429.8), n: 3, w: 0.46, sill: 4.4, top: 5.9, bars: [5.35], clear: true },
            { x: u(-430), n: 3, w: 0.46, sill: 1.3, top: 2.95, clear: true },
            { x: u(-433.4), n: 2, w: 0.46, sill: 1.3, top: 2.75, clear: true },
          ]
        : [
            { x: u(-429.8), n: 2, w: 0.46, sill: 4.4, top: 5.9, bars: [5.35], clear: true },
            { x: u(-431.6), n: 2, w: 0.46, sill: 1.3, top: 2.75, clear: true },
          ]
      const d = south ? undefined : light(u(-434), 1, base, 2.05, 0, 0.35, dress)
      pierced(k, 0, w, base, line, face, [...windows.map(hole), ...(d ? [d] : [])])
      for (const o of windows) window(k, o)
      if (d) door(k, d.x, 1, 2.05, 0.001, base)
      band(k, u(south ? ridge + 0.4 : lodge.west), u(south ? lodge.west : ridge + 0.4), 3.98)
      // Coped verge on the long slope.
      const [p, q] = [u(foot), u(ridge)]
      k.box((p + q) / 2, (low + high) / 2 + 0.06, -0.1, Math.hypot(q - p, high - low) + 0.1, 0.14, 0.42, aged, 0, 0, Math.atan2((high - low) * Math.sign(q - p), Math.abs(q - p))) // prettier-ignore
      k.box(p, low - 0.02, -0.1, 0.4, 0.26, 0.45, dress)
    })
  side([foot, s], [lodge.west, s], true)
  side([lodge.west, n], [foot, n], false)
  wall(k, [foot, n], [foot, s], (w) => {
    front(k, w, { base, top: low, windows: row([3, 7.6], { n: 2, w: 0.46, sill: 1.2, top: 2.3, clear: true }) })
    k.box(w / 2, low - 0.02, 0.12, w, 0.1, 0.14, iron)
  })
  plane(
    k,
    [
      [foot - 0.15, low - 0.08, n],
      [foot - 0.15, low - 0.08, s],
      [ridge, high, s],
      [ridge, high, n],
    ],
    tile
  )
  plane(
    k,
    [
      [ridge, high, n],
      [ridge, high, s],
      [lodge.west, gutter, s],
      [lodge.west, gutter, n],
    ],
    tile
  )
  // Yard wall on the rest of the outline.
  const ring: Vec2[] = [
    [foot, n],
    [-440.85, 470.3],
    [-441.05, 480.9],
    [foot, s],
  ]
  for (let i = 1; i < ring.length; i++)
    wall(k, ring[i - 1], ring[i], (w) => {
      k.box(w / 2, (base + 2.05) / 2, -0.15, w, 2.05 - base, 0.3, brick)
      k.box(w / 2, 2.1, -0.15, w + 0.06, 0.12, 0.4, aged)
    })
  cover(k, ring, 0.03, 'aggregate:#a99d8b')
}

// ---------------------------------------------------------------- Range and gate tower
const wallTop = 8.5
const crown: Crown = { foot: 8.5, gap: 8.98, top: 9.45 }
const rangeRidge = 11.95,
  rangeEave = 8.9
/** Battlements between the gables of a range. */
function crest(k: Kit, w: number, gables: Gable[], gaps: Vec2[] = []) {
  let from = 0
  for (const [l, r] of [
    ...gables.map(({ x, half }): Vec2 => [x - half - 0.05, x + half + 0.05]),
    ...gaps,
    [w, w] as Vec2,
  ].sort((a, b) => a[0] - b[0])) {
    if (l - from > 0.4) battlements(k, from, l, crown)
    from = Math.max(from, r)
  }
}
const small = (x: number): Gable => ({ x, half: 1.12, foot: 8.95, apex: 11.0 })
/** Distance from the wall at which the ridge of a small gable meets the main slope. */
const meets = 0.3 + ((11 - rangeEave) * 3.75) / (rangeRidge - rangeEave)

const upper = { n: 2, w: 0.52, sill: 6.72, top: 8.45, bars: [7.8] },
  // Under battlements the head stays below the string.
  plain = { ...upper, top: 8.2, bars: [7.6] },
  middle = { n: 2, w: 0.52, sill: 3.85, top: 5.7, bars: [5.0] },
  lower = { n: 2, w: 0.52, sill: 0.98, top: 2.5 }

export function southRange(k: Kit, base: number) {
  on(k, fronts.rangeSouth, (w) => {
    const [a, b, c, d, e] = [1.62, 5.28, 8.92, 12.4, 15.95],
      gables = [a, b, c, d].map(small)
    const tall = { n: 2, w: 0.5, sill: 1.55, top: 5.45, bars: [2.8, 4.1], heads: 'top' as const, drip: true }
    front(k, w, {
      base,
      top: wallTop,
      gables,
      finial: 0,
      windows: [
        ...row([a, b, c, d], upper),
        { x: e, ...plain },
        ...row([a, b, c], tall),
        { x: d, n: 1, w: 0.42, sill: 4.1, top: 5.3 },
        { x: d, ...lower, n: 1 },
        { x: e, ...middle },
        { x: e, ...lower },
      ],
    })
    crest(k, w, gables)
    for (const g of gables) cross(k, g, meets)
    plinth(k, 0, w, base, 0.75)
    let from = 0
    for (const [x, half] of [...list(fronts.rangeSouth).map(([x, w]) => [x, w / 2]), [w, 0]]) {
      band(k, from, x - half, 6.42)
      from = x + half
    }
    band(k, 10.75 + 0.36, w, 3.45)
    for (const [x, wide, out] of list(fronts.rangeSouth))
      buttress(k, x, wide, base, [
        [3.3, out],
        [5.5, out * 0.82],
        [7.9, out * 0.6],
      ])
    for (const x of [3.45, 7.1, 10.75]) downpipe(k, x + 0.52, 8.3, 7.0, 0)
    downpipe(k, 14.2, 8.35, -0.1)
    downpipe(k, 17.7, 8.35, -0.1)
  })
  courtRange(k, base, [west, tower.south], [west, lodge.north])
  gabled(
    k,
    'z',
    [473.2, tower.south - 0.1],
    [west + 0.28, (east + west) / 2, east - 0.28],
    [rangeEave, rangeRidge, rangeEave]
  )
  stack(k, -415.1, 457.4, 2.6, 0.95, 10.5, 14.8, 6, Math.PI / 2)
}

export function northRange(k: Kit, base: number) {
  on(k, fronts.rangeNorth, (w) => {
    const spots = [2.15, 9.75, 13.3, 21],
      gables = spots.map(small)
    front(k, w, {
      base,
      top: wallTop,
      gables,
      finial: 0,
      windows: [...row(spots, upper), ...row(spots, middle), ...row(spots, lower)],
    })
    crest(k, w, gables, steps.runs)
    for (const g of gables) cross(k, g, meets)
    // Two bays without gables step forward under their own battlements.
    for (const [l, r] of steps.runs) {
      const wide = r - l
      k.at(l, 0, steps.out, 0, () => {
        const m = wide / 2
        front(k, wide, {
          base,
          top: wallTop,
          windows: [plain, middle, lower].map((o) => ({ x: m, ...o })),
        })
        battlements(k, 0, wide, crown)
        plinth(k, 0, wide, base, 0.75)
        band(k, 0, wide, 6.42)
        band(k, 0, wide, 3.45)
        for (const s of [0, wide])
          k.box(s + (s ? -0.1 : 0.1), (base + crown.gap) / 2, -steps.out / 2 - 0.02, 0.2, crown.gap - base, steps.out - 0.02, brick) // prettier-ignore
      })
      cover(k, [[east + steps.out, tower.north - l], [east - 0.4, tower.north - l], [east - 0.4, tower.north - r], [east + steps.out, tower.north - r]], 8.85) // prettier-ignore
    }
    let from = 0
    for (const [l, r] of [...steps.runs, [w, w]]) {
      plinth(k, from, l, base, 0.75)
      band(k, from, l, 6.42)
      band(k, from, l, 3.45)
      from = r
    }
    for (const x of [3.9, 11.5, 15.1, 19.2]) downpipe(k, x, 8.35, -0.1)
  })
  courtRange(k, base, [west, hall.south], [west, tower.north])
  gabled(
    k,
    'z',
    [tower.north + 0.1, 418.6],
    [west + 0.28, (east + west) / 2, east - 0.28],
    [rangeEave, rangeRidge, rangeEave]
  )
  stack(k, -414.7, 434.6, 2.6, 0.95, 10.8, 16.1, 6, Math.PI / 2)
  stack(k, -414.4, 422.9, 2.5, 0.95, 10.6, 15.4, 5)
}

/** Court side, repeated from the quieter bays north of the gate. An estimate. */
function courtRange(k: Kit, base: number, a: Vec2, b: Vec2) {
  wall(k, a, b, (w) => {
    const n = Math.round(w / 3.8),
      xs = Array.from({ length: n }, (_, i) => ((i + 0.5) * w) / n),
      doorway = Math.floor(n / 2)
    const d = light(xs[doorway], 1.15, base, 2.05, 0.4, 0.35, dress)
    front(k, w, {
      base,
      top: wallTop,
      windows: [
        ...row(xs, plain),
        ...row(xs, middle),
        ...row(
          xs.filter((_, i) => i !== doorway),
          lower
        ),
      ],
      holes: [d],
    })
    door(k, d.x, 1.15, 2.05, 0.4, base)
    battlements(k, 0, w, crown)
    plinth(k, 0, d.x - 0.8, base, 0.75)
    plinth(k, d.x + 0.8, w, base, 0.75)
    band(k, 0, w, 6.42)
    band(k, 0, w, 3.45)
    for (let i = 1; i < n; i += 2) downpipe(k, (i * w) / n, 8.35, -0.1)
  })
}

const towerTop: Crown = { foot: 13.05, gap: 13.75, top: 14.4 }
export function gateTower(k: Kit, base: number, level: number) {
  const gateway = light(0, arch.half * 2, base, arch.spring + 0.1, arch.rise, 0, dress)
  const front3 = { n: 3, w: 0.52, sill: 11.1, top: 12.6, bars: [12.1] }
  const floor = landing.level - level
  // East front.
  on(k, fronts.towerEast, (w) => {
    const c = tower.south - arch.middle,
      g = { ...gateway, x: c }
    front(k, w, { base, top: 13.1, windows: [{ x: c, ...front3 }], holes: [parallel(g, 0.36)] })
    orders(k, g, 0.36, 0, 0.5, 3, [dress, dress, aged])
    hoodMould(k, g, 0.42, 0, 0.13, 0.16, aged, 0.1)
    battlements(k, 0, w, towerTop, 1.15, 0.45)
    band(k, 0.9, w, 10.02, 0.18, 0.14)
    for (const [l, r] of [
      [0.9, c - 1.05],
      [c + 1.05, w],
    ])
      band(k, l, r, 11.92, 0.18, 0.14)
    for (const [l, r] of [[c + 1.85, w]]) {
      plinth(k, l, r, base, 0.95)
      band(k, l, r, 3.55)
    }
    for (const [x, wide, out] of list(fronts.towerEast))
      buttress(k, x, wide, base, [
        [3.2, out],
        [7.2, out * 0.78],
        [9.9, out * 0.6],
      ])
    downpipe(k, 5.35, 12.7, -0.1)
    // Carved spouts on the corners.
    for (const x of [0.15, w - 0.15]) {
      k.box(x, 13.0, 0.4, 0.16, 0.18, 0.75, aged, 0.12)
      k.box(x, 13.06, 0.78, 0.22, 0.24, 0.24, aged)
    }
    k.at(c, 0, 0, 0, () => gateOriel(k))
    // Letter box and a small plate, both on the wall beside the arch.
    k.box(c - 1.98, 1.3, 0.07, 0.42, 0.4, 0.14, iron)
    k.box(c + 1.86, 1.55, 0.012, 0.36, 0.42, 0.024, '#2d1a1f')
    // Two lamps on brackets beside the arch.
    for (const s of both) {
      const x = c + s * 2.05
      k.rod(x, 3.75, 0.04, x, 3.95, 0.4, 0.022, iron, 5)
      k.rod(x, 3.95, 0.4, x, 3.75, 0.62, 0.022, iron, 5)
      k.cyl(x, 3.62, 0.62, 0.05, 0.19, 0.2, iron, 8)
      k.ball(x, 3.52, 0.62, 0.08, 0.09, 0.08, '#efe6c9')
    }
  })
  // South and north sides stand clear of the ranges above the parapets.
  for (const [a, b] of [
    [
      [west, tower.south],
      [tower.east, tower.south],
    ],
    [
      [tower.east, tower.north],
      [west, tower.north],
    ],
  ] as [Vec2, Vec2][])
    wall(k, a, b, (w) => {
      front(k, w, { base, top: 13.1 })
      battlements(k, 0, w, towerTop, 1.2, 0.45)
      for (const y of [10.02, 11.92]) band(k, 0, w, y, 0.18, 0.14)
      const [l, r] = a[0] < b[0] ? [w - 2.15, w] : [0, 2.15]
      plinth(k, l, r, base, 0.95)
      band(k, l, r, 3.55)
    })
  // Court side, with plain windows over the inner arch. An estimate.
  wall(k, [west, tower.north], [west, tower.south], (w) => {
    const c = arch.middle - tower.north,
      g = { ...gateway, x: c }
    front(k, w, {
      base,
      top: 13.1,
      windows: [
        { x: c, ...front3 },
        { x: c, n: 3, w: 0.52, sill: 8.0, top: 9.9, bars: [9.2] },
        { x: c, n: 3, w: 0.52, sill: 4.75, top: 6.6, bars: [5.95], drip: true },
      ],
      holes: [parallel(g, 0.36)],
    })
    orders(k, g, 0.36, 0, 0.5, 3, [dress, dress, aged])
    hoodMould(k, g, 0.42, 0, 0.13, 0.16, aged, 0.1)
    battlements(k, 0, w, towerTop, 1.15, 0.45)
    for (const y of [3.95, 7.3, 10.7]) band(k, 0, w, y, 0.18, 0.14)
    for (const [l, r] of [
      [0, c - 1.85],
      [c + 1.85, w],
    ])
      plinth(k, l, r, base, 0.95)
  })
  cover(k, [[west, tower.north], [west, tower.south], [tower.east, tower.south], [tower.east, tower.north]], 13.3) // prettier-ignore
  stack(k, -414.9, 446.5, 5.2, 0.85, 13.2, 15.3, 9)
  coveredWay(k, gateway, base, floor)
}

/** The covered way with its oak leaves folded back, and the paving with two low steps. */
function coveredWay(k: Kit, gateway: Light, base: number, floor: number) {
  const deep = tower.east - west - 1
  wall(k, [tower.east - 0.5, arch.middle + 0.001], [tower.east - 0.5, arch.middle - 1], () => {
    const { w, spring, rise } = gateway,
      r = w / 2
    for (const s of both) {
      const x = s * r
      quad(k, [x, base, 0], [x, base, -deep], [x, spring, -deep], [x, spring, 0], face, [[0, base], [deep, base], [deep, spring], [0, spring]], [0.8, 0.8]) // prettier-ignore
    }
    // Plaster vault on the same curve as the arches.
    const n = 6,
      at = (i: number): Vec2 => {
        const t = Math.sin((Math.PI * (i - n)) / (2 * n))
        const f = Math.abs(t),
          y = rise < r ? rise * (0.76 * Math.sqrt(1 - f * f) + 0.24 * (1 - f)) : rise * Math.sqrt(1 - f * f)
        return [t * r, spring + y]
      }
    for (let i = 0; i < 2 * n; i++) {
      const [a, p] = at(i),
        [b, q] = at(i + 1)
      quad(k, [b, q, 0], [a, p, 0], [a, p, -deep], [b, q, -deep], 'plaster:#d8ccb4', [[0, b], [0, a], [deep, a], [deep, b]], [0.72, 0.72]) // prettier-ignore
    }
    for (const z of [-3, -6.2]) {
      for (let i = 0; i < 2 * n; i++) {
        const [a, p] = at(i),
          [b, q] = at(i + 1)
        k.box((a + b) / 2, (p + q) / 2 - 0.05, z, Math.hypot(b - a, q - p) + 0.03, 0.12, 0.24, dress, 0, 0, Math.atan2(q - p, b - a)) // prettier-ignore
      }
    }
    // Leaves of the great door, ribbed and studded, against the side walls.
    for (const s of both) {
      const x = s * (r - 0.06),
        long = r - 0.05,
        z = -0.25 - long / 2,
        h = spring + rise * 0.62 - floor
      k.box(x, floor + h / 2 + 0.03, z, 0.08, h, long, oak)
      for (let i = 0; i <= 3; i++) k.box(x - s * 0.05, floor + h / 2 + 0.03, z + (i / 3 - 0.5) * (long - 0.08), 0.03, h, 0.07, '#4a3626') // prettier-ignore
      for (let j = 0; j <= 5; j++)
        k.box(x - s * 0.05, floor + 0.08 + (j / 5) * (h - 0.12), z, 0.03, 0.08, long, '#4a3626')
    }
    k.cyl(0, spring + rise - 0.35, -deep / 2, 0.02, 0.02, 0.6, iron, 5)
    k.cyl(0, spring + rise - 0.75, -deep / 2, 0.11, 0.15, 0.34, '#e9dfc0', 6)
  })
  const { north, south, front: lip, foot } = landing,
    n = arch.middle - arch.half - 0.02,
    s = arch.middle + arch.half + 0.02,
    paving = 'flags:#d9cdb6'
  cover(k, [[-418.95, n], [tower.east + 0.02, n], [tower.east + 0.02, s], [-418.95, s]], floor, paving) // prettier-ignore
  cover(k, [[tower.east, north], [lip, north], [lip, south], [tower.east, south]], floor, paving) // prettier-ignore
  for (const [x, y] of [
    [lip, floor - 0.07],
    [foot + 0.05, floor - 0.15],
  ])
    k.box(x - 0.2, y, (north + south) / 2, 0.44, 0.13, south - north + 0.02, 'york:#d3c7b1')
}

/** Stone oriel of two storeys on a moulded corbel, with shields between the windows. */
function gateOriel(k: Kit) {
  const shape = { half: 1.95, front: 1.12, out: 0.85, n: 3, w: 0.56 },
    plan = bayPlan(shape)
  course(
    k,
    plan,
    [
      [-0.56, 3.64],
      [-0.5, 3.8],
      [-0.4, 3.86],
      [-0.32, 4.0],
      [-0.16, 4.12],
      [-0.1, 4.2],
      [0.06, 4.34],
      [0.12, 4.46],
      [0, 4.56],
    ],
    dress,
    { caps: false, shade: [0.62, 0.7, 0.85, 0.75, 0.92, 0.82, 1, 1, 1] }
  )
  // Underside of the corbel, just above the drip mould of the arch.
  const foot = bayPlan(shape, -0.58).map(([x, z]): Point => [x, 3.65, z])
  quad(k, foot[3], foot[2], foot[1], foot[0], aged)
  canted(k, shape, [
    { low: 4.54, high: 5.4, tint: dress },
    { low: 5.4, high: 7.3, tint: dress, glass: { sill: 5.58, top: 7.1, bars: [6.56] } },
    { low: 7.3, high: 8.06, tint: dress },
    { low: 8.06, high: 10.0, tint: dress, glass: { sill: 8.22, top: 9.86, bars: [8.95], heads: 'top' } },
    { low: 10.0, high: 10.4, tint: face },
  ])
  for (const y of [5.26, 7.2, 7.98, 9.96]) around(k, shape, y, 0.15, 0.1, y > 9 ? aged : dress)
  for (let i = 1; i < plan.length; i++)
    wall(k, plan[i - 1], plan[i], (w) => {
      const n = i === 2 ? 3 : 1
      for (let j = 0; j < n; j++) shield(k, ((j + 0.5) * w) / n, 7.36, 7.98, Math.min(0.66, w / n))
      // Carved panel below the first window.
      const [l, r] = i === 2 ? [0.12, w - 0.12] : [w * 0.3, w * 0.7]
      quad(k, [l, 4.7, 0.012], [r, 4.7, 0.012], [r, 5.18, 0.012], [l, 5.18, 0.012], aged)
      for (let x = l + 0.12; x < r - 0.05; x += 0.2) k.box(x, 4.94, 0.02, 0.1, 0.34, 0.05, dress, 0, 0, 0.7)
      if (i === 2) k.cyl(w / 2, 4.94, 0.03, 0.17, 0.17, 0.08, dress, 12, Math.PI / 2)
    })
  bayCrown(k, shape, 10.4, 10.86, brick)
}

// ---------------------------------------------------------------- Hall wing
const hallEave = 9.05,
  hallRidge = 13.3,
  hallCrown: Crown = { foot: 8.6, gap: 9.05, top: 9.5 },
  hallMiddle = (hall.north + hall.step) / 2
export function hallWing(k: Kit, base: number) {
  // Gable to Ridley Hall Road with a great oriel.
  on(k, fronts.hallEast, (w) => {
    const g = { x: w / 2, half: w / 2, foot: hallEave, apex: hallRidge + 0.15 }
    const niche: Win = { x: w / 2, n: 1, w: 0.42, sill: 9.75, top: 10.85, heads: 'top' }
    front(k, w, { base, top: hallEave, gables: [g], windows: [niche], finial: 1 })
    for (const s of both) k.box(w / 2 + s * 0.42, 10.55, 0.06, 0.12, 1.2, 0.14, dress)
    k.box(w / 2, 11.2, 0.06, 1.0, 0.14, 0.18, aged)
    k.box(w / 2, hallRidge + 0.72, -0.13, 0.5, 0.12, 0.12, dress)
    const { x, half } = hallOriel,
      shape = { ...hallOriel, n: 4, w: 0.58 }
    k.at(x, 0, 0, 0, () => {
      canted(k, shape, [
        { low: base, high: 1.0, tint: face },
        { low: 1.0, high: 3.0, tint: dress },
        { low: 3.0, high: 8.0, tint: dress, glass: { sill: 3.2, top: 7.85, bars: [4.75, 6.3], heads: 'all' } },
        { low: 8.0, high: 8.3, tint: dress },
      ])
      around(k, shape, 0.85, 0.2, 0.12, dress)
      around(k, shape, 2.86, 0.18, 0.14, dress)
      around(k, shape, 7.98, 0.2, 0.16, dress)
      const plan = bayPlan(shape)
      for (let i = 1; i < plan.length; i++)
        wall(k, plan[i - 1], plan[i], (w) => {
          const n = i === 2 ? 4 : 1
          for (let j = 0; j < n; j++) {
            const u = ((j + 0.5) * w) / n,
              r = Math.min(0.42, w / n / 2 - 0.12)
            quad(k, [u - r, 1.2, 0.012], [u + r, 1.2, 0.012], [u + r, 2.72, 0.012], [u - r, 2.72, 0.012], aged)
            round(k, u, r, 2.3, 2.72, 0.022, dress)
          }
        })
      bayCrown(k, shape, 8.3, 9.05, dress)
    })
    for (const [l, r] of [
      [0.77, x - half],
      [x + half, w],
    ]) {
      // The plinth runs on along the side of the corner buttress.
      plinth(k, l, r === w ? w + 0.9 : r, base, 0.95)
      band(k, l, r, 2.86)
      band(k, l, r, 8.0)
    }
    for (const [x, wide, out] of list(fronts.hallEast))
      buttress(k, x, wide, base, [
        [2.8, out],
        [5.4, out * 0.8],
        [7.9, out * 0.55],
      ])
  })
  wall(k, [east, hall.step], [hall.east, hall.step], (w) => {
    front(k, w, { base, top: hallEave })
    plinth(k, 0, w, base, 0.95)
    band(k, 0, w, 2.86)
  })
  // Sidgwick Avenue: four traceried windows between buttresses, then the stair block.
  on(k, fronts.hallNorth, (w) => {
    const split = 12.95
    const bays = [2.15, 5.5, 8.7, 11.75]
    const windows = bays.map(
      (x): Gothic => ({ x, half: 0.72, sill: 4.55, spring: 6.7, rise: 0.78, n: 2, bar: 5.65 })
    )
    const block: Win[] = [
      { x: 15, n: 3, w: 0.54, sill: 4.05, top: 6.35, bars: [5.2], heads: 'all', drip: true },
      { x: 15, n: 3, w: 0.54, sill: 7.45, top: 9.15, bars: [8.5], drip: true },
      { x: 15, n: 2, w: 0.5, sill: 1, top: 2.4 },
    ]
    const cellar = row([2.15, 5.5, 8.7, 11.4], { n: 2, w: 0.5, sill: 0.55, top: 2.3, bars: [1.7] })
    pierced(k, 0, split, base, 8.62, face, [...windows.map(gothicHole), ...cellar.map(hole)])
    pierced(k, split, w, base, 9.6, stairBrick, block.map(hole))
    for (const o of windows) gothic(k, o)
    for (const o of [...block, ...cellar]) window(k, o)
    battlements(k, 0, split, hallCrown, 0.98, 0.36)
    battlements(k, split, w, { foot: 9.6, gap: 10.15, top: 10.65 }, 1, 0.38)
    band(k, split, w, 6.95, 0.17, 0.12, stairStone)
    k.box(split + 0.11, 9.2, -0.67, 0.2, 1.86, 1.3, brick)
    let from = 0
    for (const [x, half] of [...list(fronts.hallNorth).map(([x, w]) => [x, w / 2]), [w, 0]]) {
      // The string below the great windows steps down at the stair block.
      const end = Math.max(from, x - half)
      band(k, from, Math.min(end, split), 4.22)
      if (end > split) band(k, split, end, 3.7, 0.17, 0.12, stairStone)
      band(k, from, Math.max(from, x - half), 2.75)
      plinth(k, from, Math.max(from + 0.01, x - half), base, 0.45)
      from = x + half
    }
    list(fronts.hallNorth).forEach(([x, wide, out]) =>
      buttress(k, x, wide, base, [
        [3.1, out],
        [5.6, out * 0.82],
        [7.7, out * 0.6],
      ])
    )
    downpipe(k, split - 0.2, 8.4, -0.1)
  })
  // The west end of the hall roof stands above the lower wing.
  wall(k, [-427.85, hall.north], [-427.85, hall.step - 0.1], (w) =>
    front(k, w, {
      base: 7.2,
      top: hallEave,
      gables: [{ x: w / 2, half: w / 2, foot: hallEave, apex: hallRidge + 0.1 }],
    })
  )
  turret(k, base)
  lowerWing(k, base)
  southSide(k, base)
  // Hall roof, its south eave, and the leads behind the stair block.
  gabled(
    k,
    'x',
    [-427.9, hall.east - 0.15],
    [hall.north + 0.28, hallMiddle, hall.step - 0.1],
    [hallEave, hallRidge, hallEave - 0.1]
  )
  cover(k, [[-425.35, hall.north], [-420.95, hall.north], [-420.95, 415.6], [-425.35, 415.6]], 9.95) // prettier-ignore
  yardRooms(k, base)
}

/** Square stair turret on the avenue. */
function turret(k: Kit, base: number) {
  const [w0, e0, n, s] = [-427.8, -425.35, 412.4, 415.4],
    top = 10.5,
    high: Crown = { foot: top, gap: 11.05, top: 11.6 }
  const sides: [Vec2, Vec2, Win[]][] = [
    [[e0, s], [e0, n], []],
    [[e0, n], [w0, n], [{ x: 1.22, n: 2, w: 0.48, sill: 7.7, top: 9.6, bars: [8.85] }]],
    [[w0, n], [w0, s], [{ x: 0.62, n: 1, w: 0.4, sill: 4.6, top: 6.3, bars: [5.6] }]],
    [[w0, s], [e0, s], []],
  ] // prettier-ignore
  for (const [a, b, windows] of sides)
    wall(k, a, b, (w) => {
      front(k, w, { base, top: top + 0.02, windows, tint: stairBrick })
      battlements(k, 0, w, high, 0.95, 0.36)
      band(k, 0, w, 6.95, 0.17, 0.12, stairStone)
      band(k, 0, w, 3.7, 0.17, 0.12, stairStone)
    })
  cover(k, [[w0, n], [w0, s], [e0, s], [e0, n]], 10.7) // prettier-ignore
  wall(k, [w0, n], [w0, hall.north], () => downpipe(k, 1.18, 7.3, 2.6))
}

/** Lower wing west of the stairs, with a wide window to the avenue. */
function lowerWing(k: Kit, base: number) {
  const [w0, e0] = [-433.15, -427.8],
    [n, s] = [413.62, hall.south],
    eave = 7.45,
    ridge = 11.1,
    m = (n + s) / 2
  wall(k, [e0, n], [w0, n], (w) => {
    front(k, w, {
      base,
      top: eave,
      windows: [{ x: 2.75, n: 3, w: 0.62, sill: 4.1, top: 6.25, bars: [5.2], heads: 'all', drip: true }],
    })
    band(k, 0, w, 3.7)
    band(k, 0, w, eave - 0.18, 0.16, 0.16, dress)
  })
  wall(k, [w0, n], [w0, s], (w) => {
    front(k, w, {
      base,
      top: eave,
      gables: [{ x: w / 2, half: w / 2, foot: eave, apex: ridge + 0.12 }],
      windows: [
        { x: w / 2, n: 3, w: 0.52, sill: 4.1, top: 6.1, bars: [5.3], heads: 'top', drip: true },
        { x: w / 2, n: 2, w: 0.46, sill: 7.9, top: 9.2 },
        ...row([2.2, 6.1], { n: 2, w: 0.5, sill: 1, top: 2.5 }),
      ],
    })
    plinth(k, 0, w, base, 0.75)
    band(k, 0, w, 3.7)
  })
  gabled(k, 'x', [w0 + 0.15, -424], [n - 0.15, m, s + 0.15], [eave - 0.05, ridge, eave - 0.05])
}

/** Court side of the wing with a tall stair block. An estimate from the heights alone. */
function southSide(k: Kit, base: number) {
  const [l, r, out] = [-425.9, -421.55, 424.3]
  wall(k, [-433.15, hall.south], [l, hall.south], (w) => {
    front(k, w, {
      base,
      top: 7.45,
      windows: [
        ...row([1.9, 5.2], { n: 2, w: 0.52, sill: 4.1, top: 6, bars: [5.3] }),
        ...row([1.9, 5.2], { n: 2, w: 0.52, sill: 1, top: 2.6 }),
      ],
    })
    plinth(k, 0, w, base, 0.75)
    band(k, 0, w, 3.7)
    band(k, 0, w, 7.27, 0.16, 0.16, dress)
  })
  // Between the lower eave and the hall roof.
  wall(k, [-427.85, hall.south], [l, hall.south], (w) => front(k, w, { base: 7.3, top: 9.1 }))
  const high: Crown = { foot: 8.95, gap: 9.4, top: 9.85 }
  const block: [Vec2, Vec2, Win[], number?][] = [
    [[l, hall.south - 2], [l, out], []],
    [
      [l, out],
      [r, out],
      [
        { x: 2.18, n: 2, w: 0.52, sill: 6.7, top: 8.5, bars: [7.85] },
        { x: 2.18, n: 2, w: 0.52, sill: 3.8, top: 5.6, bars: [5] },
      ],
      2.18,
    ],
    [[r, out], [r, hall.south - 2], []],
  ]
  for (const [a, b, windows, x] of block)
    wall(k, a, b, (w) => {
      const d = x === undefined ? undefined : light(x, 1.15, base, 2.05, 0.4, 0.35, dress)
      front(k, w, { base, top: 8.97, windows, holes: d && [d] })
      if (d) door(k, d.x, 1.15, 2.05, 0.4, base)
      battlements(k, 0, w, high, 0.98, 0.36)
      band(k, 0, w, 6.42)
      band(k, 0, w, 3.45)
      plinth(k, 0, d ? d.x - 0.8 : w, base, 0.75)
      if (d) plinth(k, d.x + 0.8, w, base, 0.75)
    })
  cover(k, [[l, hall.south - 2], [l, out], [r, out], [r, hall.south - 2]], 9.1) // prettier-ignore
  wall(k, [r, hall.south], [west, hall.south], (w) => {
    front(k, w, { base, top: 9, windows: row([1.4], { n: 2, w: 0.5, sill: 3.85, top: 5.7, bars: [5] }) })
    plinth(k, 0, w, base, 0.75)
  })
  stack(k, -425.2, 423.4, 0.9, 1.3, 9, 14.3, 2)
  stack(k, -426.3, 418.9, 1.5, 0.9, 11, 13.9, 3)
}

/** Yard rooms along the avenue wall: oak doors, small stone lights and a coped top. */
function yardRooms(k: Kit, base: number) {
  const [far, near] = yard
  const yardBrick = 'brick:#c7b9ad:#9c8975:0.88'
  const room = (site: (typeof yard)[number], paint: (w: number) => Win[], holes: Light[] = []) => {
    const { west: w0, east: e0, north, south, top } = site
    // prettier-ignore
    wall(k, [e0, north], [w0, north], (w) => {
      const windows = paint(w)
      front(k, w, { base, top, windows, holes, tint: site === near ? yardBrick : face })
      if (site !== near) k.box(w / 2, top + 0.06, -0.14, w + 0.08, 0.13, 0.42, aged)
      plinth(k, holes[0] ? holes[0].x + holes[0].w / 2 + 0.05 : 0, w, base, 0.35)
    })
    wall(k, [w0, north], [w0, south], (w) => {
      front(k, w, { base, top })
      k.box(w / 2, top + 0.06, -0.14, w, 0.13, 0.42, aged)
    })
    cover(k, [[w0, north], [w0, south], [e0, south], [e0, north]], top - 0.05) // prettier-ignore
  }
  const leaf = light(2.4, 1.85, base, 2.12, 0, 0.12, oak)
  room(near, () => [{ x: 5.6, n: 1, w: 0.5, sill: 1.1, top: 1.75 }], [leaf])
  room(far, () => [
    { x: 1.7, n: 2, w: 0.5, sill: 1.3, top: 2.0 },
    { x: 4.2, n: 1, w: 0.52, sill: 1.35, top: 2.15 },
  ])
  // Plain double doors in light oak.
  wall(k, [near.east, near.north], [near.west, near.north], () => {
    k.box(leaf.x, (base + 2.12) / 2, -0.1, leaf.w, 2.12 - base, 0.05, 'matte:#b98a4e')
    for (let i = -6; i <= 6; i++)
      k.box(leaf.x + i * 0.142, 1.05, -0.07, 0.012, 2.1, 0.014, i ? '#94693a' : '#3a2a1a')
    k.box(leaf.x + 0.1, 1.05, -0.05, 0.04, 0.2, 0.05, '#c9c9c4')
  })
  // The lower wall and return are stained almost black at the base in the
  // May 2014 view from Sidgwick Avenue. Keep the higher red courses visible.
  wall(k, [near.east, near.south], [near.east, near.north], (w) => {
    const d = light(1.65, 1, base, 1.55, 0.5, 0.3, limestone('#888374', 0.45))
    front(k, w, { base, top: near.top, tint: yardBrick, holes: [d] })
    for (const run of [
      [
        [0, 0],
        [d.x - 0.67, 0],
      ],
      [
        [d.x + 0.67, 0],
        [w, 0],
        [w, -leaf.x + leaf.w / 2 + 0.03],
      ],
    ] as Vec2[][]) {
      course(
        k,
        run,
        [
          [0, base],
          [0.065, base],
          [0.065, 0.76],
          [0, 0.76],
        ],
        'brick:#b4b1a1:#84735c:0.94',
        { shade: [0.9, 1.26, 0.48, 0.48] }
      )
      course(
        k,
        run,
        [
          [0.065, 0.76],
          [0.092, 0.78],
          [0.08, 0.86],
          [0, 0.9],
        ],
        limestone('#7d804e', 0.65)
      )
    }
    // Mitre the coping at the corner, including its dark projecting lip.
    const top = near.top
    course(
      k,
      [
        [0, -0.14],
        [w - 0.14, -0.14],
        [w - 0.14, near.west - near.east],
      ],
      [
        [0.2, top - 0.015],
        [0.235, top + 0.06],
        [0.17, top + 0.105],
        [-0.21, top + 0.105],
        [-0.21, top - 0.015],
      ],
      limestone('#737741', 0.42),
      { shade: [0.52, 0.9, 1.12, 0.85, 0.65] }
    )

    // The old splay ran behind the brick face. Project both orders in
    // front of the existing opening and return the moulding to the wall.
    const mould = limestone('#a9a292', 0.5)
    orders(k, d, 0.16, 0.11, 0.11, 2, [mould, limestone('#b7af9c', 0.38)])
    for (const s of both)
      k.box(d.x + s * 0.656, (base + d.spring) / 2, 0.05, 0.04, d.spring - base, 0.11, mould)
    hoodMould(k, d, 0.17, 0.005, 0.14, 0.125, limestone('#898574', 0.75), 0.03)
    fill(k, d, -0.29, 'matte:#905b35')
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.135,
        head = d.spring + Math.sqrt(d.rise ** 2 - x * x) - 0.01
      k.box(d.x + x, (head + base) / 2, -0.285, 0.01, head - base, 0.012, '#543921')
    }
    k.box(d.x - 0.36, 1.12, -0.26, 0.038, 0.17, 0.046, 'metal:#b3aba1')
    // Bulkhead lamp and two small plates. Their lettering is indistinct.
    k.cyl(2.72, 2.29, 0.05, 0.12, 0.12, 0.1, iron, 10, Math.PI / 2)
    k.cyl(2.72, 2.29, 0.105, 0.08, 0.08, 0.035, '#9daba7', 10, Math.PI / 2)
    k.box(2.72, 2.29, 0.126, 0.18, 0.016, 0.018, iron)
    k.box(2.47, 1.49, 0.016, 0.19, 0.11, 0.034, iron)
    k.box(3.02, 1.49, 0.016, 0.29, 0.11, 0.034, '#918573')
    k.box(3.02, 1.49, 0.035, 0.265, 0.088, 0.012, '#322323')
  })
  wall(k, [far.east, near.north + 0.02], [far.east, far.south], (w) => {
    pierced(k, 0, w, near.top - 0.1, far.top, face)
    k.box(w / 2, far.top + 0.06, -0.14, w, 0.13, 0.42, aged)
  })
}
