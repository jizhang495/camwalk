import { foundationLevel } from '../foundations'
import { evergreens } from '../regional/newCourtBorder'
import { datum, origin, yaw } from '../regional/newCourtPlan'
import { eastRange, links, westRange } from '../regional/newCourtRanges'
import { tower } from '../regional/newCourtTower'
import type { BuildingDetail } from './types'

// New Court at St John’s College, by Thomas Rickman and Henry Hutchinson,
// 1826–31. Two gabled pavilions, the links behind the lawn and the tower with
// its lantern stand on three sides of the court. The cloister on the fourth
// side is w158913917.
// https://historicengland.org.uk/listing/the-list/list-entry/1332178
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
export default {
  id: 'w158913912',
  name: 'New Court, St John’s College',
  aliases: ['The Wedding Cake'],
  // From the path along the west range, over the lawn to the tower.
  view: [-206.2, -525.6, -175.4, -529.1, 9],
  wall: 'stone:#f0eef0',
  eaves: 13.2,
  mass(k, site) {
    k.at(origin[0], 0, origin[1], yaw, () => {
      const shift = k.scope === 'district' ? datum - foundationLevel(site) : 0
      k.at(0, shift, 0, 0, () => {
        for (const _ of westRange(k));
        for (const _ of links(k));
        for (const _ of tower(k));
        for (const _ of eastRange(k));
      })
      if (k.scope === 'district') evergreens(k)
    })
    return true
  },
} satisfies BuildingDetail
