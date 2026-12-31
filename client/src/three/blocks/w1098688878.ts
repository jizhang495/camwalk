import { finish, terrace } from './grantchesterTerrace'
import type { BuildingDetail } from './types'

export default {
  id: 'w1098688878',
  name: '25 High Street, Grantchester',
  partOf: 'w1098688876',
  view: [-1547.34, 2669.12, -1543.05, 2644.5, 2.942],
  ...finish,
  mass(k, b) {
    return terrace(k, b, 2)
  },
} satisfies BuildingDetail
