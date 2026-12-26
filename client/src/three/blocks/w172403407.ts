import { wingB } from '../regional/newParkCorner'
import type { BuildingDetail } from './types'

// Wing of 15 to 19 Portugal Street with its round end on Portugal Street.
// https://www.geograph.org.uk/photo/748141 (22 March 2008)
const model: BuildingDetail = {
  id: 'w172403407',
  name: '19 Portugal Street, east wing',
  partOf: 'w172403410',
  view: [122.6, -684.6, 116.3, -690, 5],
  mass: wingB,
}
export default model
