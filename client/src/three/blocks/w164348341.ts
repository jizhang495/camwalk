import type { BuildingDetail } from './types'
import { frame, panel, steel } from './franklinCourt'

// Fig. 254 shows a long, shallow structure parallel to the back of each
// court. Estimate this screen from its opposite number behind Fawcett.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=134
const cap = 2.78
export default {
  id: 'w164348341',
  name: 'Franklin Court north outbuilding',
  partOf: 'w164348263',
  view: [-1941.978, -697.663, -1944.207, -679.64, 1.5],
  wall: 'matte:#383b3b',
  roof: 'matte:#656769',
  eaves: cap,
  roofRise: 0,
  facade(k, { w, yaw }) {
    const south = Math.cos(yaw) > 0.9
    const short = w < 6
    const west = short && Math.sin(yaw) < 0
    const n = short ? 2 : 6
    const pitch = w / n
    k.box(0, cap - 0.09, -0.05, w + 0.44, 0.2, 0.52, steel)
    k.box(0, cap - 0.21, 0.034, w + 0.18, 0.058, 0.29, 'metal:#6a7174')
    k.box(0, 0.086, 0.031, w, 0.315, 0.12, 'portland:#aba89e')
    k.box(0, 2.445, 0.035, w, 0.116, 0.145, frame)
    for (let i = 0; i <= n; i++) k.box((i - n / 2) * pitch, 1.292, 0.053, 0.093, 2.57, 0.144, steel)
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * pitch
      if ((south && i === 1) || (west && i === 0)) {
        // Keep a solid backing behind the inset gates to match the footprint.
        const leaf = pitch / 2
        for (const side of [-1, 1]) {
          const c = x + (side * leaf) / 2
          k.box(c, 1.207, 0.069, leaf - 0.083, 2.382, 0.088, frame)
          panel(k, c, 0.19, 0.129, leaf - 0.218, 2.11, 'metal:#525758')
          for (let j = 1; j < 7; j++) k.box(c + leaf * (j / 7 - 0.5), 1.25, 0.14, 0.023, 2.09, 0.044, steel)
          k.box(x + side * 0.091, 1.13, 0.156, 0.053, 0.28, 0.078, 'metal:#a9ada9')
        }
        k.box(x, 0.045, 0.083, pitch - 0.1, 0.115, 0.31, 'portland:#bebcb0')
      } else {
        const count = short ? 11 : 14
        const spacing = (pitch - 0.1) / count
        for (let j = 0; j < count; j++) {
          const u = x + (j - (count - 1) / 2) * spacing
          panel(
            k,
            u,
            0.25,
            0.03,
            spacing - 0.024,
            2.16,
            ['#625548', '#68594b', '#594d44', '#615247'][(i + j * 3) % 4]
          )
        }
        k.box(x, 1.31, 0.061, pitch - 0.09, 0.066, 0.076, steel)
      }
    }
    return true
  },
} satisfies BuildingDetail
