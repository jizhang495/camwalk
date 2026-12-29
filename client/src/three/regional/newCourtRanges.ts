import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  aged,
  arch,
  barDepth,
  battlements,
  both,
  buttress,
  casement,
  casementGlass,
  chimneys,
  cinquefoil,
  course,
  deep,
  dressed,
  fill,
  fillet,
  gault,
  glass,
  hole,
  hoodMould,
  ketton,
  label,
  lattice,
  latticePane,
  lead,
  light,
  mullion,
  oak,
  orders,
  pale,
  parallel,
  parapet,
  pierced,
  pinnacle,
  pipe,
  quad,
  roundel,
  slates,
  strip,
  string,
  wall,
  white,
  type Casement,
  type Light,
  type Point,
} from './newCourtStone'
import { foliage, leafCard } from '../plants'
import { corner as angle, corners, westBay, wing as wingPlan } from './newCourtPlan'
import { pitch } from './selwynStone'

// The ranges of New Court: a gabled pavilion at each end of the front, with
// the wings behind them and two links that run to the tower. Heights were read
// from square-on photographs and checked against the roof survey.
export type Rows = { sill: number; top: number; label: number }[]
const pavilionRows: Rows = [
  { sill: 1.21, top: 2.66, label: 3.07 },
  { sill: 4.57, top: 6.4, label: 6.8 },
  { sill: 8.23, top: 10.07, label: 10.47 },
  { sill: 11.75, top: 12.95, label: 13.33 },
]
const linkRows: Rows = [
  { sill: 1.21, top: 2.66, label: 3.07 },
  { sill: 4.57, top: 6.2, label: 6.62 },
  { sill: 7.83, top: 9.54, label: 9.98 },
  { sill: 11.06, top: 12.33, label: 12.65 },
]
const high = { foot: 13.9, head: 14.15, gap: 14.75, top: 15.22 }
const low = { foot: 13.2, head: 13.52, gap: 14.11, top: 14.62 }
export const ground = -0.7
/** The north and river sides stand on lower ground. */
export const bank = -2.4

/** Positions along a wall, with the number of lights in each window. */
export type Bays = [x: number, n: number][]
export const storeys = (rows: Rows, bays: Bays, keep: (x: number, row: number) => boolean = () => true) =>
  rows.flatMap((row, i) => bays.filter(([x]) => keep(x, i)).map(([x, n]): Casement => ({ x, n, ...row })))
const turned = (bays: Bays, w: number): Bays => bays.map(([x, n]) => [w - x, n])

/** A moulded string over the ground floor and a plinth, broken by doors. */
function bands(k: Kit, w: number, base: number, gaps: Vec2[] = [], y = 3.96) {
  strip(k, 0, w, 0, string(y, y + 0.22), aged, false)
  let from = 0
  for (const [l, r] of [...gaps, [w, w] as Vec2]) {
    if (l - from > 0.05)
      strip(
        k,
        from,
        l,
        0,
        [
          [0.11, base],
          [0.11, 0.6],
          [0.15, 0.65],
          [0.15, 0.71],
          [0, 0.84],
        ],
        dressed,
        true
      )
    from = r
  }
}

export function downpipe(k: Kit, x: number, top: number, foot = 0) {
  k.rod(x, foot, 0.1, x, top - 0.3, 0.1, 0.048, pipe, 7)
  k.box(x, top - 0.16, 0.12, 0.24, 0.3, 0.2, pipe)
  for (let y = foot + 1.3; y < top - 1; y += 2.4) k.box(x, y, 0.07, 0.17, 0.07, 0.12, pipe)
}

/** A Tudor doorway under a label, with its boarded door set well back. */
const portal = (x: number, half = 0.62, spring = 1.75, rise = 0.62): Light =>
  arch(x, half, ground, spring, rise, 0, dressed)
function doorway(k: Kit, o: Light, square: boolean) {
  orders(k, o, 0.26, 0, 0.34, 3, [dressed, pale])
  fill(k, o, -0.36, oak)
  for (let i = -2; i <= 2; i++) k.box(o.x + i * 0.22, 0.9, -0.345, 0.018, 2.4, 0.02, '#1c1712')
  k.box(o.x, 0.02, 0.12, o.w + 0.5, 0.22, 0.75, 'stone:#cbbda6')
  k.box(o.x + o.w * 0.3, 1.05, -0.33, 0.05, 0.16, 0.05, '#b8a36a')
  if (!square) return hoodMould(k, o, 0.33, 0, 0.1, 0.11, aged, 0.04)
  const top = o.spring + o.rise + 0.36
  label(k, o.x, o.w / 2 + 0.36, top + 0.16, 0.85)
  for (const s of both) roundel(k, o.x + s * (o.w / 2 + 0.06), top - 0.26, 0.15, 0.004, 0.05, dressed, deep)
}

const lancet = (x: number): Light => light(x, 0.6, 1.3, 2.5, 0.6, 0, dressed)
const dark = '#15130f'

export type Front = {
  base?: number
  top: number
  windows?: Casement[]
  doors?: { at: Light; square: boolean }[]
  pipes?: number[]
  /** Pointed lights on the ground floor by the river. */
  lancets?: number[]
  tint?: string
  fine?: boolean
  battlements?: typeof high | false
  strings?: boolean
  start?: number
}
/** One straight elevation, painted from its left end. */
export function front(k: Kit, a: Vec2, b: Vec2, f: Front) {
  wall(k, a, b, (w) => {
    const { base = ground, windows = [], doors = [], tint = ketton, fine = true } = f
    pierced(k, 0, w, base, f.top, tint, [
      ...windows.map((c) => hole(c)),
      ...doors.map(({ at }) => parallel(at, 0.26)),
      ...(f.lancets ?? []).map((x) => parallel(lancet(x), 0.14)),
    ])
    for (const x of f.lancets ?? []) {
      const o = lancet(x)
      orders(k, o, 0.14, 0, 0.24, 1, [dressed])
      fill(k, { ...o, w: o.w + 0.04 }, -0.25, casementGlass)
      lattice(k, x, o.sill, o.spring + o.rise * 0.5, o.w * 0.8, -0.25 + barDepth)
      hoodMould(k, o, 0.24, 0, 0.09, 0.1, aged)
    }
    // The second layer of cusps is lost to the eye above the first floor.
    for (const c of windows) casement(k, c, { fine: fine && c.sill < 7, ties: fine || c.sill < 4 })
    for (const { at, square } of doors) doorway(k, at, square)
    if (f.strings !== false)
      bands(
        k,
        w,
        base,
        doors.map(({ at }): Vec2 => [at.x - at.w / 2 - 0.27, at.x + at.w / 2 + 0.27])
      )
    for (const x of f.pipes ?? []) downpipe(k, x, (f.battlements || low).foot)
    if (f.battlements) battlements(k, w, f.battlements, { pitch: 0.97, slot: 0.31, start: f.start })
  })
}

