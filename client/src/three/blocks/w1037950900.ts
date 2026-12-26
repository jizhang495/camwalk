import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  awning,
  board,
  chimney,
  fascia,
  felt,
  flat,
  paintedBrick,
  pipe,
  raise,
  sash,
  shopHole,
  slate,
  wallOn,
  type Bay,
} from '../regional/eastRoadParts'
import { axes } from '../regional/quaysidePlan'
import { box, crest, eachWall, gutter, iron, slopes, walling } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// 39b to 43 Burleigh Street: small white painted houses with a shop in each.
// The upper floors of 40a and 40 are scaled from Keith Edkins’ view of
// 28 January 2010. The grey front of 39b with the letters of the snooker club
// is from a view of 2026, the blue wall at the far end from 16 July 2023 and the
// low shops of 41 to 43 from 22 February 2008.
// https://www.geograph.org.uk/photo/1681864
// https://capturingcambridge.org/the-kite/east-road/171-174-east-road/
// https://www.geograph.org.uk/photo/7826233
// https://www.geograph.org.uk/photo/710661
// Shops change often. Their fronts and colours below the first floor are
// estimates and the boards are blank. So are the backs. Heights follow the
// Environment Agency survey of 2019, in which the upper walls of 41 to 43 stand
// behind their shops.
const slateGrey = 'matte:#43474c',
  blue = 'paintedStock:#43609a',
  eaves = 5.55,
  ridge = 7.3,
  mid = 3.45,
  deep = 7.1,
  /** Where the lower houses begin, and how far they stand behind their shops. */
  step = 15.6,
  set = 1.55,
  shop = 3.2,
  low = 5,
  crown = 6.4,
  peak = 4.4,
  yard = 2.7

type House = {
  l: number
  r: number
  paint: string
  board: string
  bays: Bay[]
  awning?: string
  stall?: string
}
const houses: House[] = [
  {
    l: 0,
    r: 5.2,
    paint: 'enamel:#26292c',
    board: 'matte:#33373b',
    bays: [
      { w: 1.3, kind: 'door', transom: 2.15 },
      { w: 1.1, kind: 'panel', paint: '#d5d4ce' },
      { w: 2.2, kind: 'panel', paint: 'matte:#43474c' },
    ],
  },
  {
    l: 5.2,
    r: 10.5,
    paint: 'enamel:#22262a',
    board: 'enamel:#202326',
    bays: [
      { w: 0.95, kind: 'door', transom: 2.1, paint: 'enamel:#a3262b' },
      { w: 1.35, stall: 0.4 },
      { w: 1.15, kind: 'door', transom: 2.1 },
      { w: 1.35, stall: 0.4 },
    ],
  },
  {
    l: 10.5,
    r: 15.6,
    paint: '#dfddd5',
    board: 'enamel:#a02b2a',
    stall: 'enamel:#25282a',
    bays: [
      { w: 0.95, kind: 'door', transom: 2.05 },
      { w: 2.55, stall: 0.5, transom: 2.05, lights: 3 },
      { w: 1.05, kind: 'door', transom: 2.05 },
    ],
  },
  {
    l: 15.6,
    r: 20.2,
    paint: 'enamel:#2d5b3a',
    board: 'enamel:#2f6b41',
    bays: [
      { w: 2.05, stall: 0.5, transom: 2.05, lights: 2 },
      { w: 1, kind: 'door', transom: 2.05 },
      { w: 1.05, stall: 0.5, transom: 2.05 },
    ],
  },
  {
    l: 20.2,
    r: 24.69,
    paint: '#e4e2dc',
    board: '#dcd9d1',
    awning: 'matte:#2b2d30',
    bays: [
      { w: 0.95, kind: 'door', transom: 2.05 },
      { w: 3, stall: 0.5, transom: 2.05, lights: 3 },
    ],
  },
]

function front(k: Kit, w: number, base: number, ground: (x: number) => number) {
  const g = ground(8)
  const holes = houses.map((h) => {
    const wide = h.bays.reduce((s, b) => s + b.w, 0),
      mid = (h.l + h.r) / 2
    return shopHole({
      l: mid - wide / 2,
      foot: ground(mid) + 0.03,
      top: ground(mid) + 2.55,
      paint: h.paint,
      stall: h.stall,
      bays: h.bays,
    })
  })
  const pane = (x: number, modern: boolean) =>
    sash(
      x,
      g + 3.72,
      modern ? 1.12 : 0.98,
      1.52,
      modern ? { cols: 1, rails: [0.68], paint: '#eceef0' } : { cols: 1, paint: '#d6d4cd' }
    )
  walling(k, box(0, base, step, eaves), paintedBrick, [
    pane(6.6, true),
    pane(9.4, true),
    pane(12, false),
    pane(14.4, false),
    ...holes.slice(0, 3),
  ])
  walling(k, box(step, base, w, shop + 0.1), paintedBrick, holes.slice(3))
  for (const h of houses) {
    const n = ground((h.l + h.r) / 2),
      r = Math.min(h.r, w)
    if (h.l > 0) {
      fascia(k, [h.l + 0.16, r - 0.16], [n + 2.58, n + 3.22], h.board)
      for (const u of [h.l + 0.13, r - 0.13]) board(k, u - 0.11, u + 0.11, n - 0.1, n + 2.58, 0.07, h.paint)
    }
    if (h.awning) awning(k, [h.l + 0.3, r - 0.3], n + 2.56, 1, 0.35, h.awning)
  }
  // Grey cladding of 39b with raised letters.
  board(k, 0.03, 5.17, g + 3.5, eaves - 0.02, 0.09, slateGrey)
  board(k, 0.03, 5.17, g + 3.42, g + 3.5, 0.14, 'matte:#2a2d30')
  board(k, 0.03, 5.17, g + 2.6, g + 3.42, 0.11, 'matte:#33373b')
  k.sign(2.6, g + 4.45, 0.1, 3.5, 1.2, "WT'S", 'transparent', '#e6e6e2', 0, {
    border: false,
    font: '"Arial Narrow",Arial,sans-serif',
    weight: 900,
    height: 0.95,
    tracking: 0.06,
    raised: true,
    pixelsPerMetre: 300,
  })
  for (const x of [5.2, 10.5]) pipe(k, x, ground(x) + 3.3, eaves - 0.1)
  pipe(k, step - 0.12, ground(step), eaves - 0.1)
  k.at(5.2, 0, 0, 0, () => gutter(k, step - 5.2, eaves - 0.03, 0.22, iron, 0))
  gutter(k, 5.2, eaves - 0.03, 0.24, iron, 0)
  k.box(8, g + 4.75, 0.02, 0.24, 0.17, 0.03, '#8b8a84')
  k.box(13.2, g + 5.1, 0.02, 0.24, 0.17, 0.03, '#8b8a84')
}

