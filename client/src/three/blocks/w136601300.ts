import type { BuildingDetail } from './types'
import { hip, panel, rakes } from './pembrokeCourts'
import {
  ashlar,
  balusters,
  foot,
  light,
  lower,
  middle,
  opening,
  pipe,
  staircase,
  streetBay,
  stacks,
} from './pembrokeNewCourt'

// Tennis Court Road has groups of two tall lights and a shorter stair pair.
// The three entrances face the court. The north end turns onto Pembroke St.
// https://www.greatercambridgeplanning.org/media/tgnpsg3y/tennis-court-road.pdf#page=2
// https://gilbertscott.org/buildings/pembroke-college-new-court
const tile = 'slate:#9a8e7b'

export default {
  id: 'w136601300',
  name: 'New Court east staircases, Pembroke College',
  view: [191.316, 170.34, 213.564, 159.474, 6.273],
  wall: ashlar,
  roof: tile,
  roofRise: 0,
  facade(k, { w, h, x, z }) {
    if (x < 207 && w < 10) return true
    foot(k, w, h)
    const l = -w / 2
    if (w > 35) {
      let edge = l
      // Unequal groups, with one short pair in place of each stack.
      for (const [j, u] of [
        1.669, 4.927, 8.201, 11.364, 14.663, 17.967, 21.207, 24.517, 27.823, 31.126, 34.674,
      ].entries()) {
        const a = l + u
        if (j % 3 === 0 && j !== 9) {
          lower(k, a, true)
          for (const s of [-1, 1]) {
            panel(k, a + 0.349 * s, 6.408, 0.077, 0.438, 1.329, 'leaded:#606463')
            k.box(a + 0.349 * s, 5.707, 0.073, 0.568, 0.112, 0.172, light)
          }
          rakes(k, a, 7.201, 1.723, 0.463, 0.176, 0.083, 0.079, light)
        } else {
          opening(k, a, h)
          balusters(k, edge, a - 0.961, h)
          edge = a + 0.961
        }
        if (j % 3 === 1 || j === 9) pipe(k, a + 1.649)
      }
      balusters(k, edge, w / 2, h)
      // Small painted road plate just above the foot of the corner.
      k.box(w / 2 - 1.033, 1.574, 0.093, 1.648, 0.246, 0.052, '#4a4237')
      k.sign(w / 2 - 1.033, 1.574, 0.136, 1.569, 0.184, 'TENNIS COURT ROAD', '#4a4237', '#f3e8d5')
      k.box(w / 2 - 0.361, 6.316, 0.058, 0.761, 3.637, 0.208, light)
      k.box(w / 2 - 0.374, 6.282, 0.182, 0.553, 0.751, 0.185, ashlar)
      k.tri([w / 2 - 0.637, 5.928, 0.282], [w / 2 - 0.376, 5.614, 0.282], [w / 2 - 0.098, 5.928, 0.282], ashlar)
    } else if (w > 25) {
      // Door positions follow the three measured collinear vertices.
      const doors = [1.489, 10.938, 22.085]
      for (const u of doors) staircase(k, l + u, h, true)
      const rooms = [4.673, 7.883, 14.788, 18.396, 25.784]
      for (const u of rooms) opening(k, l + u, h, true)
      let edge = l
      for (const u of [...doors, ...rooms].sort((a, b) => a - b)) {
        const r = doors.includes(u) ? 1.548 : 0.972
        balusters(k, edge, l + u - r, h)
        edge = l + u + r
      }
      balusters(k, edge, w / 2, h)
      for (const u of [6.194, 16.574, 27.492]) pipe(k, l + u)
    } else if (z > 160) {
      // Viewed from the service lane, the south end is blind below a
      // three-light projecting bay, with a stack rising beside it.
      k.box(0.526, 5.761, 0.071, 1.199, 11.579, 0.271, ashlar)
      for (const y of [4.375, 8.394, 10.763]) k.box(0.526, y, 0.137, 1.432, 0.165, 0.366, light)
      k.at(-2.051, 0, 0, 0, () => {
        k.box(0, 6.147, 0.273, 2.642, 3.791, 0.748, ashlar)
        k.at(0, 0, 0.649, 0, () => middle(k, 0, 3))
        for (const s of [-1, 1]) {
          k.at(s * 1.349, 0, 0.366, s * 0.821, () => {
            k.box(0, 6.333, 0.094, 0.719, 2.586, 0.174, light)
            panel(k, 0, 6.325, 0.195, 0.538, 2.387, 'leaded:#4e5559')
            k.box(0, 6.753, 0.208, 0.622, 0.109, 0.066, light)
          })
        }
        k.box(0, 4.377, 0.321, 2.897, 0.292, 0.963, light)
        k.box(0, 4.148, 0.197, 2.412, 0.212, 0.682, ashlar)
        k.box(0, 8.376, 0.324, 2.958, 0.253, 0.972, light)
      })
      balusters(k, l, -0.142, h)
      balusters(k, 1.201, w / 2, h)
      stacks(k, 0.529, -0.526, h, 3.983)
      for (const u of [-3.928, 3.346]) pipe(k, u)
    } else {
      lower(k, -1.939)
      streetBay(k, -1.939, h)
      opening(k, 1.863, h)
      balusters(k, -0.941, 0.912, h)
      balusters(k, l, -2.892, h)
      balusters(k, 2.866, w / 2, h)
      pipe(k, 0.04)
    }
    return true
  },
  extra(k, _, h) {
    k.at(219.525, 0, 151.79, Math.atan2(0.898, -0.44), () => {
      k.at(-0.085, 0, -4.295, 0, () => hip(k, 36.948, 8.799, h, 3.698, tile))
      for (const x of [-7.016, 2.795, 12.641]) stacks(k, x, -2.584, h, 4.612)
      for (const x of [-12.814, -1.436]) stacks(k, x, -6.721, h, 4.237)
    })
  },
} satisfies BuildingDetail
