import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim } from '../regional/homeFinish'
import {
  eavesBoard,
  onFront,
  opening,
  pitch,
  ridge,
  sill,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { boxAlong, lid } from '../regional/sturtonParts'
import { block, boarded, gable, iron, panes } from '../regional/norfolkCorners'
import type { BuildingDetail } from './types'

// 20 Upper Gwydir Street, a low building in the yard south of the workshop at 18.
// Its size and its roof, 4 m high beside 18 with lower stores behind and beside it, come
// from the map and the 2019 height survey. No photograph was found: the brick, the doors
// and the window are estimates.
const brick = coat('gault:#ab9869'),
  bands: Bands = [
    [0.4, coat('gault:#6d614c')],
    [99, brick],
  ]
const R: Vec2 = [6.92, 0],
  C: Vec2 = [6.99, -8.73],
  D: Vec2 = [0.07, -8.73],
  L = 2.9,
  deep = 4.1,
  eaves = 2.95,
  top = 4.1,
  low = 2.25

function paint(k: Kit, s: Site) {
  const gate = opening(1.45, 1.6, s.grade(1.4, 0.3) + 0.04, 2.1, 0.12),
    doors = opening(1.35, 1.9, s.grade(4.2, 0.3) + 0.04, 2.4, 0.12),
    pane = opening(3.15, 0.9, 1.15, 2.2)
  wall(k, s, [0, 0], [L, 0], { tops: low + 0.15, bands, ops: [gate] }, () => boarded(k, gate, '#4f5b54'))
  wall(k, s, [L, 0], R, { tops: eaves, bands, ops: [doors, pane] }, () => {
    boarded(k, doors, '#5d6a63')
    panes(k, pane, 2, 3)
    sill(k, pane, '#cfc6b0')
    for (const o of [doors, pane]) block(k, o, '#c9b991', 0.2, 0.12, 0.012)
  })
  wall(k, s, [L, -deep], [L, 0], { base: 1.9, tops: gable(deep, eaves, top), bands }, () =>
    verge(k, gable(deep, eaves, top), 0.03, '#4b4a47', 0.09, 0.06)
  )
  wall(k, s, R, [6.95, -deep], { tops: gable(deep, eaves, top), bands })
  wall(k, s, [6.95, -deep], [L, -deep], { base: 1.9, tops: eaves, bands })
  const edge = { tops: low, bands }
  wall(k, s, [6.95, -deep], C, edge)
  wall(k, s, C, D, edge)
  wall(k, s, D, [0, 0], edge)
  // Felt over the stores.
  const felt = coat('felt:#55575a')
  lid(k, [[0, -0.12], [L, -0.12], [L, -deep], D], low - 0.05, felt)
  lid(k, [[L, -deep], [6.95, -deep], C, D], low - 0.05, felt)
  boxAlong(k, [0, 0], [L, 0], low + 0.15, 0.08, 0.32, -0.1, dim('#8f8268', 0.95), 0.02)
  boxAlong(k, D, [0, 0], low, 0.07, 0.3, -0.1, '#8f8268')
  boxAlong(k, C, D, low, 0.07, 0.3, -0.1, '#8f8268')
  const look = {
    eaves,
    run: deep / 2,
    rise: top - eaves,
    paint: coat('slate:#66635f'),
    trim: '#2a2b2d',
    gutter: iron,
    out: 0.15,
  }
  pitch(k, s, [L, 0], R, { ...look, ends: [0.06, 0] })
  pitch(k, s, [6.95, -deep], [L, -deep], { ...look, ends: [0, 0.06] })
  ridge(k, [L - 0.06, top, -deep / 2], [6.94, top, -deep / 2], '#66574c', 0.075)
  eavesBoard(k, [L, 0], R, eaves, { trim: '#2a2b2d', gutter: iron, out: 0.15, drop: 0.085 })
}

const model: BuildingDetail = {
  id: 'w52114926',
  name: '20 Upper Gwydir Street',
  view: [1469.6, -73.6, 1464.6, -77.6, 1.9],
  mass(k, building) {
    onFront(k, building, 0, (s) => paint(k, s))
    return true
  },
}
export default model
