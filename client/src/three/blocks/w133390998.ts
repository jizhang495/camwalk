import type { BuildingDetail } from './types'
import { board, door, elevations, light, loading, pitch } from './brickyardEstate'

// Paired loading openings under one long fascia, with office lights
// at the two outer ends. The 2025 oblique looks over the service road.
const brick = 'brick:#bc785e'
const cladding = 'metal:#75655a'
const roof = 'metal:#8d908b'
const h = 5.567

export default {
  id: 'w133390998',
  name: 'Cambridge Electrical Wholesale',
  partOf: 'w133390997',
  view: [2243.593, -718.154, 2252.727, -736.103, 2.475],
  wall: brick,
  roof,
  eaves: h,
  roofRise: 1.65,
  mass(k, site) {
    const [b, c, d, a] = site.points
    pitch(k, [a, b, c, d], h, 1.65, roof, cladding, [0.09, 0.27, 0.46, 0.64, 0.83], 'left')
    elevations(
      k,
      site,
      h,
      { brick, cladding },
      {
        0: { gutter: false, openings: [door(-4.94, 'enamel:#5f564c')] },
        1: {
          pipes: [-12.22, 0.44],
          openings: [light(-8.43, 2.28, 3.56, 0.86, 3), door(6.24, 'enamel:#514d46')],
        },
        2: { party: true },
        3: {
          pipes: [-0.23, 12.28],
          openings: [
            light(-9.77, 2.77, 1.03, 1.24, 3, true),
            light(-9.77, 2.77, 3.45, 1.07, 3),
            door(-7.01, 'enamel:#293f50', true),
            loading(-3.18, 3.76, 'enamel:#536a7c', true),
            loading(2.22, 3.82, 'enamel:#778997', true),
            door(5.92, 'enamel:#374d60', true),
            light(9.18, 3.02, 1.01, 1.29, 3),
            light(9.18, 3.02, 3.45, 1.07, 3),
          ],
        },
      },
      (edge) => {
        if (edge !== 3) return
        board(k, -0.47, 4.86, 10.73, 0.79, 'CAMBRIDGE ELECTRICAL WHOLESALE', '#21415d')
        k.box(-7.04, 2.46, 0.22, 1.77, 0.13, 0.71, 'metal:#525d60')
      }
    )
    return true
  },
} satisfies BuildingDetail
