import { finish, terrace } from './grantchesterTerrace'
import type { BuildingDetail } from './types'

export default {
  id: 'w1098688877',
  name: '23 High Street, Grantchester',
  partOf: 'w1098688876',
  view: [-1547.86, 2668.96, -1548.15, 2645.5, 2.942],
  ...finish,
  mass(k, b) {
    return terrace(k, b, 1)
  },
} satisfies BuildingDetail
