import { foundationLevel, wallFooting } from '../foundations'
import { westBlock } from '../regional/ridleyCourt'
import { brick, tile } from '../regional/ridleyEast'
import type { BuildingDetail } from './types'

// Ridley Hall, the West Block. William Wallace, 1912, listed Grade II (1068652).
// The garden side and both ends follow a view of 30 April 2016 from the
// north-west and the architects' view of the Rosalind Franklin Building of
// about 1995 from the south-west. No photograph of the court front was found.
// The listing gives three storeys and five bays, the second and fourth
// forward, the third further, the first and fifth gabled. The windows, doors
// and the gable in the middle are estimates after the North Block.
// https://britishlistedbuildings.co.uk/101068652
// https://www.geograph.org.uk/photo/5011544
// https://alliesandmorrison.com/projects/rosalind-franklin-building
const model: BuildingDetail = {
  id: 'w138157368',
  name: 'Ridley Hall West Block',
  partOf: 'w26987102',
  view: [-476, 443, -495, 446.5, 6.2],
  wall: brick,
  roof: tile,
  eaves: 8.8,
  roofRise: 4.2,
  mass(k, site) {
    const level = foundationLevel(site),
      p = site.points
    const base = k.scope === 'building' ? -0.12 : Math.min(...p.map((a, i) => wallFooting(a, p[(i + 1) % p.length], level, -0.12))) - 0.05 // prettier-ignore
    westBlock(k, base)
    return true
  },
}
export default model
