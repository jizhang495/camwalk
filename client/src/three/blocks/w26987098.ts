import { foundationLevel, wallFooting } from '../foundations'
import { northBlock } from '../regional/ridleyCourt'
import { brick, tile } from '../regional/ridleyEast'
import type { BuildingDetail } from './types'

// Ridley Hall, the North Block with the E and F staircases. William Wallace,
// 1891-92, listed Grade II (1126106). The attic rooms date from 2001.
// The court front and the east end follow a view of 29 August 2000, the avenue
// side a view of 20 May 2017. Bays and heights were scaled from them by eye and
// fitted to the outline and the 1 m surface model. The east bay of the avenue
// side is half hidden by a tree and the west end was not seen: that end repeats
// the ends of the West Block.
// https://britishlistedbuildings.co.uk/101126106
// https://cambridge2000.com/cambridge2000/html/0008/P8292234.html
// https://www.geograph.org.uk/photo/5525398
const model: BuildingDetail = {
  id: 'w26987098',
  name: 'Ridley Hall North Block',
  partOf: 'w26987102',
  view: [-455, 438, -468, 422.05, 6],
  wall: brick,
  roof: tile,
  eaves: 8.8,
  roofRise: 4.2,
  mass(k, site) {
    const level = foundationLevel(site),
      p = site.points
    const base = k.scope === 'building' ? -0.12 : Math.min(...p.map((a, i) => wallFooting(a, p[(i + 1) % p.length], level, -0.12))) - 0.05 // prettier-ignore
    northBlock(k, base)
    return true
  },
}
export default model
