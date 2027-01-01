import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { entranceGround } from '../regional/unionGround'
import { gardenFront, pavilionFront, pavilionReturn, wingFront } from '../regional/unionGarden'
import { hall, pavilion, pavilionLength, place, wing, wingLength } from '../regional/unionPlan'
import { chamber, link, roofs, yardHouses } from '../regional/unionRear'
import { churchEnd, streetFront } from '../regional/unionStreet'
import { on } from '../regional/unionWork'
import type { BuildingDetail } from './types'

// The Cambridge Union: debating chamber and garden front by Alfred Waterhouse,
// opened on 30 October 1866, the wing towards the Round Church of 1885, and the
// restoration with a new entrance by Bland, Brown and Cole of 2019–21.
// https://historicengland.org.uk/listing/the-list/list-entry/1331810
// https://commons.wikimedia.org/wiki/File:Cambridge_Union_building.jpg (garden front, 19 March 2016)
// https://commons.wikimedia.org/wiki/File:The_Cambridge_Union_Building.jpg (22 August 2015)
// https://commons.wikimedia.org/wiki/File:Cambridge_Union_Society.jpg (whole garden side, date not given)
// https://commons.wikimedia.org/wiki/File:The_Orator_garden_-_geograph.org.uk_-_8164116.jpg (10 May 2025)
// https://www.geograph.org.uk/photo/6864783 and 6864775 (Round Church Street, 11 June 2021)
// https://www.geograph.org.uk/photo/6950195 (back from Park Street, 1 September 2021)
//
// Levels count from half a metre above the middle of the ground round the
// building: the garden rises towards the door and the street lies lower.
const datum = 0.5

const union: BuildingDetail = {
  id: 'w132297255',
  name: 'Cambridge Union',
  aliases: ['Cambridge Union Society', 'The Cambridge Union', 'Union Society', 'The Orator'],
  view: [118, -495.1, 130.6, -505.2, 6],
  mass(k, site) {
    const foot = (a: Vec2, b: Vec2) =>
      (k.scope === 'building' ? -1.3 : wallProfile(a, b, foundationLevel(site), -0.12).base) - datum
    k.at(0, datum, 0, 0, () => paint(k, foot))
    entranceGround(k, site)
    return true
  },
}
function paint(k: Kit, foot: (a: Vec2, b: Vec2) => number) {
  gardenFront(k, foot)
  const [a, b, c] = [pavilion.at, place(pavilion, pavilionLength, 0), hall.at]
  on(k, a, b, () => pavilionFront(k, foot(a, b)))
  on(k, b, c, (w) => pavilionReturn(k, w, foot(b, c)))
  on(k, wing.at, place(wing, wingLength, 0), () => wingFront(k, foot(wing.at, a)))
  churchEnd(k, foot)
  streetFront(k, foot)
  link(k, foot)
  chamber(k, foot)
  yardHouses(k, foot)
  roofs(k)
}
export default union