/** The gabled front of a pavilion to the Backs, about its middle. */
function gabled(k: Kit) {
  const half = 7.05,
    shoulder = 2.78
  const rake = (x: number) => 16.72 - Math.abs(x) * 0.66
  const windows = storeys(pavilionRows, [
    [-4.5, 1],
    [4.5, 1],
  ]).map((c, i) => (Math.floor(i / 2) === 1 ? { ...c, n: 2, w: 0.56 } : c))
  windows.push(...both.map((s): Casement => ({ x: s * 1.5, n: 1, ...pavilionRows[0] })))
  const gable = arch(0, 0.63, 11.83, 13.86, 1.1, 0, dressed)
  pierced(
    k,
    -half,
    half,
    ground,
    [
      [-half, 13.95],
      [-shoulder - 0.01, 13.95],
      [-shoulder, rake(shoulder)],
      [0, rake(0)],
      [shoulder, rake(shoulder)],
      [shoulder + 0.01, 13.95],
      [half, 13.95],
    ],
    ketton,
    [...windows.map((c) => hole(c)), parallel(gable, 0.2)]
  )
  for (const c of windows) casement(k, c)
  k.at(-half, 0, 0, 0, () => bands(k, half * 2, ground))
  for (const s of both) {
    k.at(s < 0 ? -half : shoulder, 0, 0, 0, () =>
      battlements(k, half - shoulder, { ...high, back: 14.5 }, { pitch: 0.94, slot: 0.31 })
    )
    const at = (x: number, y: number, z: number): Point => [s * x, rake(x) + y, z]
    // The string turns up at the shoulder and the coping follows the slope.
    fillet(
      k,
      s < 0
        ? [
            [-shoulder, 14.02],
            [-shoulder, rake(shoulder) - 0.42],
            [0, rake(0) - 0.42],
          ]
        : [
            [0, rake(0) - 0.42],
            [shoulder, rake(shoulder) - 0.42],
            [shoulder, 14.02],
          ],
      0,
      0.15,
      0.13,
      aged
    )
    quad(k, at(0, -0.06, 0.09), at(shoulder, -0.06, 0.09), at(shoulder, 0.1, 0.06), at(0, 0.1, 0.06), aged)
    quad(k, at(0, 0.1, 0.06), at(shoulder, 0.1, 0.06), at(shoulder, 0.16, -0.42), at(0, 0.16, -0.42), aged, [
      [0, 0],
      [3.4, 0],
      [3.4, 0.5],
      [0, 0.5],
    ])
    quad(
      k,
      at(shoulder, -1.2, -0.42),
      at(0, -1.2, -0.42),
      at(0, 0.16, -0.42),
      at(shoulder, 0.16, -0.42),
      parapet
    )
    quad(
      k,
      [s * shoulder, 13.9, -0.42],
      [s * shoulder, 13.9, 0],
      at(shoulder, 0.1, 0.06),
      at(shoulder, 0.16, -0.42),
      parapet,
      [
        [0, 0],
        [0.42, 0],
        [0.42, 1.2],
        [0, 1.2],
      ]
    )
  }
  // A canopied niche stands on the point of the gable.
  k.at(0, 0, -0.16, 0, () => {
    course(
      k,
      [
        [-0.26, 0.26],
        [0.26, 0.26],
        [0.26, -0.26],
        [-0.26, -0.26],
      ],
      [
        [-0.14, 15.7],
        [0.05, 16.0],
        [0.05, 16.12],
        [-0.02, 16.2],
        [-0.02, 17.2],
      ],
      dressed,
      { closed: true }
    )
    quad(k, [-0.15, 16.24, 0.245], [0.15, 16.24, 0.245], [0.15, 17.1, 0.245], [-0.15, 17.1, 0.245], deep)
    pinnacle(k, 0, 0, { foot: 17.1, neck: 17.36, top: 18.9, half: 0.23 }, { levels: 4 })
  })
  gableWindow(k, gable)
  oriel(k)
}

function gableWindow(k: Kit, o: Light) {
  orders(k, o, 0.2, 0, 0.26, 2, [dressed, pale])
  hoodMould(k, o, 0.3, 0, 0.09, 0.1, aged, 0.02)
  strip(
    k,
    -0.95,
    0.95,
    0,
    [
      [0, 11.66],
      [0.08, 11.7],
      [0.08, 11.76],
      [0, 11.84],
    ],
    dressed
  )
  fill(k, { ...o, w: o.w + 0.04 }, -0.33, casementGlass)
  for (const s of both) {
    const x = s * 0.33
    lattice(k, x, 11.85, 13.86, 0.56, -0.33 + barDepth)
    const head: Vec2[] = [
      [x - 0.29, 13.6],
      [x - 0.2, 13.84],
      [x, 14.06],
      [x + 0.2, 13.84],
      [x + 0.29, 13.6],
    ]
    fillet(k, head, -0.3, 0.07, 0.09)
    fillet(
      k,
      [
        [s * 0.02, 14.1],
        [s * 0.2, 14.3],
        [s * 0.34, 14.44],
      ],
      -0.3,
      0.055,
      0.08
    )
  }
  roundel(k, 0, 14.42, 0.2, -0.29, 0.07)
  mullion(k, 0, 11.83, 14.2, -0.2, 0.12, -0.3)
}

