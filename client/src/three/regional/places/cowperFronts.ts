import type { Vec2 } from '../../../geo'
import { atHome, roadTwenty } from '../lichfieldFronts'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { climber } from '../wychfieldParts'
import { noWaiting, paintYard, stand } from '../yardParts'
import { sign, yard } from './plans/cowperFronts'

// What stands in front of the pairs on Cowper Road, and the markings of the road. The sources of
// the gardens are in the plan.
//
// - A 20 in a white oval for each way, before 57 and 56a (photographs 7340662, November 2022, and
//   8181566, October 2025)
// - Double yellow lines at the corner of Lichfield Road (8097869, July 2025). They stop short of the
//   bend of the kerb here.
// - The give way sign on the lamp beside 34 (7291361, September 2022)
// - The climber at the north corner of 47 (8181566)
const road: Vec2[] = [
  [2146, 1560.1],
  [2073.3, 1831.5],
]
const long = Math.hypot(72.7, 271.4),
  [dx, dz] = [-72.7 / long, 271.4 / long]
/** Metres down the road, then to its right when one looks south. */
const at = (s: number, r: number): Vec2 => [road[0][0] + dx * s - dz * r, road[0][1] + dz * s + dx * r]

export default {
  *paint(k) {
    for (const r of [3.85, -3.85]) noWaiting(k, road, [8.5, 19], r)
    roadTwenty(k, at(112.4, -1.08), Math.atan2(-dx, -dz))
    roadTwenty(k, at(111.8, 1.08), Math.atan2(dx, dz))
    yield
    // Red triangle with its point down, for drivers who go north.
    lampColumn(k, ...sign, Math.atan2(dz, -dx), 5.6)
    stand(k, sign, Math.atan2(dx, dz), () => {
      for (const [w, z, paint] of [
        [0.62, 0.095, '#b3262b'],
        [0.4, 0.102, '#efefe9'],
      ] as const) {
        const [low, high] = [2.52 - w * 0.58, 2.52 + w * 0.29]
        k.tri([0, low, z], [w / 2, high, z], [-w / 2, high, z], paint)
      }
      k.tri([0, 2.16, 0.08], [-0.31, 2.7, 0.08], [0.31, 2.7, 0.08], 'metal:#8d9292')
      k.sign(0, 2.58, 0.106, 0.2, 0.07, 'GIVE', 'transparent', '#1b1b1b', 0, {
        border: false,
        height: 0.8,
        weight: 700,
      })
      k.sign(0, 2.51, 0.106, 0.15, 0.07, 'WAY', 'transparent', '#1b1b1b', 0, {
        border: false,
        height: 0.8,
        weight: 700,
      })
    })
    yield
    atHome(k, 'w171781691', () =>
      climber(k, [-0.1, 0.5], [0.1, 4.6], { seed: 47, leaves: 9, size: 0.45, rooted: true })
    )
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
