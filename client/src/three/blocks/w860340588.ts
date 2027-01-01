import { offices } from './scienceParkGatewayParts'
import { charcoal } from './scienceParkOfficeParts'
import type { BuildingDetail } from './types'

// Hold the common roof datum across both surveyed foundations.
const top = 18.132
export default {
  id: 'w860340588',
  name: '2 Cambridge Science Park',
  aliases: ['Roku'],
  view: [2055.597, -3000.063, 2072.397, -2989.346, 5.82],
  wall: charcoal,
  roof: '#8d8e8a',
  eaves: top,
  roofRise: 0,
  mass(k) {
    offices(k, 2, top)
    return true
  },
} satisfies BuildingDetail
