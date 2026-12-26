import { paradeHouse } from '../regional/parkParadeHouse'
import type { BuildingDetail } from './types'

// 23 Park Parade, about 1890. The houses from No. 22 on have bays of white timber with slate skirts.
// https://www.geograph.org.uk/photo/767944 (14 April 2008), https://www.geograph.org.uk/photo/5621169 (30 June 2017) and
// https://www.geograph.org.uk/photo/7798621 (13 June 2024).
// The row is described in the council's appraisal of Park Parade, 2016. Door colours and
// the back are estimates. The figures of all twelve houses are in regional/parkParadePlan.ts.
const model: BuildingDetail = {
  id: 'w100421536',
  name: '23 Park Parade',
  partOf: 'w100421548',
  view: [111.67, -789.06, 104.66, -791.96, 3.4],
  mass: (k, site) => paradeHouse(k, site, 23),
}
export default model
