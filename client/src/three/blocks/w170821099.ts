import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'
import { ironLight } from './ironLights'

// Ruskin Gallery, courtyard elevation. Leave the return door to the lift
// open to the court. The classroom windows beyond it share the glazing
// and slate-roof study in w968384872.
const gallery: BuildingDetail = {
  id: 'w170821099',
  name: 'Ruskin Gallery',
  view: [1242.57, 155.58, 1229.1, 149.25, 4.11],
  extra(k, site) {
    const a = site.points[2],
      b = site.points[3],
      w = length(a, b)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      const course = 'brick:#663c34'
      for (let i = -2; i <= 2; i++) {
        const x = (i * w) / 5
        if (i !== 0) ironLight(k, x, 0.99, 3.14, 2.12, 0.53)
        ironLight(k, x, 5.18, 8.08, 2.22, 0.87)
        for (const s of [-1, 1]) k.box(x + s * 1.53, 4.56, 0.032, 0.3, 0.3, 0.08, course, 0, 0, Math.PI / 4)
      }
      for (let i = -2.5; i <= 2.5; i++) {
        const x = (w * i) / 5
        k.box(x, 4.96, 0.069, 0.37, 9.39, 0.155, 'brick:#9a523c')
        for (const y of [0.71, 4.25, 9.27]) k.box(x, y, 0.105, 0.45, 0.137, 0.204, course)
      }
      k.box(0, 3.09, 0.131, 2.94, 0.63, 0.254, '#2d3739')
      k.sign(0, 3.09, 0.264, 2.49, 0.381, 'Ruskin', 'transparent', '#edeae1', 0, { border: false })
      k.box(0, 3.46, 0.348, 3.19, 0.129, 0.74, 'metal:#4b5051')
    })
  },
}
export default gallery