/** The two-storey oriel with canted sides, its corbel and its battlemented top. */
function oriel(k: Kit) {
  const plan: Vec2[] = [
    [-2.02, 0],
    [-1.2, 0.86],
    [1.2, 0.86],
    [2.02, 0],
  ]
  // Mouldings grow out of the wall under it.
  course(
    k,
    plan,
    [
      [-0.84, 3.05],
      [-0.6, 3.3],
      [-0.52, 3.42],
      [-0.3, 3.56],
      [-0.24, 3.7],
      [-0.06, 3.86],
      [0.06, 3.96],
      [0.06, 4.08],
      [0, 4.2],
    ],
    aged,
    { caps: false, shade: [0.7, 0.7, 0.9, 0.8, 0.95, 0.85, 1, 1, 1] }
  )
  const sides: [Vec2, Vec2, number][] = [
    [plan[0], plan[1], 1],
    [plan[1], plan[2], 3],
    [plan[2], plan[3], 1],
  ]
  for (const [a, b, n] of sides)
    wall(k, a, b, (w) => {
      const each = w / n,
        g = 0.15,
        pane = -0.16
      for (const [sill, top] of [
        [4.65, 6.71],
        [8.33, 10.23],
      ]) {
        latticePane(k, 0, w, sill, top, pane)
        for (let i = 0; i < n; i++) {
          const x = (i + 0.5) * each,
            r = each / 2 - g / 2
          lattice(k, x, sill, top - 0.1, r * 2 - 0.02, pane + barDepth)
          cinquefoil(k, x, top - r * 1.35, r, top, -0.03)
        }
      }
      for (let i = 0; i <= n; i++) mullion(k, i * each, 4.2, 10.4, 0.05, i % n ? g : g * 1.3, pane, pale)
      // Panelled apron between the storeys, and a plain one below.
      quad(k, [0, 4.15, -0.02], [w, 4.15, -0.02], [w, 4.65, -0.02], [0, 4.65, -0.02], ketton)
      // The paired cusps stand proud of a weathered, recessed stone panel.
      quad(k, [0, 6.71, -0.05], [w, 6.71, -0.05], [w, 8.33, -0.05], [0, 8.33, -0.05], 'stone:#cdb797')
      const m = n * 2
      for (let i = 0; i < m; i++) {
        const x = ((i + 0.5) * w) / m
        cinquefoil(k, x, 7.72, w / m / 2 - 0.02, 8.02, -0.01, dressed, false)
        if (i % 2)
          fillet(
            k,
            [
              [x - w / m / 2, 6.86],
              [x - w / m / 2, 8.04],
            ],
            -0.05,
            0.07,
            0.06
          )
      }
      for (const [y, h, out] of [
        [4.5, 0.16, 0.1],
        [6.72, 0.14, 0.09],
        [8.06, 0.27, 0.1],
      ])
        strip(k, -0.02, w + 0.02, 0, string(y, y + h, out), dressed, false)
    })
  course(
    k,
    plan,
    [
      [0, 10.23],
      [0.02, 10.4],
      [0.16, 10.56],
      [0.18, 10.7],
      [0.06, 10.82],
      [0.02, 11.02],
      [-0.2, 11.02],
      [-0.2, 10.7],
    ],
    dressed,
    { caps: false, shade: [0.34, 0.45, 0.68, 0.93, 1, 0.9, 0.82, 0.75] }
  )
  for (const [a, b, n] of sides)
    wall(k, a, b, (w) => {
      for (let i = 0; i < n * 2; i++) {
        const x = ((i + 0.5) * w) / (n * 2)
        k.box(x, 11.2, -0.08, (w / (n * 2)) * 0.62, 0.38, 0.22, parapet)
        k.box(x, 11.41, -0.08, (w / (n * 2)) * 0.7, 0.07, 0.3, aged)
      }
    })
  const top: Point[] = plan.map(([x, z]) => [x, 10.72, z - 0.1])
  k.tri(top[0], top[1], top[2], lead)
  k.tri(top[0], top[2], top[3], lead)
}

/** Buttresses set across a corner, ending in a crocketed pinnacle. */
function corner(k: Kit, u: number, v: number, turn: number, base = ground, tall = true) {
  k.at(u, 0, v, turn, () => {
    buttress(
      k,
      0,
      angle.wide,
      base,
      [
        { top: 4.1, out: angle.out },
        { top: 8.1, out: 0.78 },
        { top: 12.0, out: 0.6 },
        { top: 14.4, out: 0.42 },
      ],
      pale,
      0.5,
      0.4
    )
    if (tall) pinnacle(k, 0, 0.08, { foot: 13.6, neck: 16.0, top: 18.35, half: 0.27 }, { levels: 6 })
  })
}

/** A hipped or gabled slate roof behind parapets. The ridge runs along V. */
function hipped(
  k: Kit,
  w: number,
  e: number,
  n: number,
  s: number,
  eave: number,
  ridge: number,
  hip: [number, number]
) {
  const m = (w + e) / 2,
    north: Point = [m, ridge, n + hip[0]],
    south: Point = [m, ridge, s - hip[1]]
  pitch(k, [w, eave, n], [w, eave, s], south, north, slates)
  pitch(k, [e, eave, s], [e, eave, n], north, south, slates)
  if (hip[1]) pitch(k, [w, eave, s], [e, eave, s], south, south, slates)
  if (hip[0]) pitch(k, [e, eave, n], [w, eave, n], north, north, slates)
  k.rod(m, ridge + 0.03, n + hip[0], m, ridge + 0.03, s - hip[1], 0.08, lead, 6)
}
/** The lower roof of a wing runs up to the hip of its pavilion, over an upstand at the join. */
function wingRoof(k: Kit, south: Vec2, north: Vec2, [a, b]: Vec2, v: number) {
  const eave = 13.95,
    ridge = 15.95,
    s: Point = [a, ridge, -17.6],
    n: Point = [b, ridge, v]
  pitch(k, [north[0], eave, v], [south[0], eave, -20.9], s, n, slates)
  pitch(k, [south[1], eave, -20.9], [north[1], eave, v], n, s, slates)
  k.rod(a, ridge + 0.03, -17.9, b, ridge + 0.03, v, 0.08, lead, 6)
  wall(k, [south[1] + 0.4, -20.95], [south[0] - 0.4, -20.95], (w) =>
    quad(k, [0, 13, 0], [w, 13, 0], [w, 14.52, 0], [0, 14.52, 0], lead)
  )
}
const box = (w: number, e: number, s: number, n: number): Vec2[] => [
  [w, s],
  [e, s],
  [e, n],
  [w, n],
]
export const flat = (k: Kit, plan: Vec2[], y: number) => {
  for (let i = 2; i < plan.length; i++)
    k.tri([plan[0][0], y, plan[0][1]], [plan[i - 1][0], y, plan[i - 1][1]], [plan[i][0], y, plan[i][1]], lead)
}

