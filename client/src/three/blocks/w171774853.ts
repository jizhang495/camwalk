import { paintNeville } from '../regional/nevilleFlats'
import type { BuildingDetail } from './types'

// South end of the west side, with a free gable to the gardens of No. 25. Seen
// from the lawn at the end of footpath w171774827. The stair side looks to the
// gardens behind, where the survey has the stair box about half a metre before
// the wall. See w171774847.ts for the evidence.
const model: BuildingDetail = {
  id: 'w171774853',
  name: '27–37 Neville Road',
  partOf: 'w171774847',
  view: [2187.4, 1661.4, 2182.6, 1671, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: paintNeville,
}
export default model
