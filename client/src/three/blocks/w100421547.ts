import { paradeHouse } from '../regional/parkParadeHouse'
import type { BuildingDetail } from './types'

// 21 Park Parade, about 1890. The end house has a second stone gable and a blind wall of pale brick to St John's Road.
// https://www.geograph.org.uk/photo/767937 (14 April 2008), https://www.geograph.org.uk/photo/5560264 (5 October 2017) and
// https://www.geograph.org.uk/photo/7957092 (12 January 2025).
// The row is described in the council's appraisal of Park Parade, 2016. Door colours and
// the back are estimates. The figures of all twelve houses are in regional/parkParadePlan.ts.
const model: BuildingDetail = {
  id: 'w100421547',
  name: '21 Park Parade',
  partOf: 'w100421537',
  view: [126.71, -771.66, 119.28, -773.68, 3.4],
  mass: (k, site) => paradeHouse(k, site, 21),
}
export default model
