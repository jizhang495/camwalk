import { facultyBlock } from './aruCampus'
import { ribbon, southLights } from './aruBradmore'
import type { BuildingDetail } from './types'

// East return beside the gate. Keep the low range aligned to the
// preceding building as the upper walls turn a few degrees.
export default {
  id: 'w135077618',
  partOf: 'w135077623',
  name: 'Helmore, east return on Bradmore Street',
  view: [1088.937, 71.822, 1076.074, 43.189, 6.9578],
  mass(k, site) {
    return facultyBlock(k, site, 3, [3], (s) => {
      southLights(k, s.width, s.foot(s.ring[3], s.ring[0]), [1.197, 3.36, 7.112, 8.862], 0)
      k.at(0.208, 0, 5.771, 0.02855, () => ribbon(k, 6.177, 5.887, true))
      for (const x of [5.183, 7.871]) {
        k.box(x, 4.542, 0.019, 0.582, 0.526, 0.062, '#c8c4b7')
        for (let j = -2; j <= 2; j++) k.box(x, 4.542 + 0.071 * j, 0.066, 0.493, 0.049, 0.051, 'metal:#5a5d63')
      }
    })
  },
} satisfies BuildingDetail
