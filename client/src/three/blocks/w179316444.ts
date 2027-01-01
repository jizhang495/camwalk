import { finish, terrace } from './grantchesterTerrace'
import type { BuildingDetail } from './types'

export default {
  id: 'w179316444',
  name: '27 High Street, Grantchester',
  partOf: 'w1098688876',
  view: [-1547.86, 2668.96, -1538, 2643.5, 2.942],
  ...finish,
  mass(k, b) {
    return terrace(k, b, 3)
  },
} satisfies BuildingDetail
