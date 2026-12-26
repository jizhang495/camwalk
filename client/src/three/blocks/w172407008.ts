import { beaufortGarden } from '../regional/beaufortGarden'
import { south } from '../regional/beaufortPlace'
import { plot } from '../regional/beaufortPlan'
import type { BuildingDetail } from './types'

// Beaufort Place, flats 1 to 4, beside the alley to the boardwalk. See w172407007.ts for the sources.
const model: BuildingDetail = {
  id: 'w172407008',
  name: 'Beaufort Place 1–4',
  partOf: 'w172407007',
  view: [32.4, -733.8, 23.3, -741.3, 4.8],
  mass(k, site) {
    south(k, site)
    beaufortGarden(k, 0, 20, {
      grass: [],
      paving: [plot(5.7, 14.3, 3.7, 9.4)],
      beds: [plot(1.8, 5.7, 3.8, 9.2), plot(14.3, 19.8, 3.8, 8.6)],
    })
    return true
  },
}
export default model
