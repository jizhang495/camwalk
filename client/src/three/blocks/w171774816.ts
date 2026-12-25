import { paintNeville } from '../regional/nevilleFlats'
import type { BuildingDetail } from './types'

// The stair side looks to Neville Road like that of 63–73. The survey shows no
// stair box here, so this is an estimate like the windows. The north gable
// stands against No. 87, and the end unit is free on three sides. See
// w171774847.ts for the evidence.
const model: BuildingDetail = {
  id: 'w171774816',
  name: '75–85 Neville Road',
  partOf: 'w171774847',
  view: [2223.4, 1631.6, 2216.9, 1619.3, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: paintNeville,
}
export default model
