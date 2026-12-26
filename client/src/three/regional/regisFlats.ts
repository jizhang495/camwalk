import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { black, block, coat, dim, on, panel, rooflight, sheet, type Look, type Point } from './defrevilleParts'
import { glassRail, graphite, metalWall, seamed, zinc, type Pane } from './modernParts'
import { mullioned } from './defrevilleParts'
import { downpipe, rake } from './tenisonMasonry'

// 47 Hamilton Road, the block of fourteen flats behind St Regis, built for Clare
// College in 2020 by Freeland Rees Roberts: mottled grey brick, four gables whose
// peaks end in tall slabs with metal caps, balconies set back in the wall and a
// zinc roof with standing seams.
// https://find-an-architect.architecture.com/freeland-rees-roberts-architects/cambridge/clare-college-cambridge-st-regis
// https://brick.org.uk/brick-bulletin/beautiful-replacement-for-tired-old-building
// https://www.geograph.org.uk/photo/8438862 (19 October 2026)
// The survey of 2022 has the older building here, so all heights are read from the
// photographs, with storeys of 2.95 m. The back is an estimate after the front.
const brick = coat('gault:#aca193'),
  dark = coat('gault:#7f7468')
const look: Look = { brick, red: dark, stone: '#8f8a80', frame: graphite }
const storey = 2.95,
  eaves = 9.2,
  peak = 11.9,
  top = 12.75
const west = -7.92,
  east = 18.76,
  rear = 12.44,
  crown = 6.9
/** Front planes: outer halves, inner halves, middle gables and the recess with the entrance. */
const levels = (x: number, w: number, low: number, high: number, about: Partial<Pane> = {}): Pane[] =>
  [0, 1, 2].map((i) => ({
    x,
    w,
    low: i * storey + (i ? low : Math.max(low - 0.02, 0.05)),
    top: i * storey + high,
    ...about,
  }))

type Gable = {
  /** Ends, and the near and far edge of the slab under the peak. */
  from: number
  to: number
  slab: Vec2
  /** Depth of the wall left and right of the peak. */
  left: number
  right: number
  leftPanes: Pane[]
  rightPanes: Pane[]
}
/** Brick courses stepping out below the metal edge of a gable. */
function verge(k: Kit, a: Vec2, b: Vec2) {
  rake(k, a, b, 0.03, 0.16, 0.06, dark.tint, -0.11, 0.02)
  rake(k, a, b, 0.05, 0.07, 0.1, dark.tint, -0.02, 0.02)
  rake(k, a, b, 0.05, 0.08, 0.2, graphite, 0.05, 0.05)
}
function gable(k: Kit, g: Gable) {
  const { from, to, slab, left, right } = g
  const front = Math.min(left, right)
  const middle = (slab[0] + slab[1]) / 2
  const rise = (at: number) => {
    const half = at < middle ? middle - from : to - middle
    return peak - ((peak - eaves) * Math.abs(at - middle)) / half
  }
  // Left of the slab, the slab and right of it.
  const parts: [number, number, number, Pane[]][] = [
    [from, slab[0], left, g.leftPanes],
    [slab[1], to, right, g.rightPanes],
  ]
  for (const [a, b, v, panes] of parts)
    metalWall(
      k,
      [a, v],
      [b, v],
      [
        [0, rise(a)],
        [b - a, rise(b)],
      ],
      look,
      panes.map((p) => ({ ...p, x: p.x - a })),
      { more: (w) => verge(k, [0, rise(a)], [w, rise(b)]) }
    )
  on(k, [slab[0], front], [slab[1], front], (w) => {
    panel(k, 0, w, -0.16, top - 0.02, 0, brick)
    // A finer joint marks the cap.
    k.box(w / 2, top - 0.34, 0.012, w, 0.02, 0.03, dim('#8d857b', 0.9))
  })
  if (left > front + 0.02)
    on(k, [slab[0], left], [slab[0], front], (w) => panel(k, 0, w, -0.16, top - 0.4, 0, brick))
  if (right > front + 0.02)
    on(k, [slab[1], front], [slab[1], right], (w) => panel(k, 0, w, -0.16, top - 0.4, 0, brick))
  block(k, slab, [front + 0.01, front + 1.7], [eaves, top - 0.02], brick)
  k.box(middle, top + 0.1, -(front + 0.85), slab[1] - slab[0] + 0.16, 0.3, 1.86, graphite)
  k.box(middle, top + 0.27, -(front + 0.85), slab[1] - slab[0] + 0.22, 0.05, 1.92, dim(graphite, 1.25))
  // Zinc on both sides of a ridge which runs back into the main roof.
  const back = crown + 0.2
  const ridge = (v: number): Point => [middle, peak, -v]
  seamed(k, [[from, eaves, -(left - 0.02)], [from, eaves, -back], ridge(back), ridge(left - 0.02)], zinc, 0.55)
  seamed(k, [[to, eaves, -(right - 0.02)], [to, eaves, -back], ridge(back), ridge(right - 0.02)], zinc, 0.55)
}

