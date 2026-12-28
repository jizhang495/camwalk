import type { BuildingDetail } from './types'
import { marketFront } from './marketHillWizard'

export default {
  id: 'w1211948491',
  name: 'House of Wizard',
  aliases: ['5 Market Hill'],
  view: [132, -150.4, 138, -154, 3.099],
  wall: 'brick:#b0a1a8:#675d59',
  roof: 'slate:#807874',
  facade(k, face) {
    return marketFront(k, face, 5)
  },
} satisfies BuildingDetail
