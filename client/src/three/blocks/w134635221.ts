import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, side, type Item } from '../regional/catharineParts'
import { eavesBoard, lights, onFront, type Site } from '../regional/gwydirParts'
import { coat, dim, sheet } from '../regional/homeFinish'
import { at, hang, P, saddle, slates, vergeLine } from '../regional/rossParts'
import { crestTiles } from '../regional/schoolCourtParts'
import { rangeId, school as plan, schoolId } from '../regional/youngCampusPlan'
import type { BuildingDetail } from './types'

// The former Ragged School on Young Street, built about 1854 and restored for the university in
// 2014, now its Music Therapy Centre. Pale gault brick, steep slates with a dentil course under
// the verges, a range behind and three gabled wings towards the street.
//
// The west side follows the pictures of the architects, Richard Murphy Architects, shown in
// April 2016, https://e-architect.com/cambridge/anglia-ruskin-university-building-cambridge
// The date is from https://capturingcambridge.org/petersfield/new-street/the-ragged-school/
// Roofs and wings are measured in the height survey of the Environment Agency of 2019. The windows
// in the gables to the street and all openings to the north and east are estimates.
const brick = coat('gault:#c4b48c'),
  slate = coat('slate:#474d59')
const bands: [number, typeof brick][] = [[99, brick]]
const dark = '#26292c',
  stone = '#cfc3a6'
const eaves = 4.4,
  top = { range: 7.15, west: 6.7, middle: 6.55, east: 6.5 },
  low = 3.9

/** Dark steel window with small panes. */
const steel = (mid: number, w: number, from: number, to: number, parts = 3, arch?: number): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low: from,
  top: to,
  deep: 0.14,
  arch,
  paint: (k, o) => {
    lights(k, o, { frame: dark, parts, bars: Math.max(2, Math.round((to - from) / 0.42)) })
    k.box(o.x, o.low - 0.05, 0.01, o.w + 0.16, 0.09, 0.2, stone)
  },
})
/** Panel of glass bricks. */
const glassBricks = (mid: number, w: number, from: number, to: number): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low: from,
  top: to,
  deep: 0.06,
  paint: (k, o) => {
    const [l, r, z] = [o.x - o.w / 2, o.x + o.w / 2, -0.05]
    sheet(k, l, r, from, to, z, '#e4e6df')
    const n = Math.round(o.w / 0.2),
      m = Math.round((to - from) / 0.2)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        const [x, y] = [l + (o.w * i) / n, from + ((to - from) * j) / m]
        sheet(
          k,
          x + 0.014,
          x + o.w / n - 0.014,
          y + 0.014,
          y + (to - from) / m - 0.014,
          z + 0.004,
          (i + j) % 3 ? 'glass:#a9b9b6' : 'glass:#8fa3a3'
        )
      }
  },
})
const darkDoor = (mid: number, w: number, to: number, leaves = 1): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  top: to,
  deep: 0.2,
  paint: (k, o) => {
    const z = -0.17
    sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, to, z, leaves > 1 ? 'glass:#2f3a42' : '#25282c')
    for (let i = 0; i <= leaves; i++)
      k.box(
        o.x - o.w / 2 + 0.04 + ((o.w - 0.08) * i) / leaves,
        (o.low + to) / 2,
        z + 0.04,
        0.09,
        to - o.low,
        0.08,
        dark
      )
    for (const y of [o.low + 0.1, to - 0.05]) k.box(o.x, y, z + 0.04, o.w, y < 1 ? 0.2 : 0.1, 0.08, dark)
    k.box(o.x + (leaves > 1 ? 0.12 : o.w * 0.32), o.low + 1.05, z + 0.09, 0.035, 0.4, 0.05, '#b4b8ba')
    k.box(o.x, o.low - 0.038, -0.06, o.w + 0.1, 0.1, 0.4, '#a7a297')
  },
})
const slit = (k: Kit, x: number, y: number) => sheet(k, x - 0.07, x + 0.07, y, y + 0.62, 0.004, '#2c2d2e')

/** Bricks on end below a sloping edge, and the slates over them. */
function vergeWork(k: Kit, line: Vec2[]) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      turn = Math.atan2(b[1] - a[1], b[0] - a[0]),
      n = Math.round(long / 0.23)
    if (Math.abs(turn) < 0.1) continue
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      k.box(
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t - 0.2,
        0.035,
        0.11,
        0.11,
        0.075,
        '#a08e68',
        0,
        0,
        turn
      )
    }
    const c = (y: number): Vec2[] => [
      [a[0], a[1] + y],
      [b[0], b[1] + y],
    ]
    vergeLine(k, c(-0.04), '#8d7c59', 0.05)
    vergeLine(k, c(0.04), '#3d424c', 0.1)
  }
}
const kneeler = (k: Kit, x: number, y: number) => {
  k.box(x, y - 0.12, 0.06, 0.34, 0.26, 0.2, stone)
  k.box(x, y - 0.3, 0.03, 0.24, 0.12, 0.13, dim(stone, 0.9))
}

