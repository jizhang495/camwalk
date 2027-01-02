import { terrain } from '../../kit'
import { bollard, column } from '../madingleyFurniture'
import { bend, kerb, kerbTop, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { offset } from '../yardPlan'
import { islands, keepLeft, lamps } from './plans/barnwellMedian'

// Looking west towards the railway bridge on 5 January 2026. John Sutton,
// https://www.geograph.org.uk/photo/8227733. Estimate the two narrow noses
// from the surveyed carriageway spacing. Stay west of the Chisholm deck.
export default {
  *paint(k) {
    pave(
      k,
      [
        [2380.84, -1070.242],
        [2386.65, -1069.61],
        [2395.394, -1068.478],
        [2400.786, -1067.91],
        [2400.712, -1066.466],
        [2394.917, -1066.483],
        [2386.711, -1066.345],
        [2380.837, -1066.041],
      ],
      -0.018,
      'asphalt:#afa69c'
    )
    terrain(k, () => {
      for (const axis of islands) {
        const corners = [
          [0, -0.457],
          [4.18, -0.457],
          [4.18, 0.457],
          [0, 0.457],
        ]
        const line = bend(
          corners.flatMap(([d, r]) => [...offset(axis, d, r), 0.352]),
          true
        )
        k.convexGround([...line].reverse(), kerbTop - 0.002, 'asphalt:#9e9087')
        kerb(k, { line, lift: line.map(() => 1) }, 1, true)
        for (const r of [-0.781, 0.781]) stripe(k, axis, r, 0.092, 'marking:#e3dbce')
      }
      for (const [p, yaw] of lamps) column(k, ...p, yaw)
      for (const [p, yaw] of keepLeft) bollard(k, ...p, yaw)
    })
    yield
  },
} satisfies Place
