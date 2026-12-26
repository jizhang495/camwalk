import { foundationLevel, wallFooting } from '../foundations'
import { brick, tile } from '../regional/ridleyEast'
import { ridleyGrounds } from '../regional/ridleyEastGrounds'
import { gateTower, hallWing, northRange, principalsLodge, southRange } from '../regional/ridleyEastRanges'
import type { BuildingDetail } from './types'

// Ridley Hall, the east range on Ridley Hall Road. Charles S. Luck, 1879-81,
// listed Grade II as the entrance block (1356161). One outline holds the
// Principal's Lodge, the range on both sides of the gate tower, and the wing
// on Sidgwick Avenue with the hall over its ground floor. The gates and piers
// have their own entry (1126107).
// The road front follows a close view on Wikimedia Commons and Geograph views
// of 14 April 2008, 28 May 2014 and 23 April 2020, the avenue side views of
// 20 May 2017 and 26 October 2018, and Newnham Walk a view of 7 April 2000.
// Heights and ridges follow the 1 m surface model, fitted to the outline.
// No photograph of the court side, the kitchen wing or the back of the hall
// was found. Their windows and doors are estimates, and so is the place of
// each stack to about a metre.
// https://britishlistedbuildings.co.uk/101356161
// https://commons.wikimedia.org/wiki/Category:Ridley_Hall,_Cambridge
// https://www.geograph.org.uk/photo/4055264
// https://www.geograph.org.uk/photo/6451583
// https://www.geograph.org.uk/photo/787382
// https://www.geograph.org.uk/photo/5943049
// https://www.geograph.org.uk/photo/5525556
// https://www.geograph.org.uk/photo/6433865
// https://www.geograph.org.uk/photo/2210859
// https://cambridge2000.com/cambridge2000/html/0004/P4070609.html
// https://cambridge2000.com/cambridge2000/html/0008/P8292235.html
const model: BuildingDetail = {
  id: 'w26987102',
  name: 'Ridley Hall',
  aliases: ['Ridley Hall Theological College', 'Ridley Hall Principal’s Lodge', 'Ridley Hall Gatehouse'],
  view: [-395.6, 450.6, -408.6, 449, 6.2],
  wall: brick,
  roof: tile,
  eaves: 8.8,
  roofRise: 3.2,
  mass(k, site) {
    const level = foundationLevel(site),
      p = site.points
    const base = k.scope === 'building' ? -0.12 : Math.min(...p.map((a, i) => wallFooting(a, p[(i + 1) % p.length], level, -0.12))) - 0.05 // prettier-ignore
    principalsLodge(k, base)
    southRange(k, base)
    gateTower(k, base, level)
    northRange(k, base)
    hallWing(k, base)
    ridleyGrounds(k)
    return true
  },
}
export default model
