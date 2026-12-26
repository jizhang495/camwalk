import { johnsRoad } from '../regional/johnsRoad'
import type { BuildingDetail } from './types'

// 13 to 22 St John's Road, about 1890. Nos 16 to 22 have bays of red brick, 13 to 15 of timber.
// https://www.geograph.org.uk/photo/6251498 (30 August 2019) shows the corner of New Park Street,
// https://www.geograph.org.uk/photo/8206954 (5 December 2025) and https://www.geograph.org.uk/photo/4620849
// (19 August 2015) the red bays, https://www.geograph.org.uk/photo/5916870 (28 August 2018) the roofs and
// gardens. The council's appraisal of St John's Road, 2016, pictures the timber bays.
// Ten equal houses fit the paired wings of the map and the stacks of the height survey. The
// real corner house reaches about 2.5 m farther towards New Park Street than the mapped wall.
// Colours of most doors and the back are estimates.
const model: BuildingDetail = {
  id: 'w172404658',
  name: '13–22 St John’s Road',
  view: [68.64, -729.93, 69.72, -722.14, 3.6],
  mass: johnsRoad,
}
export default model
