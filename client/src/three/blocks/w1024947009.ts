import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// The substation on the lane between 19 and 21 Clara Rackham Street: red-brown brick under a slate
// pyramid, with slatted double doors to the lane, in a photograph with
// an offer of a flat listed in 2025. Heights are estimates.
const brick = coat('brick:#8a6457')
const [eaves, ridge, over] = [2.6, 4.15, 0.22]

export default {
  id: 'w1024947009',
  name: 'Substation at Timber Works',
  view: [1954.4, 116.8, 1947.8, 111, 1.8],
  mass(k: Kit, site) {
    const ring = site.points
    const area = ring.reduce((s, [x, z], i) => {
      const [u, v] = ring[(i + 1) % ring.length]
      return s + x * v - u * z
    }, 0)
    const loop = area > 0 ? [...ring].reverse() : ring
    const [mx, mz] = [0, 1].map((n) => loop.reduce((s, p) => s + p[n], 0) / loop.length)
    // The doors stand in the wall to the south, on the lane.
    const middles = loop.map((p, i) => p[1] + loop[(i + 1) % loop.length][1])
    const doors = middles.indexOf(Math.max(...middles))
    loop.forEach(([x, z], i) => {
      const [u, v] = loop[(i + 1) % loop.length],
        w = Math.hypot(u - x, v - z)
      k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
        panel(k, 0, w, -0.6, eaves, 0, brick, i)
        if (i !== doors) return
        for (const c of [w / 2 - 0.78, w / 2 + 0.78]) {
          sheet(k, c - 0.76, c + 0.76, 0.04, 2.15, 0.02, '#2c3033')
          for (let y = 0.16; y < 2.05; y += 0.13) sheet(k, c - 0.68, c + 0.68, y, y + 0.08, 0.03, '#4b5257')
        }
        sheet(k, w / 2 - 0.35, w / 2 - 0.12, 1.45, 1.68, 0.036, '#e2c33a')
      })
      const out = ([a, b]: Vec2): Vec2 => {
        const d = Math.hypot(a - mx, b - mz)
        return [a + ((a - mx) / d) * over * 1.4, b + ((b - mz) / d) * over * 1.4]
      }
      const [p, q] = [out([x, z]), out([u, v])]
      const run = Math.hypot(q[0] - p[0], q[1] - p[1]),
        slope = Math.hypot(run / 2, ridge - eaves)
      k.tri([p[0], eaves, p[1]], [q[0], eaves, q[1]], [mx, ridge, mz], 'slate:#6b6c70', [[0, 0], [run / 0.56 / 4, 0], [run / 2.24 / 2, slope / 2.24]]) // prettier-ignore
      k.tri([p[0], eaves - 0.01, p[1]], [q[0], eaves - 0.01, q[1]], [mx, eaves - 0.01, mz], '#d6d3ca')
      k.rod(p[0], eaves - 0.02, p[1], q[0], eaves - 0.02, q[1], 0.05, '#26292b', 6)
    })
    return true
  },
} satisfies BuildingDetail
