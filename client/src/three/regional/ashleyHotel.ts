import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archedSash,
  coat,
  course,
  dentilCourse,
  dim,
  flat,
  mullioned,
  on,
  panel,
  rim,
  roof,
  sheet,
  sides,
  slope,
  splay,
  stack,
  valley,
  wall,
  type Light,
  type Look,
  type Point,
} from './defrevilleParts'
import { bayHip, dormer, facedBay, railing, steps } from './hamiltonParts'
import { hotel, hotelBays } from './hamiltonPlan'
import { floor, party } from './chestertonTerrace'
import { arch, cut, downpipe, leaves, reveal, ring, type Hole } from './tenisonMasonry'

// The Ashley Hotel, 74 and 76 Chesterton Road, at the corner of Hamilton Road:
// pale gault brick with red bands, two smooth painted bays, half-timbered gables,
// tall corbelled stacks and a carved timber porch at the side.
// https://www.geograph.org.uk/photo/8438872 (19 October 2026)
// The hotel's guests show the front, the side and the garden:
// https://it.trip.com/hotels/cambridge-hotel-detail-2510719/ashley-hotel/photo.html
// Lower parts of the garden side behind shrubs are estimates.
const brick = coat('gault:#d2c5a0'),
  red = coat('brick:#a6664c'),
  tile = coat('plain:#62554a'),
  cream = '#e6dccd',
  // Agents and the photograph of 2026 show pale green boards and struts.
  board = '#dde4dc',
  strut = '#b9ccc4',
  clay = '#b4633f',
  pipe = '#ded9c8'
const look: Look = { brick, red, stone: cream, frame: '#ece8dc' }
export const eaves = 8.4
const ridge = 12.1
// Front corner, the wall behind the porch, and the ends of the rear range.
const { corner, porch, west, near, join, rear, yard } = hotel
const top = 56.1
const bands: Vec2[] = [
  [3.2, 0.15],
  [4.2, 0.2],
  [6.35, 0.2],
]
/** Red courses at every floor, and the row of bricks on their corners under the eaves. */
function strings(k: Kit, w: number, gaps: [number, number, number, number][] = [], frieze = eaves) {
  for (const [y, h] of bands)
    course(
      k,
      w,
      y,
      h,
      red,
      gaps.filter(([, , low, high]) => high > y && low < y + h).map(([a, b]) => [a, b])
    )
  if (frieze) dentilCourse(k, w, frieze - 0.72, red)
}
const gapOf = ({ x, w, low, top: head }: Light): [number, number, number, number] => [
  x - w / 2 - 0.12,
  x + w / 2 + 0.12,
  low,
  head,
]
const sash = (x: number, low: number, head: number, w = 0.95): Light => ({
  x,
  w,
  low,
  top: head,
  head: 'none',
  deep: 0.11,
})

/** Pale green timbers in the top of a gable, with the plaster behind them. */
function timbers(k: Kit, x: number, low: number, half: number, apex: number, z: number) {
  const plaster = flat('#e2dfd4')
  k.tri([x - half, low, z], [x + half, low, z], [x, apex, z], plaster.tint)
  const put = (a: Vec2, b: Vec2, wide = 0.13) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      z + 0.02,
      l,
      wide,
      0.05,
      strut,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
  const high = apex - low
  put([x - half - 0.1, low], [x + half + 0.1, low], 0.17)
  put([x, low], [x, apex - 0.1])
  // Curved braces, in three straight lengths each.
  for (const s of [-1, 1]) {
    const at = (t: number): Vec2 => [
      x + s * half * 0.6 * Math.sin((t * Math.PI) / 2),
      low + high * 0.62 * (1 - Math.cos((t * Math.PI) / 2)) * 0.95 + 0.02,
    ]
    for (let i = 0; i < 4; i++) put(at(i / 4), at((i + 1) / 4), 0.1)
  }
}
/** Painted bay of two storeys with a tiled hip. */
function bay(k: Kit, x: number) {
  const line = splay(x, hotelBays.half, hotelBays.front, hotelBays.out)
  facedBay(k, {
    line,
    tint: cream,
    foot: flat('#ddd3c4'),
    from: 1.02,
    top: 7.05,
    cellar: [-0.1, 0.5],
    frame: '#efece2',
    light: (l) => l - 0.52,
    floors: [
      { low: 1.28, top: 3.5 },
      { low: 4.9, top: 6.8 },
    ],
  })
  sides(k, line, (l) => {
    rim(k, l, 3.86, 3.98, 0.13, cream)
    rim(k, l, 3.76, 3.86, 0.07, cream)
    rim(k, l, 0.98, 1.1, 0.08, cream)
  })
  bayHip(k, line, 7.05, 1.15, tile, cream, 0.42)
  // A row of small iron crockets stands on the lead.
  for (let i = 0; i < 5; i++) k.box(x - 0.6 + i * 0.3, 8.28, 0.12, 0.05, 0.16, 0.03, board)
}