export function* westRange(k: Kit) {
  const [w, e, s, n] = [-50.15, -36.05, 4.4, -21.25]
  k.at((w + e) / 2, 0, s, 0, () => gabled(k))
  yield
  for (const at of corners.west) corner(k, ...at)
  yield
  courtSide(k, [e, s], [e, n], false)
  yield
  // The return beside the link, and the end of the wing.
  front(k, [e, n], [-39.35, n], { top: high.foot, battlements: high, strings: true })
  const inner = -39.35
  front(k, [inner, n], [inner, -28.05], {
    top: low.foot,
    battlements: low,
    windows: storeys(linkRows, [[3.3, 2]]),
  })
  hipped(k, w + 0.35, e - 0.35, n + 0.35, s - 0.45, 14.5, 17.6, [6.3, 7])
  flat(k, box(w + 0.25, e - 0.25, s - 0.25, n + 0.25), 14.3)
  // Seven flues over the west front and pairs along the court.
  chimneys(k, -46.5, -6, 0, { count: 7, foot: 15.4, base: 17.44, cap: 19.17, top: 19.46 })
  for (const v of [1.5, 0.1, -17.6, -19.3])
    chimneys(k, -40.2, v, 0, { count: 2, foot: 14.6, base: 16.9, cap: 18.7, top: 19.0 }, 0.56)
  yield
  westFront(k)
}

/** Seven bays of a pavilion look into the court. The south three meet the cloister. */
function courtSide(k: Kit, a: Vec2, b: Vec2, east: boolean) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const bays: Bays = [
    [1.2, 2],
    [5.2, 1],
    [8.7, 1],
    [12.2, 2],
    [16.3, 1],
    [19.7, 1],
    [23.2, 2],
  ]
  const walk = 4.8,
    door = 12.2,
    x = (d: number) => (east ? w - d : d)
  front(k, a, b, {
    top: high.foot,
    battlements: high,
    // The roof of the cloister covers the lower windows beside it.
    windows: storeys(pavilionRows, east ? turned(bays, w) : bays, (at, row) => {
      const d = east ? w - at : at
      if (row === 0) return d > 7.6 && Math.abs(d - door) > 1
      return row > 1 || d > 7.6
    }),
    doors: (east ? [walk, door].reverse() : [walk, door]).map((d) => ({
      at: portal(x(d), 0.66),
      square: d === door,
    })),
    pipes: [x(14.2)],
  })
}

/** Windows of the links from the pavilion to the tower, in metres from the tower. */
const linkBays: Bays = [
  [2.2, 2],
  [5.5, 1],
  [8.9, 2],
  [14.2, 2],
  [17.6, 1],
  [21.0, 2],
  [26.1, 2],
]
export function* links(k: Kit) {
  for (const s of [-1, 1] as const) {
    const near = s < 0 ? -10.1 : 9.65,
      far = s < 0 ? -39.35 : 37.75,
      v = s < 0 ? -28.05 : -28.2,
      span = Math.abs(far - near)
    const scale = (span - 3) / 26.25
    const bays = linkBays.map(([x, n]): [number, number] => [x * scale, n])
    const at = (d: number) => (s < 0 ? span - d : d)
    const door = bays[4][0]
    front(k, s < 0 ? [far, v] : [near, v], s < 0 ? [near, v] : [far, v], {
      top: low.foot,
      battlements: low,
      windows: storeys(
        linkRows,
        bays.map(([d, n]) => [at(d), n]),
        (x, row) => row > 0 || Math.abs(x - at(door)) > 0.5
      ),
      doors: [{ at: portal(at(door), 0.6, 1.7, 0.62), square: false }],
      pipes: [at(7.1 * scale), at(23.5 * scale)],
    })
    yield
    const back = -37.35
    // The ridge runs on into the slope of the wing.
    const out = far + s * 4.2,
      ridge = (v + back) / 2,
      [l, r] = s < 0 ? [out, near] : [near, out]
    pitch(k, [l, 13.95, v - 0.35], [r, 13.95, v - 0.35], [r, 15.85, ridge], [l, 15.85, ridge], slates)
    pitch(k, [r, 13.95, back + 0.35], [l, 13.95, back + 0.35], [l, 15.85, ridge], [r, 15.85, ridge], slates)
    k.rod(l, 15.88, ridge, r, 15.88, ridge, 0.08, lead, 6)
    flat(k, box(Math.min(near, far) - 0.4, Math.max(near, far) + 0.4, v - 0.25, back + 0.25), 13.85)
    for (const u of s < 0 ? [-33.7, -21.6] : [21.1, 33.2])
      for (const f of both)
        chimneys(
          k,
          u,
          -32.4 + f * 0.36,
          0,
          { count: 2, foot: 15.1, base: 16.04, cap: 17.8, top: 18.16 },
          0.66,
          0.26
        )
    northLink(k, s < 0 ? near : far, s < 0 ? far : near, back)
    yield
  }
}

