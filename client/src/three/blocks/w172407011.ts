import { beaufortGarden } from '../regional/beaufortGarden'
import { north } from '../regional/beaufortPlace'
import { plot } from '../regional/beaufortPlan'
import type { BuildingDetail } from './types'

// Beaufort Place, flats 17 to 33, the highest of the three blocks. See w172407007.ts for the sources.
const model: BuildingDetail = {
  id: 'w172407011',
  name: 'Beaufort Place 17–33',
  partOf: 'w172407007',
  view: [55.2, -776.4, 41, -787, 7],
  mass(k, site) {
    north(k, site)
    beaufortGarden(k, 57.6, 82, {
      grass: [plot(61.2, 82, 10.1, 13)],
      paving: [plot(57.5, 61.1, 3.7, 13)],
      beds: [plot(61.2, 82, 4, 5.1)],
    })
    return true
  },
}
export default model
