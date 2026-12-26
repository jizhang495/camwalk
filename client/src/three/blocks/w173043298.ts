import { paintWest } from '../regional/lichfieldWest'
import type { BuildingDetail } from './types'

// Behind the lawn between 69–79 and 93–103, with its stair side to the gardens
// in the north. The end unit has a high wall on the west and falls to the east,
// against the roof of 93–103, which falls the other way. Both are in the survey
// of December 2019 and in these views of April 2019 and January 2021, with the
// short windows at the back.
// https://www.geograph.org.uk/photo/6115929
// https://www.geograph.org.uk/photo/6725403
const model: BuildingDetail = {
  id: 'w173043298',
  name: '81–91 Lichfield Road',
  partOf: 'w173044319',
  view: [2234.6, 1586.4, 2236, 1566.2, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: (k, site) =>
    paintWest(k, site, { numbers: [81, 91], short: true, end: { near: 5.4, ridge: 7.9, far: 7.2, at: 0.77 } }),
}
export default model
