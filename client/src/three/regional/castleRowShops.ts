import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { bush, kerbside } from './castleEndGround'
import { oldSash, roofOf } from './castleRowParts'
import { aprons, hoops, hoopYaw, shopAt, shopLine, tubs } from './castleRowPlan'
import { downpipe, side, type Item } from './catharineParts'
import { door, lintel, sash, sill, stack, type Opening, type Site } from './gwydirParts'
import { coat, sheet, type Coat, type Point } from './homeFinish'
import { stand } from './parkerFurniture'
import { lightBicycle } from './stEdmundsCycles'

// 45 to 47 Castle Street, two painted storeys under a low slate roof that turns the
// corner into Castle Row, and the plain gault house at no. 53.
// Seen: https://www.geograph.org.uk/photo/7796879 (27 April 2024, cream and black),
// https://www.geograph.org.uk/photo/7068368 (June 2021, the same openings in blue),
// https://www.rightmove.co.uk/properties/89738928 (June 2026, rear wall and roofs).
// Measured: roofs in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the side to Castle Row and everything in the yard behind.
const cream = coat('painted:#ebe5d3'),
  plinth = coat('painted:#1f2022'),
  slates = coat('slate:#55585b'),
  black = '#1d1f21',
  white = '#e9e4d5'
const glassDark = 'glass:#2b3036'

/** Black sash with a little iron rail on its sill. */
const upper = (x: number, y: number, w = 1.0, rail = true): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low: y + 3.72,
  top: y + 5.42,
  deep: 0.12,
  lining: '#ddd6c2',
  paint: (k, o) => {
    sash(k, o, { frame: black, lights: 3, rows: 2, glass: glassDark })
    sill(k, o, white, 0.09, 0.09, 0.08)
    if (!rail) return
    k.box(o.x, o.low + 0.24, 0.1, o.w + 0.16, 0.02, 0.02, black)
    for (let i = 0; i <= 8; i++) k.box(o.x + (i / 8 - 0.5) * (o.w + 0.16), o.low + 0.12, 0.1, 0.014, 0.24, 0.014, black)
    for (let i = 0; i < 5; i++) k.ball(o.x + (i / 4 - 0.5) * o.w, o.low + 0.2, 0.09, 0.1, 0.07, 0.07, i % 2 ? 'foliage:#5f7346' : 'foliage:#7a6a4c') // prettier-ignore
  },
})
/** Three black sashes in one frame under a moulded head. */
const triple = (l: number, r: number, low: number, top: number): Item => ({
  from: l,
  to: r,
  low,
  top,
  deep: 0.1,
  lining: black,
  paint: (k, o) => {
    const n = (o.w - 0.2) / 3
    for (let i = 0; i < 3; i++) sash(k, { ...o, x: o.x + (i - 1) * (n + 0.05), w: n }, { frame: black, lights: 3, rows: 2, glass: i % 2 ? 'glass:#3a3530' : glassDark }) // prettier-ignore
    for (const t of [-1, 1]) {
      k.box(o.x + t * (o.w / 2 + 0.05), (low + top) / 2, 0.02, 0.12, top - low, 0.06, black)
      k.box(o.x + (t * (n + 0.05)) / 2, (low + top) / 2, -0.05, 0.08, top - low, 0.1, black)
    }
    k.box(o.x, top + 0.09, 0.03, o.w + 0.26, 0.19, 0.08, black)
    k.box(o.x, top + 0.2, 0.07, o.w + 0.36, 0.06, 0.17, black)
    k.box(o.x, low - 0.05, 0.05, o.w + 0.3, 0.09, 0.14, black)
  },
})

