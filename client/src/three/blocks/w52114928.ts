import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, flat, sheet, type Point } from '../regional/homeFinish'
import {
  eavesBoard,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { flatArch } from '../regional/sturtonCorners'
import { block, boarded, gable, iron, panes } from '../regional/norfolkCorners'
import type { BuildingDetail } from './types'

// 18 Upper Gwydir Street, a former workshop of clean yellow gault at the corner of
// Edward Street: a plain wall over tall windows of small panes on the east side, and
// a gable with three windows over four to the north.
// Seen on https://www.geograph.org.uk/photo/5309778 (13 March 2017) and
// https://www.geograph.org.uk/photo/6381670 (2 February 2020), from which the openings are
// scaled. The photographs show the two northern windows of the east front; the others
// repeat them. The lower south end follows the 2019 height survey, and its doors and
// the back are estimates.
const yellow = coat('gault:#c8b27c'),
  dark = coat('gault:#5f564a'),
  roofing = coat('slate:#66635f'),
  cream = '#d9c9a0',
  white = '#e9e8e2'
const bands: Bands = [
    [0.42, dark],
    [99, yellow],
  ],
  plain: Bands = [[99, coat('gault:#b19d6e')]]
const eaves = 5.8,
  top = 8.2,
  from = 4.9
const A: Vec2 = [from, 0],
  B: Vec2 = [21.86, 0],
  C: Vec2 = [22.11, -8.84],
  D: Vec2 = [from, -8.87],
  E: Vec2 = [0.06, -8.73],
  O: Vec2 = [0, 0]
const run = 4.42

function works(k: Kit, s: Site) {
  // East front.
  const tall = [3.55, 7.2, 10.85, 14.5].map((x) => opening(x, 1.36, 1.12, 2.95, 0.16, white))
  wall(k, s, A, B, { tops: eaves, bands, ops: tall }, (w) => {
    for (const o of tall) {
      panes(k, o, 3, 5, white, 'glass:#5b666b')
      flatArch(k, { ...o, deep: 0.08 }, 0.12, flat(cream))
      block(k, o, cream, 0.28, 0.18, 0.012)
      sill(k, o, white, 0.07, 0.11, 0.1)
    }
    k.box(w / 2, 3.5, 0.025, w, 0.09, 0.05, '#8d7c57')
    k.box(w / 2, 5.6, 0.015, w, 0.07, 0.03, '#a28f63')
    pipe(k, 0.12, s.foot(A, B) + 0.05, eaves - 0.15, 0.07, iron)
  })
  // Gable on Edward Street, from its east end.
  const wide = Math.hypot(C[0] - B[0], C[1] - B[1])
  const low = [1.75, 3.7, 5.65, 7.6].map((x) => opening(x, 0.86, 1.05, 2.92, 0.12, white)),
    upper = [2.65, 4.55, 6.45].map((x) => opening(x, 0.84, 3.85, 5.1, 0.12))
  const line = gable(wide, eaves, top)
  wall(k, s, B, C, { tops: line, bands, ops: [...low, ...upper] }, () => {
    const pair = (o: Opening, rows: number) => {
      panes(k, o, 2, rows, o.low > 3 ? '#4b4a47' : white, 'glass:#454f55')
      sill(k, o, o.low > 3 ? cream : white, 0.07, 0.1, 0.08)
      block(k, o, cream, 0.24, 0.12, 0.012)
    }
    for (const o of low) pair(o, 4)
    for (const o of upper) pair(o, 3)
    k.box(wide / 2, 3.5, 0.025, wide, 0.09, 0.05, '#8d7c57')
    k.box(wide / 2, 5.42, 0.02, wide, 0.07, 0.04, '#a28f63')
    verge(k, line, 0.04, '#57534c', 0.09, 0.08)
    pipe(k, wide - 0.1, s.foot(B, C) + 0.05, eaves - 0.15, 0.07, iron)
  })
  // Yard side. Beyond 9.5 m it stands against 18 Edward Street.
  const back = [11.2, 14.6].map((x) => opening(x, 1.1, 1.2, 2.7))
  wall(k, s, C, D, { tops: eaves, bands: plain, ops: back }, () => {
    for (const o of back) {
      panes(k, o, 3, 4, white)
      sill(k, o, white)
    }
  })
  wall(k, s, D, A, { base: 4.6, tops: gable(-D[1], eaves, top), bands: plain }, () =>
    verge(k, gable(-D[1], eaves, top), 0.04, '#57534c', 0.09, 0.08)
  )
  const look = { eaves, run, rise: top - eaves, paint: roofing, trim: '#2a2b2d', gutter: iron }
  pitch(k, s, A, B, { ...look, ends: [0.06, 0.08] })
  pitch(k, s, C, D, { ...look, ends: [0.08, 0.06] })
  ridge(k, [from - 0.06, top, -run], [22.06, top, -run], '#66574c', 0.09)
}
/** The lower south end turns its gable to the street. */
function gate(k: Kit, s: Site) {
  const [e, t] = [5, 6.1]
  const cart = opening(2.3, 2.5, s.grade(2.3, 0.3) + 0.03, 2.75, 0.14),
    loft = opening(2.45, 0.95, 3.75, 5.05, 0.12)
  const line = gable(from, e, t)
  wall(k, s, O, A, { tops: line, bands, ops: [cart, loft] }, () => {
    boarded(k, cart, '#55625f')
    block(k, cart, cream, 0.3, 0.2, 0.012)
    panes(k, loft, 2, 3, white)
    block(k, loft, cream, 0.24, 0.12, 0.012)
    sill(k, loft, white)
    k.box(from / 2, 3.5, 0.025, from, 0.09, 0.05, '#8d7c57')
    verge(k, line, 0.04, '#57534c', 0.09, 0.08)
    sheet(k, cart.x - 0.02, cart.x + 0.02, cart.low + 0.05, cart.top - 0.05, -0.05, dim('#55625f', 0.5))
  })
  wall(k, s, E, O, { tops: e, bands: plain })
  wall(k, s, D, E, { tops: gable(from - 0.06, e, t), bands: plain })
  const mid = from / 2,
    fall = (t - e) / mid
  const at = (x: number, z: number, y: number): Point => [x, y, z]
  slope(
    k,
    s,
    [at(-0.18, 0.1, e - 0.18 * fall), at(-0.12, -8.85, e - 0.18 * fall), at(mid, -8.95, t), at(mid, 0.1, t)],
    roofing,
    e
  )
  slope(k, s, [at(from, 0.1, e), at(mid, 0.1, t), at(mid, -8.95, t), at(from, -8.95, e)], roofing, e)
  ridge(k, [mid, t, 0.1], [mid, t, -8.95], '#66574c', 0.08)
  eavesBoard(k, E, O, e, { trim: '#2a2b2d', gutter: iron, out: 0.18, drop: 0.18 * fall })
}

const model: BuildingDetail = {
  id: 'w52114928',
  name: '18 Upper Gwydir Street',
  view: [1470.6, -106.6, 1465.6, -99.6, 3],
  mass(k, building) {
    onFront(k, building, 0, (s) => {
      works(k, s)
      gate(k, s)
    })
    return true
  },
}
export default model
