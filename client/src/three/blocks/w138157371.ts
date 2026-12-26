import { foundationLevel, wallFooting } from '../foundations'
import { dashwoodHouse } from '../regional/ridleyCourtGrounds'
import type { BuildingDetail } from './types'

// Dashwood House, Ridley Hall. Two storeys of red-brown brick of about 1962
// below a leaning fascia of green copper with standing seams. The roof and the
// windows below it follow the edges of two views, of 29 August 2000 and
// 30 April 2016. Heights follow the 1 m surface model. The date comes from a
// search extract of the college's access page, which no longer opens. The
// ground floor, both doors and the number of windows are estimates.
// https://cambridge2000.com/cambridge2000/html/0008/P8292234.html
// https://www.geograph.org.uk/photo/5011544
const model: BuildingDetail = {
  id: 'w138157371',
  name: 'Dashwood House',
  partOf: 'w26987102',
  view: [-486.5, 431, -494.6, 417.5, 4],
  wall: 'brick:#d9a78b',
  roof: 'matte:#9ccbb8',
  eaves: 6,
  roofRise: 1.3,
  mass(k, site) {
    const level = foundationLevel(site),
      p = site.points
    const base = k.scope === 'building' ? -0.12 : Math.min(...p.map((a, i) => wallFooting(a, p[(i + 1) % p.length], level, -0.12))) - 0.05 // prettier-ignore
    dashwoodHouse(k, base)
    return true
  },
}
export default model
