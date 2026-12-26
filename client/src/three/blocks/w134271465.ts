import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, type Coat } from '../regional/homeFinish'
import {
  door,
  onFront,
  opening,
  pipe,
  ridge,
  slope,
  verge,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { boxAlong, casement } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// Flats at 105 to 109 Sturton Street, an L of two storeys whose long arm runs
// west behind the street. No photograph of them was found on 25 December 2026.
// The outline is the map's, the shallow roofs follow the 2019 survey. Buff
// brick, white casements, the door and every window are estimates, drawn plain
// and in the manner of small flats of the late twentieth century nearby.
const brick = coat('gault:#bda679'),
  tiles = coat('concrete:#5a4f47'),
  white = '#eceeea',
  trim = '#e4e3dc'
const all: [number, Coat][] = [[99, brick]]
const eaves = 5.45,
  top = 6.65
const floors = [1.02, 3.72]

function side(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  tops: number | Vec2[],
  panes: Vec2[],
  doors: Opening[] = [],
  more?: (w: number) => void
) {
  const windows = floors.flatMap((y, i) =>
    panes
      .filter(([x]) => i || !doors.some((d) => Math.abs(d.x - x) < 1.1))
      .map(([x, w]) => opening(x, w, y, y + 1.2, 0.08))
  )
  wall(k, s, p, q, { tops, bands: all, ops: [...windows, ...doors], phase: p[0] - p[1] }, (w) => {
    windows.forEach((o, i) => {
      casement(k, o, white, i % 5 === 2)
      k.box(o.x, o.top + 0.055, 0.004, o.w + 0.1, 0.11, 0.02, '#a88a5e')
    })
    for (const o of doors) {
      door(k, o, { paint: '#3d5560', frame: white, kind: 'glazed', over: 0.3 })
      k.box(o.x, o.top + 0.16, 0.32, o.w + 0.7, 0.12, 0.66, '#d9d8d1')
      k.box(o.x, o.top + 0.235, 0.32, o.w + 0.76, 0.03, 0.72, '#6b6d6e')
      k.box(o.x + o.w / 2 + 0.28, 1.5, 0.03, 0.2, 0.3, 0.05, '#a8abab')
    }
    more?.(w)
  })
}

const model: BuildingDetail = {
  id: 'w134271465',
  name: '105–109 Sturton Street',
  view: [1569.5, 36, 1566.6, 45, 3],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      const [sw, se, ne, inner, corner, nw] = s.ring
      const step = s.grade(4.92, 0.3) + 0.05
      // Street front with a shared door between two windows on each side.
      side(
        k,
        s,
        se,
        ne,
        eaves,
        [
          [1.35, 1.5],
          [3.35, 0.76],
          [4.92, 0.76],
          [6.5, 0.76],
          [8.5, 1.5],
        ],
        [opening(4.92, 1.02, step, 2.36, 0.12)],
        (w) => {
          k.box(w / 2, 3.1, 0.006, w, 0.075, 0.03, '#a88a5e')
          for (const x of [0.12, w - 0.12]) pipe(k, x, step - 0.05, eaves - 0.12, 0.07, '#3a3b3c', 0.04)
        }
      )
      const mid = inner[1] / 2,
        half = corner[0] / 2,
        rise = top - eaves
      // North end of the street wing, the yard side and the long arm.
      const end: Vec2[] = [
        [0, eaves],
        [-mid, top],
        [-inner[1], eaves],
      ]
      side(k, s, ne, inner, end, [[-mid, 0.76]], [], () => verge(k, end, 0.04, trim, 0.17))
      side(k, s, inner, corner, eaves, [[1.5, 0.76]])
      const yard = s.grade(corner[0] + 0.4, corner[1] - 3.4) + 0.05
      side(
        k,
        s,
        corner,
        nw,
        eaves,
        [
          [1.4, 0.76],
          [3.4, 0.76],
          [6, 1.5],
          [8.4, 0.76],
          [10.8, 1.5],
        ],
        [opening(3.4, 1, yard, 2.3, 0.12)],
        (w) => pipe(k, w - 0.12, yard - 0.05, eaves - 0.12, 0.07, '#3a3b3c', 0.04)
      )
      const west: Vec2[] = [
        [0, eaves],
        [half, top],
        [corner[0], eaves],
      ]
      side(k, s, nw, sw, west, [[half, 1.5]], [], () => verge(k, west, 0.04, trim, 0.17))
      // The south wall starts below the west arm and ends in the gable to the street.
      const deep = -sw[1],
        gable: Vec2[] = [
          [0, eaves],
          [deep + 2 * mid, eaves],
          [deep + mid, top],
          [deep, eaves],
        ]
      const split: Vec2 = [(sw[0] * -inner[1]) / deep, inner[1]]
      side(k, s, sw, split, eaves, [
        [1.6, 1.5],
        [4.4, 0.76],
        [7.2, 1.5],
        [10.2, 0.76],
      ])
      const front: Vec2[] = gable.slice(1).map(([x, y]) => [x - deep - 2 * mid, y])
      side(k, s, split, se, front, [[-mid, 0.76]], [], () => verge(k, front, 0.04, trim, 0.17))

      // Shallow roofs. The arm runs into the rear slope along two valleys.
      const over = 0.18,
        drop = (rise * over) / -mid
      const y = eaves - drop
      const out = 0.1
      const joint: [number, number, number] = [half, top, mid]
      const tip: [number, number, number] = [half + sw[0], top, sw[1] - out]
      slope(
        k,
        s,
        [
          [-out, y, over],
          [ne[0] + out, y, over],
          [ne[0] + out, top, mid],
          [-out, top, mid],
        ],
        tiles,
        eaves
      )
      slope(
        k,
        s,
        [
          joint,
          [corner[0] + over, y, inner[1] - over],
          [ne[0] + out, y, inner[1] - over],
          [ne[0] + out, top, mid],
        ],
        tiles,
        eaves
      )
      slope(k, s, [[-out, top, mid], joint, [split[0] - out, eaves, inner[1]]], tiles, eaves)
      slope(k, s, [joint, tip, [sw[0] - over, y, sw[1] - out], [split[0] - over, y, inner[1]]], tiles, eaves)
      slope(
        k,
        s,
        [joint, [corner[0] + over, y, inner[1] - over], [nw[0] + over, y, nw[1] - out], tip],
        tiles,
        eaves
      )
      ridge(k, [-out, top, mid], [ne[0] + out, top, mid], '#4a423c', 0.09)
      ridge(k, joint, tip, '#4a423c', 0.09)
      for (const [p, q] of [
        [se, ne],
        [inner, corner],
        [corner, nw],
        [sw, split],
      ]) {
        boxAlong(k, p, q, y - 0.16, 0.15, over - 0.02, over / 2, trim, 0.05)
        boxAlong(k, p, q, y - 0.08, 0.1, 0.1, over + 0.02, '#3a3b3c', 0.05)
      }
    })
    return true
  },
}
export default model
