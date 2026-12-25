import { paintNeville } from '../regional/nevilleFlats'
import type { BuildingDetail } from './types'

// West side of the lawn, seen from there. Footpath w171774827 runs below the
// bridge between the bar and the end unit. The stair side looks to the gardens
// behind, where the survey has a faint stair box. See w171774847.ts for the
// evidence.
const model: BuildingDetail = {
  id: 'w171774818',
  name: '39–49 Neville Road',
  partOf: 'w171774847',
  view: [2190.6, 1643.2, 2186.4, 1653.6, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: paintNeville,
}
export default model