const gables: Gable[] = [
  {
    from: west,
    to: -2.2,
    slab: [-5.55, -4.4],
    left: 1.28,
    right: 0.82,
    leftPanes: levels(-6.75, 1.05, 0.62, 2.08),
    rightPanes: levels(-3.45, 1.9, 0.02, 2.36, { balcony: true }),
  },
  {
    from: -2.2,
    to: 4.6,
    slab: [0.55, 1.75],
    left: 0.42,
    right: 0,
    leftPanes: levels(-0.75, 1.05, 0.62, 2.08),
    rightPanes: levels(2.8, 1.85, 0.02, 2.36, { balcony: true }),
  },
  {
    from: 7.9,
    to: 13.3,
    slab: [10.2, 11.35],
    left: 0.2,
    right: 0.2,
    leftPanes: levels(9.1, 1.35, 0.62, 2.08, { lights: 2 }),
    rightPanes: levels(12.1, 0.7, 0.62, 2.08),
  },
  {
    from: 13.3,
    to: east,
    slab: [15.85, 16.95],
    left: 0.2,
    right: 0.95,
    leftPanes: levels(14.6, 1.8, 0.02, 2.36, { balcony: true }),
    rightPanes: [],
  },
]

/** Recess between the gables: the entrance below two broad balconies. */
function entrance(k: Kit) {
  const [a, b, v] = [4.6, 7.9, 2.1]
  const w = b - a
  on(k, [a, 0], [a, v], (l) => panel(k, 0, l, -0.16, eaves, 0, brick))
  on(k, [b, v], [b, 0.2], (l) => panel(k, 0, l, -0.16, eaves, 0, brick))
  const doors: Pane[] = [1, 2].map((i) => ({
    x: w / 2 - 0.25,
    w: 2.3,
    low: i * storey + 0.04,
    top: i * storey + 2.3,
    lights: 3,
  }))
  metalWall(k, [a, v], [b, v], eaves, look, [{ x: 1.25, w: 1.75, low: 0.03, top: 2.4, lights: 2 }, ...doors], {
    more: () => {
      // Steel handle of the entrance.
      k.box(1.42, 1.1, 0.06, 0.03, 0.5, 0.04, '#b9bcbd')
      k.box(2.55, 1.45, 0.03, 0.16, 0.34, 0.05, '#c3c6c7')
    },
  })
  for (const i of [1, 2]) {
    const y = i * storey
    k.box((a + b) / 2, y - 0.02, -v / 2 + 0.2, w - 0.02, 0.1, v + 0.5, '#8d8b86')
    k.box((a + b) / 2, y - 0.1, -v / 2 + 0.2, w - 0.02, 0.06, v + 0.45, '#cfc9b9')
    k.at(0, 0, 0.42, 0, () => {
      metalBand(k, a + 0.02, b - 0.02, y - 0.38, y + 0.04)
      glassRail(k, a + 0.04, b - 0.04, y + 0.1, 0.02)
    })
  }
  // Zinc fascia over the upper balcony.
  k.at(0, 0, 0.2, 0, () => metalBand(k, a + 0.02, b - 0.02, eaves - 0.5, eaves - 0.02))
  k.box((a + b) / 2, eaves - 0.48, -v / 2, w, 0.06, v + 0.3, '#cfc9b9')
  seamed(
    k,
    [
      [a - 0.05, eaves, 0.26],
      [b + 0.05, eaves, 0.26],
      [b + 0.05, 11.7, -crown],
      [a - 0.05, 11.7, -crown],
    ],
    zinc,
    0.55
  )
  // It rises above the slopes beside it, so its ends are closed.
  for (const [u, s] of [
    [a - 0.05, -1],
    [b + 0.05, 1],
  ]) {
    const [p, q, r]: Point[] = [
      [u, eaves, 0.26],
      [u, eaves, -crown],
      [u, 11.7, -crown],
    ]
    k.tri(p, s < 0 ? r : q, s < 0 ? q : r, zinc.tint)
  }
}
function metalBand(k: Kit, x0: number, x1: number, low: number, high: number) {
  sheet(k, x0, x1, low, high, 0, zinc.tint)
  const n = Math.round((x1 - x0) / 0.42)
  for (let i = 0; i <= n; i++)
    k.box(x0 + ((x1 - x0) * i) / n, (low + high) / 2, 0.012, 0.025, high - low, 0.03, dim(zinc.tint, 1.25))
}

