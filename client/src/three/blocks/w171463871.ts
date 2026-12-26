import type { Vec2 } from '../../geo'
import { both, brickWall, gable, gault, light, slates } from '../regional/emmanuelRoadSouth'
import { frameOf } from '../regional/solidSpans'
import { slope } from '../regional/wesleyCourt'
import { elevation, opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Gabled range in the yard behind 3 to 5 Emmanuel Road. Its gault west gable
// shows over the forecourt of the church on 3 October 2020,
// https://www.geograph.org.uk/photo/6939583. The survey gives eaves of 3.7 m
// and a ridge of 6.2 m. Nothing says what it is used for. Doors, windows and
// the side walls are estimates.
const eaves = 3.75,
  ridge = 6.2

const model: BuildingDetail = {
  id: 'w171463871',
  name: 'Range behind 3–5 Emmanuel Road',
  partOf: 'w171463867',
  view: [577.4, -119.5, 595.4, -107.2, 5],
  wall: gault,
  roof: slates,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points,
      at = frameOf(p[2], p[3])
    const half = Math.hypot(p[3][0] - p[2][0], p[3][1] - p[2][1]) / 2,
      deep = Math.hypot(p[1][0] - p[2][0], p[1][1] - p[2][1])
    p.forEach((a: Vec2, i) =>
      elevation(k, site, a, p[(i + 1) % 4], (w, base) => {
        if (i === 2) {
          brickWall(k, w, base, eaves, [light(1.7, 0.9, 1.1, 2.4)], {
            doors: [opening(-0.8, 1.5, 0.08, 2.35, 0.12)],
          })
          for (const s of both) {
            k.box(-0.8 + s * 0.375, 1.2, -0.09, 0.74, 2.24, 0.05, '#4a5650')
            k.box(-0.8 + s * 0.375, 1.2, -0.06, 0.5, 1.9, 0.02, '#414c47')
          }
        } else if (i === 3)
          brickWall(
            k,
            w,
            base,
            eaves,
            [-3.6, 0, 3.6].map((x) => light(x, 1.05, 1.15, 2.7))
          )
        else brickWall(k, w, base, eaves)
        if (i % 2 === 0) {
          gable(k, w, eaves, ridge, 0)
          const angle = Math.atan2(ridge - eaves, half),
            l = Math.hypot(half, ridge - eaves) + 0.12
          for (const s of both)
            k.box((s * half) / 2, (eaves + ridge) / 2 + 0.05, -0.02, l, 0.09, 0.3, '#77796a', 0, 0, -s * angle)
        } else k.box(0, eaves - 0.04, 0.1, w, 0.11, 0.2, 'metal:#2c2b29')
      })
    )
    const up = (u: number, d: number, y: number): Point => {
      const [x, z] = at(u, -d)
      return [x, y, z]
    }
    const out = 0.2,
      low = eaves - (out * (ridge - eaves)) / half
    for (const s of both)
      slope(
        k,
        slates,
        up(s * (half + out), -0.04, low + 0.04),
        up(s * (half + out), deep + 0.04, low + 0.04),
        up(0, deep + 0.04, ridge + 0.04),
        up(0, -0.04, ridge + 0.04)
      )
    return true
  },
}
export default model