function front(k: Kit) {
  const left = party.right
  // Entrance of No. 76 under a round red arch.
  const [a, b] = [2.5, 8]
  const door: Light = {
    x: 1.3,
    w: 1,
    low: floor,
    top: 3.28,
    rise: 0.5,
    panes: 'open',
    head: 'none',
    deep: 0.22,
  }
  const over = sash(1.4, 4.67, 6.67, 0.92)
  wall(k, [left, 0], [left + a, 0], eaves, look, {
    lights: [door, over],
    more: (w) => {
      strings(k, w, [gapOf(door), [over.x - 0.7, over.x + 0.7, 4.6, 7]])
      const hole: Hole = { x: door.x, w: door.w, sill: door.low, head: door.top, rise: 0.5 }
      arch(k, hole, 0.42, red.tint, 0.03)
      k.box(door.x, 3.6, 0.06, 0.26, 0.62, 0.12, cream)
      sheet(k, 0.8, 1.8, floor, 2.78, -0.22, '#ece8dc')
      archedSash(k, { ...hole, sill: 2.72 }, -0.22, '#ece8dc', 2, false)
      leaves(k, door.x, floor + 0.03, 0.84, 1.76, -0.17, 1, '#efece2', [
        [0.16, 0.7, false],
        [0.82, 1.62, true],
      ])
      steps(k, door.x, 1.5, floor, 0.35, 5, '#b9ae98')
      // White head inside a red frame.
      k.box(over.x, 6.86, 0.025, 1.24, 0.36, 0.08, cream)
      for (const s of [-1, 1]) {
        k.box(over.x + s * 0.7, 6.72, 0.02, 0.13, 0.82, 0.07, red.tint)
        k.box(over.x + s * 0.55, 6.72, 0.026, 0.18, 0.64, 0.08, cream)
      }
      k.box(over.x, 7.11, 0.02, 1.54, 0.14, 0.07, red.tint)
      // Balcony of iron over the door.
      k.box(over.x, 4.42, 0.13, 1.7, 0.13, 0.36, cream)
      k.at(over.x - 0.8, 0, 0.27, 0, () => railing(k, 1.6, 4.48, 4.86, { tint: board, spikes: false }))
      downpipe(k, 0.12, eaves - 0.1, 0, '#3a3c3d')
      downpipe(k, w - 0.1, eaves - 0.2, 0, pipe)
    },
  })
  // Gable with two attic sashes above the first bay.
  const half = (b - a) / 2,
    apex = 12.4
  const pitch = (apex - eaves) / half
  const wide = b - a
  wall(
    k,
    [left + a, 0],
    [left + b, 0],
    [
      [0, eaves],
      [half, apex],
      [wide, eaves],
    ],
    look,
    {
      lights: [sash(half - 0.5, 8.62, 10.05, 0.74), sash(half + 0.5, 8.62, 10.05, 0.74)],
      more: (w) => {
        const foot = 10.32
        strings(k, w, [[half - 1.6, half + 1.6, 0, 7]], 0)
        course(k, w, 7.55, 0.15, red, [[half - 1.7, half + 1.7]])
        k.box(half, 10.17, 0.02, 1.9, 0.2, 0.08, board)
        timbers(k, half, foot, (apex - foot) / pitch - 0.08, apex - 0.1, 0.03)
        // Corbels carry the feet of the boards.
        for (const s of [-1, 1]) k.box(half + s * (half - 0.12), eaves - 0.2, 0.14, 0.2, 0.42, 0.3, board)
        bay(k, half)
        downpipe(k, w - 0.12, eaves - 0.15, 0, pipe)
      },
    }
  )
  wall(k, [left + b, 0], [corner, 0], eaves, look, {
    more: (w) => {
      strings(k, w, [[1, 4.2, 0, 7]])
      bay(k, 2.6)
    },
  })
  // Half-timbered dormer flush with the wall of No. 74.
  const u = left + b + 2.6
  k.at(u, 0, -0.02, 0, () => {
    const h = 1.36
    panel(k, -h, h, eaves - 0.25, 10.15, 0, brick)
    for (const s of [-1, 1]) {
      k.at(s * 0.46 - 0.36, 0, 0.08, 0, () => mullioned(k, 0.72, 8.72, 10, 1, { transom: 0.5 }))
      k.box(s * 1, 9.35, 0.03, 0.14, 1.6, 0.06, board)
    }
    k.box(0, 9.35, 0.03, 0.2, 1.5, 0.06, board)
    k.box(0, 8.62, 0.05, 2.1, 0.12, 0.14, board)
    timbers(k, 0, 10.15, h, 11.65, 0.02)
    for (const s of [-1, 1])
      on(k, s < 0 ? [-h, 2.6] : [h, 0], s < 0 ? [-h, 0] : [h, 2.6], (l) =>
        panel(k, 0, l, eaves - 0.2, 10.15, 0, coat('plain:#75665a'))
      )
  })
  roof(k, {
    u: [u - 1.36, u + 1.36],
    v: [0.02, 3.4],
    along: 'v',
    eaves: 10.15,
    ridge: 11.65,
    ends: ['gable', 'plain'],
    over: 0.32,
    verge: 0.34,
    cover: tile,
    board,
    gutter: false,
  })
}

