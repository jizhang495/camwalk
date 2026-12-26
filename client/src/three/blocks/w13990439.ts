import { length, yawOf } from '../roadPlan'
import { boatDoors, pane, riverDeck } from '../regional/cutterFerryJoinery'
import type { BuildingDetail } from './types'

// Nick Ray's asymmetric 2000–01 building, Cambridge Boathouses, April
// 2010, p.26. The metal stairs are represented above the first landing.
// https://downingboatclub.co.uk/the-club/facilities/
export default {
  id: 'w13990439',
  name: 'Downing College Boathouse',
  aliases: ['Downing College Boat Club'],
  view: [1212, -706.36, 1209.7, -743.6, 4.4],
  extra(k, { points }) {
    const a = points[0],
      b = points[1],
      w = length(a, b)
    const rail = 'enamel:#ad3e59',
      white = 'plaster:#e5e3da',
      frame = 'metal:#464d51'
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (const x of [w / 6, w / 2, (w * 5) / 6]) boatDoors(k, x, w / 3 - 0.77, 2.88, frame, true)
      // White rendered loft wall and zinc return under the long right slope.
      k.tri([0.04, 6.44, 0.052], [12.48, 6.44, 0.052], [6.5, 10.26, 0.052], white)
      k.tri([0.04, 6.44, 0.052], [6.5, 10.26, 0.052], [0.04, 7.21, 0.052], white)
      k.tri([12.49, 6.44, 0.053], [14.38, 3.33, 0.053], [w - 0.14, 3.33, 0.053], 'metal:#6c7378')
      k.cyl(2.51, 7.48, 0.104, 0.55, 0.55, 0.13, frame, 20, Math.PI / 2)
      k.cyl(2.51, 7.48, 0.177, 0.449, 0.449, 0.054, pane, 20, Math.PI / 2)
      k.box(6.48, 7.87, 0.117, 1.68, 2.83, 0.174, frame)
      k.box(6.48, 7.87, 0.225, 1.49, 2.63, 0.056, pane)
      k.box(6.48, 8.63, 0.262, 1.59, 0.095, 0.077, frame)
      k.box(6.48, 7.55, 0.262, 0.068, 2.16, 0.077, frame)
      riverDeck(k, 0.22, 15.3, 3.28, 1.01, 12, rail, true)
      riverDeck(k, 5.25, 9.3, 6.51, 1.96, 4, rail, true)
      const n = 18,
        run = 5.66,
        rise = 3.23
      // Keep all the metalwork above head height on the boat apron.
      for (let i = 0; i < n; i++) {
        const x = 9.3 + ((i + 0.5) * run) / n,
          y = 6.46 - ((i + 1) * rise) / n
        k.box(x, y, 1.49, run / n, 0.091, 0.94, 'metal:#8d9395')
        if (i % 3 === 0) k.box(x, y + 0.5, 1.96, 0.057, 1.08, 0.057, rail)
      }
      for (const h of [-0.18, 0.44, 0.95]) {
        k.box(
          9.3 + run / 2,
          6.46 - rise / 2 + h,
          1.96,
          Math.hypot(rise, run),
          h < 0 ? 0.18 : 0.057,
          0.064,
          rail,
          0,
          0,
          -Math.atan2(rise, run)
        )
      }
    })
  },
} satisfies BuildingDetail