/** The square hole for a small-paned window. Its arched head is filled in with `sash`. */
export const cut = (x: number, sill: number, top: number, w: number) => light(x, w, sill, top, 0, 0)

/** A white small-paned window in brickwork, with a pointed head below a brick hood. */
export function sash(k: Kit, x: number, sill: number, top: number, w: number, wide = false) {
  const half = w / 2,
    rise = w * (wide ? 0.4 : 0.5),
    spring = top - rise,
    back = -0.14
  const head: Vec2[] = [
    [half, spring],
    [half * 0.76, spring + rise * 0.55],
    [half * 0.4, spring + rise * 0.86],
    [0, top],
  ]
  for (const s of both) {
    const at = ([u, y]: Vec2, z = 0): Point => [x + s * u, y, z]
    for (let i = 1; i < head.length; i++) {
      const [a, b] = s > 0 ? [head[i - 1], head[i]] : [head[i], head[i - 1]]
      k.tri(at([half, top]), at(b), at(a), gault)
      quad(k, at(b), at(a), at(a, back), at(b, back), gault, undefined, [0.75, 0.6])
      const [p, q] = [head[i - 1], head[i]],
        d = Math.hypot(q[0] - p[0], q[1] - p[1])
      k.box(
        x + (s * (p[0] + q[0])) / 2 + s * 0.09,
        (p[1] + q[1]) / 2 + 0.1,
        0.02,
        d + 0.07,
        0.15,
        0.09,
        'stock:#8f8a80',
        0,
        0,
        s * Math.atan2(q[1] - p[1], q[0] - p[0])
      )
    }
    const [a, b] = s < 0 ? [0, back] : [back, 0]
    quad(
      k,
      [x + s * half, sill, a],
      [x + s * half, sill, b],
      [x + s * half, spring, b],
      [x + s * half, spring, a],
      gault,
      [
        [0, sill],
        [0.14, sill],
        [0.14, spring],
        [0, spring],
      ],
      [0.8, 0.8]
    )
  }
  k.box(x, sill - 0.05, 0.02, w + 0.3, 0.14, 0.2, dressed)
  quad(k, [x - half, sill, back], [x + half, sill, back], [x + half, top, back], [x - half, top, back], glass)
  const bar = (a: number, b: number, c: number, d: number) =>
    quad(k, [a, b, back + 0.02], [c, b, back + 0.02], [c, d, back + 0.02], [a, d, back + 0.02], white)
  for (const s of both) bar(x + s * (half - 0.03) - 0.03, sill, x + s * (half - 0.03) + 0.03, top)
  const n = wide ? 4 : 3
  for (let i = 1; i < n; i++) {
    const u = x - half + (i * w) / n
    bar(u - 0.013, sill, u + 0.013, top)
  }
  const rows = Math.max(3, Math.round((top - sill) / 0.36))
  for (let i = 0; i < rows; i++) {
    const y = sill + ((top - sill) * i) / rows,
      t = i === 0 || i === Math.floor(rows / 2) ? 0.035 : 0.013
    bar(x - half, y, x + half, y + 2 * t)
  }
}

/** The brick walls stand on a brick plinth with a weathered stone capping. */
export function brickPlinth(k: Kit, l: number, r: number) {
  quad(k, [l, bank, 0.1], [r, bank, 0.1], [r, 0.42, 0.1], [l, 0.42, 0.1], gault)
  strip(
    k,
    l,
    r,
    0,
    [
      [0.1, 0.4],
      [0.14, 0.44],
      [0.14, 0.52],
      [0, 0.66],
    ],
    dressed,
    false
  )
}

/** Gault brick with creeper faces the garden on the north side. */
function northLink(k: Kit, from: number, to: number, v: number) {
  wall(k, [from, v], [to, v], (w) => {
    const xs = Array.from({ length: 7 }, (_, i) => ((i + 0.5) * w) / 7)
    const rows = linkRows.map(({ sill, top }) => [sill - 0.1, top - 0.05])
    pierced(
      k,
      0,
      w,
      bank,
      13.3,
      gault,
      rows.flatMap(([sill, top]) => xs.map((x) => cut(x, sill, top, 0.92)))
    )
    for (const [sill, top] of rows) for (const x of xs) sash(k, x, sill, top, 0.92)
    strip(
      k,
      0,
      w,
      0,
      [
        [0, 13.15],
        [0.12, 13.25],
        [0.12, 13.36],
        [0.02, 13.45],
        [0.02, 14.2],
        [0.07, 14.24],
        [0.07, 14.31],
        [-0.14, 14.38],
        [-0.34, 14.3],
        [-0.34, 13.8],
      ],
      parapet,
      false
    )
    brickPlinth(k, 0, w)
    for (const x of [w / 7, (w * 3) / 7, (w * 5) / 7]) downpipe(k, x, 13.1, -0.6)
    const open = rows.flatMap(([a, b]) => xs.map((x): Gap => [x, 0.8, a - 0.5, b + 0.45]))
    creeper(k, w, open, from)
  })
}

