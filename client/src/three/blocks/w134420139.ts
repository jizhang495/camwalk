import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { dim, sheet } from '../regional/homeFinish'
import {
  door,
  onFront,
  opening,
  pipe,
  ridge,
  verge,
  onEdge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import {
  corrugated,
  course,
  paintBlue,
  upperLight,
  workDoor,
  workLight,
  works,
  zinc,
} from '../regional/gwydirYard'
import type { BuildingDetail } from './types'

// The long workshop range of the Gwydir Enterprise Centre, across the end of
// the yard. Two storeys of red-brown brick in bays of about 4.2 m, with grey
// corrugated roofs, low white windows above and blue-grey doors below.
// Seen on: https://www.geograph.org.uk/photo/4825665 (29 November 2015) and
// https://www.geograph.org.uk/photo/6353800 (26 December 2019). Together they
// show the bays to the right of the first one and give their openings. The
// ridges follow the 2019 survey. The first bay, the wing on the left and the
// outer sides are not on a photograph and repeat those bays as an estimate.
const eaves = 6.4,
  top = 8.5,
  deep = 6.4,
  wing = 7.85
const brick: Bands = [[99, works]]
const up = (x: number) => opening(x, 1.58, 4.55, 5.55, 0.09)
const pane = (x: number, w = 1.7) => opening(x, w, 0.82, 2.85, 0.09)

type Bay = { ups: number[]; panes?: number[]; doors?: Opening[]; piers?: number[] }
/** One side in the style of the yard front. */
function side(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  { ups, panes = [], doors = [], piers = [] }: Bay,
  tops: number | Vec2[] = eaves,
  paint?: (w: number) => void
) {
  const upper = ups.map(up),
    lower = panes.map((x) => pane(x))
  wall(k, s, p, q, { tops, bands: brick, ops: [...upper, ...lower, ...doors] }, (w) => {
    for (const o of upper) upperLight(k, o)
    for (const o of lower) workLight(k, o)
    for (const o of doors) {
      workDoor(k, o)
      soldier(k, o)
    }
    for (const o of lower) soldier(k, o)
    const foot = s.foot(p, q)
    for (const x of piers) k.box(x, (foot + 5.78) / 2, 0.04, 0.46, 5.78 - foot, 0.08, works.tint)
    course(k, 0, w, 5.83)
    course(k, 0, w, 6.08)
    paint?.(w)
  })
}
/** Bricks on end over an opening. */
function soldier(k: Kit, o: Opening) {
  const n = Math.round(o.w / 0.077)
  for (let i = 0; i <= n; i++)
    k.box(
      o.x - o.w / 2 + (i * o.w) / n,
      o.top + 0.115,
      0.001,
      0.066,
      0.225,
      0.012,
      works.tint.replace(/#.*/, (hex) => dim(hex, i % 3 ? 0.88 : 0.74))
    )
}

function yardFront(k: Kit, s: Site) {
  const [, , a, b] = s.ring
  const low = (x: number) => s.grade(x, 0.3) + 0.03
  const first = opening(4.55, 1, low(4.55), 2.6, 0.12)
  const shop = opening(13.2, 4.2, Math.min(low(11.2), low(15.2)) - 0.02, 4.4, 0.1)
  const pair = opening(17.55, 1.67, low(17.55), 2.85, 0.12)
  const last = opening(21.68, 1.84, 0.8, 2.8, 0.09)
  const ops: Bay = {
    ups: [4.55, 8.75, 13.2, 17.4, 21.7],
    panes: [8.75],
    doors: [first],
    piers: [2.4, 6.7, 10.86, 15.55, 19.6],
  }
  const upper = ops.ups.map(up),
    window = pane(8.75)
  wall(k, s, a, b, { tops: eaves, bands: brick, ops: [...upper, window, first, shop, pair, last] }, (w) => {
    const foot = s.foot(a, b)
    for (const o of upper) upperLight(k, o)
    workLight(k, window)
    soldier(k, window)
    workLight(k, last)
    soldier(k, last)
    workDoor(k, first)
    soldier(k, first)
    for (const x of ops.piers!) k.box(x, (foot + 5.78) / 2, 0.04, 0.46, 5.78 - foot, 0.08, works.tint)
    course(k, 0, w, 5.83)
    course(k, 0, w, 6.08)
    // Unit 6: double doors with a wicket and a glazed strip, and a blank board above.
    const [l, r, z] = [shop.x - 2.1, shop.x + 2.1, -shop.deep]
    sheet(k, l, r, shop.low, 2.76, z, paintBlue)
    sheet(k, l + 0.1, l + 2, 2.24, 2.66, z + 0.012, 'glass:#4b565b')
    k.box(l + 1.05, 2.45, z + 0.015, 0.05, 0.42, 0.02, paintBlue)
    for (const x of [l + 0.06, l + 1.05, shop.x, shop.x + 1.02, r - 0.06])
      k.box(
        x,
        (shop.low + 2.2) / 2,
        z + 0.015,
        0.09,
        2.2 - shop.low,
        0.03,
        dim(paintBlue, x === shop.x ? 0.72 : 1.1)
      )
    for (const y of [shop.low + 0.1, 1.15, 2.16])
      k.box(shop.x, y, z + 0.012, 4.16, 0.1, 0.024, dim(paintBlue, 1.1))
    k.box(shop.x - 0.16, 1.05, z + 0.05, 0.05, 0.24, 0.05, '#d5d8d8')
    k.box(shop.x, 3.02, z + 0.06, 4.2, 0.5, 0.12, '#e9ebe9')
    k.box(shop.x, 3.84, z + 0.045, 4.2, 1.12, 0.09, '#f3f3ef')
    k.box(shop.x, 3.27, z + 0.11, 4.2, 0.04, 0.05, '#b9bdbc')
    // Unit 5: a door with a glazed top beside a fixed panel on a low wall.
    const leaf = { ...pair, x: pair.x - 0.42, w: 0.86 }
    door(k, leaf, { paint: paintBlue, frame: dim(paintBlue, 1.1), kind: 'plain', step: '#9a968d' })
    sheet(k, leaf.x - 0.3, leaf.x + 0.3, 1.95, 2.6, -0.072, 'glass:#c9d3d1')
    k.box(leaf.x, 0.42, -0.07, 0.4, 0.07, 0.02, '#d9dcdb')
    k.box(pair.x + 0.43, (pair.low + pair.top) / 2, -0.08, 0.8, pair.top - pair.low, 0.08, dim(paintBlue, 1.04))
    sheet(k, pair.x + 0.1, pair.x + 0.76, 0.92, 2.72, -0.034, dim(paintBlue, 0.9))
    soldier(k, pair)
    // Zinc pipe, cables, a lamp and two meter boxes.
    pipe(k, 19.3, low(19.3), eaves - 0.2, 0.13, zinc, 0.055)
    // The cables stop at the board over the double doors.
    for (const [from, to] of [
      [6, 11.1],
      [15.3, 21.2],
    ])
      k.box((from + to) / 2, 3.42, 0.09, to - from, 0.03, 0.03, '#4a3029')
    k.box(19.95, 5.2, 0.12, 0.3, 0.3, 0.16, '#8b8d8c')
    for (const x of [20, 20.42]) k.box(x, 0.62, 0.1, 0.34, 0.5, 0.2, '#e6e6e1')
    k.box(17.75, 3.65, 0.02, 0.4, 0.42, 0.02, '#cdb98c')
    // Hoops for bicycles.
    if (k.scope === 'district')
      for (const x of [9.4, 12.1, 14.3]) {
        const g = low(x)
        for (const t of [-0.28, 0.28]) k.cyl(x + t, g + 0.36, 0.42, 0.022, 0.022, 0.78, '#9aa0a2', 6)
        k.rod(x - 0.28, g + 0.74, 0.42, x + 0.28, g + 0.74, 0.42, 0.022, '#9aa0a2', 6)
      }
  })
}

function rest(k: Kit, s: Site) {
  const [sw, se, inner, ne, back, nw] = s.ring
  const low = (x: number, z: number) => s.grade(x, z) + 0.03
  const span = ne[1] - back[1]
  // The wing: its yard side and its south gable.
  side(k, s, se, inner, {
    ups: [2.6, 7.2],
    panes: [2.6],
    doors: [opening(7.2, 1.7, low(0.3, 2.8), 2.7, 0.12)],
    piers: [0.25, 4.9],
  })
  const half = (se[0] - sw[0]) / 2
  side(k, s, sw, se, { ups: [2.1, 5.95], panes: [2.1, 5.95], piers: [0.25, half, 2 * half - 0.25] }, [
    [0, eaves],
    [half, wing],
    [2 * half, eaves],
  ])
  const gable: Vec2[] = [
    [0, eaves],
    [deep, top],
    [span, eaves],
  ]
  side(k, s, ne, back, { ups: [3.4, 9.4], panes: [3.4, 9.4], piers: [0.25, 6.4, span - 0.25] }, gable)
  const long = sw[1] - nw[1]
  side(
    k,
    s,
    nw,
    sw,
    {
      ups: [3.3, 9.5, 14.9, 19.6],
      panes: [3.3, 9.5, 14.9, 19.6],
      piers: [0.25, 6.35, 12.7, 17.2, long - 0.25],
    },
    [
      [0, eaves],
      [span - deep, top],
      [span, eaves],
      [long, eaves],
    ]
  )
  const w = back[0] - nw[0]
  const bays = [0, 1, 2, 3, 4, 5, 6].map((i) => 2.3 + i * 4.5)
  side(k, s, back, nw, {
    ups: bays.filter((x) => x < w),
    panes: bays.filter((_, i) => i % 2 === 0),
    piers: bays.slice(1).map((x) => x - 2.25),
  })

  // Main roof, then the wing run into it.
  const roof = { eaves, run: deep, rise: top - eaves }
  corrugated(k, inner, ne, { ...roof, ends: [0, 0.12] })
  corrugated(k, [nw[0], 0], inner, { ...roof, ends: [0.12, 0], out: 0, gutter: false })
  corrugated(k, back, nw, { ...roof, run: span - deep, ends: [0.12, 0.12] })
  ridge(k, [nw[0] - 0.12, top, -deep], [ne[0] + 0.12, top, -deep], '#8a877e', 0.13)
  const low2 = { eaves, run: half, rise: wing - eaves }
  const reach = -((wing - eaves) * deep) / (top - eaves)
  corrugated(k, se, inner, { ...low2, ends: [0.12, 0] })
  corrugated(k, inner, [inner[0], reach], { ...low2, ends: [0, 0], out: 0, gutter: false })
  corrugated(k, [sw[0], 0], sw, { ...low2, ends: [0, 0.12] })
  corrugated(k, [sw[0], reach], [sw[0], 0], { ...low2, ends: [0, 0], out: 0, gutter: false })
  ridge(k, [sw[0] + half, wing, sw[1] + 0.12], [sw[0] + half, wing, reach], '#8a877e', 0.13)
  const cap = '#8f8c84'
  onEdge(k, ne, back, () => verge(k, gable, 0.06, cap, 0.1, 0.14))
  onEdge(k, nw, sw, () => verge(k, [gable[0], [span - deep, top], [span, eaves]], 0.06, cap, 0.1, 0.14))
  onEdge(k, sw, se, () =>
    verge(
      k,
      [
        [0, eaves],
        [half, wing],
        [2 * half, eaves],
      ],
      0.06,
      cap,
      0.1,
      0.14
    )
  )
}

// Tarmac between the buildings, as in both photographs. The part north of the
// offices is an estimate. Points are in the frame of the yard front.
const yard: Vec2[][] = [
  [
    [0, 0],
    [0, 12.6],
    [10.89, 12.33],
    [15.73, 10.66],
    [22.61, 8],
    [23.46, 0],
  ],
  [
    [15.73, 10.66],
    [22.16, 12.23],
    [22.61, 8],
  ],
  [
    [15.73, 10.66],
    [19.38, 21.31],
    [20.1, 23.5],
    [24, 18.9],
    [23.48, 16.71],
    [22.16, 12.23],
  ],
  [
    [23.46, 0],
    [22.61, 8],
    [22.16, 12.23],
    [35.39, 8.28],
    [33.4, 0],
  ],
]

const model: BuildingDetail = {
  id: 'w134420139',
  name: 'Gwydir Enterprise Centre',
  view: [1446, 35.9, 1432.2, 40.9, 3.2],
  mass(k, building) {
    onFront(k, building, 2, (s) => {
      yardFront(k, s)
      rest(k, s)
      if (k.scope === 'district')
        terrain(k, () => {
          for (const ring of yard) k.convexGround(ring, -0.03, 'asphalt:#c6c1b7')
        })
    })
    return true
  },
}
export default model
