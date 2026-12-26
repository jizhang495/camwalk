import { paradeHouse } from '../regional/parkParadeHouse'
import type { BuildingDetail } from './types'

// 19 Park Parade, about 1890. A white gabled dormer stands above the stone bay.
// https://www.geograph.org.uk/photo/767937 (14 April 2008), https://www.geograph.org.uk/photo/5560264 (5 October 2017) and
// https://www.geograph.org.uk/photo/7957092 (12 January 2025).
// The row is described in the council's appraisal of Park Parade, 2016. Door colours and
// the back are estimates. The figures of all twelve houses are in regional/parkParadePlan.ts.
const model: BuildingDetail = {
  id: 'w100421555',
  name: '19 Park Parade',
  partOf: 'w100421537',
  view: [134.52, -763.08, 127.18, -765.17, 3.4],
  mass: (k, site) => paradeHouse(k, site, 19),
}
export default model
