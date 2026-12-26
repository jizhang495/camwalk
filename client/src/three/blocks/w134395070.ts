import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat } from '../regional/homeFinish'
import { door, eavesBoard, onFront, opening, pipe, sash, sill, slope, wall, type Opening, type Site } from '../regional/gwydirParts'
import { lid } from '../regional/sturtonParts'
import { black } from '../regional/norfolkWestParts'
import type { BuildingDetail } from './types'

// 1 Caroline Place, the back rooms of 15-17 Norfolk Street and a house of its own now. A tree hides
// most of it in the photograph of 11 September 2020 on
// https://capturingcambridge.org/petersfield/norfolk-street/13-norfolk-street/. That shows pale brick
// level with the gable of 15-17, a dark sash near the join and lower rooms at the far end.
// The 2019 height survey has a flat roof at 10.4 m over the part beside 15-17 and a lean-to of 5.4 m
// behind it. All other windows, the door and the walls away from the street are estimates.
const brick = coat('gault:#a3947a'),
  worn = coat('gault:#8d7d61'),
  frame = '#54585b',
  stone = '#bdb5a6'
const top = 10.45,
  high = 5.5,
  low = 4.5,
  cut = 2.15

function dress(k: Kit, ops: Opening[]) {
  for (const o of ops) {
    sash(k, o, { frame, rows: 2 })
    k.box(o.x, o.top + 0.11, 0.01, o.w + 0.26, 0.22, 0.03, '#b9a680')
    sill(k, o, stone)
  }
}

function house(k: Kit, s: Site) {
  const [A, B, C, D] = s.ring
  const t = (p: Vec2, q: Vec2, d: number): Vec2 => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1])
      return [p[0] + ((q[0] - p[0]) * d) / l, p[1] + ((q[1] - p[1]) * d) / l]
    }
  const e: Vec2 = [cut, 0],
    w = t(D, C, cut)
  // Street side: the lean-to, then three floors.
  const small = opening(1.05, 0.7, 1.3, 2.6)
  wall(k, s, A, e, { tops: [[0, low], [cut, high]], bands: [[99, brick]], ops: [small] }, () => dress(k, [small]))
  const floors = [
    opening(2.7, 0.76, 1.3, 2.95),
    opening(0.95, 0.76, 4.4, 5.95),
    opening(2.85, 0.76, 4.4, 5.95),
    opening(1.9, 0.76, 7.5, 8.95),
  ]
  const way = opening(1.05, 0.92, s.grade(cut + 1.05, 0.3) + 0.12, 2.6, 0.14)
  wall(k, s, e, B, { tops: top, bands: [[99, brick]], ops: [...floors, way], phase: cut }, () => {
    dress(k, floors)
    door(k, way, { paint: '#2f3c4a', frame: '#e6e3da', over: 0.34 })
    k.box(way.x, way.top + 0.11, 0.01, 1.2, 0.22, 0.03, '#b9a680')
    pipe(k, 0.12, s.foot(A, B) + 0.05, top - 0.2, 0.07, black)
  })
  // South and west sides, seen from the lane behind the shops.
  const back = [opening(2.2, 1.1, 1.2, 2.4), opening(5.9, 0.9, s.grade(-0.3, -2.3) + 0.08, 2.15)]
  wall(k, s, D, A, { tops: low, bands: [[99, worn]], ops: back }, () => {
    dress(k, back.slice(0, 1))
    door(k, back[1], { paint: '#54443a', kind: 'boards' })
  })
  const over = [2.1, 5.9].map((x) => opening(x, 0.95, 7.2, 8.7))
  wall(k, s, w, e, { base: high - 0.6, tops: top, bands: [[99, worn]], ops: over }, () => dress(k, over))
  const m = Math.hypot(D[0] - C[0], D[1] - C[1]) - cut
  const side = [opening(2.0, 0.9, 7.2, 8.7)]
  wall(k, s, C, w, { tops: top, bands: [[99, worn]], ops: side }, () => dress(k, side))
  wall(k, s, w, D, { tops: [[0, high], [cut, low]], bands: [[99, worn]], phase: m })
  // Above the back slope of 15-17.
  wall(k, s, B, C, { base: 8.5, tops: top, bands: [[99, worn]] })
  lid(k, [e, B, C, w], top - 0.1, flat('#6b6d6e'))
  for (const [p, q] of [
    [e, B],
    [B, C],
    [C, w],
    [w, e],
  ] as [Vec2, Vec2][]) {
    const d = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), () => k.box(0, top + 0.03, -0.1, d + 0.06, 0.08, 0.28, '#a59c8c'))
  }
  const drop = ((high - low) / cut) * 0.16
  slope(k, s, [[-0.16, low - drop, 0.08], [cut, high, 0.08], [cut, high, w[1] - 0.05], [-0.16, low - drop, D[1] - 0.05]], coat('slate:#5f6266'), low)
  eavesBoard(k, D, A, low, { trim: black, gutter: black, out: 0.16, drop })
}

const model: BuildingDetail = {
  id: 'w134395070',
  name: '1 Caroline Place',
  view: [1184.2, -92.6, 1175.6, -95.6, 4.4],
  mass(k, building) {
    onFront(k, building, 0, (s) => house(k, s))
    return true
  },
}
export default model