/** A window or door that the creeper leaves clear. */
export type Gap = [x: number, half: number, low: number, high: number]
/** Creeper in sheets between the windows, thinning out below the parapet. */
export function creeper(k: Kit, w: number, gaps: Gap[], seed: number, reach = 12.3) {
  const size = 0.7,
    n = Math.round(w / size),
    step = w / n
  const tall = (x: number) => reach + 0.8 * Math.sin(x * 0.7 + seed) + 0.5 * Math.sin(x * 2.3 + seed)
  const open = (x: number, y: number, by = 0) =>
    gaps.some(([m, half, a, b]) => Math.abs(x - m) < half + by && y > a - by && y < b + by)
  const leaf = (i: number, j: number) => {
    const y = -0.4 + j * size
    return y + size < tall(i * step) && !open((i + 0.5) * step, y + size / 2)
  }
  const swell = (i: number, j: number): Point => {
    const edge = !(leaf(i, j) && leaf(i - 1, j) && leaf(i, j - 1) && leaf(i - 1, j - 1))
    const [p, q] = [Math.sin(i * 7.1 + j * 3.3), Math.sin(i * 2.7 - j * 5.9)]
    return [
      i * step + (i > 0 && i < n ? p * 0.16 : 0),
      -0.4 + j * size + q * 0.16,
      edge ? 0.02 : 0.16 + 0.07 * p * q,
    ]
  }
  const looks = ['#66823a', '#5a7636', '#6f8a40', '#7c8a3f'].map(foliage)
  for (let j = 0; j < 24; j++)
    for (let i = 0; i < n; i++) {
      if (!leaf(i, j)) continue
      const { core, tints, light = 1 } = looks[Math.floor(2 + 1.99 * Math.sin(i * 0.35 + j * 0.27 + seed))]
      quad(k, swell(i, j), swell(i + 1, j), swell(i + 1, j + 1), swell(i, j + 1), core)
      // Branches hang over the sheet and break its edges.
      for (const f of (i + j) % 3 ? [0, 1] : [0]) {
        const turn = 2.6 * Math.sin(i * 5.3 + j * 9.7 + f * 4.1),
          [c, q] = [Math.cos(turn), Math.sin(turn)],
          x = (i + 0.3 + 0.4 * f) * step,
          y = -0.4 + (j + 0.5) * size,
          reach = open(x, y, 0.2) ? 0.5 : 0.95
        leafCard(
          k,
          (u, v) => [
            x + reach * (0.44 * u * c + (v - 0.45) * q),
            y + reach * ((v - 0.45) * c - 0.44 * u * q),
            0.13 + 0.14 * v + 0.05 * f,
          ],
          tints[(i * 3 + j + f) % tints.length],
          [light * 0.75, light * 1.1]
        )
      }
    }
}

/** The west front, simplified from the Royal Commission’s account of its bays. */
function westFront(k: Kit) {
  const { face, half, forward } = westBay,
    wing = wingPlan.u,
    block = -51.3
  // A bay projects from the middle of the pavilion between angle buttresses.
  front(k, [face, -21.25], [face, 4.4], {
    top: high.foot,
    battlements: high,
    fine: false,
    windows: storeys(pavilionRows, [
      [3.1, 1],
      [6.3, 2],
      [19.3, 2],
      [22.5, 1],
    ]),
  })
  const c = westBay.v
  k.at(face - forward, 0, c, -Math.PI / 2, () => {
    const windows = pavilionRows.slice(1).map((r): Casement => ({ x: 0, n: 4, ...r }))
    windows.push({ x: -1.6, n: 1, ...pavilionRows[0] }, { x: 1.6, n: 1, ...pavilionRows[0] })
    pierced(
      k,
      -half,
      half,
      ground,
      high.foot,
      ketton,
      windows.map((o) => hole(o))
    )
    for (const o of windows) casement(k, o, { fine: false })
    k.at(-half, 0, 0, 0, () => {
      bands(k, 2 * half, ground)
      battlements(k, 2 * half, high)
    })
    for (const s of both) {
      wall(k, s < 0 ? [-half, -forward] : [half, 0], s < 0 ? [-half, 0] : [half, -forward], (w) => {
        quad(k, [0, ground, 0], [w, ground, 0], [w, 14.7, 0], [0, 14.7, 0], ketton)
      })
      buttress(k, s * half, westBay.wide, ground, [
        { top: 4.1, out: westBay.out },
        { top: 8.1, out: 0.55 },
        { top: 13.8, out: 0.35 },
      ])
      pinnacle(k, s * half, 0.06, { foot: 13.4, neck: 15.9, top: 18.1, half: 0.24 })
      // Blind panels tie the three wide windows together.
      for (const top of [7.95, 11.45])
        for (const x of [0.35, 1.05]) cinquefoil(k, s * x, top - 0.35, 0.3, top, 0.03, dressed, false)
    }
  })
  for (const at of corners.front) corner(k, ...at)
  wall(k, [-48.45, -21.25], [face, -21.25], (w) => {
    quad(k, [0, ground, 0], [w, ground, 0], [w, high.foot, 0], [0, high.foot, 0], ketton)
    battlements(k, w, high)
  })
  // Five unequal bays between buttresses.
  front(k, [wing, -40.4], [wing, -21.25], {
    top: low.foot,
    battlements: low,
    fine: false,
    windows: storeys(linkRows, [
      [2.1, 2],
      [6.2, 1],
      [9.6, 2],
      [13.1, 1],
      [17.0, 2],
    ]),
  })
  k.at(wing, 0, wingPlan.v, -Math.PI / 2, () => {
    for (const x of wingPlan.at)
      buttress(k, x, wingPlan.wide, ground, [
        { top: 4.1, out: wingPlan.out },
        { top: 8.1, out: 0.5 },
        { top: 12.6, out: 0.3 },
      ])
  })
  wingRoof(k, [wing + 0.35, -39.7], [wing + 0.35, -39.7], [-43.9, -43.9], -43.4)
  flat(k, box(wing + 0.3, -39.6, -20.9, -43.4), 13.85)
  flat(k, box(face - 0.15, face + 0.4, c + 3, c - 3), 14.3)
  k.tri([-39.7, 13.95, -43.4], [-43.9, 13.95, -43.4], [-43.9, 15.95, -43.4], gault)
  chimneys(k, -43.0, -33.2, 0, { count: 4, foot: 15.2, base: 16.5, cap: 18.3, top: 18.65 })

  // The taller block at the north-west corner has five storeys and an oriel.
  const five: Rows = [
    { sill: 0.9, top: 2.5, label: 2.9 },
    { sill: 4.3, top: 6.0, label: 6.35 },
    { sill: 7.5, top: 9.1, label: 9.45 },
    { sill: 10.6, top: 12.1, label: 12.45 },
    { sill: 13.5, top: 14.7, label: 15.05 },
  ]
  const tall = { foot: 16.0, head: 16.25, gap: 16.95, top: 17.42 }
  const [n, s] = [-49.1, -40.4],
    east = -42.76
  front(k, [block, n], [block, s], {
    top: tall.foot,
    battlements: tall,
    fine: false,
    windows: [
      ...storeys(five, [
        [1.4, 1],
        [7.3, 1],
      ]),
      { x: 4.35, n: 3, ...five[0] },
      { x: 4.35, n: 3, ...five[4] },
      { x: 4.35, n: 3, ...five[1] },
      { x: 4.35, n: 3, ...five[2] },
      { x: 4.35, n: 3, ...five[3] },
    ],
  })
  wall(k, [block, s], [wing, s], (span) => {
    quad(k, [0, ground, 0], [span, ground, 0], [span, tall.foot, 0], [0, tall.foot, 0], ketton)
    battlements(k, span, tall)
  })
  // Above the roof of the wing the south wall shows its brick.
  wall(k, [wing, s], [east, s], (span) => {
    quad(k, [0, 13, 0], [span, 13, 0], [span, tall.foot, 0], [0, tall.foot, 0], gault)
    battlements(k, span, tall)
  })
  brickEnd(k, [east, n], [block, n], tall, [2.2, 6.2])
  brickEnd(k, [east, -43.61], [east, n], tall, [2.7])
  brickEnd(k, [-39.33, -43.61], [east, -43.61], low, [])
  brickEnd(k, [-39.33, -37.4], [-39.33, -43.61], low, [2.2])
  // Upper part of the block over the lower wing beside it.
  wall(k, [east, s], [east, -43.61], (span) => {
    quad(k, [0, 13, 0], [span, 13, 0], [span, tall.foot, 0], [0, tall.foot, 0], gault)
    battlements(k, span, tall)
  })
  flat(
    k,
    [
      [block + 0.3, s - 0.3],
      [east - 0.3, s - 0.3],
      [east - 0.3, n + 0.3],
      [block + 0.3, n + 0.3],
    ],
    16.45
  )
}