export function namaste(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(7.8, 0.7),
    eaves = y + 5.95,
    ridge = y + 7.15,
    [p0, p1, p2, , , p5] = s.ring,
    bands: [number, Coat][] = [
      [y + 0.12, plinth],
      [99, cream],
    ]
  const lean = (p5[0] - w) / p5[1],
    /** Point on the wall to Castle Row. */
    lane = (z: number): Vec2 => [w + lean * z, z]
  const split = lane(-8.1)
  side(
    k,
    s,
    [0, 0],
    [w, 0],
    {
      tops: eaves,
      bands: [[99, cream]],
      items: [
        ...[2.0, 5.4, 7.75, 10.1, 13.15].map((x, i) => upper(x, y, 1.0, i > 0)),
        { from: 0.62, to: 3.36, top: y + 2.62, deep: 0.22, lining: black, paint: shopfront },
        triple(4.85, 8.2, y + 1.08, y + 2.72),
        { from: 9.8, to: 11.0, top: y + 2.66, deep: 0.5, lining: '#2c2a28', paint: porch },
        triple(11.85, 14.35, y + 1.08, y + 2.72),
      ],
    },
    () => {
      // Shopfront of its own at the left, between pilasters under a cornice.
      for (const x of [0.42, 3.56]) k.box(x, y + 1.38, 0.05, 0.26, 3.1, 0.12, white)
      k.box(1.99, y + 2.84, 0.05, 3.4, 0.3, 0.12, white)
      k.box(1.99, y + 3.02, 0.12, 3.62, 0.09, 0.26, white)
      const m = 9.2
      k.box(m, y + 3.22, 0.09, 10.5, 0.56, 0.12, '#77736e')
      k.box(m, y + 3.51, 0.11, 10.56, 0.04, 0.17, '#5e5b57')
      k.sign(m, y + 3.21, 0.153, 10.46, 0.46, 'NAMASTE VILLAGE', '#77736e', '#f0c65a', 0, { font: 'Arial', weight: 700, height: 0.62, border: false, tracking: 0.08 }) // prettier-ignore
      // Bells hang on both ends of the board in gilt.
      for (const [x, n] of [[4.95, 5], [13.2, 6]])
        for (let i = 0; i < n; i++) {
          const u = x + (i - (n - 1) / 2) * 0.24,
            d = 0.1 + ((i * 7) % 5) * 0.05
          k.box(u, y + 3.46 - d / 2, 0.166, 0.012, d, 0.012, '#d9b45a')
          k.ball(u, y + 3.44 - d, 0.172, 0.045, 0.05, 0.025, '#e9c668')
        }
      k.cyl(6.36, y + 3.21, 0.166, 0.13, 0.13, 0.02, '#f3d27a', 14, Math.PI / 2)
      downpipe(k, 8.72, y, eaves - 0.1, 0.07, '#e6e0cf')
      // Lamps on a line below the gutter.
      for (let i = 0; i <= 26; i++) k.ball(0.3 + (i * (w - 0.6)) / 26, eaves - 0.33 - 0.05 * Math.abs(Math.sin(i * 1.57)), 0.3, 0.035, 0.05, 0.035, 'glow:#ffdf9a') // prettier-ignore
      for (const x of [9.55, 11.35]) for (const h of [2.35, 1.95]) k.ball(x, y + h, 0.12, h > 2 ? 0.13 : 0.08, h > 2 ? 0.13 : 0.08, h > 2 ? 0.13 : 0.08, h > 2 ? 'foliage:#3f5233' : '#b98a78') // prettier-ignore
      k.box(14.95, y + 1.72, 0.03, 0.34, 0.5, 0.05, '#e9e6da')
      k.box(14.95, y + 1.72, 0.057, 0.25, 0.38, 0.006, '#cbb37a')
    }
  )
  // Castle Row: two storeys at the corner, then a lower wing as far as no. 13.
  side(k, s, [w, 0], split, { tops: eaves, bands, items: [upper(2.4, y, 0.95, false), upper(5.9, y, 0.95, false)] })
  const backTop = y + 4.45
  side(k, s, split, p5, {
    tops: backTop,
    bands,
    items: [
      {
        from: 1.1,
        to: 2.1,
        top: s.grade(...lane(-9.8)) + 2.12,
        deep: 0.12,
        paint: (kit, o) => door(kit, { ...o, low: o.low + 0.012 }, { paint: '#17181a', frame: '#17181a', kind: 'boards', step: '#8d887d' }),
      },
    ],
  }, (n) => {
    for (const x of [n - 2.4, n - 2.1]) k.box(x, y + 2.95, 0.01, 0.22, 0.2, 0.03, '#b9b19d')
    k.box(n / 2, backTop + 0.03, -0.1, n, 0.07, 0.3, '#a9a493')
  }) // prettier-ignore
  side(k, s, p5, p0, { tops: backTop, bands })
  side(k, s, p0, p1, { tops: y + 4.9, bands, items: [oldSash(2.6, 0.9, y + 1.0, y + 2.3)] })
  const inner: Vec2 = [p1[0], -8.1]
  side(k, s, split, inner, { tops: eaves, bands, base: y + 3.6 })
  side(k, s, p1, p2, { tops: eaves, bands, items: [upper(2.2, y, 0.9, false), upper(5.4, y, 0.9, false)] })
  side(k, s, inner, p1, { tops: eaves, bands, base: y + 3.6 })
  // The end wall stands against the tiles of The Architect and shows above the yard.
  side(k, s, p2, [0, 0], { tops: [[0, eaves], [3.5, ridge], [7.03, eaves]], bands }) // prettier-ignore
  // Low slate roof, hipped at the corner and run back over the wing.
  const lay = roofOf(k, s, slates, eaves),
    e = eaves - 0.04,
    o = 0.42,
    crown: Point = [w - 4.2, ridge, -3.9],
    r: Point = [w + lean * 0.4 + 0.42, e, o]
  const back = lane(-8.3)
  lay([-0.04, e, o], r, crown, [-0.04, ridge, -3.55])
  const far: Point = [back[0] + 0.4, e, back[1]]
  const wing: Point = [p1[0] + (back[0] - p1[0]) / 2, ridge - 0.1, -8.4]
  lay(r, far, wing, crown)
  lay([-0.04, e, -7.3], [p1[0] - 0.25, e, -7.25], [7.5, ridge, -3.72], [-0.04, ridge, -3.55])
  lay([p1[0] - 0.25, e, -7.25], [7.5, ridge, -3.72], crown)
  lay([p1[0] - 0.25, e, -7.25], crown, wing)
  lay([p1[0] - 0.25, e, -7.25], [p1[0] - 0.25, e, -8.4], wing)
  k.tri([inner[0], eaves, -8.1], [split[0], eaves, -8.1], [wing[0], ridge - 0.1, -8.12], cream.tint)
  for (const [a, b] of [[[-0.04, ridge, -3.55], crown], [r, crown], [crown, wing]] as [Point, Point][]) k.rod(a[0], a[1] + 0.03, a[2], b[0], b[1] + 0.03, b[2], 0.075, '#6d7072', 6) // prettier-ignore
  k.box(w / 2, e - 0.02, o + 0.03, w + 0.6, 0.11, 0.12, '#3a3b3c')
  k.box(w / 2, e - 0.09, o / 2, w + 0.3, 0.05, o, '#d9d3c1')
  {
    const [a, b] = [r, far],
      n = Math.hypot(b[0] - a[0], b[2] - a[2])
    k.at(a[0], 0, a[2], Math.atan2(a[2] - b[2], b[0] - a[0]), () => {
      k.box(n / 2, e - 0.02, 0.02, n, 0.11, 0.12, '#3a3b3c')
      k.box(n / 2, e - 0.09, -0.2, n, 0.05, 0.4, '#d9d3c1')
    })
  }
  // The lower roof falls from the two-storey part towards no. 13.
  const top = roofOf(k, s, slates, backTop)
  const t0 = y + 5.35
  top([inner[0], t0, -8.12], [split[0] - 0.2, t0, -8.12], [p5[0] - 0.12, backTop - 0.02, p5[1] + 0.12], [p0[0] + 0.05, backTop - 0.02, p0[1] + 0.12]) // prettier-ignore
  k.box(9.6, t0 - 0.1, -10.2, 1.1, 0.6, 0.8, '#b9bab6')
  k.cyl(8.2, t0 + 0.1, -9.6, 0.17, 0.17, 1.0, '#a8aaa9', 10)
}

