import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, type Point } from '../regional/homeFinish'
import {
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  slope,
  stack,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { door } from '../regional/stMatthewsBlocks'
import { dressed, forecourt, gap, iron, slates, white } from '../regional/norfolkCorners'
import { matthew } from '../regional/norfolkCornersPlan'
import type { BuildingDetail } from './types'

// 2 St Matthew's Street, the house across the corner of Norfolk Street, taller than
// both rows beside it. Its walls, the cut corner and the two ridges that meet over it
// follow the map and the 2019 height survey. No photograph was found, only a distant view
// of 20 April 2020 on https://www.geograph.org.uk/photo/6448321, so the brick, the former
// shop front in the corner and every opening are estimates by type.
const brick = coat('gault:#a8976f'),
  sooty = coat('gault:#80704f'),
  shop = '#46554f'
const bands: Bands = [
  [0.5, sooty],
  [99, brick],
]
const eaves = 5.6,
  top = 8.4,
  J: Point = [-0.35, top, -4.95]
const [A, B, C, D, E] = matthew.ring

function walls(k: Kit, s: Site) {
  const first = (x: number, w = 0.9) => opening(x, w, 3.55, 5.02, 0.1, white),
    ground = (x: number, w = 0.98) => opening(x, w, 0.95, 2.55, 0.1, white)
  const all = (list: Opening[]) => list.forEach((o) => dressed(k, o, white, {}, 0.06))
  // Norfolk Street.
  const south = [first(1.75), first(4.2), first(6.9), ground(4.2), ground(6.9)]
  const window = opening(1.75, 1.7, 0.85, 2.5, 0.12, shop)
  wall(k, s, A, B, { tops: eaves, bands, ops: [...south, window] }, (w) => {
    all(south)
    lights(k, window, { frame: shop, parts: 3, transom: 2.05 })
    k.box(window.x, 2.68, 0.05, 2.1, 0.3, 0.1, shop)
    k.box(window.x, 2.86, 0.1, 2.2, 0.07, 0.2, dim(shop, 1.15))
    k.box(window.x, 0.79, 0.04, 1.86, 0.1, 0.16, shop)
    pipe(k, w - 0.15, s.foot(A, B) + 0.05, eaves - 0.15, 0.07, iron)
  })
  // The cut corner with the door of the shop.
  const wide = Math.hypot(A[0] - E[0], A[1] - E[1])
  const entry = opening(wide / 2, 1.02, s.grade(-3.1, -2.8) + 0.1, 2.5, 0.2, shop),
    over = first(wide / 2, 0.98)
  wall(k, s, E, A, { tops: eaves, bands, ops: [entry, over] }, () => {
    all([over])
    door(k, entry, { paint: shop, frame: shop, over: 0.4, kind: 'glazed', step: '#a39a8a' })
    for (const d of [-1, 1]) k.box(entry.x + d * 0.66, 1.3, 0.04, 0.2, 2.7, 0.08, shop)
    k.box(entry.x, 2.68, 0.05, 1.7, 0.3, 0.1, shop)
    k.box(entry.x, 2.86, 0.1, 1.8, 0.07, 0.2, dim(shop, 1.15))
  })
  // St Matthew's Street, the back and the gable beside 92 Norfolk Street.
  const west = [first(1.5), ground(1.5)]
  wall(k, s, D, E, { tops: eaves, bands, ops: west }, () => all(west))
  wall(k, s, C, D, {
    tops: [
      [0, eaves],
      [3.33, eaves],
      [C[0] - J[0], top],
      [C[0] - D[0], eaves],
    ],
    bands,
  })
  const flank: Vec2[] = [
    [0, eaves],
    [B[1] - J[2], top],
    [B[1] - C[1], eaves],
  ]
  wall(k, s, B, C, { tops: flank, bands }, () => verge(k, flank, 0.03, '#2b2c2f', 0.1, 0.06))
}
function roof(k: Kit, s: Site) {
  const o = 0.2,
    lip = eaves - 0.165
  const a: Point = [A[0] - 0.12, lip, A[1] + o],
    e: Point = [E[0] - o, lip, E[1] + 0.1],
    end: Point = [6.68, top, J[2]],
    far: Point = [J[0], top, -7.94]
  slope(k, s, [a, [6.72, lip, B[1] + o], end, J], slates, eaves)
  slope(k, s, [e, a, J], slates, eaves)
  slope(k, s, [[E[0] - o, lip, -7.94], e, J, far], slates, eaves)
  slope(k, s, [J, end, [6.62, eaves, -8.06], [3.15, eaves, -8.02]], slates, eaves)
  slope(k, s, [J, [3.15, eaves, -8.02], far], slates, eaves)
  for (const p of [end, far, a, e]) ridge(k, J, p, '#55565a', p === a || p === e ? 0.07 : 0.085)
  const trim = { trim: '#2b2c2f', gutter: iron, out: o, drop: 0.165 }
  eavesBoard(k, A, B, eaves, { ...trim, ends: [0.1, 0.1] })
  eavesBoard(k, E, A, eaves, { ...trim, ends: [0.1, 0.1] })
  eavesBoard(k, D, E, eaves, { ...trim, ends: [0, 0.1] })
  stack(k, {
    x: 6.3,
    z: J[2],
    wide: 0.56,
    long: 1.1,
    low: top - 0.9,
    top: 9.5,
    pots: 4,
    brick: coat('gault:#9a8866'),
    clay: '#c0a070',
  })
}

const model: BuildingDetail = {
  id: 'w52115107',
  name: "2 St Matthew's Street",
  view: [1383.8, -58.2, 1391.1, -66.6, 3.2],
  mass(k, building) {
    onFront(k, building, 0, (s) => {
      walls(k, s)
      roof(k, s)
      gap(k, [
        [-3.7, -7.6],
        [-6.4, -7.4],
        [-6.7, -3.4],
        [-2.2, 2.1],
        [2.6, 1.2],
        [2.6, -0.2],
      ])
      forecourt(k, [
        [-1.75, -1.6],
        [0, 0],
        [6.65, 0],
        [6.62, -1.6],
      ])
      forecourt(k, [
        [-3.85, -4.9],
        [-3.8, -3.07],
        [0, 0],
        [-1.75, -1.6],
      ])
    })
    return true
  },
}
export default model