/** A brick elevation to the north with stone quoins and a battlemented top. */
export function brickEnd(k: Kit, a: Vec2, b: Vec2, top: typeof high, xs: number[]) {
  wall(k, a, b, (w) => {
    const rows = linkRows.map(({ sill, top }) => [sill - 0.1, top - 0.05])
    pierced(
      k,
      0,
      w,
      bank,
      top.foot,
      gault,
      rows.flatMap(([sill, head]) => xs.map((x) => cut(x, sill, head, 0.92)))
    )
    for (const [sill, head] of rows) for (const x of xs) sash(k, x, sill, head, 0.92)
    battlements(k, w, top, { pitch: 1.1, slot: 0.36 })
    brickPlinth(k, 0, w)
    // Quoins stand apart in the brick, as on the end by the river.
    for (const s of [0, 1])
      for (let y = 1.05; y < top.foot - 0.6; y += 0.9)
        quad(
          k,
          [s ? w - 0.44 : 0, y, 0.012],
          [s ? w : 0.44, y, 0.012],
          [s ? w : 0.44, y + 0.46, 0.012],
          [s ? w - 0.44 : 0, y + 0.46, 0.012],
          parapet
        )
  })
}

export function* eastRange(k: Kit) {
  const [w, e, s, n] = [34.95, 49.2, 4.5, -21.25]
  k.at((w + e) / 2, 0, s, 0, () => gabled(k))
  yield
  for (const at of corners.east) corner(k, ...at)
  yield
  courtSide(k, [w, n], [w, s], true)
  yield
  const inner = 37.75
  front(k, [inner, n], [w, n], { top: high.foot, battlements: high })
  front(k, [inner, -28.2], [inner, n], {
    top: low.foot,
    battlements: low,
    windows: storeys(linkRows, [[3.6, 2]]),
  })
  hipped(k, w + 0.35, 49.0, n + 0.35, s - 0.45, 14.5, 17.6, [6.3, 7])
  flat(k, box(w + 0.25, 48.95, s - 0.25, n + 0.25), 14.3)
  for (const [u, v, count] of [
    [39.6, -2, 5],
    [44.8, -2, 5],
    [39.6, -10.2, 3],
    [45.6, -10.2, 3],
    [41.4, -20.3, 3],
    [44.8, -20.3, 3],
  ])
    chimneys(k, u, v, 0, { count, foot: 14.8, base: 17.2, cap: 18.95, top: 19.25 })
  yield
  yield* riverFront(k)
}

