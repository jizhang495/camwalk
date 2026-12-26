import { paradeHouse } from '../regional/parkParadeHouse'
import type { BuildingDetail } from './types'

// 27 Park Parade, about 1890. The attic was raised towards the back, as the height survey shows.
// https://www.geograph.org.uk/photo/767944 (14 April 2008), https://www.geograph.org.uk/photo/5621169 (30 June 2017) and
// https://www.geograph.org.uk/photo/7798621 (13 June 2024).
// The row is described in the council's appraisal of Park Parade, 2016. Door colours and
// the back are estimates. The figures of all twelve houses are in regional/parkParadePlan.ts.
const model: BuildingDetail = {
  id: 'w100421549',
  name: '27 Park Parade',
  partOf: 'w100421548',
  view: [98.28, -807.43, 90.73, -809.95, 3.4],
  mass: (k, site) => paradeHouse(k, site, 27),
}
export default model
