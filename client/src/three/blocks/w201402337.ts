import { cottage, east, finish, rearWing, west } from './grantCottages'
import { lights, wall } from './grantchesterCottages'
import type { BuildingDetail } from './types'

export default {
  id: 'w201402337',
  name: '11 Coton Road',
  partOf: 'w179316483',
  view: [-1699.36, 2555.88, -1699.84, 2568.18, 2.913],
  ...finish,
  mass(k, b) {
    return cottage(k, b, east, west, [7.348, 10.667], 8.898, () => {
      rearWing(k, east, 9.668)
      k.at(9.668, 0, -8.772, Math.PI / 2, () => wall(k, 0, 2.501, 2.623))
      k.at(west, 0, -8.832, Math.PI + 0.032, () => {
        wall(k, 0, west - 9.668, 2.424)
        lights(k, 0.882, 1.981, 0.926, 0.761)
      })
    })
  },
} satisfies BuildingDetail
