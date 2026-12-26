import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, type Item } from '../regional/catharineParts'
import {
  board,
  door,
  eavesBoard,
  onEdge,
  onFront,
  ridge as crest,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { shopfront } from '../regional/gwydirShopParts'
import { coat, flat, sheet, type Point } from '../regional/homeFinish'
import { gableCoping, soffit } from '../regional/sturtonParts'
import { cut, flats, flatsFront } from '../regional/thodayCornersPlan'
import {
  cards,
  edgeless,
  letters,
  pair,
  sashAt,
  serif,
  shopBoard,
  shopGap,
  shopLeaf,
  slabs,
  white,
} from '../regional/thodayCornerParts'
import { before } from '../regional/sturtonCornersPlan'
import type { BuildingDetail } from './types'

// 191 and 193 Mill Road, two white painted houses with shops at the corner of Thoday Street.
// John Sutton's views of 19 November 2022 and 5 January 2018 show the gable, the cut corner with
// its door and the front of 191: https://www.geograph.org.uk/photo/7345152 and
// https://www.geograph.org.uk/photo/5644223. The picture of 31 August 2021 at
// https://capturingcambridge.org/mill-road-area/mill-road/195-mill-road/ shows both fronts straight on
// and the dark shop front of 193, whose name is left out here. The roofs and the wing at the back, which
// runs on beyond the map to the flats at 4A to 4C, follow the height survey. The walls to the yard, the
// wing's windows and door, and the second window in the gable are estimates.
const paint = coat('render:#e9e5de'),
  slates = coat('slate:#706d63'),
  bands: Bands = [[99, paint]]
const shopWhite = '#eae8e1',
  shade = '#d3d0c6',
  blue = '#1b6d9b',
  gutter = '#1f2226'
const eaves = 6.05,
  ridge = 7.75,
  mid = 3.6,
  m = (ridge - eaves) / mid,
  /** Underside and height of the boards over the shops. */
  top = 2.72,
  high = 0.38,
  upper = 3.1
const first = [3.88, 5.62] as Vec2

/** Name of the agents, as on both fronts in 2021 and 2022. */
const agents = (k: Kit, x: number) =>
  letters(k, 'MARTIN&CO', x, top + high / 2, 0.13, 1.5, 0.22, blue, {
    font: '700 1em Arial, Helvetica, sans-serif',
    scale: 340,
  })

function mill(k: Kit, s: Site) {
  const w = s.width,
    party = 5.62,
    foot = s.foot([0, 0], [w, 0])
  edgeless(k, () =>
    side(k, s, [0, 0], [w, 0], {
      tops: eaves,
      bands,
      items: [
        shopGap(0, 4.93, foot, upper),
        shopGap(5.92, 11.93, foot, upper),
        sashAt(1.32, 0.86, ...first),
        pair(4.25, 1.5, ...first),
        pair(8.15, 1.55, ...first),
        sashAt(10.55, 0.88, ...first),
      ],
    })
  )
  const floor = s.grade(3, 0.3) + 0.06
  shopfront(k, {
    span: [cut.mill, 4.95],
    floor,
    foot,
    top,
    board: high,
    paint: shopWhite,
    shade,
    fascia: '#e6e4dd',
    riser: '#e4e1d9',
    bays: [{ at: [1.24, 4.55], sill: 0.52, cols: 3 }],
    back: '#b9beb8',
  })
  cards(k, [1.4, 4.4], [0.85, 2.5], 6, 3)
  agents(k, 2.85)
  // The board and the cornice run on over the cut corner.
  shopBoard(k, [0, cut.mill], top, high, { fascia: '#e6e4dd', paint: shopWhite, shade, wrap: true })
  shopfront(k, {
    span: [5.9, 11.95],
    floor: s.grade(8, 0.3) + 0.05,
    foot,
    top: 2.74,
    board: 0.56,
    paint: '#33363a',
    shade: '#25282b',
    fascia: '#6a1a2b',
    riser: '#2c2f32',
    transom: 2.12,
    consoles: false,
    seed: 5,
    back: '#6d6862',
    bays: [
      { at: [6.35, 8.55], sill: 0.5, cols: 1 },
      { at: [8.68, 9.62], door: 1, recess: 0.35 },
      { at: [9.75, 11.6], sill: 0.5, cols: 1 },
    ],
  })
  cards(k, [6.5, 8.45], [0.75, 1.25], 5, 1)
  cards(k, [9.9, 11.5], [0.75, 1.25], 4, 1)
  eavesBoard(k, [0, 0], [w, 0], eaves, { trim: '#33363a', gutter, out: 0.18, drop: 0.08, ends: [0.05, 0] })
  downpipe(k, party, s.grade(party, 0.1), eaves - 0.15, 0.09, gutter, 0.045)
  // Hanging board of the agents on an iron arm.
  const x = 5.22,
    y = 3.52
  k.rod(x, y + 0.42, 0, x, y + 0.42, 0.98, 0.014, '#1d1f21', 5)
  k.rod(x, y + 0.72, 0, x, y + 0.42, 0.6, 0.01, '#1d1f21', 5)
  k.box(x, y, 0.56, 0.05, 0.7, 0.74, '#e9ecec')
  board(
    k,
    x,
    y,
    0.56,
    0.72,
    0.68,
    (c, W, H) => {
      c.fillStyle = '#e9edee'
      c.fillRect(0, 0, W, H)
      c.fillStyle = '#5c93b3'
      c.beginPath()
      c.moveTo(W * 0.4, H * 0.36)
      c.lineTo(W * 0.66, H * 0.14)
      c.lineTo(W * 0.62, H * 0.34)
      c.closePath()
      c.fill()
      c.fillStyle = '#a3b23c'
      c.beginPath()
      c.moveTo(W * 0.4, H * 0.36)
      c.lineTo(W * 0.32, H * 0.2)
      c.lineTo(W * 0.48, H * 0.28)
      c.closePath()
      c.fill()
      c.fillStyle = '#2b5f82'
      c.font = `700 ${H * 0.17}px Arial, Helvetica, sans-serif`
      c.fillText('MARTIN&CO', W / 2, H * 0.55, W * 0.9)
    },
    { yaw: Math.PI / 2, sides: 2, scale: 360 }
  )
}

/** Tall window of the gable under a stone head with a small flower. */
const gableSash = (at: number): Item => ({
  ...sashAt(at, 0.95, 3.86, 5.62, { tint: '#d9d4c7', deep: 0.14 }),
  paint: (k, o) => {
    sashAt(at, 0.95, o.low, o.top, { tint: '#d9d4c7', deep: 0.14 }).paint(k, o, paint)
    k.box(at, o.top + 0.17, 0.015, 1.5, 0.26, 0.03, '#ddd8cd')
    for (const t of [-1, 1])
      k.box(at + t * 0.36, o.top + 0.03, 0.015, 0.24, 0.05, 0.03, '#ddd8cd', 0, 0, t * 0.35)
    k.box(at, o.top + 0.17, 0.034, 0.05, 0.16, 0.012, '#c4beb1')
    k.box(at, o.top + 0.17, 0.034, 0.14, 0.045, 0.012, '#c4beb1')
  },
})

/** Purple metal bird on the wall over the name of the street. */
function heron(k: Kit, x: number, y: number) {
  const z = 0.035,
    tri = (a: Vec2, b: Vec2, c: Vec2, tint = '#5b4a86') =>
      k.tri([x + a[0], y + a[1], z], [x + b[0], y + b[1], z], [x + c[0], y + c[1], z], tint)
  tri([-0.17, 0.55], [-0.04, 0.49], [0, 0.54], '#453a68')
  tri([-0.05, 0.5], [0.06, 0.44], [0.02, 0.55])
  tri([-0.03, 0.5], [0.0, 0.3], [0.06, 0.45])
  tri([0, 0.3], [0.09, 0.32], [0.05, 0.46])
  tri([0, 0.3], [0.05, 0.16], [0.09, 0.32])
  tri([0.05, 0.16], [0.15, 0.09], [0.09, 0.32], '#6b58a0')
  for (const d of [0.05, 0.085]) k.box(x + d, y + 0.08, 0.025, 0.013, 0.17, 0.013, '#453a68')
}

function thoday(k: Kit, s: Site) {
  const [a, b] = [s.ring[4], s.ring[5]],
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    z = w - 2 * mid,
    end = w - cut.thoday
  const top0: Vec2[] = [
    [0, eaves],
    [z, eaves],
    [z + mid, ridge],
    [w, eaves],
  ]
  edgeless(k, () =>
    side(
      k,
      s,
      a,
      b,
      {
        tops: top0,
        bands: [
          [eaves, paint],
          [99, paint],
        ],
        items: [
          shopGap(4.14, w, s.foot(a, b), upper),
          gableSash(w - 1.36),
          gableSash(w - 5.7),
          sashAt(2.2, 0.9, 1.05, 2.4),
        ],
      },
      () => {
        gableCoping(k, top0.slice(1), 0.035, 0.045, 0.16, '#34373a')
      }
    )
  )
  onEdge(k, a, b, () => {
    const floor = s.grade(-0.3, -3) + 0.06
    shopfront(k, {
      span: [4.12, end],
      floor,
      foot: s.foot(a, b),
      top,
      board: high,
      paint: shopWhite,
      shade,
      fascia: '#e6e4dd',
      riser: '#e4e1d9',
      bays: [{ at: [4.42, end - 0.42], sill: 0.5, cols: 2 }],
      back: '#b9beb8',
      depth: 0.6,
    })
    cards(k, [4.6, end - 0.6], [0.85, 2.5], 4, 3)
    agents(k, 5.75)
    shopBoard(k, [end, w], top, high, { fascia: '#e6e4dd', paint: shopWhite, shade })
    // Name of the street under the window, then the bird.
    const x = w - 1.1,
      y = 3.6
    k.box(x, y, 0.012, 1.3, 0.2, 0.024, '#e8e6df')
    letters(k, 'THODAY STREET', x, y, 0.03, 1.18, 0.15, '#1f2022', { font: `700 1em ${serif}`, scale: 500 })
    heron(k, w - 0.5, y + 0.12)
    k.box(w - 0.12, 3.72, 0.05, 0.13, 0.36, 0.1, '#d9cf9f')
  })
  // The door across the corner stands back under the boards.
  const p: Vec2 = [b[0] + ((a[0] - b[0]) * cut.thoday) / w, b[1] + ((a[1] - b[1]) * cut.thoday) / w],
    q: Vec2 = [cut.mill, 0]
  onEdge(k, p, q, (wide) => {
    const g = s.grade(0.2, 0.1),
      f = g + 0.05,
      foot = s.foot(p, q)
    k.box(wide / 2, (foot + f) / 2, 0.03, wide, f - foot, 0.2, '#9d978b')
    for (const x of [0.07, wide - 0.07]) k.box(x, (f + top) / 2, -0.03, 0.14, top - f, 0.12, shopWhite)
    k.box(wide / 2, 2.24, -0.02, wide, 0.07, 0.12, shopWhite)
    sheet(k, 0.1, wide - 0.1, 2.26, top, -0.05, '#dcdad2')
    k.box(wide / 2, 2.49, -0.045, wide - 0.34, 0.32, 0.015, '#e6e4dc')
    shopLeaf(k, wide / 2, f, wide - 0.28, 2.2 - f, -0.06, shopWhite)
  })
  // It covers the frame of the door as well, which stands behind the cut.
  const long = Math.hypot(q[0] - p[0], q[1] - p[1]),
    [u, v] = [(0.14 * (q[1] - p[1])) / long, (0.14 * (q[0] - p[0])) / long]
  soffit(k, [[0, 0], p, [p[0] + u, p[1] - v], [q[0] + u, q[1] - v], q], top + 0.005, flat('#cfccc3'))
}

/** Wing along Thoday Street between the gable and the flats, and the yard walls. */
function back(k: Kit, s: Site) {
  const [, p1, p2, , p4] = s.ring,
    n = s.local(before(flatsFront, [flats.end, 0])),
    e = s.local(before(flatsFront, [flats.end, -flats.wing]))
  const small = (at: number, w: number, a: number, b: number) => sashAt(at, w, a, b, { tint: '#d6d2c8' })
  const entry = (at: number, tint: string): Item => ({
    from: at - 0.42,
    to: at + 0.42,
    top: 2.35,
    deep: 0.12,
    paint: (k, o) => door(k, o, { paint: tint, frame: white, over: 0.32, kind: 'panels', step: '#9d978b' }),
  })
  side(
    k,
    s,
    n,
    p4,
    {
      tops: eaves,
      bands,
      items: [
        entry(1.05, '#3a4750'),
        small(3.1, 0.95, 1.05, 2.45),
        small(1.05, 0.85, 3.9, 5.4),
        small(3.4, 0.85, 3.9, 5.4),
      ],
    },
    (w) => eavesBoard(k, [0, 0], [w + 1.2, 0], eaves, { trim: '#33363a', gutter, out: 0.18, drop: 0.08 })
  )
  side(k, s, p2, e, { tops: 6.02, bands })
  const w = p1[0] - p2[0]
  side(
    k,
    s,
    p1,
    p2,
    {
      tops: [
        [0, 6],
        [w / 2, 6.7],
        [w, 6],
      ],
      bands: [
        [6, paint],
        [99, paint],
      ],
      items: [
        small(1.4, 0.85, 3.7, 5.1),
        small(4.4, 0.85, 3.7, 5.1),
        small(4.6, 1, 1, 2.3),
        entry(1.5, '#54636a'),
      ],
    },
    () => downpipe(k, 3.1, s.grade(9, -12.7), 5.9, 0.07, gutter, 0.036)
  )
  // Slopes: the front range, then two low ridges which run back from it.
  const x2 = 2.95,
    x3 = p2[0],
    x4 = (p2[0] + p1[0]) / 2,
    x5 = s.width,
    peak = 7.45,
    [z1, z2] = [n[1] - 0.02, p1[1]]
  const o = 0.18,
    z = (h: number) => -mid - (ridge - h) / m,
    at = (...f: Point[]) => plane(k, s, slates, eaves, ...f)
  const h = [eaves, peak, 6.02, 6.7, 6]
  at([-0.06, eaves - m * o, o], [x5, eaves - m * o, o], [x5, ridge, -mid], [-0.06, ridge, -mid])
  for (const [i, [l, r]] of (
    [
      [-0.0, x2],
      [x2, x3],
      [x3, x4],
      [x4, x5],
    ] as Vec2[]
  ).entries()) {
    const [hl, hr] = [h[i], h[i + 1]],
      end = i < 2 ? z1 : z2 - 0.12
    at([l, ridge, -mid], [r, ridge, -mid], [r, hr, z(hr)], [l, hl, z(hl)])
    at([l, hl, z(hl)], [r, hr, z(hr)], [r, hr, end], [l, hl, end])
  }
  // Overhang above the pavement of Thoday Street.
  const f = (peak - eaves) / x2
  at([0, eaves, z(eaves)], [-o, eaves - f * o, z(eaves)], [-o, eaves - f * o, z1], [0, eaves, z1])
  crest(k, [-0.06, ridge, -mid], [x5, ridge, -mid], '#5f5c55')
  crest(k, [x2, peak, z(peak)], [x2, peak, z1], '#5f5c55', 0.07)
  crest(k, [x4, 6.7, z(6.7)], [x4, 6.7, z2 - 0.1], '#5f5c55', 0.07)
  k.box(x3, 6.05, (z(6) + z2) / 2, 0.24, 0.04, z(6) - z2 + 0.2, '#7f858a')
}

export default {
  id: 'w129700122',
  name: '191 and 193 Mill Road',
  view: [1947.5, 740.4, 1953.6, 735.4, 3.2],
  mass(k, b) {
    onFront(k, b, 5, (s) => {
      slabs(k, s.width, 4.6, -2.2)
      mill(k, s)
      thoday(k, s)
      back(k, s)
    })
    return true
  },
} satisfies BuildingDetail