function walls(k: Kit, s: Site) {
  const { range: r, west, middle, east, annexe: a } = plan
  const start = middle.u[0]
  const street: Vec2[] = [
    [0, eaves],
    [middle.ridge - start, top.middle],
    [middle.u[1] - start, eaves],
    [east.ridge - start, top.east],
    [r.u[1] - start, eaves],
  ]
  const tall = (mid: number): Item[] => [steel(mid, 2.3, 0.95, 3.5, 4, 0.22)]
  side(
    k,
    s,
    P([start, middle.front]),
    P([r.u[1], middle.front]),
    { tops: street, bands, items: [...tall(middle.ridge - start), ...tall(east.ridge - start)] },
    (w) => {
      vergeWork(k, street)
      for (const x of [0.12, middle.u[1] - start, w - 0.12]) kneeler(k, x, eaves + 0.05)
      for (const u of [middle.ridge, east.ridge]) slit(k, u - start, 4.6)
      downpipe(k, middle.u[1] - start, s.grade(middle.u[1], 0.1), eaves - 0.4)
    }
  )
  side(
    k,
    s,
    P([start, west.front]),
    P([start, middle.front]),
    { tops: eaves, bands, items: [steel(1.35, 1.3, 1, 2.35), steel(3.75, 1.3, 1, 2.35)] },
    (w) => downpipe(k, w / 2, s.grade(start - 0.1, -3.2), eaves - 0.2)
  )
  const wing: Vec2[] = [
    [0, eaves],
    [west.ridge - west.u[0], top.west],
    [west.u[1] - west.u[0], eaves],
  ]
  side(
    k,
    s,
    P([west.u[0], west.front]),
    P([west.u[1], west.front]),
    { tops: wing, bands, items: [steel(2.95, 1.9, 0.95, 2.9, 4)] },
    () => {
      vergeWork(k, wing)
      kneeler(k, 0.12, eaves + 0.05)
      slit(k, 2.95, 4.5)
    }
  )
  // Seen from the lawn and the court: the gable of the range, then the wing.
  const end = r.v[1] - west.front,
    peak = r.v[1] - r.ridge
  const gable: Vec2[] = [
    [0, low],
    [peak, top.range],
    [peak + (top.range - eaves) / 0.97, eaves],
    [end, eaves],
  ]
  side(
    k,
    s,
    P([r.u[0], r.v[1]]),
    P([r.u[0], west.front]),
    {
      tops: gable,
      bands,
      items: [
        steel(1.4, 1.15, 0.95, 2.2),
        glassBricks(1.4, 1.15, 2.42, 3.02),
        darkDoor(peak, 1.7, 2.35, 2),
        glassBricks(peak, 1.7, 2.55, 3.15),
        steel(peak, 1.75, 3.65, 4.5, 3),
        steel(5.3, 1.15, 0.95, 2.2),
        glassBricks(5.3, 1.15, 2.42, 3.02),
        darkDoor(7.3, 0.95, 2.1),
        steel(9.55, 1.7, 1, 2.2, 4),
      ],
    },
    (w) => {
      vergeWork(k, gable.slice(0, 3))
      slit(k, peak, 5.6)
      kneeler(k, 0.14, low + 0.05)
      downpipe(k, w - 0.2, s.grade(0, -west.front), eaves - 0.2)
    }
  )
  side(
    k,
    s,
    P([r.u[1], r.v[1]]),
    P([r.u[0], r.v[1]]),
    { tops: low, bands, items: [2.4, 5.6, 8.8, 12, 15.2, 17.7].map((x) => steel(x, 1.2, 1.05, 2.9)) },
    (w) => {
      downpipe(k, 0.3, s.grade(r.u[1], -r.v[1] - 0.2), low - 0.2)
      downpipe(k, w - 0.3, s.grade(r.u[0], -r.v[1] - 0.2), low - 0.2)
    }
  )
  const back: Vec2[] = [
    [0, eaves],
    [r.v[0] + 0.55 - middle.front, eaves],
    [r.ridge - middle.front, top.range],
    [r.v[1] - middle.front, low],
  ]
  side(
    k,
    s,
    P([r.u[1], middle.front]),
    P([r.u[1], r.v[1]]),
    { tops: back, bands, items: [steel(13, 1.6, 1, 2.6)] },
    () => {
      vergeWork(k, back)
      slit(k, r.ridge - middle.front, 5.6)
    }
  )
  // Low annexe in the corner to the nursery.
  side(k, s, P([a.u[0], a.v[0]]), P([a.u[1], a.v[0]]), {
    tops: 3.2,
    bands,
    items: [darkDoor(1.3, 1, 2.1), steel(3.2, 1.2, 1, 2.2)],
  })
  const cap: Vec2[] = [
    [0, 3.2],
    [a.ridge - a.v[0], 5.1],
    [a.v[1] - a.v[0], 3.2],
  ]
  side(
    k,
    s,
    P([a.u[1], a.v[0]]),
    P([a.u[1], a.v[1]]),
    { tops: cap, bands, items: [steel(3.65, 1.2, 1, 2.2)] },
    () => vergeWork(k, cap)
  )
  side(k, s, P([a.u[1], a.v[1]]), P([a.u[0], a.v[1]]), { tops: 3.2, bands })
}

