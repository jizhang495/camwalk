import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side } from '../regional/catharineParts'
import { lights, onFront, opening, type Bands, type Site } from '../regional/gwydirParts'
import { shopfront } from '../regional/gwydirShopParts'
import { coat, flat, type Point } from '../regional/homeFinish'
import { bicycle } from '../regional/millTenisonShops'
import { lightBicycle } from '../regional/stEdmundsCycles'
import { flatRoof } from '../regional/stMartinParts'
import { boxAlong, hoop } from '../regional/sturtonParts'
import {
  arched,
  edgeless,
  letters,
  posters,
  sashAt,
  shopGap,
  slabs,
  white,
} from '../regional/thodayCornerParts'
import { hoops, pillars } from '../regional/thodayCornersPlan'
import { cyclePlinth, workshop } from './cycleKingShowroom'
import { lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// 195 Mill Road: a brown gault house with red arches over its windows and a tiled mansard
// added behind the front wall. The picture of 31 August 2021 at
// https://capturingcambridge.org/mill-road-area/mill-road/195-mill-road/ shows the whole front,
// John Sutton's view of 19 November 2022 its side: https://www.geograph.org.uk/photo/7345152.
// The name on the board, the projecting sign and the row of bicycles are in the first picture. The
// telephone number on the board is left out. The flat roof follows the height survey. The back wall
// is an estimate.
const brick = coat('gault:#9b8055'),
  red = coat('brick:#97402f'),
  dark = '#4a3a39',
  tiles = coat('plain:#8a6b4c'),
  lead = '#80868c',
  felt = flat('#5a5d61'),
  bands: Bands = [[99, brick]]
const parapet = 6.28,
  top = 8.35,
  behind = 1,
  shop = 2.55
const crimson = '#d3202c',
  ink = '#1d1c1a'
const slab = { font: '900 1em "Roboto Slab", Rockwell, Georgia, serif' },
  plain = { font: '700 1em Arial, Helvetica, sans-serif' }

/** Name on the yellow board, and the sign that stands out from the wall at its right end. */
function names(k: Kit, w: number) {
  const z = 0.134
  letters(k, 'CYCLE', 1.98, shop + 0.6, z, 2.1, 0.58, crimson, slab)
  letters(k, 'KING', 4.86, shop + 0.6, z, 1.9, 0.58, crimson, slab)
  bicycle(k, 3.48, shop + 0.53, z, 0.14, ink, 1.4)
  letters(k, 'CUSTOMERS CAR PARK', 1.78, shop + 0.28, z, 1.9, 0.15, ink, plain)
  letters(k, 'AT REAR OF THE SHOP', 1.78, shop + 0.13, z, 1.9, 0.15, ink, plain)
  letters(k, '195', w - 0.42, 3.86, 0.03, 0.26, 0.13, ink, plain)
  k.box(w - 0.42, 3.86, 0.012, 0.32, 0.2, 0.024, '#ecebe6')
  const [x, y, out] = [w - 0.16, 4.3, 0.55]
  k.box(x, y, out, 0.2, 0.74, 0.72, '#e8e6df')
  k.box(x, y + 0.2, 0.1, 0.05, 0.05, 0.2, '#3a3c3e')
  k.box(x, y - 0.2, 0.1, 0.05, 0.05, 0.2, '#3a3c3e')
  for (const s of [-1, 1])
    k.at(x + s * 0.101, 0, out, (s * Math.PI) / 2, () => {
      k.box(0, y, 0.004, 0.64, 0.66, 0.008, '#efcb1c')
      letters(k, 'CYCLE', 0, y + 0.2, 0.012, 0.5, 0.17, crimson, slab)
      letters(k, 'KING', 0, y - 0.21, 0.012, 0.42, 0.17, crimson, slab)
      bicycle(k, 0, y - 0.03, 0.012, 0.075, ink, 1.4)
    })
}

/** Bicycles for sale at the hoops, and printed pillars beside them. */
function stock(k: Kit, s: Site) {
  hoops.forEach(([x, z], i) => {
    hoop(k, x, z, 0)
    for (const side of [-1, 1])
      k.at(x + side * 0.24, s.grade(x, z), z, (side * Math.PI) / 2, () => lightBicycle(k, i * 4 + side + 1))
  })
  for (const { at, wide, high, tint, text } of pillars)
    k.at(at[0], s.grade(...at), at[1], 0, () => {
      k.box(0, (high - 0.14) / 2, 0, wide, high - 0.14, wide, tint)
      k.box(0, high - 0.07, 0, wide, 0.14, wide, '#eceae4')
      for (const turn of [0, 1, 2, 3])
        k.at(0, 0, 0, (turn * Math.PI) / 2, () =>
          text.forEach((word, i) =>
            letters(k, word, 0, high - 0.33 - i * 0.17, wide / 2 + 0.006, wide - 0.05, 0.13, '#f3f2ee', plain)
          )
        )
    })
}

/** Window in a lead box on the steep tiles. */
function dormer(k: Kit, x: number, w: number) {
  const [a, b, front, back] = [6.42, 7.98, -0.14, -1]
  k.box(x, (a + b) / 2, (front + back) / 2 - 0.02, w, b - a, front - back - 0.04, lead)
  k.box(x, b + 0.03, (front + back) / 2 + 0.03, w + 0.14, 0.07, front - back + 0.1, lead)
  k.at(x, 0, front + 0.075, 0, () =>
    lights(k, opening(0, w - 0.1, a + 0.02, b - 0.03, 0.1), {
      frame: white,
      parts: 1,
      transom: (a + b) / 2 + 0.02,
    })
  )
  k.box(x, a - 0.02, front + 0.03, w, 0.07, 0.14, white)
}

function front(k: Kit, s: Site) {
  const w = s.width
  edgeless(k, () =>
    side(
      k,
      s,
      [0, 0],
      [w, 0],
      {
        tops: parapet,
        bands,
        items: [
          shopGap(0, w, s.foot([0, 0], [w, 0]), 3.45),
          ...[1.68, 4.12, 5.9].map((x) => arched(x, 0.97, 3.66, 5.34, red)),
        ],
      },
      () => {
        k.box(w / 2, parapet + 0.05, -0.08, w, 0.12, 0.28, dark)
        for (let i = 0; i < w / 0.24 - 1; i++)
          k.box(0.12 + i * 0.24, parapet + 0.05, 0.063, 0.012, 0.118, 0.012, '#33282a')
        k.box(w / 2, 3.56, 0.1, w, 0.04, 0.22, lead, 0.25)
        downpipe(k, 0.26, 3.6, 5.75, 0.08, '#1f2124', 0.045)
        k.box(0.26, 5.82, 0.1, 0.2, 0.2, 0.18, '#1f2124')
        k.box(2.86, 3.98, 0.05, 0.16, 0.32, 0.09, '#e4e1d6')
      }
    )
  )
  const floor = s.grade(3.5, 0.3) + 0.05
  shopfront(k, {
    span: [0.02, w - 0.02],
    floor,
    room: 'fitted',
    foot: s.foot([0, 0], [w, 0]),
    top: shop,
    board: 0.92,
    paint: '#cf1730',
    shade: '#a51126',
    fascia: '#efcb1c',
    transom: 2.16,
    consoles: false,
    ends: [false, true],
    seed: 3,
    bays: [
      { at: [0.5, 1.42], door: 1, recess: 0.1 },
      { at: [1.56, 2.85], sill: 0.42, cols: 1 },
      { at: [3.36, 5.76], sill: 0.42, cols: 1 },
      { at: [5.92, 6.72], solid: '#55575d' },
    ],
  })
  k.at(0, floor, 0, 0, () => {
    k.at(w / 2 + 0.13, 0, 0, 0, () => lining(k, w - 0.48, shop - floor, 4.65, '#cbc1ac', '#70685e'))
    cyclePlinth(k, 4.47, -1.01, -0.095, 2, 0.62)
    cyclePlinth(k, 2.37, -1.56, 0.91, 4, 0.46)
    workshop(k)
  })
  posters(k, [
    [2.56, 1.49, 0.43, 0.63],
    [4.79, 1.73, 0.52, 0.42],
  ])
  for (const [x, w] of [
    [1.85, 0.36],
    [5.4, 0.42],
    [3.65, 0.4],
  ])
    k.box(x, 1.75, -0.1, w, 0.55, 0.012, '#d5dad6')
  // White posters on two posts, and the pale edge of the board.
  for (const [x, wide] of [
    [0.24, 0.36],
    [3.1, 0.38],
  ])
    k.box(x, 1.6, 0.052, wide, 1.75, 0.012, '#e6e3dc')
  for (const y of [shop + 0.05, shop + 0.87]) k.box(w / 2, y, 0.125, w - 0.08, 0.035, 0.012, '#e9e6d6')
  names(k, w)
  const slope = (top - parapet) / behind
  const at = (...f: Point[]) => plane(k, s, tiles, parapet, ...f)
  at([0.2, parapet, 0], [w, parapet, 0], [w, top, -behind], [0.2, top, -behind])
  k.box(w / 2, top + 0.04, -behind + 0.05, w - 0.2, 0.1, 0.2, '#3c3f43')
  dormer(k, 2.05, 1.16)
  dormer(k, 5.3, 1.22)
  // Brick end of the mansard towards 193, with a dark coping.
  for (const [x, turn] of [
    [0, -Math.PI / 2],
    [0.22, Math.PI / 2],
  ])
    k.at(x, 0, turn < 0 ? -1.3 : 0, turn, () => {
      const c = turn < 0 ? (d: number) => 1.3 - d : (d: number) => d
      const up = parapet + slope * 1.02 + 0.14
      side(k, s, [0, 0], [1.3, 0], {
        base: parapet - 0.1,
        bands: [
          [parapet + 0.14, brick],
          [99, brick],
        ],
        tops: (
          [
            [c(0), parapet + 0.14],
            [c(1.02), up],
            [c(1.3), up],
          ] as Vec2[]
        ).sort((a, b) => a[0] - b[0]),
      })
    })
  const long = Math.hypot(1.02, slope * 1.02)
  k.box(0.11, parapet + 0.17 + slope * 0.51, -0.5, 0.3, 0.09, long, dark, Math.atan(slope))
  k.box(0.11, parapet + slope * 1.02 + 0.17, -1.15, 0.3, 0.08, 0.36, dark)
}

function sides(k: Kit, s: Site) {
  const w = s.width,
    [, b1, b2] = s.ring
  side(k, s, b2, [0, 0], {
    tops: [
      [0, top],
      [-b2[1] - behind, top],
      [-b2[1], parapet],
    ],
    bands,
  })
  side(k, s, [w, 0], b1, {
    tops: [
      [0, parapet],
      [behind, top],
      [-b1[1], top],
    ],
    bands,
  })
  const small = (at: number, low: number) => sashAt(at, 0.95, low, low + 1.35, { tint: '#b3ab9b' })
  side(
    k,
    s,
    b1,
    b2,
    { tops: top, bands, items: [1, 3.7, 6.3].flatMap((y) => [small(1.7, y), small(5, y)]) },
    () => downpipe(k, 3.4, s.grade(3.4, b1[1] - 0.2), top - 0.1, 0.07, '#1f2124', 0.04)
  )
  flatRoof(k, s, [0, w], [b1[1], -behind], top, felt)
  boxAlong(k, b1, b2, top - 0.1, 0.18, 0.1, 0.03, '#3c3f43')
  boxAlong(k, b2, [b2[0], -1.3], top - 0.02, 0.1, 0.22, -0.09, '#3c3f43')
  boxAlong(k, [w, -behind], b1, top - 0.02, 0.1, 0.22, -0.09, '#3c3f43')
}

export default {
  id: 'w129700126',
  name: '195 Mill Road',
  view: [1964.2, 752.2, 1967, 742.2, 3.4],
  mass(k, b) {
    onFront(k, b, 3, (s) => {
      slabs(k, s.width, 4.6)
      front(k, s)
      sides(k, s)
      if (k.scope === 'district') stock(k, s)
    })
    return true
  },
} satisfies BuildingDetail
