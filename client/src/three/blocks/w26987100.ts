import { foundationLevel, wallFooting } from '../foundations'
import { brick, franklin, franklinGrounds, tile } from '../regional/franklinRange'
import type { BuildingDetail } from './types'

// Rosalind Franklin Building, Newnham College. Allies and Morrison, 1995, five
// houses of graduate rooms. The date stands on the north gable.
// The garden front follows views by the architects (about 1995), by Cambridge
// 2000 (7 May 2000) and by the college (on its page since July 2024). The
// gables follow the architects' views, each of which shows about two thirds of
// a wall. The other third is taken as alike. The lane side follows one of
// these views and a view from Newnham Walk of 14 April 2008.
// Heights follow the 1 m surface model, fitted to the outline.
// Estimates: the windows of the lane side below the first floor, the depth of
// the lobbies, the doors in them, and that the way through the middle house
// reaches the lane. The views of both sides show an opening there.
// https://alliesandmorrison.com/projects/rosalind-franklin-building
// https://cambridge2000.com/cambridge2000/html/0005/P5070891.html
// https://newn.cam.ac.uk/study-here/postgraduates/accommodation-costs/rosalind-franklin-building
// https://www.geograph.org.uk/photo/787386
const model: BuildingDetail = {
  id: 'w26987100',
  name: 'Rosalind Franklin Building',
  partOf: 'w628604790',
  view: [-546.9, 437.2, -533.4, 450.4, 4.2],
  wall: brick,
  roof: tile,
  eaves: 5.5,
  roofRise: 5.9,
  mass(k, site) {
    const level = foundationLevel(site),
      p = site.points
    const base = k.scope === 'building' ? -0.12 : Math.min(...p.map((a, i) => wallFooting(a, p[(i + 1) % p.length], level, -0.12))) - 0.05 // prettier-ignore
    franklin(k, base)
    franklinGrounds(k)
    return true
  },
}
export default model
