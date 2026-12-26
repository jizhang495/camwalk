import type { Vec2 } from '../../geo'
import { brickWall, flatLead, gault, light, slates } from '../regional/emmanuelRoadSouth'
import { slope } from '../regional/wesleyCourt'
import { elevation, mix, opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Lower building between the Unitarian Hall and the gabled range behind it.
// No street shows it. The survey has a slope from 4.8 m down to 3.4 m along the
// yard and a flat part 4.9 m high beside the hall. The rest is an estimate, and
// its use is not known.
const high = 4.85,
  low = 3.4

const model: BuildingDetail = {
  id: 'w171463854',
  name: 'Link behind the Unitarian Hall',
  partOf: 'w171463867',
  view: [602.7, -92.3, 606.5, -102.1, 3],
  wall: gault,
  roof: slates,
  eaves: low,
  roofRise: high - low,
  mass(k, site) {
    const p = site.points
    // The slope starts where the narrow part meets the wider one.
    const [a, b] = [p[0], p[1]],
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [u, v] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long],
      reach = (p[4][0] - a[0]) * u + (p[4][1] - a[1]) * v
    const turn: Vec2 = [a[0] + u * reach, a[1] + v * reach]
    const wall = (from: Vec2, to: Vec2, h: number, end = h, openings = false) =>
      elevation(k, site, from, to, (w, base) => {
        const top = Math.min(h, end)
        brickWall(
          k,
          w,
          base,
          top,
          openings ? [light(-w / 4, 0.95, 1, 2.3), light(w / 4, 0.95, 1, 2.3)] : [],
          openings ? { doors: [opening(0, 0.95, 0.08, 2.15, 0.12)] } : {}
        )
        if (openings) k.box(0, 1.1, -0.1, 0.95, 2.05, 0.05, '#414c47')
        if (h !== end) {
          const x = h > end ? -w / 2 : w / 2
          k.tri([-w / 2, top, 0], [w / 2, top, 0], [x, Math.max(h, end), 0], gault)
        }
        if (h === end) k.box(0, h + 0.02, -0.05, w + 0.06, 0.09, 0.3, '#77796a')
      })
    wall(p[0], turn, high, high, true)
    wall(turn, p[1], high)
    wall(p[1], p[2], high)
    wall(p[2], p[3], high)
    wall(p[3], p[4], high)
    wall(p[4], p[5], low)
    wall(p[5], p[0], low, high)
    elevation(k, site, p[4], turn, (w) => brickWall(k, w, low - 0.1, high))
    const at = ([x, z]: Vec2, y: number): Point => [x, y, z]
    slope(k, slates, at(p[4], low + 0.05), at(p[5], low + 0.05), at(p[0], high + 0.03), at(turn, high + 0.03))
    flatLead(k, [turn, p[1], p[2], p[3]], high + 0.03)
    return true
  },
}
export default model
