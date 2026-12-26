import { listedHouse } from '../regional/jesusLaneListed'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355809',
  name: '62 Jesus Lane',
  view: [573.3, -438.6, 576.5, -430.0, 4.8],
  mass: (k, b) => listedHouse(k, b),
}

export default model
