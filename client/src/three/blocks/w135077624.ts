import type { BuildingDetail } from './types'
import { length, yawOf } from '../streetPlan'

// Court side of the Coslett Building. Continue the metal curtain wall
// vertically across the floor lines. Project a shallow glazed canopy
// from the middle bay, directly above the paired doors.
const coslett: BuildingDetail = {
  id: 'w135077624',
  name: 'Coslett Building',
  view: [1239.2, 149.46, 1244.55, 160.75, 5.76],
  extra(k, site) {
    const a = site.points[4],
      b = site.points[5],
      w = length(a, b)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      const frame = 'metal:#40494b',
        metal = 'metal:#a7afad'
      for (let j = -4.5; j <= 4.5; j++) {
        const x = (w * j) / 9
        k.box(x, 8.95, 0.131, 0.114, 17.87, 0.159, frame)
        k.box(x, 8.95, 0.218, 0.037, 17.87, 0.027, metal)
      }
      for (let i = 0; i < 4; i++) {
        const base = 4.1 + i * 3.45
        k.box(0, base, 0.093, w - 0.02, 0.29, 0.076, frame)
        k.box(0, base + 0.16, 0.148, w, 0.042, 0.109, metal)
      }
      k.box(0, 3.22, 0.74, 5.72, 0.048, 1.51, 'plateGlass:#b5cccd')
      for (const s of [-1, 1]) {
        k.box(2.83 * s, 3.2, 0.74, 0.088, 0.11, 1.53, frame)
        k.rod(2.7 * s, 4.18, 0.14, 2.7 * s, 3.24, 1.41, 0.024, frame, 6)
      }
      k.box(0, 3.14, 1.47, 5.78, 0.22, 0.101, frame)
      k.box(0, 3.58, 0.22, 3.47, 0.67, 0.153, '#34393a')
      k.sign(0, 3.58, 0.304, 2.72, 0.47, 'Coslett', 'transparent', '#f1eee3', 0, { border: false })
    })
  },
}
export default coslett
