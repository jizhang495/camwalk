import { grille, plantWall, steelDoors } from './madingleySubstation'
import { rainpipe } from './madingleyWest'
import type { BuildingDetail } from './types'

// Southernmost of the two small enclosures on the east of the drive.
// https://www.cambridge.gov.uk/media/bhqnamhg/tree-work-schedule-2489-cambridge-city-council.pdf#page=11
export default {
  id: 'w164365634',
  name: 'Madingley Road substation south enclosure',
  partOf: 'w164365635',
  view: [-2046, -1000.6, -2043.55, -992, 2],
  eaves: 4.4,
  roofRise: 0,
  wall: 'brick:#b67f64',
  roof: 'metal:#838279',
  facade(k, { x, z, w, h }) {
    plantWall(k, w, h)
    if (x < -2042) {
      steelDoors(k, 0.16, 0.072, 3.529, 3.364, 'enamel:#506160')
      rainpipe(k, -2.081, -0.084, h - 0.253)
    } else if (x > -2039) {
      grille(k, 0.087, 3.115, 3.664, 0.998)
      for (const u of [-1.043, 1.268]) grille(k, u, 0.874, 1.446, 0.68)
    } else if (z > -990) {
      grille(k, -0.662, 2.879, 3.068, 1.125)
      rainpipe(k, 2.389, -0.035, h - 0.2)
    } else {
      grille(k, 1.223, 3.144, 1.991, 0.922)
      grille(k, -1.223, 0.927, 1.849, 0.754)
    }
    return true
  },
} satisfies BuildingDetail
