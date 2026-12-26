import { newParkRow } from '../regional/newParkHouses'
import { rows } from '../regional/newParkPlan'
import type { BuildingDetail } from './types'

// 14 to 20 New Park Street, four houses by Barber Casanovas Ruffles, 1996. The front follows
// https://www.geograph.org.uk/photo/748138 and https://www.geograph.org.uk/photo/748146 (both 22 March
// 2008), https://www.geograph.org.uk/photo/6297016 (15 October 2019) shows it unchanged. The architects
// are named in the council's appraisal of New Park Street, 2016. The back, the end by the path and the
// front doors in the recesses are estimates.
const model: BuildingDetail = {
  id: 'w172405864',
  name: '14–20 New Park Street',
  view: [84.6, -688.9, 91.4, -695, 4.2],
  mass: newParkRow(rows.north),
}
export default model
