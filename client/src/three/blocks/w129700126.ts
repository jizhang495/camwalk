import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side } from '../regional/catharineParts'
import { lights, onFront, opening, type Bands, type Site } from '../regional/gwydirParts'
import { shopfront } from '../regional/gwydirShopParts'
import { coat, flat, type Point } from '../regional/homeFinish'
import { flatRoof } from '../regional/stMartinParts'
import { boxAlong, hoop } from '../regional/sturtonParts'
import { arched, edgeless, posters, sashAt, shopGap, slabs, white } from '../regional/thodayCornerParts'
import { hoops } from '../regional/thodayCornersPlan'
import type { BuildingDetail } from './types'

// 195 Mill Road: a brown gault house with red arches over its windows and a tiled mansard
// added behind the front wall. The picture of 31 August 2021 at
// https://capturingcambridge.org/mill-road-area/mill-road/195-mill-road/ shows the whole front,
// John Sutton's view of 19 November 2022 its side: https://www.geograph.org.uk/photo/7345152.
// The boards of the shop are left without a name. The flat roof follows the height survey. The
// back wall is an estimate.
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
  shopfront(k, {
    span: [0.02, w - 0.02],
    floor: s.grade(3.5, 0.3) + 0.05,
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
    back: '#8f8a80',
    bays: [
      { at: [0.5, 1.42], door: 1, recess: 0.1 },
      { at: [1.56, 2.85], sill: 0.42, cols: 1 },
      { at: [3.36, 5.76], sill: 0.42, cols: 1 },
      { at: [5.92, 6.72], solid: '#55575d' },
    ],
  })
  posters(k, [
    [2.5, 0.95, 0.56, 1.25],
    [4.75, 0.95, 0.72, 1.3],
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
      if (k.scope === 'district') for (const [x, z] of hoops) hoop(k, x, z, 0)
    })
    return true
  },
} satisfies BuildingDetail
