import { paradeHouse } from '../regional/parkParadeHouse'
import type { BuildingDetail } from './types'

// 25 Park Parade, about 1890. A gable with black boards rises over the bay.
// https://www.geograph.org.uk/photo/767944 (14 April 2008), https://www.geograph.org.uk/photo/5621169 (30 June 2017) and
// https://www.geograph.org.uk/photo/7798621 (13 June 2024).
// The row is described in the council's appraisal of Park Parade, 2016. Door colours and
// the back are estimates. The figures of all twelve houses are in regional/parkParadePlan.ts.
const model: BuildingDetail = {
  id: 'w100421542',
  name: '25 Park Parade',
  partOf: 'w100421548',
  view: [105.03, -798.17, 97.75, -800.91, 3.4],
  mass: (k, site) => paradeHouse(k, site, 25),
}
export default model