function flanks(k: Kit) {
  // The west side has one gable of its own, as seen from the road in 2026.
  const long = rear - 1.28
  const slab: Vec2 = [6.2, 7.4]
  const at = (v: number) => rear - v
  const mid = (slab[0] + slab[1]) / 2
  const small = (x: number, w = 0.7): Pane[] => levels(x, w, 0.95, 2.08)
  metalWall(
    k,
    [west, rear],
    [west, 1.28],
    [
      [0, eaves],
      [at(mid + 2.9), eaves],
      [at(mid), peak],
      [at(mid - 2.9), eaves],
      [long, eaves],
    ],
    look,
    [...small(at(3.6)), ...small(at(9.9), 1.05)],
    {
      more: () => {
        verge(k, [at(mid + 2.9), eaves], [at(slab[1]), peak - 0.55])
        verge(k, [at(slab[0]), peak - 0.55], [at(mid - 2.9), eaves])
        panel(k, at(slab[1]), at(slab[0]), -0.16, top, 0.14, brick)
        for (const x of slab)
          k.at(at(x), 0, x === slab[0] ? 0.14 : 0, x === slab[0] ? Math.PI / 2 : -Math.PI / 2, () =>
            panel(k, 0, 0.14, -0.16, top, 0, brick)
          )
        // Bulkhead lamps beside the path.
        for (const v of [2.4, 5.2]) k.cyl(at(v), 2.35, 0.06, 0.1, 0.1, 0.12, black, 10)
      },
    }
  )
  block(k, [west - 0.1, west + 1.6], slab, [eaves, top], brick)
  k.box(west + 0.75, top + 0.12, -mid, 1.86, 0.3, slab[1] - slab[0] + 0.16, graphite)
  for (const s of [-1, 1])
    seamed(
      k,
      [
        [west - 0.02, eaves, -(mid + s * 2.9)],
        [west + 5, eaves, -(mid + s * 2.9)],
        [west + 5, peak, -mid],
        [west - 0.02, peak, -mid],
      ],
      zinc,
      0.55
    )
  metalWall(
    k,
    [east, 0.95],
    [east, rear],
    [
      [0, eaves],
      [crown - 0.95, peak - 0.1],
      [rear - 0.95, eaves],
    ],
    look,
    [...small(3), ...small(7.6, 1.05)],
    {
      more: (w) => {
        verge(k, [0, eaves], [crown - 0.95, peak - 0.1])
        verge(k, [crown - 0.95, peak - 0.1], [w, eaves])
      },
    }
  )
}

