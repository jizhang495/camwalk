import { ashteadFront } from '../regional/ashteadCourt'
import type { BuildingDetail } from './types'

export default {
  id: 'w132830976',
  name: 'Ashtead Court, Nos 1 to 6',
  aliases: ['Ashtead Court'],
  view: [2527.5, 860.2, 2519.9, 848, 5],
  mass: (k) => {
    ashteadFront(k)
    return true
  },
} satisfies BuildingDetail
