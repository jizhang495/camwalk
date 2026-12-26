import type { BuildingDetail } from './types'
import { casement, courtDoor } from './dolbyCourt'
import { rainpipe } from './millLaneJoinery'
import { buff, dormer, mansard, parapet, yardSash } from './millersYard'

// Existing plate sashes and vents at the foot of the wall, with the
// subsequent copper addition visible at the edge of Howarth's view 2.
// https://www.greatercambridgeplanning.org/media/1522/historic-core-appraisal-2016-mill-lane.pdf#page=1
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
// https://www.pricemyers.com/projects/mill-lane-pembroke-college-225
const level = -0.2507

export default {
  id: 'w1210815316',
  name: 'Miller’s Yard east windows',
  view: [-38.227, 256.492, -42.811, 265.368, 4.99],
  eaves: 8.57 + level,
  roofRise: 0,
  roof: 'metal:#6d5d4e',
  wall: buff,
  facade(k, { z, w }) {
    k.at(0, level, 0, 0, () => {
      if (z < 267) {
        parapet(k, w)
        for (const x of [-4.076, -1.471, 1.174, 3.852]) yardSash(k, x, true)
        for (const x of [-4.286, -2.143, 0, 2.143, 4.286]) yardSash(k, x, false)
        for (const x of [-3.228, 1.067, 3.176]) {
          k.box(x, 0.337, 0.074, 0.627, 0.401, 0.051, '#403934')
          for (let i = -2; i <= 2; i++) k.box(x + i * 0.109, 0.329, 0.112, 0.023, 0.373, 0.041, 'metal:#897e70')
        }
        rainpipe(k, -5.211, 7.771)
        for (const x of [-3.44, 0.091, 3.621]) dormer(k, x, 2.06)
      } else if (z > 275) {
        // Rebuilt rear behind the lift and the stair beside the arcade.
        courtDoor(k, 3.553, 1.785)
        casement(k, -3.051, 5.714, 1.447, 2.02, false)
        casement(k, 2.206, 5.714, 1.503, 2.02, false)
        dormer(k, -2.863, 2.077)
        dormer(k, 0.577, 2.077)
        rainpipe(k, -4.496, 8.143)
      }
    })
    return true
  },
  extra(k, { points: p }) {
    mansard(k, p[0], p[1], p[2], p[4], level)
  },
} satisfies BuildingDetail
