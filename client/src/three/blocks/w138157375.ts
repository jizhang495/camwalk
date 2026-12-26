import { foundationLevel, wallFooting } from '../foundations'
import { ridleyChapel } from '../regional/ridleyCourt'
import { courtGrounds } from '../regional/ridleyCourtGrounds'
import { brick, tile } from '../regional/ridleyEast'
import type { BuildingDetail } from './types'

// Ridley Hall Chapel. William Wallace, 1891-92, listed Grade II (1331888).
// The court front follows a square view of 9 April 2011, the avenue side and
// both gables views of 30 April 2016, 20 May 2017 and 26 October 2018.
// Heights follow the 1 m surface model, fitted to the outline. The flowing
// tracery is drawn from plain arcs. Half of the west gable is hidden in the
// photographs, so its third window is an estimate, and so are the slits of the
// turret on the side away from the court.
// The model also draws the lawn, the paths, the trees and the garden wall on
// Sidgwick Avenue. The trees follow the surface model. The laurel hedge and
// the fence in the west follow views of 30 April 2016 and about 1995.
// https://britishlistedbuildings.co.uk/101331888
// https://cambridge2000.com/cambridge2000/html/2011/P40949469e.html
// https://www.geograph.org.uk/photo/5525550
// https://www.geograph.org.uk/photo/5525559
// https://www.geograph.org.uk/photo/5011538
// https://www.geograph.org.uk/photo/6433886
const model: BuildingDetail = {
  id: 'w138157375',
  name: 'Ridley Hall Chapel',
  partOf: 'w26987102',
  view: [-446, 436.5, -446, 416.9, 4.6],
  wall: brick,
  roof: tile,
  eaves: 6,
  roofRise: 3.4,
  mass(k, site) {
    const level = foundationLevel(site),
      p = site.points
    const base = k.scope === 'building' ? -0.12 : Math.min(...p.map((a, i) => wallFooting(a, p[(i + 1) % p.length], level, -0.12))) - 0.05 // prettier-ignore
    ridleyChapel(k, base)
    courtGrounds(k)
    return true
  },
}
export default model
