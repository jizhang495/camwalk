import type { Vec2 } from '../../geo'
import { eastBoundary, level } from '../regional/parkStreetGround'
import { eastWall } from '../regional/parkStreetPlan'
import { between, cut, downpipe, onWall } from '../regional/tenisonMasonry'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// Single-storey building behind the garden wall on the east side of Park
// Street. It joins the back of the former garage in Jesus Lane. No photograph
// shows its walls, so the brick, the door and the windows are estimates. The
// roof levels and the low shed beside it follow the 2019 surface survey. The
// garden wall and the railed gate come from three views along the street.
// https://www.geograph.org.uk/photo/7927091 (21 November 2024)
// https://www.geograph.org.uk/photo/7530141 (3 July 2023)
// https://www.geograph.org.uk/photo/7731071 (20 March 2024)
const gault = 'stock:#acb0a7',
  coping = 'stock:#8b8f88',
  felt = 'matte:#6e6b66',
  iron = 'metal:#292829'

// Flat roof, 3.8 m high at the street end and 4.2 m at the other.
const west = 3.8,
  east = 4.2
const roof = ([x]: Vec2) => west + ((x - 182.3) / 21.7) * (east - west)

const model: BuildingDetail = {
  id: 'w112080988',
  name: 'Garden wall and rear building, Park Street',
  view: [177.2, -524.6, 187.6, -533.2, 2.4],
  wall: gault,
  roof: felt,
  eaves: west,
  mass(k, site) {
    const p = site.points
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length]
      onWall(k, site, i, (w, base, ground) => {
        const [l, r] = [roof(a) + 0.12, roof(b) + 0.12]
        cut(k, [[-w / 2, base], [w / 2, base], [w / 2, r], [-w / 2, l]], [], gault) // prettier-ignore
        k.box(0, (l + r) / 2 + 0.02, -0.06, w + 0.06, 0.1, 0.34, coping, 0, 0, Math.atan2(r - l, w))
        if (i) return
        const g = ground(-w / 2 + 3)
        k.box(-w / 2 + 3, g + 1.04, 0.01, 1.02, 2.1, 0.07, 'matte:#38505a')
        k.box(-w / 2 + 3, g + 2.17, 0.02, 1.3, 0.16, 0.06, '#c9bfa8')
        k.box(-w / 2 + 3.36, g + 1.05, 0.06, 0.04, 0.14, 0.05, 'metal:#b1b2ad')
        for (const x of [6.2, 9.4, 12.6, 15.8]) {
          plainSash(k, -w / 2 + x, 2.2, 0, 1.1, 1.2)
          k.box(-w / 2 + x, 1.56, 0.04, 1.26, 0.08, 0.13, '#c9bfa8')
          k.box(-w / 2 + x, 2.88, 0.005, 1.3, 0.16, 0.03, '#c4b48e')
        }
        for (const x of [4.6, 14.2]) downpipe(k, -w / 2 + x, l + 0.05, ground(-w / 2 + x), iron)
      })
    })
    level(k, p, (i) => roof(p[i]), felt)

    // Low flat-roofed store between its west end and the garden wall. The
    // survey shows it, the map does not.
    const top = 2.42
    const n = eastWall.north
    const shed: Vec2[] = [
      [n[0] + 0.75, n[1] + 0.35],
      [n[0] + 3.05, n[1] + 4.05],
      [184.55, -536.35],
      [182.55, -540.7],
    ]
    shed.forEach((a, i) =>
      between(k, site, a, shed[(i + 1) % shed.length], (w, base, ground) => {
        cut(k, [[-w / 2, base], [w / 2, base], [w / 2, top], [-w / 2, top]], [], 'stock:#9ea29a') // prettier-ignore
        k.box(0, top + 0.01, 0, w + 0.12, 0.12, 0.12, '#3c3d3d')
        if (i !== 1) return
        const g = ground(0)
        k.box(-0.6, g + 1, 0.01, 1.7, 2.02, 0.07, 'matte:#4a5a50')
        for (let j = -5; j < 6; j++) k.box(-0.6 + j * 0.15, g + 1, 0.05, 0.012, 1.98, 0.01, '#33413a')
      })
    )
    level(k, shed, top + 0.06, felt)
    if (k.scope === 'district') eastBoundary(k)
    return true
  },
}
export default model
