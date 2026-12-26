import { ashteadBack } from '../regional/ashteadCourt'
import type { BuildingDetail } from './types'

export default {
  id: 'w132837262',
  name: 'Ashtead Court, Nos 7 to 10',
  partOf: 'w132830976',
  view: [2526.2, 830.6, 2529.8, 816.9, 3],
  mass: (k) => {
    ashteadBack(k)
    return true
  },
} satisfies BuildingDetail
