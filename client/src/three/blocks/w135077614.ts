import { facultyBlock } from './aruCampus'
import { ribbon, southLights } from './aruBradmore'
import type { BuildingDetail } from './types'

// West end of the long low ribbon. The two sites have different
// foundations so use the datum of the east return for the continuous roof.
export default {
  id: 'w135077614',
  partOf: 'w135077623',
  name: 'Helmore, Bradmore Street wing',
  view: [1088.937, 71.822, 1065.065, 39.059, 5.6127],
  mass(k, site) {
    return facultyBlock(k, site, 3, [3], (s) => {
      southLights(k, s.width, s.foot(s.ring[3], s.ring[0]), [1.379, 3.41, 6.966, 9.318, 13.282], -0.15)
      k.at(0, -0.15, 3.58, 0, () => ribbon(k, s.width, 3.658, false))
    })
  },
} satisfies BuildingDetail
