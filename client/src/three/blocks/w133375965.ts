import type { BuildingDetail } from './types'
import { between, board, door, elevations, light, loading, pitch } from './brickyardEstate'

// Two groups of pale rooflights and a darker return at the head of the
// drive. No regional height fit here. Scale from the similar span next door.
const brick = 'brick:#c17e65'
const cladding = 'metal:#5e514a'
const roof = 'metal:#a69a82'
const h = 5.58

export default {
  id: 'w133375965',
  name: 'Hilary’s Wholesale warehouse',
  partOf: 'w133390997',
  tenantUnverified: true,
  view: [2232.257, -782.792, 2253.153, -772.173, 3.2],
  wall: brick,
  roof,
  eaves: h,
  roofRise: 1.64,
  mass(k, site) {
    const p = site.points
    const valley = between(p[1], p[2], 0.565)
    pitch(
      k,
      [valley, p[5], p[0], p[1]],
      h,
      1.64,
      roof,
      cladding,
      [0.399, 0.444, 0.489, 0.534, 0.579, 0.624, 0.707, 0.752, 0.797, 0.842, 0.887, 0.932]
    )
    pitch(k, [p[2], p[3], p[4], valley], h, 1.26, 'metal:#76676a', cladding)
    elevations(
      k,
      site,
      h,
      { brick, cladding },
      {
        0: { pipes: [-20.4, -5.18, 9.5, 20.33], openings: [door(-11.1, 'enamel:#705e54')] },
        1: { gutter: false, openings: [light(-8.7, 2.28, 3.58, 0.89, 3)] },
        2: { pipes: [-6.88], openings: [loading(3.57, 3.53, 'enamel:#acb0a7')] },
        3: { gutter: false, openings: [door(-3.18, 'enamel:#64594f')] },
        4: {
          pipes: [-13.28, -0.64, 13.23],
          openings: [
            light(-11.33, 2.05, 3.56, 1.08, 3),
            door(-10.83, 'enamel:#394a51', true),
            loading(-6.05, 4.11, 'enamel:#566670'),
            loading(3.45, 4.16, 'enamel:#4a616e'),
            door(7.36, 'enamel:#41505a'),
            light(10.62, 2.31, 1.19, 1.07, 3),
          ],
        },
        5: { gutter: false, openings: [door(4.62, 'enamel:#65544e')] },
      },
      (edge) => {
        if (edge !== 4) return
        board(k, -6.05, 4.9, 6.89, 0.68, 'HILARY’S WHOLESALE', '#2a543a')
        board(k, 3.45, 4.9, 5.51, 0.68, '8 – 9', '#2a543a')
        for (const x of [-3.1, 6.36]) {
          k.box(x, 3.56, 0.09, 0.6, 0.265, 0.17, 'metal:#383a38')
          k.box(x, 3.526, 0.177, 0.5, 0.159, 0.07, '#e4e1cb', -0.23)
        }
      }
    )
    return true
  },
} satisfies BuildingDetail
