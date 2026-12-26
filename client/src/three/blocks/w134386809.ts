import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat } from '../regional/homeFinish'
import { door, onFront, opening, pipe, sash, sill, slope, wall, type Opening, type Site } from '../regional/gwydirParts'
import { lid } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// 1 Flower Street, a white house at the end of the path through the park. Its white wall, white board
// and low dark roof with one chimney show over the tall hedge in
// https://www.geograph.org.uk/photo/5914024 (27 August 2018). The 2019 height survey has the roof
// level at 5.2 m. The side to Flower Street, with the door, and all windows are estimates.
const render = coat('render:#eceae4'),
  plinth = coat('render:#8f8d88'),
  white = '#f0efeb',
  dark = '#3a3d41'
const eaves = 4.75,
  top = 5.2

function house(k: Kit, s: Site) {
  const ring = s.ring
  const at = (i: number) => ring[(i + ring.length) % ring.length]
  const windows = (ops: Opening[]) => {
    for (const o of ops) {
      sash(k, o, { frame: white, lights: 2 })
      sill(k, o, '#cfccc3')
    }
  }
  const plan: [Opening[], Opening?][] = [
    [[opening(1.3, 1.1, 2.95, 4.15), opening(4.4, 1.1, 2.95, 4.15), opening(1.3, 1.2, 0.95, 2.15)], opening(4.2, 0.95, s.grade(4.2, 0.3) + 0.1, 2.3, 0.12)],
    [[opening(2.4, 1.1, 2.95, 4.15), opening(7.6, 1.1, 2.95, 4.15), opening(5, 1.5, 0.95, 2.15)]],
    [[opening(3.4, 1.1, 2.95, 4.15)]],
    [[opening(2.6, 1.1, 2.95, 4.15), opening(6.6, 1.1, 2.95, 4.15)]],
    [[]],
  ]
  ring.forEach((p, i) => {
    const q = at(i + 1)
    const [ops, way] = plan[i]
    wall(k, s, p, q, { tops: eaves, bands: [[0.3, plinth], [99, render]], ops: way ? [...ops, way] : ops }, (w) => {
      windows(ops)
      if (way) {
        door(k, way, { paint: '#39506b', frame: white, step: '#b8b3a7' })
        k.box(way.x, way.top + 0.16, 0.35, 1.5, 0.09, 0.7, '#54585c')
        pipe(k, 0.2, s.foot(p, q) + 0.05, eaves, 0.07, dark)
      }
      // White board under the edge of the roof.
      k.box(w / 2, eaves + 0.02, 0.1, w + 0.24, 0.26, 0.24, white)
      k.box(w / 2, eaves + 0.17, 0.16, w + 0.36, 0.08, 0.2, dark)
    })
  })
  // Low slopes up to a flat top.
  const c: Vec2 = [ring.reduce((n, p) => n + p[0], 0) / ring.length, ring.reduce((n, p) => n + p[1], 0) / ring.length]
  const inner = ring.map(([x, z]): Vec2 => [c[0] + (x - c[0]) * 0.66, c[1] + (z - c[1]) * 0.72]),
    outer = ring.map(([x, z]): Vec2 => [c[0] + (x - c[0]) * 1.05, c[1] + (z - c[1]) * 1.03])
  ring.forEach((_, i) => {
    const j = (i + 1) % ring.length
    slope(k, s, [[outer[i][0], eaves + 0.2, outer[i][1]], [outer[j][0], eaves + 0.2, outer[j][1]], [inner[j][0], top, inner[j][1]], [inner[i][0], top, inner[i][1]]], coat('slate:#54585d'), eaves)
  })
  lid(k, inner, top, flat('#5b5e61'))
  k.box(c[0] - 0.4, top + 0.45, c[1] - 1.2, 0.6, 0.95, 0.6, 'stock:#c2ac80')
  k.box(c[0] - 0.4, top + 0.95, c[1] - 1.2, 0.7, 0.09, 0.7, '#a89774')
  k.cyl(c[0] - 0.4, top + 1.15, c[1] - 1.2, 0.1, 0.12, 0.34, '#7d4334', 8)
}

const model: BuildingDetail = {
  id: 'w134386809',
  name: '1 Flower Street',
  view: [1218.6, -29.6, 1212.2, -35.4, 3.2],
  mass(k, building) {
    onFront(k, building, 0, (s) => house(k, s))
    return true
  },
}
export default model
