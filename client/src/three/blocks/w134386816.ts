import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { archRing, door, eavesBoard, onFront, opening, pipe, ridge, sash, sill, slope, verge, wall, type Site } from '../regional/gwydirParts'
import { slates } from '../regional/norfolkWestParts'
import type { BuildingDetail } from './types'

// 11 Flower Street, one house deep, with a broad gable to the street and another to the yard behind.
// The pale gables with their raised copings and the slates between them show over the row on the
// park in https://www.geograph.org.uk/photo/5914024 (27 August 2018). Eaves and ridge follow the 2019
// height survey. The front itself is in no photograph: its sashes, stone sills and round-headed
// doors follow the row beside the park in the same view, so all openings are estimates.
const brick = coat('gault:#d6c49c'),
  base = coat('gault:#c4b18a'),
  white = '#efeee9',
  stone = '#d5cdb9'
const eaves = 6.95,
  top = 10.55

function house(k: Kit, s: Site) {
  const [A, B, C, D] = s.ring
  const n = B[0],
    mid = n * 0.5
  const line = (w: number): Vec2[] => [
    [0, eaves],
    [w / 2, top],
    [w, eaves],
  ]
  const street = [1.5, 3.7, 8.3, 10.5].map((x) => opening(x, 0.92, 4.0, 5.45, 0.1)),
    attic = [opening(5.1, 0.92, 7.1, 8.35, 0.1), opening(6.9, 0.92, 7.1, 8.35, 0.1)],
    lower = [1.5, 3.4, 8.6, 10.5].map((x) => opening(x, 0.92, 1.05, 2.45, 0.1)),
    y = s.grade(5.95, 0.3) + 0.1,
    ways = [5.25, 6.75].map((x) => ({ ...opening(x, 0.92, y, y + 2.56, 0.12), round: true }))
  const windows = (ops: typeof street, wide = 2) => {
    for (const o of ops) {
      sash(k, o, { frame: white, lights: wide, rows: 2 })
      sill(k, o, stone, 0.07, 0.11, 0.1)
      k.box(o.x, o.top + 0.1, 0.008, o.w + 0.2, 0.2, 0.024, stone)
    }
  }
  const coping = (w: number) => verge(k, line(w).map(([x, h]) => [x, h + 0.2]), -0.13, stone, 0.12, 0.34)
  wall(k, s, A, B, { tops: line(n), bands: [[0.5, base], [99, brick]], ops: [...street, ...attic, ...lower, ...ways] }, (w) => {
    windows([...street, ...attic, ...lower])
    ways.forEach((o, i) => {
      door(k, o, { paint: ['#2b459a', '#5c6675'][i], frame: white, over: 0.46, step: stone })
      archRing(k, o, white, 0.1, 0.14)
      // Rays of the fanlight.
      for (const a of [-0.9, -0.3, 0.3, 0.9]) k.box(o.x + 0.2 * Math.sin(a), o.top - 0.46 + 0.2 * Math.cos(a), -0.09, 0.022, 0.36, 0.03, white, 0, 0, -a)
    })
    k.box(w / 2, 3.45, 0.012, w, 0.14, 0.03, stone)
    coping(w)
    pipe(k, 0.15, s.foot(A, B) + 0.05, eaves - 0.1, 0.07)
    pipe(k, w - 0.15, s.foot(A, B) + 0.05, eaves - 0.1, 0.07)
  })
  const rear = [2.0, 4.6, 7.4, 10.0].flatMap((x) => [opening(x, 0.92, 4.0, 5.45, 0.1), opening(x, 1.0, 1.05, 2.45, 0.1)])
  wall(k, s, C, D, { tops: line(n), bands: [[0.5, base], [99, brick]], ops: rear }, (w) => {
    windows(rear)
    coping(w)
  })
  for (const [p, q] of [
    [B, C],
    [D, A],
  ] as [Vec2, Vec2][]) {
    const o = opening(2.6, 0.92, 4.0, 5.45, 0.1)
    wall(k, s, p, q, { tops: eaves, bands: [[0.5, base], [99, brick]], ops: [o] }, () => windows([o]))
  }
  const t = (top - eaves) / mid,
    g = 0.2,
    f = -0.06,
    r = D[1] + 0.06
  slope(k, s, [[-g, eaves - g * t, f], [mid, top, f], [mid, top, r], [-g, eaves - g * t, r]], slates, eaves)
  slope(k, s, [[mid, top, f], [n + g, eaves - g * t, f], [n + g, eaves - g * t, r], [mid, top, r]], slates, eaves)
  ridge(k, [mid, top, f - 0.2], [mid, top, r + 0.2], '#4c4d50')
  eavesBoard(k, B, C, eaves, { trim: white, gutter: '#26282a', out: g, drop: g * t })
  eavesBoard(k, D, A, eaves, { trim: white, gutter: '#26282a', out: g, drop: g * t })
}

const model: BuildingDetail = {
  id: 'w134386816',
  name: '11 Flower Street',
  view: [1217.4, -24.6, 1213.4, -20.6, 4.6],
  mass(k, building) {
    onFront(k, building, 0, (s) => house(k, s))
    return true
  },
}
export default model