/** Chimney breast which steps in at brick shoulders on its way up. */
function breast(k: Kit, x: number, half: number, foot: number, high: number, out: number, deepRed: boolean) {
  panel(k, x - half, x + half, foot, high, out, brick)
  for (const s of [-1, 1])
    k.at(x + s * half, 0, s < 0 ? 0 : out, (s * Math.PI) / 2, () => panel(k, 0, out, foot, high, 0, brick))
  for (const [y, h] of bands)
    if (deepRed && y > foot && y < high) k.box(x, y + h / 2, out / 2, half * 2 + 0.02, h, out + 0.02, red.tint)
}

function side(k: Kit) {
  // Wall beside the front corner, with a corbelled stack.
  const window = sash(1.22, 1.28, 3.5, 0.92)
  wall(k, [corner, 0], [corner, near], eaves, look, {
    lights: [window],
    more: (w) => {
      strings(k, w, [gapOf(window), [2, 3.15, 3.9, eaves]])
      k.box(1.22, 3.7, 0.02, 1.3, 0.4, 0.07, cream)
      k.box(1.22, 1.12, 0.05, 1.44, 0.1, 0.16, cream)
      // The breast starts on stepped red corbels above the ground floor.
      const x = 2.6
      for (let i = 0; i < 4; i++)
        k.box(x, 3.55 + i * 0.17, 0.06 + i * 0.04, 0.5 + i * 0.22, 0.18, 0.12 + i * 0.08, red.tint)
      breast(k, x, 0.56, 4.2, eaves + 1.4, 0.32, false)
      for (const y of [4.55, 6.75])
        for (const s of [-1, 1]) k.box(x + s * 0.5, y, 0.17, 0.2, 0.4, 0.34, red.tint)
      // A small boarded gable meets the breast at the eaves.
      const [l, r, peak] = [x - 1.3, x + 1.3, eaves + 1.3]
      k.tri([l, eaves - 0.2, 0.28], [r, eaves - 0.2, 0.28], [x, peak, 0.28], brick.tint)
      k.box(x, eaves - 0.24, 0.16, 2.6, 0.1, 0.3, brick.tint)
      roof(k, {
        u: [l, r],
        v: [-0.3, 1.9],
        along: 'v',
        eaves: eaves - 0.02,
        ridge: peak,
        ends: ['gable', 'plain'],
        over: 0.14,
        verge: 0.12,
        cover: tile,
        board,
        gutter: false,
      })
      downpipe(k, 3.55, eaves - 0.2, 4.7, pipe)
      k.rod(3.55, 4.7, 0.085, 5.1, 4.45, 0.085, 0.038, pipe, 6)
    },
  })
  stack(k, {
    u: [corner - 0.42, corner + 0.32],
    v: [2.08, 3.12],
    foot: 8.8,
    top: 13.2,
    brick,
    red,
    bands: [10.1, 12.1],
    flare: 0.26,
    pots: 2,
    tint: clay,
    high: 0.6,
  })
  // Behind the porch the roof sweeps down over a lower wall.
  const pitch = (ridge - eaves) / (corner - top)
  const low = ridge - pitch * (porch - top)
  const upper = sash(0.72, 4.75, 6.45, 0.72)
  const entry: Light = { x: 0.82, w: 1, low: floor, top: 3.2, panes: 'open', head: 'none', deep: 0.16 }
  wall(
    k,
    [corner, near],
    [porch, near],
    [
      [0, eaves],
      [porch - corner, low],
    ],
    look,
    {
      lights: [upper, entry],
      more: (w) => {
        strings(k, w, [gapOf(upper), gapOf(entry)], 0)
        k.box(upper.x, 6.62, 0.025, 1.08, 0.34, 0.08, cream)
        for (const s of [-1, 1]) k.box(upper.x + s * 0.62, 6.5, 0.02, 0.13, 0.7, 0.07, red.tint)
        sheet(k, entry.x - 0.5, entry.x + 0.5, floor, 3.2, -0.16, '#d8cfa8')
        k.box(entry.x, 2.98, -0.12, 0.86, 0.32, 0.03, 'glass:#39434e')
        leaves(k, entry.x, floor + 0.03, 0.88, 1.8, -0.12, 1, '#d8cfa8', [
          [0.16, 0.8, false],
          [0.92, 1.66, true],
        ])
      },
    }
  )
  const glass: Light = {
    x: 1.42,
    w: 0.86,
    low: 1.4,
    top: 3.65,
    rise: 0.43,
    panes: 'open',
    head: 'none',
    deep: 0.14,
  }
  wall(k, [porch, near], [porch, join], low, look, {
    lights: [glass],
    more: (w) => {
      strings(k, w, [gapOf(glass)], 0)
      const hole: Hole = { x: glass.x, w: glass.w, sill: glass.low, head: glass.top, rise: 0.43 }
      arch(k, hole, 0.3, red.tint, 0.03)
      archedSash(k, hole, -0.14, '#e6e2d6', 1, false)
      // Leaded lights in small squares.
      for (let i = 1; i < 5; i++)
        k.box(glass.x + (i / 5 - 0.5) * 0.76, 2.45, -0.115, 0.014, 2, 0.012, '#767a7c')
      for (let i = 1; i < 10; i++) k.box(glass.x, 1.5 + i * 0.2, -0.114, 0.76, 0.014, 0.012, '#767a7c')
      for (const [dx, dy, t] of [
        [0, 2.5, '#8a5a50'],
        [0, 2.9, '#6f8791'],
        [-0.2, 2.2, '#7d8a63'],
        [0.2, 2.2, '#7d8a63'],
      ] as [number, number, string][])
        k.box(glass.x + dx, dy, -0.118, 0.12, 0.13, 0.012, t)
      downpipe(k, 0.16, low - 0.1, 3.9, pipe)
      downpipe(k, w - 0.14, low - 0.1, 0, pipe)
    },
  })
  // It starts behind the porch, where it closes the end of the lower roof.
  wall(k, [corner, join], [west, join], eaves, look, { more: (w) => strings(k, w) })
  // Broad gable of the rear range around a deep chimney breast.
  const w = rear - join,
    mid = w / 2,
    high = 12.5
  const lower = sash(1.05, 1.35, 3, 0.95)
  wall(
    k,
    [west, join],
    [west, rear],
    [
      [0, eaves],
      [mid, high],
      [w, eaves],
    ],
    look,
    {
      lights: [lower],
      more: () => {
        const { x, half, out } = hotel.breast
        strings(k, w, [gapOf(lower), [x - 0.85, x + 0.85, 0, 13]], 0)
        course(k, w, 7.6, 0.12, red, [[x - 0.7, x + 0.7]])
        course(k, w - 0.8, 9, 0.08, red, [
          [0, 0.62],
          [x - 0.7, x + 0.7],
        ])
        k.box(lower.x, 3.02, 0.04, 1.1, 0.1, 0.1, cream)
        breast(k, x, half, -0.16, 3.35, out, true)
        breast(k, x, 0.68, 3.35, 12.1, 0.38, false)
        for (const s of [-1, 1]) {
          k.box(x + s * 0.8, 3.6, 0.2, 0.26, 0.5, 0.4, red.tint, 0, 0, s * 0.35)
          k.box(x + s * 0.74, 7.35, 0.19, 0.16, 0.5, 0.36, red.tint, 0, 0, s * 0.25)
        }
        downpipe(k, 0.18, eaves - 0.2, 0, pipe)
      },
    }
  )
  stack(k, {
    u: [west - 0.5, west + 0.38],
    v: [join + 2.85 - 0.68, join + 2.85 + 0.68],
    foot: 11.6,
    top: 14.7,
    brick,
    red,
    bands: [12.6, 13.75],
    flare: 0.28,
    pots: 4,
    tint: clay,
    rows: 2,
    high: 0.55,
  })
  timberPorch(k)
}