function roofs(k: Kit, s: Site) {
  const { range: r, west, middle, east, annexe: a } = plan
  const common = { paint: slate, trim: '#8d7c59', gutter: '#26282a', out: 0.2, crest: true }
  // The back slope of the range, and the front slope above the wings that hide its foot.
  {
    const [L, R] = [r.u[0] - 0.14, r.u[1] + 0.14],
      foot = r.v[0] + ((eaves - low) * (r.ridge - r.v[0])) / (top.range - low),
      [a, b] = [at([L, r.ridge], top.range), at([R, r.ridge], top.range)],
      drop = (0.2 * (top.range - low)) / (r.v[1] - r.ridge)
    slates(k, s, slate, eaves, at([L, foot], eaves), at([R, foot], eaves), b, a)
    slates(k, s, slate, low, at([L, r.v[1] + 0.2], low - drop), at([R, r.v[1] + 0.2], low - drop), b, a)
    eavesBoard(k, P([r.u[1], r.v[1]]), P([r.u[0], r.v[1]]), low, {
      trim: common.trim,
      gutter: common.gutter,
      out: 0.2,
      drop,
      ends: [0.14, 0.14],
    })
    crestTiles(k, a, b)
  }
  // The wings run into the slope of the range.
  for (const [w, y, [left, right]] of [
    [west, top.west, [0.2, 0]],
    [middle, top.middle, [0.2, 0]],
    [east, top.east, [0, 0.2]],
  ] as const) {
    const [f, b] = [w.front - 0.14, r.ridge - (top.range - y) / 0.96 + 0.05]
    const R = (v: number) => at([w.ridge, v], y)
    for (const [u, out] of [
      [w.u[0], left],
      [w.u[1], right],
    ]) {
      // The eaves of the west wing stop at the gable of the range, the slates run on behind it.
      const stop = w === west && out ? r.v[0] + 0.5 : b
      for (const [m, n, over] of [
        [f, stop, out],
        [stop, b, 0],
      ]) {
        if (n - m < 0.01) continue
        const A = hang(at([u, m], eaves), R(m), over),
          B = hang(at([u, n], eaves), R(n), over)
        slates(k, s, slate, eaves, A, B, R(n), R(m))
        if (over) k.rod(A[0], A[1] - 0.03, A[2], B[0], B[1] - 0.03, B[2], 0.06, '#26282a', 6)
      }
    }
    crestTiles(k, R(f), R(b))
  }
  // Lead in the two valleys.
  for (const u of [west.u[1], middle.u[1]]) {
    const f = u === west.u[1] ? west.front : middle.front
    k.box(u, eaves + 0.03, -(f + r.v[0]) / 2, 0.36, 0.03, r.v[0] - f, '#8b9196')
  }
  saddle(k, s, { ...common, u: a.u, v: a.v, eaves: 3.2, ridge: 5.1, mid: a.ridge, ends: [0, 0.12] })
  // Long dormer of dark zinc over the wing to the court, and two rooflights.
  const zinc = '#33373c'
  k.at(0, 0, 0, 0, () => {
    const [f, b] = [6.7, 10.3],
      u = 1.15
    k.box((u + west.ridge) / 2, 5.5, -(f + b) / 2, west.ridge - u, 1.3, b - f, zinc)
    k.box(
      (u + west.ridge) / 2 - 0.08,
      6.19,
      -(f + b) / 2,
      west.ridge - u + 0.24,
      0.09,
      b - f + 0.16,
      dim(zinc, 1.25)
    )
    for (let i = 0; i < 4; i++) {
      const mid = -(f + ((b - f) * (i + 0.5)) / 4)
      k.box(u - 0.01, 5.62, mid, 0.05, 0.92, (b - f) / 4 - 0.1, 'glass:#8494a2')
    }
  })
  const slope = (top.middle - eaves) / (middle.ridge - middle.u[0])
  for (const [u, v] of [
    [7.6, 3],
    [7.6, 5.4],
  ])
    k.box(
      u,
      eaves + (u - middle.u[0]) * slope + 0.06,
      -v,
      0.95,
      0.08,
      0.72,
      'glass:#7d8c99',
      0,
      0,
      Math.atan(slope)
    )
}

export default {
  id: schoolId,
  name: 'Music Therapy Centre, Young Street',
  partOf: rangeId,
  view: [1388, -307.2, 1395.4, -311, 3],
  mass: (k, b) => {
    onFront(k, b, 0, (s) => {
      walls(k, s)
      roofs(k, s)
    })
    return true
  },
} satisfies BuildingDetail
