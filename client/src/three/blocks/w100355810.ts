import { listedHouse } from '../regional/jesusLaneListed'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355810',
  name: '63 Jesus Lane',
  view: [587.8, -435.3, 582.2, -428.7, 4.8],
  mass: (k, b) => listedHouse(k, b),
}

export default model