/** Porch with an arch on each open side, on a turned post. */
function timberPorch(k: Kit) {
  const [u0, u1, v0, v1] = [corner + 0.02, porch + 0.12, 3.35, near]
  const low = 3.42,
    high = 4.42
  const span: Vec2 = [u1 - u0, v1 - v0]
  /** Boarded gable with an arch cut out of it, seen from both sides. */
  const gable = (a: Vec2, b: Vec2) =>
    on(k, a, b, (l) => {
      const mid = l / 2
      const hole = ring({ x: mid, w: l - 0.34, sill: 2.52, head: 3.62, rise: 0.72 })
      const line: Vec2[] = [
        [0, 2.5],
        [0.17, 2.5],
        ...hole.slice(2).reverse(),
        [l - 0.17, 2.5],
        [l, 2.5],
        [l, low],
        [mid, high],
        [0, low],
      ]
      for (const [z, turn] of [
        [0.05, false],
        [-0.03, true],
      ] as [number, boolean][])
        k.at(turn ? l : 0, 0, z, turn ? Math.PI : 0, () => cut(k, line, [], board))
      reveal(k, hole, 0.05, -0.03, dim(board, 0.85))
      for (const [p, q] of [
        [
          [-0.18, low - 0.1],
          [mid, high + 0.03],
        ],
        [
          [mid, high + 0.03],
          [l + 0.18, low - 0.1],
        ],
      ] as [Vec2, Vec2][])
        k.box(
          (p[0] + q[0]) / 2,
          (p[1] + q[1]) / 2,
          0.08,
          Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.05,
          0.17,
          0.07,
          '#efece0',
          0,
          0,
          Math.atan2(q[1] - p[1], q[0] - p[0])
        )
    })
  gable([u0, v0], [u1, v0])
  gable([u1, v0], [u1, v1])
  // Turned post at the open corner and brackets on the walls.
  const post = (u: number, v: number, foot: number) => {
    k.box(u, 2.44, -v, 0.17, 0.16, 0.17, board)
    k.cyl(u, (foot + 2.4) / 2, -v, 0.065, 0.085, 2.4 - foot, board, 10)
    k.cyl(u, 2.1, -v, 0.1, 0.1, 0.06, board, 10)
    k.cyl(u, foot + 0.35, -v, 0.1, 0.1, 0.06, board, 10)
  }
  post(u1 - 0.04, v0 + 0.04, floor)
  for (const [u, v] of [
    [u0 + 0.06, v0 + 0.04],
    [u1 - 0.04, v1 - 0.08],
  ]) {
    k.box(u, 2.4, -v, 0.15, 0.3, 0.15, board)
    k.cyl(u, 1.98, -v, 0.055, 0.09, 0.56, board, 10)
    k.ball(u, 1.66, -v, 0.065, 0.08, 0.065, board)
  }
  // Two short roofs cross over the middle.
  const about = { eaves: low, ridge: high, cover: tile, board, over: 0.14, gutter: false as const, verge: 0.2 }
  roof(k, { ...about, u: [u0, u1], v: [v0, v1], along: 'v', ends: ['gable', 'plain'] })
  roof(k, { ...about, u: [u0, u1], v: [v0, v1], along: 'u', ends: ['plain', 'gable'] })
  k.box((u0 + u1) / 2, floor / 2, -(v0 + v1) / 2, span[0] + 0.2, floor + 0.1, span[1] + 0.1, '#9b9284')
}

