import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  eavesBoard,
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
} from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { door, sill } from '../regional/stMatthewsBlocks'
import { houseCut } from '../regional/stMatthewsPlan'
import type { BuildingDetail } from './types'

// 30 St Matthew's Street, the long white house in front of the church. The west front and
// the blank south gable follow https://www.geograph.org.uk/photo/6396606 (23 February 2020),
// from which the spacing of its four windows on each floor was measured. Roof heights agree
// with the 2019 height survey. The photograph shows no door. The doors, the north gable and
// the side to the yard are estimates. The use of the house is not known.
// Its north end stands 0.75 m short of the mapped outline, where the lobby of the church begins.
const white: Bands = [
    [0.16, coat('painted:#2b2b2d')],
    [99, coat('painted:#efedea')],
  ],
  slates = coat('slate:#67686c'),
  dark = '#3a3a3d'
const eaves = 5.15,
  top = 6.62

function paint(k: Kit, b: Parameters<NonNullable<BuildingDetail['mass']>>[1]) {
  onFront(k, b, 3, (s) => {
    const [p, q, r, t] = [3, 0, 1, 2].map((i): Vec2 => {
      const [x, z] = s.ring[i]
      return [x + (i > 1 ? houseCut : 0), z]
    })
    const w = s.width - houseCut
    // Seen from the street the church is on the left.
    const at = [1.2, 4.9, 8.6, 12.3]
    const rows = at.flatMap((x) => [opening(x, 0.92, 0.78, 2.22, 0.12), opening(x, 0.92, 2.98, 4.48, 0.12)])
    wall(k, s, p, q, { tops: eaves, bands: white, ops: rows }, () => {
      rows.forEach((o) => {
        sash(k, o, { frame: '#e9e7e1', lights: 2, rows: 2 })
        sill(k, o, dark, 0.06, 0.08, 0.06)
      })
      pipe(k, w - 0.1, 0.02, eaves - 0.12, 0.07, '#e6e4df')
      pipe(k, 0.12, 0.02, eaves - 0.12, 0.07, '#e6e4df')
    })
    const gable = (long: number): Vec2[] => [
      [0, eaves],
      [long / 2, top],
      [long, eaves],
    ]
    wall(k, s, q, r, { tops: gable(6.92), bands: white })
    const step = s.grade(0.3, -1.7) + 0.08
    // The lobby of the church covers the other half of this wall.
    const north = [opening(5.3, 0.98, step, step + 2.5, 0.16), opening(5.3, 0.92, 3.1, 4.4, 0.12)]
    wall(k, s, t, p, { tops: gable(7.02), bands: white, ops: north }, () => {
      door(k, north[0], { paint: '#2f3b46', over: 0.4 })
      for (const o of north.slice(1)) {
        sash(k, o, { frame: '#e9e7e1', lights: 2, rows: 2 })
        sill(k, o, dark, 0.06, 0.08, 0.06)
      }
    })
    const low = s.grade(5, r[1] - 0.6) + 0.08
    const yard = [
      opening(2, 0.92, 0.95, 2.25, 0.12),
      opening(5.2, 0.96, low, low + 2.1, 0.16),
      opening(8.6, 1.5, 0.95, 2.25, 0.12),
      opening(11.8, 0.92, 0.95, 2.25, 0.12),
      ...[2, 6.9, 11.8].map((x) => opening(x, 0.92, 3.05, 4.4, 0.12)),
    ]
    wall(k, s, r, t, { tops: eaves, bands: white, ops: yard }, () =>
      yard.forEach((o, i) => {
        if (i === 1) return door(k, o, { paint: '#4d5a52', kind: 'boards' })
        sash(k, o, { frame: '#e9e7e1', lights: 2 })
        sill(k, o, dark, 0.06, 0.08, 0.06)
      })
    )
    // The two gables are not quite the same width, so the ridge follows both.
    const mid = (a: Vec2, c: Vec2): Vec2 => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]
    const [n, m] = [mid(p, t), mid(q, r)]
    const fall = (top - eaves) / 3.5,
      o = 0.16
    slope(
      k,
      s,
      [
        [p[0] - 0.05, eaves - o * fall, o],
        [q[0] + 0.05, eaves - o * fall, o],
        [m[0] + 0.05, top, m[1]],
        [n[0] - 0.05, top, n[1]],
      ],
      slates,
      eaves
    )
    slope(
      k,
      s,
      [
        [r[0] + 0.05, eaves - o * fall, r[1] - o],
        [t[0] - 0.05, eaves - o * fall, t[1] - o],
        [n[0] - 0.05, top, n[1]],
        [m[0] + 0.05, top, m[1]],
      ],
      slates,
      eaves
    )
    ridge(k, [n[0] - 0.05, top, n[1]], [m[0] + 0.05, top, m[1]], '#55565a', 0.08)
    eavesBoard(k, p, q, eaves, { trim: '#dcdad4', gutter: dark, out: o, drop: o * fall })
    eavesBoard(k, r, t, eaves, { trim: '#dcdad4', gutter: dark, out: o, drop: o * fall })
    // Narrow white boards close the slates at the south gable.
    k.at(q[0], 0, q[1], Math.atan2(q[1] - r[1], r[0] - q[0]), () =>
      verge(
        k,
        gable(6.92).map(([x, y]): Vec2 => [x, y + 0.02]),
        0.03,
        '#e4e2dd',
        0.1,
        0.05
      )
    )
    stack(k, {
      x: 2.2,
      z: n[1],
      wide: 0.6,
      long: 1.5,
      low: top - 0.5,
      top: 7.75,
      pots: 4,
      brick: coat('gault:#a58a5e'),
      clay: '#c98a4f',
    })
  })
}

export default {
  id: 'w134377742',
  name: '30 St Matthew’s Street',
  view: [1379.6, -152.4, 1388.1, -160.8, 3],
  wall: 'paintedStock:#efedea',
  mass(k, b) {
    paint(k, b)
    return true
  },
} satisfies BuildingDetail
