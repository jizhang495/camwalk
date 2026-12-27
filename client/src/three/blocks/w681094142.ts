import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'
import { brick, concrete, floor, steel, westPier, wolfsonEdge } from './wolfsonCourt'

export default {
  id: 'w681094142',
  name: 'Wolfson south seminar room pier',
  view: [97.806, -335.361, 93.786, -338.207, 4.55],
  wall: brick,
  mass(k, site) {
    wolfsonEdge(k, site, 0, 3, (w) => {
      westPier(k, w, -1, 3)
      // End of the low ramp wall at the Blue Boar approach.
      k.box(w / 2 - 0.231, 0.978, 0.067, 0.276, 1.301, 0.226, brick)
      k.box(w / 2 - 0.231, 1.651, 0.068, 0.308, 0.089, 0.244, concrete)
      k.box(w / 2 - 0.374, floor + 0.266, 0.111, 0.097, 0.234, 0.156, steel)
      panel(k, w / 2 - 0.374, floor + 0.293, 0.194, 0.068, 0.099, '#ab9363')
    })
    return true
  },
} satisfies BuildingDetail