/** The river front follows the bank behind a battered foot. */
function* riverFront(k: Kit) {
  // Upper wall from the Bridge of Sighs to the north end, as seen from the water.
  const plan: Vec2[] = [
    [49.2, 4.5],
    [49.2, -2],
    [51.4, -2],
    [51.4, -7.3],
    [50.45, -7.5],
    [48.95, -16.5],
    [50.95, -19.2],
    [50.05, -23.35],
    [48.65, -25.1],
    [47.05, -34.9],
    [46.05, -39],
    [43.65, -46.05],
  ]
  // Lights in each piece, and whether it stands up to the taller parapet.
  const pieces: [Bays, boolean][] = [
    [[], true],
    [[], true],
    [[[2.65, 3]], true],
    [[], true],
    [
      [
        [1.9, 2],
        [5.0, 1],
        [7.7, 2],
      ],
      true,
    ],
    [[[1.68, 2]], true],
    [[[2.12, 3]], true],
    [[[1.12, 1]], true],
    [
      [
        [1.9, 2],
        [5.0, 1],
        [8.0, 2],
      ],
      false,
    ],
    [[[2.1, 2]], false],
    [[], false],
  ]
  const end = pieces.length - 1,
    block = { foot: 15.2, head: 15.45, gap: 16.0, top: 16.45 }
  // Beside the oriel over the water stands one light on each floor.
  const waterWindows: Casement[] = [
    ...storeys(linkRows, [[5.95, 1]], (_, row) => row > 0),
    { x: 2.35, n: 2, ...pavilionRows[3] },
  ]
  course(
    k,
    // Its first end stands just outside the wall of the first piece, whose back shows from the walk.
    [[plan[1][0] + 0.01, plan[1][1]], ...plan.slice(2)],
    [
      [0.95, bank],
      [0.42, -0.55],
      [0.34, -0.5],
      [0.17, 0.25],
      [0.12, 0.34],
      [-0.02, 0.46],
      [-0.02, bank],
    ],
    dressed
  )
  for (let i = 0; i < pieces.length; i++) {
    const [bays, tall] = pieces[i]
    front(k, plan[i], plan[i + 1], {
      base: bank,
      top: i === end ? block.foot : tall ? high.foot : low.foot,
      battlements: i === end ? block : tall ? high : low,
      fine: false,
      windows:
        i === end ? waterWindows : storeys(tall ? pavilionRows : linkRows, bays, (_, row) => row > 0 || i > 3),
      lancets: i === end ? [0.9, 2.2, 3.6, 5.1] : [],
      strings: false,
    })
    wall(k, plan[i], plan[i + 1], (w) => {
      strip(k, 0, w, 0, string(3.96, 4.18), aged, false)
      if (i === end) {
        k.at(2.35, 0, 0, 0, () => oriel(k))
        // A water gate and a drain open through the foot of the wall.
        for (const [x, half, spring, top] of [
          [0.75, 0.36, -0.75, -0.2],
          [2.9, 0.24, -1.9, -1.45],
        ]) {
          const at = (u: number, y: number): Point => [u, y, 0.97 - ((y - bank) * 0.53) / 1.85]
          const [a, b] = [x - half, x + half]
          quad(k, at(a, bank), at(b, bank), at(b, spring), at(a, spring), dark)
          k.tri(at(a, spring), at(b, spring), at(x, top), dark)
        }
      }
      // Tracery panels between the upper windows make oriels of the bays.
      if ([2, 5, 6, 7].includes(i))
        for (const [low, high] of [
          [7.0, 8.0],
          [10.7, 11.55],
        ]) {
          const m = Math.max(2, Math.round(w / 0.55))
          for (let j = 0; j < m; j++)
            cinquefoil(k, ((j + 0.5) * w) / m, high - 0.34, w / m / 2 - 0.03, high, 0.03, dressed, false)
          strip(k, 0, w, 0, string(high, high + 0.14, 0.08), aged, false)
          strip(k, 0, w, 0, string(low - 0.02, low + 0.12, 0.08), aged, false)
        }
    })
    yield
  }
  for (const [u, v, turn] of [
    [51.4, -2, Math.PI / 4],
    [51.4, -7.3, (3 * Math.PI) / 4],
  ])
    pinnacle(k, u, v, { foot: 13.4, neck: 15.9, top: 18, half: 0.25 }, { turn })
  // A low battlemented passage takes the Bridge of Sighs into the pavilion.
  const [w, e, n, s] = [49.2, 52.1, -1.95, 4.45]
  const parapetLow = { foot: 5.5, head: 5.7, gap: 6.2, top: 6.6 }
  front(k, [w, s], [e, s], { base: bank, top: 5.5, battlements: parapetLow, strings: false })
  wall(k, [e, s], [e, n], (span) => {
    pierced(k, 0, span, bank, 5.5, ketton)
    battlements(k, span, parapetLow, { pitch: 0.8, slot: 0.27 })
    strip(
      k,
      0,
      span,
      0,
      [
        [0.4, bank],
        [0.32, -0.3],
        [0, 1.6],
      ],
      dressed,
      false
    )
  })
  flat(
    k,
    [
      [w, s - 0.3],
      [e - 0.3, s - 0.3],
      [e - 0.3, n],
      [w, n],
    ],
    5.9
  )
  // Roofs of the wing: the east slope takes up the skew of the river wall.
  wingRoof(k, [38.1, 49.05], [38.1, 45.8], [42.5, 41.2], -38.6)
  flat(
    k,
    [
      [37.3, -20.9],
      [49.4, -20.9],
      [48.35, -25.1],
      [46.75, -34.9],
      [45.8, -38.6],
      [37.3, -38.6],
    ],
    13.85
  )
  // Gutters over the bays between the pavilion and the river wall.
  for (const plan of [
    box(48.8, 51.1, -2.3, -7.2),
    [
      [48.6, -7],
      [50.2, -7.6],
      [48.6, -16.8],
    ],
    [
      [47.6, -16],
      [48.7, -16.6],
      [50.7, -19.3],
      [49.8, -23.2],
      [48.4, -25],
      [47.6, -25],
    ],
  ] as Vec2[][])
    flat(k, plan, 14.3)
  chimneys(k, 43.9, -30.6, Math.PI / 2, { count: 3, foot: 14.9, base: 16.4, cap: 18.1, top: 18.45 })
  // Flat-roofed block at the north end, blind to the garden.
  const plot: Vec2[] = [
    [43.65, -46.05],
    [36.0, -44.1],
    [37.0, -38.6],
  ]
  brickEnd(k, plot[0], plot[1], block, [])
  // The old copper conductor hangs aslant down the blind wall.
  wall(k, plot[0], plot[1], () => {
    const line: Vec2[] = [
      [3.5, 15.1],
      [3.5, 6.1],
      [3.1, 4.6],
      [1.75, 1.9],
      [1.7, -0.6],
    ]
    for (let i = 1; i < line.length; i++)
      k.rod(...line[i - 1], 0.16, ...line[i], 0.16, 0.022, 'enamel:#5f938a', 5)
  })
  brickEnd(k, plot[1], plot[2], block, [])
  brickEnd(k, plot[2], [37.0, -37.35], low, [])
  wall(k, [37.0, -38.6], [46.1, -38.6], (span) => {
    quad(k, [0, 13, 0], [span, 13, 0], [span, block.foot, 0], [0, block.foot, 0], gault)
    battlements(k, span, block)
  })
  flat(
    k,
    [
      [37.2, -38.8],
      [45.9, -39],
      [43.5, -45.8],
      [36.3, -43.9],
    ],
    15.7
  )
  chimneys(k, 40.6, -44.6, 0.24, { count: 3, foot: 15.6, base: 17, cap: 18.6, top: 18.95 })
}
