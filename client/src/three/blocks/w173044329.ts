import { paintWest } from '../regional/lichfieldWest'
import type { BuildingDetail } from './types'

// Gable to the road, stair side to the parking court. The view of March 2024
// looks straight at this front: the glazed box, the pale flight on the right,
// the way through on the left and the numbers right of it. The view of May 2023
// has the gable with its plate, which cannot be read and stays blank. The roof
// rises to the back, as in the survey of December 2019.
// https://www.geograph.org.uk/photo/7729871
// https://www.geograph.org.uk/photo/7496771
const model: BuildingDetail = {
  id: 'w173044329',
  name: '93–103 Lichfield Road',
  partOf: 'w173044319',
  view: [2236.9, 1588.3, 2243.2, 1581.6, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: (k, site) =>
    paintWest(k, site, {
      numbers: [93, 103],
      numbersRight: true,
      pipe: 'left',
      board: true,
      bar: { near: 5.4, ridge: 7.9, far: 7.2, at: 0.77 },
    }),
}
export default model