function garden(k: Kit) {
  // Rear wall of the west range and its two gables.
  const w = west - 52.8
  const x = (u: number) => west - u
  const gable = 55.1,
    half = 2.3,
    high = 12.6,
    foot = 9.3
  const round = (u: number, low: number, head: number, wide = 0.86): Light => ({
    x: x(u),
    w: wide,
    low,
    top: head,
    rise: 0.2,
    head: 'brick',
    deep: 0.11,
  })
  const lights: Light[] = [
    round(54.62, 5, 6.95),
    round(55.62, 5, 6.95),
    round(54.3, 1.75, 3.75),
    { ...round(gable, 8.55, 10.15, 0.95), rise: 0.12 },
    { x: x(54.2), w: 1, low: -0.05, top: 0.85, panes: [1, 1], head: 'none' },
  ]
  wall(
    k,
    [west, rear],
    [52.8, rear],
    [
      [0, eaves],
      [x(gable + half) - 0.01, eaves],
      [x(gable + half), foot],
      [x(gable), high],
      [w - 0.01, foot],
      [w, foot - 0.02],
    ],
    look,
    {
      lights,
      more: () => {
        strings(k, w, [...lights.map(gapOf), [1.2, 4.4, 0, eaves], [x(57.6), x(55), 0, 3.7]], 0)
        dentilCourse(k, 1.4, eaves - 0.72, red)
        course(k, w, 9.45, 0.12, red, [
          [0, x(gable + half)],
          [x(gable) - 0.7, x(gable) + 0.7],
        ])
        gardenBay(k, x(hotel.gardenBay.at))
        downpipe(k, x(57.55), eaves - 0.1, 3.8, pipe)
        downpipe(k, x(56.75), 11, 0, pipe)
      },
    }
  )
  // Flat-roofed brick room beside the garden bay.
  const plain: Look = { ...look, stone: cream }
  const {
    u: [r0, r1],
    v: end,
  } = hotel.room
  wall(k, [r1, rear], [r1, end], 3.62, plain)
  wall(k, [r1, end], [r0, end], 3.62, plain, {
    lights: [{ x: 1.35, w: 1.12, low: 2.25, top: 3.3, panes: 'open', head: 'brick' }],
    more: (l) => {
      k.at(0.79, 0, -0.04, 0, () => mullioned(k, 1.12, 2.25, 3.3, 2, { transom: 0.62 }))
      k.box(l / 2, 0.85, 0.02, l, 0.14, 0.08, cream)
      k.box(l / 2, 3.66, 0, l + 0.12, 0.13, 0.16, '#77736a')
      downpipe(k, l - 0.1, 3.6, 0, pipe)
    },
  })
  wall(k, [r0, end], [r0, rear], 3.62, plain)
  k.box(56.3, 3.66, -(rear + 0.7), 2.6, 0.1, 1.5, '#6d6c69')
  // East side of that range, then the small gable beside the fire escape.
  const {
    u: [g0, g1],
    v: gabled,
  } = hotel.gable
  wall(k, [g1, rear], [g1, yard], eaves, look, { more: (l) => strings(k, l) })
  const small: Light[] = [
    { x: 1.3, w: 0.8, low: 8.35, top: 9.35, rise: 0.08, head: 'brick' },
    { x: 1.3, w: 0.95, low: 4.95, top: 6.85, rise: 0.16, head: 'brick' },
    { x: 1.2, w: 1.7, low: 1.6, top: 3.5, panes: 'open', head: 'none' },
  ]
  wall(
    k,
    [g1, gabled],
    [g0, gabled],
    [
      [0, 8.6],
      [1.3, 10.35],
      [2.6, 8.6],
    ],
    look,
    {
      lights: small,
      more: (l) => {
        strings(k, l, small.map(gapOf), 0)
        k.at(0.35, 0, 0.1, 0, () => mullioned(k, 1.7, 1.6, 3.5, 3, { transom: 0.7 }))
        k.box(1.2, 1.5, 0.1, 1.9, 0.14, 0.3, cream)
        k.box(1.2, 3.6, 0.1, 1.9, 0.16, 0.3, tile.tint)
      },
    }
  )
  wall(k, [g0, gabled], [g0, yard], 8.6, look, { more: (l) => strings(k, l, [], 0) })
  roof(k, {
    u: [g0, g1],
    v: [7, gabled],
    along: 'v',
    eaves: 8.6,
    ridge: 10.35,
    ends: ['plain', 'gable'],
    over: [0.24, 0],
    cover: tile,
    board,
    gutter: pipe,
  })
  // Back of No. 76 with the scullery in front of it.
  const long = 50.2 - party.right
  const attic: Light = { x: 1.15, w: 0.72, low: 7, top: 7.75, panes: 'open', head: 'none' }
  wall(k, [50.2, yard], [party.right, yard], eaves, look, {
    lights: [attic],
    more: () => {
      strings(k, long, [[1.9, 4.7, 0, 6.2]], 0)
      dentilCourse(k, long, eaves - 0.52, red, [[0.7, 1.6]])
      k.at(0.79, 0, -0.03, 0, () => mullioned(k, 0.72, 7, 7.75, 2, { transom: 0 }))
      downpipe(k, 0.3, eaves - 0.1, 0, pipe)
    },
  })
  const {
    u: [s, t],
    v: far,
  } = hotel.scullery
  wall(
    k,
    [t, yard],
    [t, far],
    [
      [0, 6.35],
      [2.1, 5.3],
    ],
    look,
    { more: (l) => strings(k, l, [], 0) }
  )
  const inner: Light[] = [
    { x: 1.15, w: 0.55, low: 3.9, top: 5.05, panes: [1, 1], head: 'none' },
    { x: 0.95, w: 1, low: 0.1, top: 2.75, panes: 'open', head: 'brick', deep: 0.14 },
  ]
  wall(k, [t, far], [s, far], 5.3, look, {
    lights: inner,
    more: (l) => {
      strings(k, l, inner.map(gapOf), 0)
      sheet(k, 0.45, 1.45, 0.1, 2.75, -0.14, '#e9e7e0')
      k.box(0.95, 2.5, -0.1, 0.8, 0.3, 0.03, 'glass:#3a4650')
      leaves(k, 0.95, 0.12, 0.86, 2.05, -0.1, 1, '#e4e6e6', [
        [0.2, 0.9, false],
        [1.05, 1.85, false],
      ])
    },
  })
  wall(
    k,
    [s, far],
    [s, yard],
    [
      [0, 5.3],
      [2.1, 6.35],
    ],
    look
  )
  slope(
    k,
    [
      [s - 0.15, 5.18, -12.95],
      [t + 0.15, 5.18, -12.95],
      [t + 0.15, 6.4, -yard],
      [s - 0.15, 6.4, -yard],
    ],
    tile
  )
  k.box((s + t) / 2, 5.17, -13, t - s + 0.3, 0.1, 0.1, pipe)
  fireEscape(k)
}
/** White timber bay of two storeys on the garden side, under a gabled dormer. */
function gardenBay(k: Kit, x: number) {
  const { half, front, out } = hotel.gardenBay
  const line = splay(x, half, front, out)
  sides(k, line, (l, i) => {
    const lights = i === 1 ? 2 : 1
    panel(k, 0, l, -0.16, 0.95, 0, brick)
    rim(k, l, 0.95, 1.1, 0.08, cream)
    k.box(l / 2, 0.45, 0.02, l * 0.62, 0.82, 0.05, '#e9e5da')
    k.box(l / 2, 0.44, 0.035, l * 0.62 - 0.12, 0.68, 0.05, 'glass:#2d353c')
    panel(k, 0, l, 1.1, 1.75, 0, flat('#ece8de'))
    for (let j = 0; j < lights; j++)
      k.box(((j + 0.5) * l) / lights, 1.42, 0.012, l / lights - 0.24, 0.42, 0.03, '#dcd7ca')
    mullioned(k, l, 1.72, 4.05, lights, { transom: 0.68, frame: '#ece8de', small: i === 1 ? 1 : 2 })
    panel(k, 0, l, 4.05, 4.3, 0, flat('#3c3834'))
    panel(k, 0, l, 4.7, 5.2, -0.02, flat('#ece8de'))
    mullioned(k, l, 5.2, 7, i === 1 ? 3 : 1, { transom: 0, frame: '#ece8de' })
    panel(k, 0, l, 7, 7.2, 0, flat('#ece8de'))
  })
  bayHip(k, line, 4.25, 0.55, tile, '#3c3834', 0.95)
  bayHip(k, line, 7.2, 0.75, tile, '#ece8de', 0.5)
}
/** Two iron landings and a spiral stair. */
function fireEscape(k: Kit) {
  const grey = '#6f7577'
  const { u: cu, v: cv, r } = hotel.spiral
  const landing = (u0: number, u1: number, v0: number, v1: number, y: number) => {
    k.box((u0 + u1) / 2, y, -(v0 + v1) / 2, u1 - u0, 0.06, v1 - v0, dim(grey, 0.75))
    on(k, [u1, v1], [u0, v1], (l) => railing(k, l, y, y + 1.1, { tint: grey, spikes: false, every: 0.12 }))
    on(k, [u1, v0], [u1, v1], (l) => railing(k, l, y, y + 1.1, { tint: grey, spikes: false, every: 0.12 }))
  }
  landing(52.2, 56.5, rear + 0.02, rear + 0.95, 4.75)
  landing(52.2, 56.5, rear + 0.02, rear + 0.95, 8.35)
  landing(51.3, 52.2, 12.55, rear + 0.4, 4.75)
  landing(51.3, 52.2, 12.55, rear + 0.4, 8.35)
  k.cyl(cu, 4.75, -cv, 0.055, 0.055, 9.5, grey, 10)
  const count = 34
  for (let i = 0; i < count; i++) {
    const y = ((i + 1) * 8.35) / count,
      turn = i * 0.5
    const [c, s] = [Math.cos(turn), Math.sin(turn)]
    k.box(cu + (c * r) / 2, y, -cv - (s * r) / 2, r, 0.035, 0.3, dim(grey, 0.85), 0, turn)
    k.rod(cu + c * r, y, -cv - s * r, cu + c * r, y + 0.95, -cv - s * r, 0.012, grey, 5)
    const [d, e] = [Math.cos(turn + 0.5), Math.sin(turn + 0.5)]
    k.rod(cu + c * r, y + 0.95, -cv - s * r, cu + d * r, y + 0.95 + 8.35 / count, -cv - e * r, 0.02, grey, 5)
  }
}

