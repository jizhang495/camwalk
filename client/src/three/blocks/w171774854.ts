import { paintNeville } from '../regional/nevilleFlats'
import type { BuildingDetail } from './types'

// North side of the lawn. The roofs run on into the end unit of 63–73 and into
// 39–49. Footpath w171774827 starts at the bridge. The stair side looks to the
// gardens behind, an estimate which the survey leaves open. See w171774847.ts
// for the evidence.
const model: BuildingDetail = {
  id: 'w171774854',
  name: '51–61 Neville Road',
  partOf: 'w171774847',
  view: [2197.6, 1643, 2187.2, 1636.6, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: paintNeville,
}
export default model