const model: BuildingDetail = {
  id: 'w1037950900',
  name: '39b to 43 Burleigh Street',
  view: [1118.2, -163.2, 1108.6, -156.7, 3.9],
  wall: paintedBrick,
  roof: 'slate:#8d9197',
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 8) return false
    const f = axes(p[5], p[6]),
      q = p.map(f.local),
      end = f.w,
      far = (s: number) => q[6][0] + ((q[7][0] - q[6][0]) * s) / q[7][1]
    eachWall(k, site, p, (w, i, base, ground) => {
      if (i === 5) front(k, w, base, ground)
      else if (i === 7 || i <= 3) {
        const g = ground(w / 2)
        walling(k, box(0, base, w, yard), 'gault:#a08d6a')
        k.box(w / 2, yard + 0.04, -0.09, w, 0.1, 0.24, 'metal:#8d9499')
        if (i === 7) k.box(2.4, g + 1.1, 0.03, 1.1, 2.2, 0.06, 'matte:#474d4b')
      }
    })
    const rim = eaves - 0.1
    slopes(
      k,
      f,
      [
        [
          [0, -0.22, rim],
          [step, -0.22, rim],
          [step, mid, ridge],
          [0, mid, ridge],
        ],
        [
          [step, deep + 0.1, rim],
          [0, deep + 0.1, rim],
          [0, mid, ridge],
          [step, mid, ridge],
        ],
        [
          [step, set - 0.22, low - 0.08],
          [end, set - 0.22, low - 0.08],
          [end, peak, crown],
          [step, peak, crown],
        ],
        [
          [end, deep + 0.1, low - 0.08],
          [step, deep + 0.1, low - 0.08],
          [step, peak, crown],
          [end, peak, crown],
        ],
      ],
      slate
    )
    crest(k, f, [0, mid, ridge], [step, mid, ridge])
    crest(k, f, [step, peak, crown], [end, peak, crown])
    // End of the taller houses above the lower ones.
    wallOn(k, f, [step, 0], [step, deep], () => {
      const line: Vec2[] = [
        [0, 2.9],
        [deep, 2.9],
        [deep, eaves],
        [mid, ridge - 0.03],
        [0, eaves],
      ]
      walling(k, line, paintedBrick)
    })
    // Upper fronts of 41 to 43, and the flat roofs of their shops.
    wallOn(k, f, [step, set], [20.2, set], (w) => {
      walling(k, box(0, shop - 0.1, w, low), paintedBrick, [
        sash(1.35, shop + 0.42, 0.95, 1.15, { cols: 1, paint: '#d6d4cd' }),
        sash(3.3, shop + 0.42, 0.95, 1.15, { cols: 1, paint: '#d6d4cd' }),
      ])
      gutter(k, w, low - 0.03, 0.2, iron, 0)
    })
    wallOn(k, f, [20.2, set], [end - 0.2, set], (w) => {
      walling(k, box(0, shop - 0.1, w, low), blue, [
        sash(1.2, shop + 0.42, 0.95, 1.15, { cols: 1 }),
        sash(3.1, shop + 0.42, 0.95, 1.15, { cols: 1 }),
      ])
      gutter(k, w, low - 0.03, 0.2, iron, 0)
      pipe(k, 0.1, shop, low - 0.1)
    })
    flat(
      k,
      f,
      [
        [step, 0.05],
        [end, 0.05],
        [end, set + 0.05],
        [step, set + 0.05],
      ],
      shop
    )
    // Backs above the low ranges and the yard.
    raise(
      k,
      f,
      [
        [step, deep],
        [0, deep],
      ],
      [yard - 0.1, eaves],
      paintedBrick,
      [[2, 5.6, 9.4, 13].map((x) => sash(x, 3.6, 0.95, 1.3))]
    )
    raise(
      k,
      f,
      [
        [far(deep), deep],
        [step, deep],
      ],
      [yard - 0.1, low],
      paintedBrick,
      [[2, 6].map((x) => sash(x, 3.3, 0.95, 1.2))]
    )
    flat(k, f, [[q[3][0], deep - 0.1], [far(deep), deep - 0.1], q[7], q[0], q[1], q[2], q[3]], yard, felt)
    const pots: [number, number][] = [
      [5.2, 2],
      [10.5, 4],
      [step, 3],
    ]
    for (const [s, n] of pots)
      chimney(k, f, [s, mid + 0.2], [ridge - 0.6, ridge + 1.1], [0.62, 0.5 + n * 0.32], 'gault:#a18f70', n)
    chimney(k, f, [20.2, peak], [crown - 0.4, crown + 1.1], [0.6, 1.1], 'gault:#a18f70', 2)
    return true
  },
}
export default model
