import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import {
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  stack,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { door, sill } from '../regional/stMatthewsBlocks'
import { boxAlong, lid } from '../regional/sturtonParts'
import { dressed, gable, iron, jambs, panes, slates, splayed, white } from '../regional/norfolkCorners'
import type { BuildingDetail } from './types'

// Saxon House, 2A Edward Street, at the west end of the south side. Two storeys stand
// on the street, and a level roof 3.5 m high covers the long range behind them. Both
// follow the map and the 2019 height survey. No photograph was found, so the front
// follows the cottages beside it and every opening is an estimate. The name is only
// on the map and stands on no sign here.
const brick = coat('gault:#a08d68'),
  bands: Bands = [
    [0.5, coat('gault:#786a50')],
    [99, brick],
  ],
  newer: Bands = [[99, coat('gault:#b3a07a')]]
const eaves = 5.7,
  top = 8.1,
  run = 3.75,
  low = 3.5
const back = -2 * run
const A: Vec2 = [0, 0],
  B: Vec2 = [5.4, 0],
  C: Vec2 = [5.73, back],
  D: Vec2 = [0.31, back],
  E: Vec2 = [5.79, -16.53],
  F: Vec2 = [0.69, -16.44]

function paint(k: Kit, s: Site) {
  const line = gable(2 * run, eaves, top)
  const entry = opening(4.55, 0.9, s.grade(4.5, 0.4) + 0.1, 2.45, 0.14, white),
    ops = [
      opening(1.9, 1.15, 0.95, 2.4, 0.1, white),
      opening(1.4, 0.84, 3.65, 5.08, 0.1, white),
      opening(4, 0.84, 3.65, 5.08, 0.1, white),
    ]
  wall(k, s, A, B, { tops: eaves, bands, ops: [entry, ...ops] }, (w) => {
    for (const o of ops) dressed(k, o, white, {}, 0.06)
    door(k, entry, { paint: '#39544c', frame: white, over: 0.36, step: '#b5ac9b' })
    jambs(k, entry, white, 0.1)
    splayed(k, entry, white)
    pipe(k, w - 0.1, s.foot(A, B) + 0.05, eaves - 0.15, 0.07, iron)
  })
  const side = opening(3.4, 0.8, 3.7, 4.95)
  const west = Math.hypot(C[0] - B[0], C[1] - B[1])
  wall(k, s, B, C, { tops: gable(west, eaves, top), bands, ops: [side] }, () => {
    sash(k, side, { frame: white })
    sill(k, side, white)
    verge(k, gable(west, eaves, top), 0.04, '#2b2c2f', 0.12, 0.07)
  })
  const rear = [1.3, 4].map((x) => opening(x, 0.84, 3.95, 5.1))
  wall(k, s, C, D, { base: 2.8, tops: eaves, bands, ops: rear }, () => {
    for (const o of rear) {
      sash(k, o, { frame: white })
      sill(k, o, white)
    }
  })
  wall(k, s, D, A, { tops: line, bands })
  // The long range.
  const span = C[1] - E[1]
  const panels = [1.4, 3.9, 6.6].map((x) => opening(x, 1.3, 1, 2.3))
  wall(k, s, C, E, { tops: low, bands: newer, ops: panels }, () => {
    for (const o of panels) {
      panes(k, o, 2, 1)
      sill(k, o, '#c9c2b2')
    }
  })
  const garden = opening(2.5, 1.9, s.grade(3, -17) + 0.06, 2.3)
  wall(k, s, E, F, { tops: low, bands: newer, ops: [garden] }, () => panes(k, garden, 3, 1))
  const more = [2.5, 6.4].map((x) => opening(x, 1.1, 1.1, 2.2))
  wall(k, s, F, D, { tops: low, bands: newer, ops: more }, () => more.forEach((o) => panes(k, o, 2, 1)))
  lid(k, [C, E, F, D], low - 0.08)
  for (const [p, q] of [
    [C, E],
    [E, F],
    [F, D],
  ])
    boxAlong(k, p, q, low, 0.08, 0.32, -0.1, '#7e7a72', 0.03)
  k.box(3.3, low + 0.08, -12, 1.1, 0.3, 1.5, '#d5d8d8')
  k.box(3.3, low + 0.25, -12, 0.95, 0.05, 1.35, 'glass:#8fa0ab')
  if (span < 0) return
  const look = { eaves, run, rise: top - eaves, paint: slates, trim: '#2b2c2f', gutter: iron }
  pitch(k, s, A, B, { ...look, ends: [0, 0.1] })
  pitch(k, s, C, D, { ...look, ends: [0.1, 0] })
  ridge(k, [0.1, top, -run], [5.66, top, -run], '#66574c', 0.085)
  stack(k, {
    x: 5.2,
    z: -run,
    wide: 0.56,
    long: 1,
    low: top - 0.9,
    top: 9.1,
    pots: 3,
    brick: coat('gault:#9a8866'),
    clay: '#b5714f',
  })
}

const model: BuildingDetail = {
  id: 'w865475140',
  name: 'Saxon House, 2A Edward Street',
  aliases: ['2A Edward Street'],
  view: [1408.6, -110.6, 1412.2, -106.4, 3],
  mass(k, building) {
    onFront(k, building, 1, (s) => paint(k, s))
    return true
  },
}
export default model
