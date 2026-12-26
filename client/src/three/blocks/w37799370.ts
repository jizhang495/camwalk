import type { Vec2 } from '../../geo'
import { plastic } from '../regional/ainsworthParts'
import { door, onFront, opening, pipe, wall, type Bands } from '../regional/gwydirParts'
import { coat, flat } from '../regional/homeFinish'
import { boxAlong, lid } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// 79B Ainsworth Street, a home on two floors under a flat roof behind the shop.
// Outline and height are measured. No photograph was found, so its look is an estimate.
const bands: Bands = [
  [0.3, coat('render:#a5a197')],
  [99, coat('render:#ddd9cf')],
]
const top = 6.4,
  frame = '#eff0ee'

const model: BuildingDetail = {
  id: 'w37799370',
  name: '79B Ainsworth Street',
  partOf: 'w37799369',
  view: [1660.4, 232.8, 1664.2, 225, 3],
  mass(k, building) {
    onFront(k, building, 0, (s) => {
      const [near, far, end, back] = s.ring
      const corners: Vec2[] = [near, far, end, back]
      // South end with the door, then the yard side to the west.
      const side = Math.hypot(back[0] - near[0], back[1] - near[1])
      wall(k, s, near, far, { tops: top, bands, base: 0 })
      wall(k, s, far, end, { tops: top, bands, phase: 6 })
      const west = [opening(1.3, 1.3, 1, 2.2), opening(1.3, 1.3, 3.7, 4.95), opening(3.2, 0.7, 3.95, 4.95)]
      wall(k, s, end, back, { tops: top, bands, ops: west, phase: 12 }, () => {
        west.forEach((o) => plastic(k, o, o.w > 1 ? 2 : 1, frame))
      })
      const way = opening(side - 1.1, 0.95, s.grade(-0.4, -1.1) + 0.06, 2.12, 0.14),
        south = [opening(1.9, 1.5, 1, 2.12), opening(1.9, 1.5, 3.7, 4.95), opening(side - 1.1, 0.8, 3.7, 4.95)]
      wall(k, s, back, near, { tops: top, bands, ops: [way, ...south], phase: 18 }, () => {
        south.forEach((o) => plastic(k, o, o.w > 1 ? 2 : 1, frame))
        door(k, way, { paint: '#3d4a50', frame, kind: 'plain' })
        k.box(way.x, 2.3, 0.3, 1.4, 0.07, 0.6, '#8b8f90')
        pipe(k, 0.12, s.foot(back, near) + 0.1, top - 0.1, 0.06, '#d8d6cf')
      })
      lid(k, corners, top - 0.05, flat('#5b5e61'))
      corners.forEach((p, i) =>
        boxAlong(k, p, corners[(i + 1) % 4], top - 0.03, 0.12, 0.3, -0.1, '#8b8f90', 0.05)
      )
    })
    return true
  },
}
export default model
