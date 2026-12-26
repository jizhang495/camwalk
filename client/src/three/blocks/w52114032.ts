import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, type Point } from '../regional/homeFinish'
import {
  eavesBoard,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  slope,
  stack,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { door, sill } from '../regional/stMatthewsBlocks'
import { boxAlong, lid } from '../regional/sturtonParts'
import { block, dressed, forecourt, iron, jambs, slates, splayed, white } from '../regional/norfolkCorners'
import { wales } from '../regional/norfolkCornersPlan'
import type { BuildingDetail } from './types'

// 105 Norfolk Street and 1a Gwydir Street, the former Prince of Wales, made of
// two houses in 1869 and a public house until the 1950s.
// Seen in photographs of September 2020 and 2022 on
// https://capturingcambridge.org/petersfield/norfolk-street/105-107-norfolk-street-prince-of-wales/ and of
// 22 February 2018 on https://www.geograph.org.uk/photo/5688018, when the white joinery
// was still dark red. Openings are scaled from these. Eaves and ridge follow the
// terrace beside it and the 2019 height survey. The back is an estimate.
const brown = coat('gault:#93815f'),
  sooty = coat('gault:#6f6048'),
  ruddy = coat('gault:#8d7355'),
  lead = '#54565b'
const bands: Bands = [
    [0.55, sooty],
    [2.85, brown],
    [3.45, ruddy],
    [99, brown],
  ],
  dark: Bands = [
    [0.6, sooty],
    [99, coat('gault:#7d6c51')],
  ]
const eaves = 5.1,
  top = 7.1,
  mid = -5.05,
  over = 0.2,
  rise = (top - eaves) / (wales.front - mid),
  lip = eaves - over * rise
const [A, B, C, D, E, F, G, H] = wales.ring
/** Where the gable on Gwydir Street stands at a distance behind the front. */
const east = (z: number) => G[0] + ((z - G[1]) * (H[0] - G[0])) / (H[1] - G[1])
const back: Vec2 = [east(wales.back), wales.back]

function norfolkStreet(k: Kit, s: Site) {
  const foot = s.foot(A, B)
  const shops = [1.55, 3.95].map((x) => opening(x, 1.5, 1.02, 2.58, 0.1, white)),
    upper = [1.6, 4.1].map((x) => opening(x, 0.86, 3.32, 4.72, 0.1, white)),
    entry = opening(5.92, 0.92, s.grade(5.4, -1.2) + 0.1, 2.52, 0.16, white)
  wall(k, s, A, B, { tops: eaves, bands, ops: [...shops, ...upper, entry] }, (w) => {
    for (const o of shops) {
      // Shop window of six panes between pilasters, below a small cornice.
      sash(k, o, { frame: white, lights: 3, glass: 'glass:#39434b' })
      sill(k, o, white, 0.1, 0.1, 0.02)
      for (const d of [-1, 1]) {
        const x = o.x + d * 0.86
        k.box(x, (foot + 2.62) / 2, 0.035, 0.22, 2.62 - foot, 0.07, white)
        k.box(x, foot + 0.24, 0.045, 0.24, 0.48, 0.09, white)
        k.box(x, 2.57, 0.05, 0.25, 0.09, 0.1, white)
      }
      k.box(o.x, 2.7, 0.05, 1.98, 0.26, 0.1, white)
      k.box(o.x, 2.86, 0.09, 2.1, 0.07, 0.18, white)
      k.box(o.x, 2.94, 0.13, 2.22, 0.09, 0.26, white)
      k.box(o.x, 3.0, 0.12, 2.22, 0.035, 0.26, lead, 0.12)
    }
    for (const o of upper) dressed(k, o, white)
    door(k, entry, { paint: '#40507c', frame: white, over: 0.42, step: '#b7b0a2' })
    jambs(k, entry, white, 0.12)
    splayed(k, entry, white, 0.22, 0.12)
    pipe(k, 2.78, foot + 0.05, 3.2, 0.07, iron)
    pipe(k, w - 0.12, foot + 0.05, lip - 0.1, 0.07, iron)
    // Street lamp on its arm.
    k.box(4.02, 5, 0.3, 0.05, 0.05, 0.6, '#b8b9b8', 0.12)
    k.box(4.02, 5.02, 0.75, 0.16, 0.1, 0.44, '#c9cac8', 0.12)
  })
}
function corner(k: Kit, s: Site) {
  const o = opening(0.92, 0.96, 0.98, 2.84, 0.09, white)
  wall(
    k,
    s,
    H,
    A,
    {
      tops: eaves,
      bands: [
        [0.75, brown],
        [2.5, sooty],
        [99, ruddy],
      ],
      ops: [o],
    },
    () => {
      sash(k, o, { frame: white, lights: 2, glass: 'glass:#262e35' })
      jambs(k, o, white, 0.05)
      sill(k, o, white, 0.06, 0.1, 0.1)
      // The painted name of an old landlord on the stone over the window.
      k.box(0.9, 3.04, 0.02, 1.66, 0.28, 0.04, '#a88a70')
      k.sign(0.9, 3.05, 0.042, 1.5, 0.2, 'ERNEST A. GUEST', '#8b6554', '#dccdb6', 0, {
        font: 'Arial,sans-serif',
        weight: 700,
        height: 0.58,
        border: false,
        tracking: 0.05,
      })
    }
  )
}
function gwydirStreet(k: Kit, s: Site) {
  const long = Math.hypot(H[0] - back[0], H[1] - back[1])
  const at = (z: number) => ((z - back[1]) / (H[1] - back[1])) * long
  const peak = at(mid)
  const line: Vec2[] = [
    [0, eaves],
    [peak, top],
    [at(-3.2), eaves + (wales.front + 3.2) * rise],
    [long, eaves],
  ]
  const entry = opening(0.68, 0.84, s.grade(back[0] - 0.3, back[1] + 0.6) + 0.12, 2.6, 0.14, white),
    low = opening(4.25, 0.6, 1.5, 2.72, 0.1, white),
    pair = [0.85, 4.25].map((x) => opening(x, 0.58, 3.72, 4.8, 0.1, white))
  wall(k, s, back, H, { tops: line, bands, ops: [entry, low, ...pair] }, () => {
    door(k, entry, { paint: '#b5232f', frame: white, over: 0.42, step: '#a69d8d' })
    jambs(k, entry, white, 0.13)
    block(k, entry, white, 0.13, 0.13, 0.024)
    for (const o of [low, ...pair]) dressed(k, o, white, { lights: 1 }, 0.05)
    k.cyl(3.9, 1.02, 0.03, 0.1, 0.1, 0.06, '#d9d6cc', 10, Math.PI / 2)
    pipe(k, long - 0.09, s.foot(back, H) + 0.05, eaves - 0.1, 0.07, iron)
    verge(k, line.slice(0, 3), 0.02, '#3a3b3d', 0.07, 0.05)
    stack(k, {
      x: peak + 0.1,
      z: -0.32,
      wide: 0.62,
      long: 1.18,
      low: top - 0.9,
      top: 8.55,
      pots: 3,
      brick: brown,
      clay: '#c48f65',
      across: true,
      tall: 0.42,
    })
  })
  // Low wing with the brown fascia of its old shop.
  const wide = Math.hypot(back[0] - G[0], back[1] - G[1])
  const pairs = [1.3, 3.45].map((x) => opening(x, 1.12, 0.95, 2.28, 0.1, white))
  wall(k, s, G, back, { tops: 3.12, bands: dark, ops: pairs }, () => {
    for (const o of pairs) {
      sash(k, o, { frame: white, lights: 2, glass: 'glass:#6d7579' })
      block(k, o, white, 0.29, 0.08)
      sill(k, o, white, 0.06, 0.09, 0.08)
    }
    k.box(wide / 2, 2.86, 0.03, wide - 0.1, 0.36, 0.06, '#4a3029')
    k.box(wide / 2, 3.06, 0.06, wide, 0.07, 0.12, '#6b5545')
    k.box(wide / 2, 2.68, 0.045, wide - 0.04, 0.05, 0.09, '#6b5545')
  })
}
function rear(k: Kit, s: Site) {
  const span = C[0] - back[0]
  const ops = [
    opening(1.2, 0.9, 1, 2.3),
    opening(3.1, 0.9, s.grade(3.2, -9) + 0.08, 2.15),
    opening(1.4, 0.8, 3.45, 4.7),
    opening(6.2, 0.8, 3.55, 4.7),
  ]
  wall(k, s, C, back, { tops: eaves, bands, ops }, () => {
    for (const i of [0, 2, 3]) {
      sash(k, ops[i], { frame: white })
      block(k, ops[i], '#c9bd9f', 0.2, 0.12, 0.012)
      sill(k, ops[i], white)
    }
    door(k, ops[1], { paint: '#54655d', frame: white, kind: 'glazed' })
  })
  wall(k, s, B, C, {
    tops: [
      [0, eaves],
      [B[1] - mid, top],
      [B[1] - C[1], eaves],
    ],
    bands,
  })
  wall(k, s, D, E, { tops: 3.12, bands: dark })
  wall(k, s, E, F, { tops: 3.12, bands: dark, ops: [] })
  wall(k, s, F, G, { tops: 3.12, bands: dark })
  lid(k, [G, F, E, D, back], 2.98)
  for (const [p, q] of [
    [D, E],
    [E, F],
    [F, G],
    [G, back],
  ])
    boxAlong(k, p, q, 3.12, 0.07, 0.3, -0.1, '#8c8577', 0.03)
  return span
}
function roof(k: Kit, s: Site) {
  const y = (z: number) => eaves + (wales.front - z) * rise
  const peak: Point = [east(mid) - 0.03, top, mid],
    end: Point = [6.28, top, mid],
    clip: Point = [east(-3.2) - 0.05, y(-3.2), -3.2],
    f: Point = [-0.62, lip, wales.front + over]
  slope(k, s, [f, [6.24, lip, wales.front + over], end, peak, clip], slates, eaves)
  slope(k, s, [f, clip, [-2.0, lip, -2.6]], coat('zinc:#5d6066'), eaves)
  slope(
    k,
    s,
    [[6.34, lip, wales.back - over], [back[0] - 0.08, lip, wales.back - over], peak, end],
    slates,
    eaves
  )
  ridge(k, peak, end, '#5b5c5f', 0.08)
  const trim = { trim: '#2b2c2f', gutter: iron, out: over, drop: over * rise }
  eavesBoard(k, A, B, eaves, { ...trim, ends: [0.08, 0] })
  eavesBoard(k, H, A, eaves, { ...trim, ends: [0.04, 0.08] })
  eavesBoard(k, C, back, eaves, { ...trim, ends: [0, 0.05] })
}

const model: BuildingDetail = {
  id: 'w52114032',
  name: '105 Norfolk Street',
  aliases: ['Former Prince of Wales', '1A Gwydir Street'],
  view: [1469.6, -58.2, 1463.2, -47.8, 3.2],
  mass(k, building) {
    onFront(k, building, 4, (s) => {
      norfolkStreet(k, s)
      corner(k, s)
      gwydirStreet(k, s)
      rear(k, s)
      roof(k, s)
      forecourt(k, [
        [-0.55, -1.5],
        [0, 0],
        [6.22, 0],
        [6.22, -1.5],
      ])
      forecourt(k, [
        [-1.87, -2.72],
        [-1.52, -1.38],
        [0, 0],
        [-0.55, -1.5],
      ])
      // Iron vent in the pavement wall of the low wing.
      onEdge(k, G, back, () => k.box(0.45, 0.35, 0.012, 0.24, 0.16, 0.024, dim('#5a4a3c', 0.8)))
    })
    return true
  },
}
export default model
