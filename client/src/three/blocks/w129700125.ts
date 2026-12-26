import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, ground, plane, side, type Item } from '../regional/catharineParts'
import {
  along,
  door,
  eavesBoard,
  onFront,
  ridge as crest,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { shopfront } from '../regional/gwydirShopParts'
import { coat, flat } from '../regional/homeFinish'
import { boxAlong, lid } from '../regional/sturtonParts'
import { casement, edgeless, posters, sashAt, shopGap, slabs, white } from '../regional/thodayCornerParts'
import type { BuildingDetail } from './types'

// 197 and 199 Mill Road: pale gault brick over two shops, with long flat rooms behind. The
// picture of 31 August 2021 at https://capturingcambridge.org/mill-road-area/mill-road/195-mill-road/
// shows only the left end: the brick, the board of the eaves, a white window, a yellow board on red
// over grey doors. The next house with the blue door is 201 on that site and stands outside this
// outline. Eaves, ridge and the two flat roofs follow the height survey. The rest of the
// front, the right hand shop and the walls behind are estimates, and no shop is named.
const brick = coat('gault:#b79f74'),
  slates = coat('slate:#62646a'),
  felt = flat('#5a5d61'),
  bands: Bands = [[99, brick]]
const eaves = 7.45,
  ridge = 9.4,
  mid = 3.75,
  back = 2 * mid,
  m = (ridge - eaves) / mid,
  /** Flat roofs behind, and where the first one ends. */
  tall = 7.4,
  low = 4.62,
  step = 18.5
const gutter = '#1f2226'

function front(k: Kit, s: Site) {
  const w = s.width,
    foot = s.foot([0, 0], [w, 0])
  edgeless(k, () =>
    side(
      k,
      s,
      [0, 0],
      [w, 0],
      {
        tops: eaves,
        bands,
        items: [
          shopGap(0, 5.55, foot, 3.82),
          shopGap(5.55, w, foot, 3.7),
          ...[1.4, 4.1, 7, 9.7].map((x) => sashAt(x, 1.02, 4.72, 6.3, { tint: '#d8d3c6' })),
        ],
      },
      () => {
        for (const x of [1.4, 4.1, 7, 9.7]) k.box(x, 6.4, 0.012, 1.4, 0.2, 0.024, '#c9b283')
        eavesBoard(k, [0, 0], [w, 0], eaves, { trim: '#e4e1d8', gutter, out: 0.2, drop: 0.1 })
        k.box(0.55, 5.86, 0.07, 0.34, 0.26, 0.13, '#dcdbd4')
      }
    )
  )
  const split = 5.55
  shopfront(k, {
    span: [0.02, split],
    floor: s.grade(2.5, 0.3) + 0.05,
    foot,
    top: 3.12,
    board: 0.72,
    paint: '#cf1730',
    shade: '#a51126',
    fascia: '#efcb1c',
    transom: 2.2,
    consoles: false,
    ends: [false, false],
    seed: 2,
    back: '#8f8a80',
    bays: [
      { at: [0.42, 1.36], solid: '#55575d' },
      { at: [1.5, 2.3], solid: '#55575d' },
      { at: [2.5, 5.35], sill: 0.42, cols: 2 },
    ],
  })
  posters(k, [
    [3.2, 1.35, 0.6, 1.25],
    [4.7, 1.35, 0.6, 1.25],
  ])
  k.box(0.2, (foot + 3.12) / 2, 0.055, 0.38, 3.12 - foot, 0.03, '#17181a')
  shopfront(k, {
    span: [split + 0.02, w - 0.02],
    floor: s.grade(8, 0.3) + 0.05,
    foot,
    top: 3.12,
    board: 0.6,
    paint: '#dedbd0',
    shade: '#b9b5a8',
    fascia: '#3e4a4c',
    transom: 2.3,
    consoles: false,
    seed: 6,
    back: '#9a948a',
    bays: [
      { at: [5.95, 7.85], sill: 0.5, cols: 2, stock: 'blind' },
      { at: [8, 8.95], door: 1, recess: 0.4 },
      { at: [9.1, 10.7], sill: 0.5, cols: 2, stock: 'blind' },
    ],
  })
  for (const y of [3.17, 3.79]) k.box(split / 2, y, 0.125, split - 0.1, 0.03, 0.012, '#e9e6d6')
}

/** Top of a side wall under the pitched roof. */
const gable: Vec2[] = [
  [0, eaves],
  [mid, ridge],
  [back, eaves],
]

function behind(k: Kit, s: Site) {
  const [e0, e1, e2, e3, w4, w5, w0] = s.ring
  const over: Bands = [
    [eaves, brick],
    [99, brick],
  ]
  const window = (at: number, y: number) => casement(at, 1.3, y, y + 1.15)
  const entry = (at: number, w: number): Item => ({
    from: at - w / 2,
    to: at + w / 2,
    top: 2.15,
    deep: 0.12,
    paint: (k, o) => door(k, o, { paint: '#4b5658', frame: white, kind: 'boards', step: '#9d978b' }),
  })
  // East side.
  const a = along(e0, e1, back),
    b = along(e0, e1, step)
  side(k, s, e0, a, { tops: gable, bands: over })
  side(k, s, a, b, { tops: tall, bands, items: [window(4, 4.7), window(8, 4.7)] })
  side(k, s, b, e1, { tops: low, bands, items: [window(3, 1.6), window(7.5, 1.6)] })
  // Ends of the low rooms.
  side(k, s, e1, e2, { tops: low, bands, items: [window(3, 1.5)] })
  side(k, s, e2, e3, { tops: low, bands })
  side(k, s, e3, w4, { tops: low, bands, items: [entry(1.6, 1), window(3.9, 1.4)] })
  // West side, in the open behind 195.
  const c = along(w4, w5, Math.hypot(w5[0] - w4[0], w5[1] - w4[1]) - (step + w5[1])),
    d = along(w0, w5, back)
  side(k, s, w4, c, { tops: low, bands, items: [window(4, 1.6)] })
  side(k, s, c, w5, { tops: tall, bands, items: [window(3, 4.7)] })
  side(k, s, w5, d, { tops: tall, bands })
  side(k, s, d, w0, { tops: gable, bands: over })
  // Upper wall over the low roof.
  side(k, s, b, c, { tops: tall, bands, base: low - 0.1, items: [window(3, 5.3), window(7.6, 5.3)] })
  lid(k, [a, b, c, w5, d], tall, felt)
  lid(k, [b, e1, e2, e3, w4, c], low, felt)
  for (const [p, q, y] of [
    [a, b, tall],
    [b, c, tall],
    [c, w5, tall],
    [b, e1, low],
    [e1, e2, low],
    [e2, e3, low],
    [e3, w4, low],
    [w4, c, low],
  ] as [Vec2, Vec2, number][])
    boxAlong(k, p, q, y - 0.06, 0.14, 0.16, -0.05, '#83888b')
  const o = 0.2,
    w = s.width,
    face = (z: number) => ridge - m * Math.abs(z + mid)
  plane(k, s, slates, eaves, [0, face(o), o], [w, face(o), o], [w, ridge, -mid], [0, ridge, -mid])
  plane(
    k,
    s,
    slates,
    eaves,
    [w, tall - 0.02, -back - 0.05],
    [0, tall - 0.02, -back - 0.05],
    [0, ridge, -mid],
    [w, ridge, -mid]
  )
  crest(k, [0, ridge, -mid], [w, ridge, -mid], '#55575c')
  downpipe(k, 0.1, 4.2, eaves - 0.15, 0.09, gutter, 0.045)
  // Tarmac of the yard towards the lane.
  ground(k, 0.012, 'asphalt:#a5a29d', [w4[0], w4[1]], [e3[0], e3[1]], [e3[0], e3[1] - 3], [w4[0], w4[1] - 3])
}

export default {
  id: 'w129700125',
  name: '197 and 199 Mill Road',
  view: [1972.6, 757, 1975.7, 745.3, 3.8],
  mass(k, b) {
    onFront(k, b, 6, (s) => {
      slabs(k, s.width, 4.6)
      front(k, s)
      behind(k, s)
    })
    return true
  },
} satisfies BuildingDetail
