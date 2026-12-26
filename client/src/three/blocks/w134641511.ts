import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { side, type Item } from '../regional/catharineParts'
import { door, lights, onFront, type Site } from '../regional/gwydirParts'
import { coat, dim } from '../regional/homeFinish'
import { cap, item, metalSlope, one, P, up } from '../regional/newStreetWorksParts'
import { hutId } from '../regional/newStreetWorksPlan'
import { pave } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Low office of the car sales yard at 87 East Road. No picture was found. The plan, and a nearly
// flat roof 3 m high, come from the map and from the height survey of 2019. Boarding, windows and
// doors are estimates. The name of the business is on the map only, so no sign shows it.
const board = coat('board:#dcd9cc'),
  frame = '#f0f0ea',
  grey = '#5a6166'
const window: Item['paint'] = (k, o) => {
  lights(k, o, { frame, parts: Math.round(o.w / 0.9) })
  k.box(o.x, o.low - 0.04, 0.03, o.w + 0.1, 0.06, 0.12, frame)
}
const leaf = (x: number, kind: 'glazed' | 'plain' = 'glazed') =>
  item(x, 1, undefined, 2.12, (k, o) => door(k, { ...o, low: o.low + 0.014 }, { paint: grey, frame, kind, step: '#9a958b' }))

function hut(k: Kit, s: Site) {
  const [w, d, low, high] = [14.08, 5.4, 2.65, 2.98],
    m = d / 2
  const boards = (long: number, gaps: Vec2[] = []) => {
    // Shadow lines of the boards, broken at the openings.
    for (let y = 0.35; y < low - 0.2; y += 0.2) {
      let from = 0
      for (const [a, b] of [...gaps, [long, long] as Vec2]) {
        if (a > from) k.box((from + a) / 2, y, 0.003, a - from, 0.014, 0.012, dim('#dcd9cc', 0.72))
        from = b
      }
    }
  }
  const gable: Vec2[] = [
    [0, low],
    [m, high],
    [d, low],
  ]
  side(k, s, P([0, 0]), P([w, 0]), { tops: low, bands: one(board), items: [item(2.2, 2.7, 0.85, 2.05, window), leaf(4.6), item(7.6, 3.6, 0.6, 2.15, window), item(11.9, 2.7, 0.85, 2.05, window)] }, (x) =>
    boards(x, [
      [0.75, 5.2],
      [5.7, 9.5],
      [10.45, 13.35],
    ])
  )
  side(k, s, P([w, 0]), P([w, d]), { tops: gable, bands: one(board), items: [item(2.7, 1.8, 0.85, 2.05, window)] }, (x) => boards(x, [[1.7, 3.7]]))
  side(k, s, P([w, d]), P([0, d]), { tops: low, bands: one(board), items: [item(3, 1.8, 1.1, 2.05, window), leaf(6.4, 'plain'), item(10.5, 1.8, 1.1, 2.05, window)] }, (x) =>
    boards(x, [
      [2, 4],
      [5.8, 7],
      [9.5, 11.5],
    ])
  )
  side(k, s, P([0, d]), P([0, 0]), { tops: gable, bands: one(board) }, (x) => boards(x))
  const o = 0.25,
    drop = low - (o * (high - low)) / m
  for (const [v, b] of [
    [-o, -1],
    [d + o, 1],
  ]) {
    metalSlope(k, up([-o, v], drop), up([w + o, v], drop), up([w + o, m], high), up([-o, m], high), 'metal:#8b9092', 0.75, 0.018)
    k.box(w / 2, drop - 0.06, -v + b * 0.02, w + 2 * o, 0.16, 0.05, frame)
  }
  for (const u of [-o, w + o])
    for (const [a, b] of [
      [up([u, -o], drop), up([u, m], high)],
      [up([u, d + o], drop), up([u, m], high)],
    ])
      k.box(u, (a[1] + b[1]) / 2 - 0.05, (a[2] + b[2]) / 2, 0.05, 0.15, Math.hypot(b[2] - a[2], b[1] - a[1]), frame, Math.atan2(a[1] - b[1], b[2] - a[2]))
  cap(k, [0, 0.02], [w, 0.02], 0.02, '#7e7a72', { high: 0.22, deep: 0.05, out: 0.03 })
}

export default {
  id: hutId,
  name: '87 East Road, car sales office',
  view: [1366.4, -402.6, 1373, -392.8, 1.8],
  mass: (k, b) => {
    onFront(k, b, 2, (s) => hut(k, s))
    if (k.scope === 'district') pave(k, [[1378.3, -397.1], [1367, -388.7], [1364.4, -391.6], [1375.6, -400.2]], -0.03, 'asphalt:#96928c')
    return true
  },
} satisfies BuildingDetail
