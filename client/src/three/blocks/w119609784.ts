import { surgeryGrounds } from '../regional/newnhamWalk'
import { brick, tile, walkSurgery } from '../regional/walkSurgery'
import type { BuildingDetail } from './types'

// Newnham Walk Surgery, 26 Wordsworth Grove. Chris Cowper Associates, about
// 1987. The wing towards Newnham Walk is by Richard Brimblecombe, about 2000,
// and keeps to the same style.
// The east front follows Cambridge 2000 (9 April 2011). The north end, the
// corner wall with the plaque, the screen for the bins, the street name and the
// plane tree follow Geograph views of 14 April 2008 and 28 May 2014. Roofs and
// the recess, which the map leaves out, follow the 1 m surface model.
// Estimates: the entrance in the recess, everything towards the south and west,
// the lower part of the north gable and the ground of the car park.
// https://cambridge2000.com/cambridge2000/html/2011/P40949486e.html
// https://www.geograph.org.uk/photo/783148
// https://www.geograph.org.uk/photo/4055282
// https://www.geograph.org.uk/photo/4055276
const model: BuildingDetail = {
  id: 'w119609784',
  name: 'Newnham Walk Surgery',
  view: [-454.2, 513.6, -469, 508.4, 2.7],
  wall: brick,
  roof: tile,
  eaves: 2.3,
  roofRise: 5,
  mass(k, site) {
    walkSurgery(k, site)
    surgeryGrounds(k)
    return true
  },
}
export default model
