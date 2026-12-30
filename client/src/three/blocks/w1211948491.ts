import type { BuildingDetail } from './types'
import { marketFront } from './marketHillWizard'

export default {
  id: 'w1211948491',
  shopOpenings: [{ from: [136, -161.08], to: [137.22, -155.25], span: [0.075, 0.928], head: 2.34 }],
  name: 'House of Wizard',
  aliases: ['5 Market Hill'],
  view: [132, -150.4, 138, -154, 3.099],
  wall: 'brick:#b0a1a8:#675d59',
  roof: 'slate:#807874',
  facade(k, face) {
    return marketFront(k, face, 5)
  },
} satisfies BuildingDetail
