import { paintWest } from '../regional/lichfieldWest'
import type { BuildingDetail } from './types'

// The corner of Neville Road. One gable looks to the junction, the stair side to
// the garden of No. 67. The gable, its white plate, the glazed box and the
// windows are read off John Sutton’s views of April 2019, January 2021 and
// December 2022. The plate cannot be read there and stays blank.
// https://www.geograph.org.uk/photo/6115929
// https://www.geograph.org.uk/photo/6725403
// https://www.geograph.org.uk/photo/7370041
const model: BuildingDetail = {
  id: 'w173043293',
  name: '69–79 Lichfield Road',
  partOf: 'w173044319',
  view: [2236.6, 1592.5, 2224.6, 1578.2, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: (k, site) =>
    paintWest(k, site, { numbers: [69, 79], numbersRight: true, pipe: 'right', board: true, tall: 0.6 }),
}
export default model
