import { brandon, brandonBrick, brandonEaves } from '../regional/brandonCourt'
import { axes } from '../regional/quaysidePlan'
import { scanOf } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// The two small blocks of Brandon Court on Brandon Place, with a flat link between
// them. Outline from the map, eaves and ridges from the height survey of 2019. No
// photograph of this end was found: windows and doors are estimates after the rest
// of the estate.
const model: BuildingDetail = {
  id: 'w171285877',
  name: 'Brandon Court, Brandon Place',
  view: [992.7, -56.3, 985.8, -51.4, 3.4],
  wall: scanOf(brandonBrick),
  roof: scanOf('slates:#5f6166'),
  eaves: brandonEaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 12) return false
    brandon(
      k,
      site,
      axes(p[9], p[10]),
      [
        [[-0.06, 0, 9.92, 8.03], 's'],
        [[-9.43, 0.57, -3.74, 9.38], 'd'],
      ],
      {
        4: { pairs: [2.2, 6.6] },
        5: { pairs: [2.8] },
        7: { doors: [1.9] },
        9: { pairs: [2.4, 7.4] },
        11: { pairs: [2.4, 7.4], doors: [4.9] },
        3: { pairs: [2.8] },
      },
      [-3.8, 2.53, 0, 5.71]
    )
    return true
  },
}
export default model