function roofs(k: Kit) {
  const about = { cover: tile, board, gutter: pipe }
  const left = party.right
  // Main ridge towards the street, hipped above the corner. Its west side sweeps down beside the porch.
  const pitch = (ridge - eaves) / (corner - top)
  const y = (u: number) => ridge - pitch * (u - top)
  const over = 0.28
  const hip = 2.7
  roof(k, {
    ...about,
    u: [top - (corner - top), corner],
    v: [0, near],
    along: 'v',
    eaves,
    ridge,
    ends: ['hip', 'plain'],
    hip,
    over: [0, over],
  })
  const back = 11
  const sweep: Point[] = [
    [top, ridge, -near],
    [porch + over, y(porch + over), -near + 0.24],
    [porch + over, y(porch + over), -back],
    [top, ridge, -back],
  ]
  slope(k, [sweep[0], [corner + 0.05, y(corner + 0.05), -near], sweep[1], sweep[2], sweep[3]], tile)
  slope(
    k,
    [
      [top, ridge, -near],
      [top, ridge, -back],
      [53, ridge - pitch * (top - 53), -back],
      [53, ridge - pitch * (top - 53), -near],
    ],
    tile
  )
  k.box(porch + over + 0.04, y(porch + over) - 0.02, -(near + join) / 2, 0.11, 0.1, join - near, pipe)
  // White verge where the lower roof starts.
  on(k, [corner + 0.3, near - 0.2], [porch + over, near - 0.2], (l) => {
    const [a, b] = [y(corner + 0.3), y(porch + over)]
    k.box(l / 2, (a + b) / 2 - 0.12, 0, Math.hypot(l, a - b), 0.24, 0.05, board, 0, 0, Math.atan2(b - a, l))
    k.box(
      l / 2,
      (a + b) / 2 - 0.08,
      -0.13,
      Math.hypot(l, a - b),
      0.03,
      0.26,
      dim(board, 0.7),
      0,
      0,
      Math.atan2(b - a, l)
    )
  })
  // First gable, the roof beside No. 78, and the range across the back.
  roof(k, {
    ...about,
    u: [left + 2.5, left + 8],
    v: [0, yard],
    along: 'v',
    eaves,
    ridge: 12.4,
    ends: ['gable', 'hip'],
    hip: 4.3,
    verge: 0.42,
    over: [0.3, 0.02],
  })
  roof(k, {
    ...about,
    u: [left, left + 5.2],
    v: [0, yard],
    along: 'u',
    eaves,
    ridge: 11.95,
    at: 5.3,
    ends: ['plain', 'plain'],
    over: [0, 0.26],
    gutter: false,
  })
  // Its front gutter stops at the foot of the gable.
  const lip = eaves - (0.26 * (11.95 - eaves)) / 5.3
  slope(
    k,
    [
      [left, lip, 0.26],
      [left + 2.3, lip, 0.26],
      [left + 2.3, eaves, 0],
      [left, eaves, 0],
    ],
    tile
  )
  k.box(left + 1.15, lip - 0.02, 0.15, 2.3, 0.02, 0.26, dim(board, 0.62))
  k.box(left + 1.15, lip - 0.03, 0.305, 2.3, 0.12, 0.11, pipe)
  k.box(left + 2.6, lip - 0.03, -yard - 0.305, 5.2, 0.12, 0.11, pipe)
  roof(k, {
    ...about,
    u: [52.8, west],
    v: [join, rear],
    along: 'u',
    eaves,
    ridge: 12.5,
    ends: ['plain', 'gable'],
    verge: 0.42,
    over: 0.28,
  })
  // East end of that range, above the small gable.
  wall(
    k,
    [52.8, rear],
    [52.8, join],
    [
      [0, eaves],
      [3.15, 12.5],
      [6.3, eaves],
    ],
    look,
    { base: 8 }
  )
  roof(k, {
    ...about,
    u: [55.1 - 2.3, 55.1 + 2.3],
    v: [11.1, rear],
    along: 'v',
    eaves: 9.3,
    ridge: 12.6,
    ends: ['plain', 'gable'],
    verge: 0.4,
    over: 0.3,
    gutter: false,
  })
  // Garden dormer over the timber bay.
  dormer(k, {
    turn: 2,
    u: 58.7,
    v: rear - 0.05,
    w: 2.5,
    foot: eaves - 0.9,
    eaves: 9.95,
    apex: 11.3,
    back: rear + 2.2,
    low: 8.35,
    top: 9.7,
    face: brick,
    cover: tile,
    cheek: coat('plain:#75665a'),
    board,
    over: 0.32,
  })
  // Small hipped dormers with two square lights, one to the street and one to the side.
  const eyebrow = (u: number, v: number, turn: number, foot: number) =>
    k.at(u, 0, -v, turn, () => {
      panel(k, -0.72, 0.72, foot, foot + 0.72, 0, flat(board))
      k.at(-0.6, 0, 0.08, 0, () =>
        mullioned(k, 1.2, foot + 0.16, foot + 0.66, 2, { transom: 0, frame: '#f0ede2' })
      )
      for (const s of [-1, 1])
        k.at(s * 0.72, 0, s < 0 ? -1.2 : 0, (s * Math.PI) / 2, () =>
          panel(k, 0, 1.2, foot, foot + 0.72, 0, coat('plain:#75665a'))
        )
      roof(k, {
        u: [-0.72, 0.72],
        v: [0, 2],
        along: 'v',
        eaves: foot + 0.72,
        ridge: foot + 1.6,
        ends: ['hip', 'plain'],
        hip: 0.8,
        over: 0.26,
        cover: tile,
        board,
        gutter: false,
      })
    })
  eyebrow(left + 1.3, 1.1, 0, eaves + 0.72)
  eyebrow(58.3, 6.5, Math.PI / 2, y(58.3) - 0.05)
  // Lead in the valleys behind the first gable and beside the rear range.
  const p = 4 / 2.75
  const meet = (h: number, s: number): Point => [
    left + 5.25 + (s * (12.4 - h)) / p,
    h,
    -(5.3 * (h - eaves)) / (11.95 - eaves),
  ]
  valley(k, meet(eaves, -1), meet(11.9, -1), [-1, 0], [0, -1])
  // Tall stack of eight pots in the valley between the two roofs.
  stack(k, {
    u: [53, 53.95],
    v: [3.7, 6.3],
    foot: 8.2,
    top: 14.7,
    brick,
    red,
    bands: [12.2, 13.4],
    flare: 0.3,
    pots: 8,
    tint: clay,
    rows: 1,
    high: 0.6,
  })
  ribs(k)
}
/** Upright red bricks on the shafts of the three stacks. */
function ribs(k: Kit) {
  const rib = (a: Vec2, b: Vec2, count: number, low: number, high: number) =>
    on(k, a, b, (l) => {
      for (let i = 0; i < count; i++)
        k.box(((i + 0.5) * l) / count, (low + high) / 2, 0.02, 0.1, high - low, 0.06, red.tint)
    })
  const shaft = ([u0, u1]: Vec2, [v0, v1]: Vec2, m: number, n: number, low: number, high: number) => {
    rib([u0, v0], [u1, v0], m, low, high)
    rib([u1, v0], [u1, v1], n, low, high)
    rib([u1, v1], [u0, v1], m, low, high)
    rib([u0, v1], [u0, v0], n, low, high)
  }
  shaft([53, 53.95], [3.7, 6.3], 2, 6, 12.3, 13.95)
  shaft([corner - 0.42, corner + 0.32], [2.08, 3.12], 2, 3, 10.2, 12.45)
  shaft([west - 0.5, west + 0.38], [join + 2.17, join + 3.53], 2, 3, 12.7, 13.95)
}

/** Name board on two posts behind the corner of the front wall, seen in October 2026. */
function nameBoard(k: Kit) {
  k.at(hotel.board.u, 0, -hotel.board.v, 0, () => {
    for (const s of [-1, 1]) k.box(s * 1.02, 0.7, -0.03, 0.09, 1.6, 0.07, '#efede6')
    k.box(0, 1.5, 0, 2.3, 0.42, 0.06, '#f1efe6')
    for (const turn of [0, Math.PI])
      k.at(0, 0, 0, turn, () =>
        k.sign(0, 1.5, 0.034, 2.24, 0.38, 'ASHLEY HOTEL', '#f4f1e6', '#7d2f2a', 0, {
          font: 'Georgia, serif',
          weight: 600,
          height: 0.6,
          border: false,
          tracking: 0.06,
          pixelsPerMetre: 420,
        })
      )
  })
}
export function ashleyHotel(k: Kit) {
  front(k)
  side(k)
  garden(k)
  roofs(k)
  if (k.scope === 'district') nameBoard(k)
}
