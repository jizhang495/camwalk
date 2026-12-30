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
import { munchbox, oscar, urbanHair, vapeology } from './burleighReturnDisplays'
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
// The May 2026 views show four trading fronts beside the narrow WT’s
// entrance and the separate red door at 40A. The green front predates
// Munchbox. That fit-out, the lettering and all room depths are estimates.
// https://capturingcambridge.org/the-kite/burleigh-street/40-burleigh-street/
// https://capturingcambridge.org/the-kite/burleigh-street/42-burleigh-street/
// https://www.loopnet.com/Listing/40-Burleigh-St-Cambridge/22206304/
// Heights follow the Environment Agency survey of 2019. The lower houses stand
// behind their shops.
const slateGrey = 'matte:#5f6369',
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
  tenant?: (k: Kit) => void
  stall?: string
}
const houses: House[] = [
  {
    l: 0,
    r: 2.8,
    paint: 'enamel:#26292c',
    board: 'matte:#4b4f54',
    bays: [
      { w: 1.3, kind: 'door', transom: 2.15 },
      { w: 0.9, kind: 'panel', paint: 'matte:#5f6369' },
    ],
  },
  {
    l: 2.8,
    r: 7.1,
    paint: 'enamel:#ce3538',
    board: 'enamel:#202326',
    tenant: oscar,
    bays: [
      { w: 0.84, stall: 0.11, transom: 2.1 },
      { w: 1.06, kind: 'door', transom: 2.22, paint: 'metal:#655e58' },
      { w: 1.88, stall: 0.13 },
    ],
  },
  {
    l: 7.1,
    r: 11.5,
    paint: 'enamel:#448e65',
    board: 'enamel:#44945b',
    tenant: munchbox,
    bays: [
      { w: 0.97, stall: 0.09, transom: 2.16 },
      { w: 1.94, kind: 'door', transom: 2.16 },
      { w: 0.97, stall: 0.09, transom: 2.16 },
    ],
  },
  {
    l: 11.5,
    r: 15.6,
    paint: 'metal:#b9bec2',
    board: 'enamel:#ffc625',
    tenant: vapeology,
    bays: [
      { w: 1.45, stall: 0.12, transom: 2.1 },
      { w: 1.37, kind: 'door', transom: 2.1 },
      { w: 0.76, stall: 0.12, transom: 2.1 },
    ],
  },
  {
    l: 15.6,
    r: 20.2,
    paint: 'enamel:#20242a',
    board: 'enamel:#252a34',
    tenant: urbanHair,
    bays: [
      { w: 0.7, stall: 0.11 },
      { w: 1.03, kind: 'door', transom: 2.18 },
      { w: 2.35, stall: 0.11 },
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
      glass: h.tenant ? 'plateGlass:#a1b7be' : undefined,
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
    pane(3.95, true),
    pane(5.95, true),
    pane(8.1, false),
    pane(10.35, false),
    pane(12.55, true),
    pane(14.55, true),
    ...holes.slice(0, 4),
  ])
  walling(k, box(step, base, w, shop + 0.1), paintedBrick, holes.slice(4))
  for (const h of houses) {
    const n = ground((h.l + h.r) / 2),
      r = Math.min(h.r, w)
    if (h.l > 0) {
      fascia(k, [h.l + 0.16, r - 0.16], [n + 2.58, n + 3.22], h.board)
      for (const u of [h.l + 0.13, r - 0.13]) board(k, u - 0.11, u + 0.11, n - 0.1, n + 2.58, 0.07, h.paint)
    }
    const furnish = h.tenant
    if (furnish) k.at((h.l + r) / 2, n + 0.065, -0.174, 0, () => furnish(k))
    if (h.awning) awning(k, [h.l + 0.3, r - 0.3], n + 2.56, 1, 0.35, h.awning)
  }
  // Grey cladding of 39b with raised letters.
  board(k, 0.03, 2.77, g + 3.5, eaves - 0.02, 0.09, slateGrey)
  board(k, 0.03, 2.77, g + 3.42, g + 3.5, 0.14, 'matte:#2a2d30')
  board(k, 0.03, 2.77, g + 2.6, g + 3.42, 0.11, 'matte:#4b4f54')
  k.sign(1.4, g + 4.45, 0.1, 2.25, 1.2, "WT'S", 'transparent', '#e6e6e2', 0, {
    border: false,
    font: '"Arial Narrow",Arial,sans-serif',
    weight: 900,
    height: 0.95,
    tracking: 0.06,
    raised: true,
    pixelsPerMetre: 300,
  })
  for (const x of [2.8, 7.1, 11.5]) pipe(k, x, ground(x) + 3.3, eaves - 0.1)
  pipe(k, step - 0.12, ground(step), eaves - 0.1)
  k.at(2.8, 0, 0, 0, () => gutter(k, step - 2.8, eaves - 0.03, 0.22, iron, 0))
  gutter(k, 2.8, eaves - 0.03, 0.24, iron, 0)
  k.box(9.3, g + 4.75, 0.02, 0.24, 0.17, 0.03, '#8b8a84')
  k.box(13.55, g + 5.1, 0.02, 0.24, 0.17, 0.03, '#8b8a84')
}

const model: BuildingDetail = {
  id: 'w1037950900',
  name: '39b to 43 Burleigh Street',
  view: [1109.6, -168.2, 1106.7, -158.6, 3.9],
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
      walling(k, box(0, shop - 0.1, w, low), 'paintedStock:#505563', [
        sash(1.35, shop + 0.42, 0.95, 1.15, { cols: 2, paint: '#26262a' }),
        sash(3.3, shop + 0.42, 0.95, 1.15, { cols: 2, paint: '#26262a' }),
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
