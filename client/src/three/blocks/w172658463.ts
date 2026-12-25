import { scoutHut } from '../regional/corrieFlats'
import type { BuildingDetail } from './types'

// Former Scout and Guide hut of 1977 beside the path from Corrie Road to
// Rustat Road. A photograph of 27 March 2018 shows its west gable, part of the
// north side and the green fence: https://www.geograph.org.uk/photo/5718551
// See corrieFlats.ts. The south and east sides and both stores are estimates.
const hut: BuildingDetail = {
  id: 'w172658463',
  name: 'Former Scout hut off Corrie Road',
  view: [1753.6, 971.6, 1766.6, 974.9, 2],
  wall: 'brick:#bca67f',
  roof: 'slate:#8b9092',
  mass(k, b) {
    scoutHut(k, b)
    return true
  },
}
export default hut