/** Black shopfront beside the restaurant: a wide pane with a screen and a glazed door. */
function shopfront(k: Kit, o: Opening) {
  const z = -o.deep,
    { low, top, x, w } = o,
    h = top - low
  k.box(x, low + h / 2, z - 0.03, w, h, 0.04, black)
  sheet(k, x - w / 2 + 0.1, x + 0.5, low + 0.34, top - 0.12, z + 0.01, 'glass:#6c6a5e')
  sheet(k, x + 0.62, x + w / 2 - 0.1, low + 0.2, top - 0.12, z + 0.012, 'glass:#39404a')
  k.box(x - 0.42, low + 0.17, z + 0.03, w - 1.0, 0.34, 0.08, black)
  for (const u of [-w / 2 + 0.05, 0.56, w / 2 - 0.05]) k.box(x + u, low + h / 2, z + 0.04, 0.1, h, 0.1, black)
  k.box(x, top - 0.06, z + 0.04, w, 0.12, 0.1, black)
  k.box(x + 0.7, low + 1.05, z + 0.06, 0.03, 0.34, 0.05, '#c9c9c4')
  // Patterned screen inside the pane.
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 9; j++)
      if ((i + j) % 2) k.box(x - w / 2 + 0.24 + i * 0.17, low + 0.52 + j * 0.2, z + 0.013, 0.045, 0.045, 0.004, '#b3a684', 0, 0, 0.785) // prettier-ignore
  k.box(x, low - 0.06, 0.02 + z / 2, w + 0.1, 0.14, 0.3, '#9a9384')
}
/** Doorway set back under a black hood on brackets. */
function porch(k: Kit, o: Opening) {
  door(k, { ...o, low: o.low + 0.06 }, { paint: '#2a2624', frame: '#1c1d1e', over: 0.5, kind: 'glazed', step: '#a59d8d' })
  for (const t of [-1, 1]) k.box(o.x + t * (o.w / 2 + 0.07), (o.low + o.top) / 2, 0.03, 0.13, o.top - o.low, 0.08, '#b3a890')
  k.box(o.x, o.top + 0.1, 0.24, o.w + 0.75, 0.05, 0.5, black)
  for (const t of [-1, 1]) k.rod(o.x + t * (o.w / 2 + 0.25), o.top - 0.3, 0.03, o.x + t * (o.w / 2 + 0.25), o.top + 0.08, 0.42, 0.018, black, 5) // prettier-ignore
}
/** Paving, cycle hoops and black tubs with clipped plants along the front. */
export function shopTubs(k: Kit) {
  kerbside(k, aprons.pub.line, aprons.pub.roads)
  hoops.forEach(([x, z, used], i) =>
    stand(k, shopAt(x, z), hoopYaw, () => {
      for (const t of [-1, 1]) k.rod(t * 0.36, -0.1, 0, t * 0.36, 0.68, 0, 0.027, '#1d1f21', 8)
      for (const t of [-1, 1]) k.rod(t * 0.36, 0.68, 0, t * 0.27, 0.77, 0, 0.027, '#1d1f21', 8)
      k.rod(-0.27, 0.77, 0, 0.27, 0.77, 0, 0.027, '#1d1f21', 8)
      if (used) k.at(0, 0, 0.17, 0, () => lightBicycle(k, i + 3))
    })
  )
  terrain(k, () => {
    for (const [x, w, d] of tubs) {
      const [u, v] = shopAt(x, 0.04 + d / 2)
      k.at(u, 0, v, yawOf(...shopLine), () => {
        k.box(0, 0.22, 0, w, 0.46, d, '#1f2123')
        k.box(0, 0.44, 0, w - 0.07, 0.03, d - 0.07, '#3b3026')
      })
    }
  })
  for (const [i, [x, w, d]] of tubs.entries()) {
    const n = w > 1 ? 6 : 1
    for (let j = 0; j < n; j++) {
      const [u, v] = shopAt(x + ((j + 0.5) / n - 0.5) * w, 0.04 + d / 2)
      bush(k, u, v, w > 1 ? 0.24 : 0.36, w > 1 ? 0.78 : 1.55, 700 + i * 10 + j)
    }
  }
}

