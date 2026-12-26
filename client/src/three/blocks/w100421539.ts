import { paradeHouse } from '../regional/parkParadeHouse'
import type { BuildingDetail } from './types'

// 24 Park Parade, about 1890. One bay in this half of the terrace is varnished brown. That it is this one is inferred.
// https://www.geograph.org.uk/photo/767944 (14 April 2008), https://www.geograph.org.uk/photo/5621169 (30 June 2017) and
// https://www.geograph.org.uk/photo/7798621 (13 June 2024).
// The row is described in the council's appraisal of Park Parade, 2016. Door colours and
// the back are estimates. The figures of all twelve houses are in regional/parkParadePlan.ts.
const model: BuildingDetail = {
  id: 'w100421539',
  name: '24 Park Parade',
  partOf: 'w100421548',
  view: [109.62, -791.89, 102.46, -794.69, 3.4],
  mass: (k, site) => paradeHouse(k, site, 24),
}
export default model
