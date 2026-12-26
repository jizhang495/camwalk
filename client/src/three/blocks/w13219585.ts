import type { BuildingDetail } from './types'
import { copperRoof, thirdRange } from './christsThirdCourt'

// https://www.christs.cam.ac.uk/sites/default/files/2024-06/third_court_2.jpg
// https://www.christs.cam.ac.uk/news/third-court-library-opens

// Third Court Library occupies the ground floor. The northernmost bay is
// wider than either of the projecting staircase bays on this side of the lawn.
export default {
  id: 'w13219585',
  name: 'Garden façade of the Y Building',
  view: [339.158, -256.05, 320.036, -259.766, 5.535],
  wall: 'portland:#e8d0a7',
  roof: 'metal:#749f95',
  eaves: 12.3,
  roofRise: 0,
  extra(k, b, h) {
    copperRoof(k, b, h, b.points[4], b.points[17], 13.61)
  },
  facade(k, face) {
    const { w, yaw } = face
    const east = Math.sin(yaw) > 0.95
    if (w > 18) return thirdRange(k, face, east ? 'court' : 'rear')
    if (w > 12) return thirdRange(k, face, 'end', 4)
    if (w > 4.3 && w < 4.5) return thirdRange(k, face, east ? 'stair' : 'back stair')
    return thirdRange(k, face, east ? 'return' : 'rear return')
  },
} satisfies BuildingDetail
