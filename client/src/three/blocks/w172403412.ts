import { newParkRow } from '../regional/newParkHouses'
import { rows } from '../regional/newParkPlan'
import type { BuildingDetail } from './types'

// 21 to 27 Portugal Street, four houses by Barber Casanovas Ruffles, 1996, the mirror image of the
// row on New Park Street. https://www.geograph.org.uk/photo/748141 (22 March 2008) shows it from the
// south, https://www.geograph.org.uk/photo/6509056 (15 June 2020) from the north with the plain gable.
// The front stands 2.8 m behind the mapped line, as the height survey has it. The back is an estimate.
const model: BuildingDetail = {
  id: 'w172403412',
  name: '21–27 Portugal Street',
  view: [130.6, -695.6, 125.2, -702.6, 4.2],
  mass: newParkRow(rows.south),
}
export default model
