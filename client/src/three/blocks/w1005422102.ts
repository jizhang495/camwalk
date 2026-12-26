import { paintChain } from '../regional/timberWorks'
import { at, chainId } from '../regional/timberWorksPlan'
import type { BuildingDetail } from './types'

// The flats of Timber Works along the railway, 180 to 436 Clara Rackham Street, by
// Pollard Thomas Edwards for Cambridge City Council and Hill, on site from 2020. Storeys,
// bricks, balconies, winter gardens and sedum roofs follow photographs with offers of
// flats listed from April 2024 to October 2025, see timberWorksPlan.ts. Metres are
// estimates of 3 m to a storey. The sides of the two northern blocks to the railway
// have no photograph and follow the towers.
const eye = at(66.5, 52),
  target = at(80, 30.3)

export default {
  id: chainId,
  name: 'Timber Works',
  aliases: ['Cherry Blossom Building', 'Walnut Tree Building', '180–436 Clara Rackham Street'],
  view: [eye[0], eye[1], target[0], target[1], 9],
  mass(k, site) {
    paintChain(k, site)
    return true
  },
} satisfies BuildingDetail
