import { length, yawOf } from '../roadPlan'
import { boatDoors, chalk, pane, riverDeck } from '../regional/cutterFerryJoinery'
import type { BuildingDetail } from './types'

// Cambridge Boathouses, April 2010, and the College's own river view.
// https://www.emma.cam.ac.uk/support-us/areas-of-support/emmanuel-boat-club
export default {
  id: 'w13990426',
  name: 'Emmanuel College Boathouse',
  aliases: ['Emmanuel Boat Club'],
  view: [1186, -701.78, 1170.2, -742.65, 3.8],
  extra(k, { points }) {
    const a = points[0],
      b = points[1],
      w = length(a, b),
      mid = w / 2
    const blue = '#2b425b'
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (const s of [-1, 1]) {
        boatDoors(k, mid + s * 9.55, 4.28, 2.78, chalk)
        boatDoors(k, mid + s * 4.59, 4.13, 2.78, chalk)
      }
      // Three smaller fixed lights, with painted timber aprons.
      for (const x of [mid - 1.41, mid, mid + 1.41]) {
        k.box(x, 1.35, 0.059, 1.31, 2.72, 0.133, chalk)
        k.box(x, 1.96, 0.138, 1.12, 1.24, 0.045, pane)
        k.box(x, 1.96, 0.171, 0.051, 1.27, 0.042, chalk)
        k.box(x, 2.2, 0.172, 1.15, 0.052, 0.043, chalk)
      }
      riverDeck(k, 0.45, w - 0.45, 3.21, 1.24, 18, chalk)
      for (const x of [0.45, 5.23, 9.98, w - 9.98, w - 5.23, w - 0.45])
        k.box(x, 1.54, 1.15, 0.15, 3.08, 0.15, blue)
      for (const h of [3.32, 3.68, 5.54, 5.97]) k.box(mid, h, 0.061, w, 0.121, 0.158, blue)
      for (let i = 0; i <= 5; i++) {
        const x = 0.24 + ((w - 0.48) * i) / 5
        k.box(x, 4.68, 0.074, 0.19, 2.83, 0.16, blue)
        for (const s of [-1, 1]) {
          if ((i === 0 && s < 0) || (i === 5 && s > 0)) continue
          k.box(x + s * 0.42, 5.12, 0.068, 1.3, 0.094, 0.139, blue, 0, 0, -s * 0.8)
        }
      }
      // White barge boards over the dark timber and a tall centre finial.
      k.tri([mid - 5.13, 6.05, 0.068], [mid + 5.13, 6.05, 0.068], [mid, 8.79, 0.068], blue)
      k.box(mid, 7.77, 0.14, 0.136, 3.61, 0.14, chalk)
      k.box(mid, 6.15, 0.14, 10.71, 0.145, 0.14, chalk)
      for (const s of [-1, 1]) {
        k.box(mid + s * 2.72, 7.45, 0.27, 6.2, 0.22, 0.16, chalk, 0, 0, -s * 0.482)
        k.box(mid + s * 1.39, 6.91, 0.14, 3.15, 0.107, 0.109, chalk, 0, 0, s * 0.49)
        for (let n = 1; n <= 4; n++) {
          const h = 2.47 - n * 0.491
          k.box(mid + s * n * 0.95, 6.18 + h / 2, 0.122, 0.091, h, 0.1, chalk)
        }
      }
    })
  },
} satisfies BuildingDetail
