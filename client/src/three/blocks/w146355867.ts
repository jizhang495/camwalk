import { coat } from '../regional/homeFinish'
import { slope, stage } from '../regional/laneStage'
import type { BuildingDetail } from './types'

// Low range between The Punter and the old school, one flat roof behind walls of gault
// brick. The map gives it the name of a company which no dated source puts here, so
// no name is shown.
// https://www.geograph.org.uk/photo/4434680 (18 April 2015), end wall to the lane with
// red bricks in its upper courses and a stone coping
// https://www.geograph.org.uk/photo/6875168 (21 June 2021), the same wall
// https://www.geograph.org.uk/photo/875512 (17 June 2008), wall beside the white range
// Heights follow the 1 m survey. The front to Pound Hill is only seen at an angle and the
// side to the school yard not at all, so both are drawn plain.
const gault = coat('gault:#9c8c72').tint,
  grimy = coat('gault:#8d7e69').tint,
  red = coat('brick:#8a5a48').tint,
  stone = 'stone:#a39b8c'
const high = 3.55,
  flat = 3.3

const model: BuildingDetail = {
  id: 'w146355867',
  name: 'Range behind The Punter',
  partOf: 'w146355866',
  tenantUnverified: true,
  view: [-314.2, -733.2, -307.5, -738.3, 2.2],
  wall: gault,
  eaves: high,
  roofRise: 0,
  mass(k, site) {
    stage(k, site, 3, 1.9, (s) => {
      const [front, back] = [0, 2].map((i) => [s.local(site.points[(3 + i) % 4]), s.local(site.points[(4 + i) % 4])])
      const [a, b] = front, // along Pound Hill
        [c, d] = back // along the lane
      const inner = 0.24
      s.wall({ a, b, top: high, tint: gault }, (w) => {
        k.box(0, high + 0.03, -inner / 2, w + 0.02, 0.07, inner + 0.08, stone)
        k.box(0, high - 0.12, 0.012, w, 0.075, 0.03, grimy)
      })
      // The mended upper courses are of red brick.
      s.wall({ a: c, b: d, top: high - 0.45, tint: grimy })
      s.wall({ a: c, b: d, from: high - 0.45, top: high, tint: red }, (w) => k.box(0, high + 0.03, -inner / 2, w + 0.02, 0.08, inner + 0.1, stone))
      s.wall({ a: b, b: c, top: high, tint: gault }, (w) => k.box(0, high + 0.03, -inner / 2, w + 0.02, 0.07, inner + 0.06, stone))
      s.wall({ a: d, b: a, top: high, tint: gault }, (w) => {
        k.box(0, high + 0.03, -inner / 2, w + 0.02, 0.07, inner + 0.06, stone)
        for (const t of [-0.3, 0.12, 0.46]) k.rod(w * t, high - 0.3, 0.07, w * t, s.foot + 0.6, 0.07, 0.04, 'metal:#2b2d2f', 6)
      })
      slope(k, [a, b, c, d].map(([x, z]): [number, number, number] => [x, flat, z]), 'matte:#5b5d5e')
      // Backs of the parapets above the felt
      const ring = [a, d, c, b]
      ring.forEach((p, i) => {
        const q = ring[(i + 1) % 4],
          w = Math.hypot(q[0] - p[0], q[1] - p[1])
        k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), () =>
          k.box(0, (high + flat) / 2, inner - 0.02, w - 2 * inner, high - flat, 0.02, grimy)
        )
      })
      k.box(1.95, flat + 0.35, -11, 1.1, 0.7, 1.5, 'metal:#9aa0a0')
    })
    return true
  },
}
export default model
