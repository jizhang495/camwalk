import { finish, terrace } from './grantchesterTerrace'
import type { BuildingDetail } from './types'

export default {
  id: 'w1098688876',
  name: '21 High Street, Grantchester',
  view: [-1547.86, 2668.96, -1553.2, 2646.5, 2.942],
  ...finish,
  mass(k, b) {
    return terrace(k, b, 0)
  },
} satisfies BuildingDetail
