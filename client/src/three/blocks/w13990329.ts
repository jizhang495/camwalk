import { length, yawOf } from '../roadPlan'
import { boatDoors, chalk, pane } from '../regional/cutterFerryJoinery'
import type { BuildingDetail } from './types'

// Twin gables over the main boat hall. Cambridge Boathouses (April 2010)
// and the Grade II description show the applied studs and cross casements.
// https://britishlistedbuildings.co.uk/101268362-pembroke-college-boathouse-cambridge-west-chesterton-ward
export default {
  id: 'w13990329',
  name: 'Pembroke College Boathouse',
  aliases: ['Pembroke College Boat Club'],
  view: [1119, -698.54, 1119, -731.5, 4.05],
  extra(k, { points }) {
    const a = points[0],
      b = points[1],
      w = length(a, b),
      span = (w - 3.5) / 2
    const paint = '#98b9ca',
      oak = '#50483d'
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      // Lead where the lean-to meets the wall of the hall
      const [l, r, back] = [3.1, 3.55, -22.8]
      k.tri([l, 4.27, back], [l, 4.27, 0], [r, 4.47, 0], 'metal:#8b9095')
      k.tri([l, 4.27, back], [r, 4.47, 0], [r, 4.47, back], 'metal:#8b9095')
      boatDoors(k, 1.75, 2.78, 2.48, paint)
      for (const h of [3.09, 3.55, 5.46, 5.94]) k.box(3.5 + span, h, 0.075, 2 * span, 0.131, 0.133, oak)
      for (const c of [3.5 + span / 2, 3.5 + 1.5 * span]) {
        boatDoors(k, c, span - 0.88, 2.73, paint)
        for (let j = -6; j <= 6; j++) {
          const x = c + (j * span) / 13
          const under = Math.abs(Math.abs(x - c) - span / 4) < 1.17
          if (under) {
            k.box(x, 3.32, 0.042, 0.105, 0.45, 0.104, oak)
            k.box(x, 5.7, 0.042, 0.105, 0.46, 0.104, oak)
          } else k.box(x, 4.5, 0.042, 0.112, 2.9, 0.103, oak)
          const top = 9.11 - Math.abs(x - c)
          if (top > 6.18) k.box(x, (top + 6) / 2, 0.05, 0.12, top - 6, 0.125, oak)
        }
        for (const s of [-1, 1]) {
          k.box(
            c + (s * span) / 4,
            7.58,
            0.213,
            Math.hypot(span / 2, 3.28),
            0.175,
            0.17,
            chalk,
            0,
            0,
            (-s * Math.PI) / 4
          )
          k.box(c + s * 1.97, 6.91, 0.115, 2.41, 0.135, 0.09, oak, 0, 0, (s * Math.PI) / 4)
        }
        k.box(c, 7.09, 0.143, 1.64, 1.52, 0.103, chalk)
        k.box(c, 7.09, 0.207, 1.48, 1.36, 0.048, pane)
        for (const x of [-0.37, 0, 0.37]) k.box(c + x, 7.09, 0.238, x === 0 ? 0.075 : 0.035, 1.4, 0.033, chalk)
        for (const y of [6.85, 7.33]) k.box(c, y, 0.24, 1.51, 0.043, 0.033, chalk)
      }
    })
  },
} satisfies BuildingDetail
