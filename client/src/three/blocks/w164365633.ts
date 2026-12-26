import { grille, plantWall, steelDoors } from './madingleySubstation'
import { rainpipe } from './madingleyWest'
import type { BuildingDetail } from './types'

// The fitted table has no height. The EA metre cells over this north unit
// form a level patch a little below the cap of its neighbour.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
export default {
  id: 'w164365633',
  name: 'Madingley Road substation north enclosure',
  partOf: 'w164365635',
  view: [-2046, -1011, -2042.45, -1002.2, 2.1],
  eaves: 4.18,
  roofRise: 0,
  wall: 'brick:#b58369',
  roof: 'metal:#828784',
  facade(k, { x, z, w, h }) {
    plantWall(k, w, h)
    if (x < -2041) {
      steelDoors(k, -0.106, 0.102, 3.717, 3.207, 'enamel:#596966')
      rainpipe(k, 2.125, -0.032, h - 0.25)
    } else if (x > -2037) {
      grille(k, -0.22, 2.945, 3.608, 1.114)
      grille(k, 0.679, 0.895, 1.851, 0.613)
    } else if (z < -1003) {
      grille(k, -1.288, 3.071, 1.917, 0.932)
      grille(k, 1.288, 3.071, 1.917, 0.932)
      k.box(0, h / 2, 0.047, 0.267, h - 0.267, 0.197, 'stone:#ac9e8c')
    } else grille(k, 0.837, 2.888, 2.204, 0.797)
    return true
  },
} satisfies BuildingDetail
