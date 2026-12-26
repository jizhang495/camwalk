import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, shaded } from '../regional/homeFinish'
import {
  along,
  door,
  eavesBoard,
  flags,
  lights,
  onEdge,
  onFront,
  opening,
  passage,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { passages } from '../regional/gwydirPlan'
import type { BuildingDetail } from './types'

// 74 Gwydir Street, once a bakery. Cream render over the whole front, the cart
// passage to the yard on the left and a pair of tall sashes beside it.
// Seen on: https://www.geograph.org.uk/photo/5369307 (22 April 2017, from the
// south, where cars hide the foot of the windows) and an old front view on
// https://theedkins.co.uk/jo/gwydir/house74.htm (undated, before the sashes),
// which gives the passage and the two upper windows. The long range over the
// yard follows the 2019 survey. Its brick and its openings are estimates.
const { bakery } = passages
const cream = coat('render:#e6dfce'),
  brick = coat('gault:#a08f69'),
  slates = coat('slate:#6a6867')
const white = '#f0eee8',
  gutter = '#1f2124',
  trim = '#d9d5ca'
const eaves = 5.8,
  top = 7.8,
  run = 3.5,
  depth = bakery.deep
const plain: Bands = [[99, brick]]

function front(k: Kit, s: Site, w: number) {
  const uppers = [
    opening(1.3, 1.02, 3.68, 5.3, 0.12, '#e9e4d6'),
    opening(4.76, 0.98, 3.68, 5.3, 0.12, '#e9e4d6'),
  ]
  const pair = [opening(3.72, 0.98, 0.62, 2.78, 0.12, white), opening(4.92, 0.98, 0.62, 2.78, 0.12, white)]
  const way = opening(bakery.x, bakery.w, s.grade(bakery.x, 0.3), bakery.top, 0.02)
  wall(k, s, [0, 0], [w, 0], {
    tops: eaves,
    bands: [
      [0.4, coat('render:#cfc7b5')],
      [99, cream],
    ],
    ops: [...uppers, ...pair, way],
  })
  for (const o of uppers) {
    sash(k, o, { frame: white, lights: 1, glass: o.x < 2 ? 'glass:#5a6468' : undefined })
    sill(k, o, '#e4dece', 0.06, 0.08, 0.05)
  }
  for (const o of pair) sash(k, o, { frame: white, lights: 1, glass: 'glass:#566066' })
  k.box(4.32, 0.56, -0.02, 2.28, 0.1, 0.18, '#e4dece')
  passage(
    k,
    s,
    { x: way.x, w: way.w, low: way.low, top: way.top, deep: depth },
    shaded(coat('painted:#dcd6c8'), 0.92),
    flat('#8b8780')
  )
  // Door from the passage into the house.
  k.at(way.x + way.w / 2, 0, -2.6, -Math.PI / 2, () =>
    door(k, opening(0, 0.9, s.grade(1.4, 0.3), 2.1, -0.02), { paint: '#4f5a55', frame: white, step: false })
  )
  k.box(1.05, 5.05, 0.03, 0.18, 0.12, 0.05, '#cdc6b6')
  k.box(1.6, 5.42, 0.03, 0.16, 0.16, 0.05, '#d4cdbd')
  pipe(k, 0.05, 0.12, eaves - 0.2, 0.07, gutter)
}

function back(k: Kit, s: Site, w: number) {
  const [, kink, se, ne, corner, inner] = s.ring
  pitch(k, s, [0, 0], [w, 0], {
    eaves,
    run,
    rise: top - eaves,
    out: 0.2,
    ends: [0, 0.06],
    paint: slates,
    trim: gutter,
    gutter,
  })
  pitch(k, s, [w, -depth], [0, -depth], {
    eaves,
    run: depth - run,
    rise: top - eaves,
    out: 0.16,
    ends: [0.06, 0],
    paint: slates,
    trim,
    gutter,
  })
  ridge(k, [0, top, -run], [w + 0.06, top, -run])
  const gable: Vec2[] = [
    [0, eaves],
    [run, top],
    [depth, eaves],
  ]
  // The south gable stands free in front of No. 76.
  wall(k, s, [w, 0], [w, -depth], { tops: gable, bands: [[99, cream]] })
  onEdge(k, [w, 0], [w, -depth], () => verge(k, gable, 0.03, '#cfc8b8', 0.09, 0.08))
  wall(k, s, [0, -depth], [0, 0], { base: 2.2, tops: gable, bands: plain })
  // Yard side of the front range over the passage.
  const upper = opening(w - 1.15, 0.95, 3.7, 5.2),
    way = opening(w - bakery.x, bakery.w, s.grade(bakery.x, -depth - 0.3), bakery.top, 0.01)
  wall(k, s, [w, -depth], inner, { tops: eaves, bands: plain, ops: [upper, way] }, () => {
    sash(k, upper, { frame: white })
    sill(k, upper, trim)
  })

  // Range along the yard: two floors, then a lower store. The outline turns a
  // little away from the front.
  const step = 17.6
  const [nA, nB] = [along(corner, ne, step - depth), ne]
  const [sA, sB] = [along(kink, se, step - 11.3), se]
  const start: Vec2 = [w + (kink[0] - w) * (depth / 11.3), -depth]
  // Its end stands in the way out of the passage.
  wall(k, s, corner, [bakery.x + bakery.w / 2, -depth], { tops: bakery.top, bands: plain })
  const parts = [
    { p: corner, q: nA, u: start, v: sA, wall: 4.75, peak: 5.75 },
    { p: nA, q: nB, u: sA, v: sB, wall: 2.45, peak: 3.35 },
  ]
  parts.forEach(({ p, q, u, v, wall: eave, peak }, i) => {
    const wide = [Math.hypot(u[0] - p[0], u[1] - p[1]), Math.hypot(v[0] - q[0], v[1] - q[1])]
    const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const [m, n] = [mid(p, u), mid(q, v)]
    const long = Math.hypot(q[0] - p[0], q[1] - p[1])
    // North side to the yard.
    const ops = i
      ? [opening(3.2, 1.5, 0.95, 2.1), opening(8.6, 1.5, 0.95, 2.1)]
      : [
          opening(4.6, 1.1, 0.95, 2.3),
          opening(8.4, 1.1, 0.95, 2.3),
          opening(2.6, 0.95, 3.1, 4.35),
          opening(5.6, 0.95, 3.1, 4.35),
          opening(8.6, 0.95, 3.1, 4.35),
        ]
    const entry = opening(i ? 6 : 1.7, i ? 1.5 : 0.95, 0.02, 2.15)
    // Seen from the yard, the far end is on the left.
    const flip = (o: ReturnType<typeof opening>) => ({ ...o, x: long - o.x })
    wall(k, s, q, p, { tops: eave, bands: plain, ops: [...ops, entry].map(flip) }, () => {
      for (const o of ops.map(flip)) {
        lights(k, o, { frame: white, parts: 2, transom: o.top - 0.38 })
        sill(k, o, trim)
      }
      door(k, flip(entry), { paint: '#58645f', frame: white, kind: i ? 'boards' : 'glazed' })
    })
    // Blind wall to the garden of No. 76.
    if (i) wall(k, s, u, v, { tops: eave, bands: plain })
    else {
      wall(k, s, u, kink, { tops: eave, bands: plain })
      wall(k, s, kink, v, { tops: eave, bands: plain })
    }
    // The eaves of both sides are level and the ridge runs between them.
    const y = (o: number) => eave - (o * (peak - eave)) / (wide[0] / 2)
    const out = 0.12
    const end = i ? 0.1 : 0
    const past = (a: Vec2, b: Vec2, d: number): Vec2 => along(b, a, Math.hypot(b[0] - a[0], b[1] - a[1]) + d)
    const [q2, n2, v2] = [past(q, p, end), past(n, m, end), past(v, u, end)]
    slope(
      k,
      s,
      [
        [p[0] - out, y(out), p[1]],
        [q2[0] - out, y(out), q2[1]],
        [n2[0], peak, n2[1]],
        [m[0], peak, m[1]],
      ],
      slates,
      eave
    )
    slope(
      k,
      s,
      [
        [u[0] + out, y(out), u[1]],
        [v2[0] + out, y(out), v2[1]],
        [n2[0], peak, n2[1]],
        [m[0], peak, m[1]],
      ],
      slates,
      eave
    )
    ridge(k, [m[0], peak, m[1]], [n2[0], peak, n2[1]])
    eavesBoard(k, q, p, eave, { trim, gutter, out, drop: 0.06 })
    eavesBoard(k, u, v, eave, { trim, gutter, out, drop: 0.06 })
    wall(
      k,
      s,
      v,
      q,
      {
        base: i ? undefined : 2.2,
        tops: [
          [0, eave],
          [wide[1] / 2, peak],
          [wide[1], eave],
        ],
        bands: plain,
      },
      (l) => {
        verge(
          k,
          [
            [-0.05, eave],
            [l / 2, peak + 0.03],
            [l + 0.05, eave],
          ],
          0.06,
          trim
        )
        if (i) {
          k.box(l / 2, 1.05, 0.03, 2.1, 2.1, 0.06, '#5d6a64')
          for (let j = 1; j < 12; j++)
            k.box(l / 2 - 1.05 + j * 0.175, 1.05, 0.062, 0.012, 2.06, 0.006, '#3f4a45')
        }
      }
    )
  })
}

const model: BuildingDetail = {
  id: 'w134412942',
  name: '74 Gwydir Street, the former bakery',
  view: [1491.8, 142.6, 1499.4, 145.6, 3],
  mass(k, building) {
    onFront(k, building, 6, (s) => {
      flags(k, s.width)
      front(k, s, s.width)
      back(k, s, s.width)
    })
    return true
  },
}
export default model