function back(k: Kit) {
  const w = east - west
  const row = [2.2, 5.6, 9, 13.4, 17.8, 21, 24.4]
  metalWall(
    k,
    [east, rear],
    [west, rear],
    eaves,
    look,
    row.flatMap((x, i) =>
      levels(
        x,
        i % 3 === 1 ? 1.9 : 1.1,
        i % 3 === 1 ? 0.02 : 0.62,
        i % 3 === 1 ? 2.36 : 2.08,
        i % 3 === 1 ? { balcony: true } : {}
      )
    ),
    {
      more: () => {
        k.box(w / 2, eaves - 0.02, 0.06, w, 0.14, 0.14, graphite)
        for (const x of [0.2, 11.2, 15.6, w - 0.2]) downpipe(k, x, eaves - 0.1, 0)
      },
    }
  )
}
/** Main roof along the block, with the glazed room between the first two gables. */
function mainRoof(k: Kit) {
  const y = peak - 0.1
  // The west end is hipped behind the small gable and reaches the ridge of the first front gable.
  const hip = (gables[0].slab[0] + gables[0].slab[1]) / 2
  seamed(
    k,
    [
      [west + 0.6, eaves, -1],
      [east, eaves, -1],
      [east, y, -crown],
      [hip, y, -crown],
    ],
    zinc,
    0.55
  )
  seamed(
    k,
    [
      [west, eaves, -crown],
      [west, eaves, -rear - 0.15],
      [hip, y, -crown],
      [hip, y, -crown],
    ],
    zinc,
    0.55
  )
  seamed(
    k,
    [
      [west, eaves, -rear - 0.15],
      [east, eaves, -rear - 0.15],
      [east, y, -crown],
      [hip, y, -crown],
    ],
    zinc,
    0.55
  )
  k.box((hip + east) / 2, y + 0.03, -crown, east - hip, 0.07, 0.24, dim(graphite, 1.2))
  // Attic terrace with sliding glass and a rail in the first valley.
  const [a, b, v] = [-4.2, -0.6, 4.6]
  k.at(a, 0, -v, 0, () => {
    const w = b - a
    mullioned(k, w, eaves + 0.25, 11.25, 4, { transom: 0, frame: graphite })
    k.box(w / 2, 11.35, -0.1, w + 0.5, 0.24, 1, graphite)
  })
  k.box((a + b) / 2, 11.44, -(v + 1.4), b - a + 0.5, 0.1, 3, zinc.tint)
  for (const [u, s] of [
    [a, -1],
    [b, 1],
  ])
    k.at(u, 0, -(s < 0 ? v + 2.4 : v), (s * Math.PI) / 2, () => sheet(k, 0, 2.4, eaves, 11.45, 0, zinc.tint))
  k.at(0, 0, -2.6, 0, () => glassRail(k, a + 0.9, b - 0.8, eaves + 0.35, 0))
  for (const u of [-1, 3, 8.6, 14])
    rooflight(k, u, eaves + (y - eaves) * 0.55 + 0.02, crown + (rear - crown) * 0.45, Math.PI, 0.45, 0.8, 1.1)
}

export function regisFlats(k: Kit) {
  for (const g of gables) gable(k, g)
  // The second gable stands a little in front of the first.
  on(k, [-2.2, 0.82], [-2.2, 0.42], (l) => panel(k, 0, l, -0.16, eaves, 0, brick))
  entrance(k)
  flanks(k)
  back(k)
  mainRoof(k)
  // Rainwater pipes in the valleys and at both corners.
  for (const [u, v] of [
    [west + 0.16, 1.28],
    [-2.36, 0.82],
    [4.44, 0],
    [8.06, 0.2],
    [13.3, 0.2],
    [east - 0.16, 0.95],
  ]) {
    on(k, [u, v], [u + 1, v], () => {
      downpipe(k, 0, eaves - 0.25, 0, '#2c2f32', 0.08)
      k.box(0, eaves - 0.16, 0.1, 0.22, 0.24, 0.2, '#2c2f32')
      k.box(0, eaves + 0.03, 0.08, 0.5, 0.1, 0.24, graphite)
    })
  }
}
