import type { BuildingDetail } from './types'
import { copperRoof, thirdRange } from './christsThirdCourt'

// https://www.christs.cam.ac.uk/sites/default/files/2023-09/blyth_banner_0.jpg
// https://www.christs.cam.ac.uk/sites/default/files/2023-10/fellows77.jpg

// Former W staircase. The two single-bay breaks on the west look straight
// down the garden paths. The east breaks towards the Fellows' Garden are deeper.
export default {
  id: 'w147487971',
  name: 'West front of the Blyth Building',
  view: [342.509, -254.652, 361.215, -252.583, 5.58],
  wall: 'portland:#edd5ab',
  roof: 'metal:#7da89d',
  eaves: 12.4,
  roofRise: 0,
  extra(k, b, h) {
    copperRoof(k, b, h, b.points[17], b.points[6], 13.09)
  },
  facade(k, face) {
    const { w, yaw } = face
    const west = Math.sin(yaw) < -0.95
    if (w > 18) return thirdRange(k, face, west ? 'court' : 'rear')
    if (w > 12) return thirdRange(k, face, 'end')
    if (w > 4.7) return thirdRange(k, face, west ? 'stair' : 'back stair')
    return thirdRange(k, face, west ? 'return' : 'rear return')
  },
} satisfies BuildingDetail
