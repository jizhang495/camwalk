import { paradeHouse } from '../regional/parkParadeHouse'
import type { BuildingDetail } from './types'

// 16 Park Parade, about 1890. The bays of the houses up to No. 21 are yellow sandstone.
// https://www.geograph.org.uk/photo/767937 (14 April 2008), https://www.geograph.org.uk/photo/5560264 (5 October 2017) and
// https://www.geograph.org.uk/photo/7957092 (12 January 2025).
// The row is described in the council's appraisal of Park Parade, 2016. Door colours and
// the back are estimates. The figures of all twelve houses are in regional/parkParadePlan.ts.
const model: BuildingDetail = {
  id: 'w100421537',
  name: '16–21 Park Parade',
  aliases: ['16 Park Parade'],
  view: [144.46, -752.18, 137.26, -754.41, 3.4],
  mass: (k, site) => paradeHouse(k, site, 16),
}
export default model
