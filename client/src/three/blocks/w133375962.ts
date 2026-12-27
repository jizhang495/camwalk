import type { BuildingDetail } from './types'
import { board, door, elevations, light, loading, pitch } from './brickyardEstate'

// Short western bay. Its right gable is shared with w133390998, on a
// foundation 127 mm lower. Match both the eaves and the ridge over the join.
const brick = 'brick:#bd795e'
const cladding = 'metal:#726257'
const roof = 'metal:#8d908b'
const h = 5.44

export default {
  id: 'w133375962',
  name: 'Brickyard catering unit 7',
  partOf: 'w133390997',
  tenantUnverified: true,
  view: [2228.501, -733.229, 2234.627, -745.304, 2.475],
  wall: brick,
  roof,
  eaves: h,
  roofRise: 1.65,
  mass(k, site) {
    const [b, c, d, a] = site.points
    pitch(k, [a, b, c, d], h, 1.65, roof, cladding, [0.22, 0.51, 0.79], 'right')
    elevations(
      k,
      site,
      h,
      { brick, cladding },
      {
        0: { party: true },
        1: {
          pipes: [-6.97, 6.99],
          openings: [door(-4.36, 'enamel:#61534b'), light(3.55, 1.64, 1.42, 0.72, 2)],
        },
        2: { gutter: false },
        3: {
          pipes: [-7.23, 7.16],
          openings: [
            light(-4.08, 2.58, 3.48, 1.04, 3),
            light(-4.83, 1.32, 1.03, 1.24, 2),
            door(-2.76, 'enamel:#655041', true),
            loading(2.7, 4.15, 'enamel:#516278'),
          ],
        },
      },
      (edge) => {
        if (edge === 3) board(k, 2.7, 4.81, 4.61, 0.65, '7', '#353c41')
        if (edge === 1) {
          k.box(0.38, 3.95, 0.043, 1.44, 0.84, 0.155, 'metal:#423e39')
          for (let i = 0; i < 5; i++)
            k.box(0.38, 3.64 + i * 0.15, 0.133, 1.37, 0.077, 0.073, 'metal:#a09e92', -0.3)
        }
      }
    )
    return true
  },
} satisfies BuildingDetail
