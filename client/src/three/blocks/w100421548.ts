import { paradeHouse } from '../regional/parkParadeHouse'
import type { BuildingDetail } from './types'

// 22 Park Parade, about 1890. The corner house has two gables with black boards and a tall stack on St John's Road.
// https://www.geograph.org.uk/photo/767944 (14 April 2008), https://www.geograph.org.uk/photo/5621169 (30 June 2017) and
// https://www.geograph.org.uk/photo/7798621 (13 June 2024).
// The row is described in the council's appraisal of Park Parade, 2016. Door colours and
// the back are estimates. The figures of all twelve houses are in regional/parkParadePlan.ts.
const model: BuildingDetail = {
  id: 'w100421548',
  name: '22–27 Park Parade',
  aliases: ['22 Park Parade'],
  view: [108.40, -793.56, 109.65, -785.78, 3.4],
  mass: (k, site) => paradeHouse(k, site, 22),
}
export default model