const gault = coat('gault:#b8a47c'),
  stone = '#d9d3c4'
export function no53(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(4.4, 0.6),
    eaves = y + 7.5,
    ridge = y + 9.0,
    [p0, p1, p2, p3, , , p6] = s.ring,
    bands: [number, Coat][] = [[99, gault]]
  const rows = [
    [0.86, 2.36],
    [3.38, 4.98],
    [5.86, 7.12],
  ]
  const col = (x: number, wide = 0.98, only = [0, 1, 2]): Item[] =>
    only.map((i) => oldSash(x, wide, y + rows[i][0], y + rows[i][1], { lights: 2, rows: 1, sill: stone, rise: 0.05 }))
  side(
    k,
    s,
    [0, 0],
    [w, 0],
    {
      tops: eaves,
      bands,
      rise: 0.12,
      items: [
        ...col(1.5),
        ...col(6.05),
        {
          from: 3.3,
          to: 4.2,
          top: y + 2.42,
          deep: 0.12,
          paint: (kit, o) => {
            door(kit, { ...o, low: o.low + 0.012 }, { paint: '#e6e3d8', frame: '#efece2', over: 0.3, kind: 'panels', step: '#b3ab9a' })
            lintel(kit, o, '#c5b48f', 0.22, 0.04, 0.06)
          },
        },
      ],
    },
    () => downpipe(k, 0.14, y, eaves - 0.1)
  )
  side(k, s, [w, 0], p6, { tops: eaves, bands, items: col(9.6, 0.9, [1, 2]) })
  side(k, s, p6, p0, { tops: eaves, bands, items: [...col(1.6, 0.9, [0, 1]), ...col(4.1, 0.9, [1])] })
  side(k, s, p0, p1, { tops: eaves, bands })
  side(k, s, p1, p2, { tops: eaves, bands, items: col(1.9, 0.85, [0, 1]) })
  side(k, s, p2, p3, { tops: eaves, bands })
  side(k, s, p3, [0, 0], { tops: eaves, bands })
  // Hipped slates over the front rooms, and a lower-pitched wing behind.
  const lay = roofOf(k, s, coat('slate:#6a6f73'), eaves),
    o = 0.3,
    e = eaves - 0.02,
    z = -2.72,
    lean = (d: number) => w + ((p6[0] - w) * d) / p6[1],
    A: Point = [-o, e, o],
    B: Point = [w + o, e, o],
    L: Point = [2.75, ridge, z],
    R: Point = [w - 3.6, ridge, z],
    C: Point = [lean(-9.4) + o, e, -9.4],
    N: Point = [(p6[0] + p1[0]) / 2 + 0.7, ridge, -8.5]
  lay(A, B, R, L)
  lay([-o, e, -5.74], A, L)
  lay(B, C, N, R)
  lay(C, [p6[0] + o, e, p6[1] - 0.1], N)
  lay([p6[0] + o, e, p6[1] - 0.1], [p0[0] - 0.2, e, p0[1] - o], N)
  lay([-o, e, -5.74], [p2[0] - 0.1, e, -5.7], R, L)
  lay([p2[0] - 0.1, e, -5.7], [p1[0] - o, e, p1[1]], N, R)
  lay([p1[0] - o, e, p1[1]], [p0[0] - 0.2, e, p0[1] - o], N)
  for (const [a, b] of [[L, R], [A, L], [B, R], [R, N]]) k.rod(a[0], a[1] + 0.03, a[2], b[0], b[1] + 0.03, b[2], 0.075, '#7d8182', 6) // prettier-ignore
  k.box(w / 2, e - 0.06, o / 2 + 0.02, w + 0.5, 0.14, o, '#e6e1d3')
  k.box(w / 2, e - 0.0, o + 0.05, w + 0.6, 0.1, 0.11, '#2b2c2c')
  k.box(-o / 2, e - 0.06, -2.72, o, 0.14, 5.7, '#e6e1d3')
  stack(k, { x: 5.0, z: -4.5, wide: 0.6, long: 1.8, low: y + 8.2, top: y + 10.5, pots: 4, brick: coat('gault:#a08d69'), across: true }) // prettier-ignore
  stack(k, { x: w - 0.5, z: -4.4, wide: 0.55, long: 0.95, low: y + 7.3, top: y + 9.6, pots: 2, brick: coat('gault:#a08d69') }) // prettier-ignore
}
