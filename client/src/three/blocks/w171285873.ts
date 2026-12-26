import { brandon, brandonBrick, brandonEaves, riser } from '../regional/brandonCourt'
import { axes } from '../regional/quaysidePlan'
import { scanOf, walling } from '../regional/tramYardParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 38 to 49 Brandon Court, between Prospect Row and Adam and Eve Street. Two
// storeys with low roofs in three stepped blocks. The outline is from the map, the
// eaves and ridges from the height survey of 2019. No photograph of this end was
// found: windows, doors and the direction of the two eastern roofs are estimates
// after the rest of the estate.
const model: BuildingDetail = {
  id: 'w171285873',
  name: '38–49 Brandon Court',
  view: [991, -25.8, 985.8, -31.6, 3.4],
  wall: scanOf(brandonBrick),
  roof: scanOf('slates:#5f6166'),
  eaves: brandonEaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 14) return false
    const f = axes(p[13], p[0]),
      head = brandonEaves - 0.05,
      under = brandonEaves + 0.53
    // The long roof runs on over the recess at the east corner, whose walls reach up to it.
    riser(k, f, [23.25, 1.8], [26.15, 1.8], head, under)
    along(k, p[0], p[1], (w) =>
      walling(
        k,
        [
          [0, head],
          [w, head],
          [w, under],
          [0, brandonEaves],
        ],
        brandonBrick
      )
    )
    brandon(
      k,
      site,
      f,
      [
        [[0, 0, 28.03, 9.14], 's'],
        [[26.17, -1.92, 34.15, 11.6], 'd'],
        [[26.35, 10.09, 37.44, 17.89], 's'],
      ],
      {
        3: { pairs: [2.4, 5.6] },
        4: { pairs: [2.6, 9.4], doors: [6] },
        6: { pairs: [2.2, 5.6] },
        7: { pairs: [2.4, 8.6], doors: [5.5] },
        11: { pairs: [3, 8.4, 13.8, 19.2, 25], doors: [5.7, 16.5] },
        13: { pairs: [2.6, 8.2, 13.8, 20.2], doors: [5.4, 17] },
      }
    )
    return true
  },
}
export default model
