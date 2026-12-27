import { gabledRange, rainpipe } from './madingleyWest'
import { grille, steelDoors } from './madingleySubstation'
import type { BuildingDetail } from './types'

// Long west building, distinct from the two little flat roofs across the drive.
// https://www.cambridge.gov.uk/media/bhqnamhg/tree-work-schedule-2489-cambridge-city-council.pdf#page=11
const wall = 'brick:#c28b6c',
  roof = 'metal:#878e8a',
  eaves = 3.51,
  rise = 0.39
export default {
  id: 'w164365635',
  name: 'Madingley Road primary substation',
  view: [-2058, -1040.1, -2051.75, -1012, 1.85],
  eaves,
  roofRise: rise,
  wall,
  roof,
  mass(k, site) {
    gabledRange(k, site.points, eaves, rise, wall, roof, (edge, w) => {
      k.box(0, 0.033, 0.014, w + 0.032, 0.426, 0.089, 'brick:#855e51')
      k.box(0, 3.162, 0.021, w + 0.041, 0.142, 0.117, 'brick:#9c6553')
      if (edge === 1) {
        steelDoors(k, 0.352, 0.075, 2.849, 2.714, 'enamel:#4d5e58')
        grille(k, -2.082, 2.39, 1.134, 0.796)
      } else if (edge === 3) {
        grille(k, 0.678, 2.507, 2.403, 0.784)
        grille(k, -1.522, 0.797, 1.131, 0.525)
      } else {
        for (const s of [-1, 1]) rainpipe(k, s * (w / 2 - 0.688), -0.124, 3.401)
        for (const x of [-5.33, 1.79, 5.08]) k.box(x, 1.647, 0.045, 0.292, 3.322, 0.17, 'brick:#b9745a')
        if (edge === 0) {
          steelDoors(k, -7.569, 0.016, 2.309, 2.66, 'enamel:#566861')
          steelDoors(k, 7.226, 0.022, 2.695, 2.707, 'enamel:#53615e')
          for (const x of [-3.781, -0.332, 3.511]) grille(k, x, 2.45, 1.624, 0.808)
        } else {
          for (const x of [-7.315, -2.693, 0.444, 7.56]) grille(k, x, 2.479, 1.823, 0.701)
          grille(k, 3.383, 0.784, 1.393, 0.636)
        }
      }
    })
    return true
  },
} satisfies BuildingDetail
