import type { Kit } from '../../kit'
import { terrain } from '../../kit'
import { histonLanes } from '../histonLanes'
import { bin, busShelter, busStop } from '../huntingdonFurniture'
import { roundel, signal } from '../madingleyFurniture'
import { blisters, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { binAt, borders, gilbert, lamps, limit, signals, stops } from './plans/outerHistonApproaches'

// The old views put a 30 mph roundel at Blackhall Road and paired
// lights at Hazelwood Close. The December 2026 map distinguishes the
// signal crossing w989158343 from the uncontrolled crossing w993319879.
function crossings(k: Kit) {
  const buff = 'tactile:#c8aa80'
  terrain(k, () => {
    roundel(k, ...limit, Math.PI + 0.11, 30, 40)
    for (const p of signals) signal(k, ...p)
    for (const x of [-393.06, -380.34]) {
      blisters(k, [x, -2681.05], [x, -2678.25], x < -388 ? 0.79 : -0.79)
    }
    const white = 'marking:#d7d4c9'
    for (const z of [-2681.29, -2678.07])
      stripe(
        k,
        [
          [-393, z],
          [-380.36, z],
        ],
        0,
        0.13,
        white,
        0.14,
        0.47
      )
    for (const [x, z, d] of [
      [-373.18, -2221.1, 0.8],
      [-363.04, -2221.71, -0.8],
    ])
      blisters(k, [x - 0.1, z - 1.1], [x + 0.1, z + 1.1], d, buff)

    // Short links across the cycle tracks. Leave the central stripe
    // clear where the 2026 footways meet the boarding areas.
    for (const [x, z] of [
      [-379.34, -2639.26],
      [-378.65, -2275.76],
      [-364.55, -2254.01],
    ]) {
      for (const side of [-1, 1]) {
        const u = x + 0.85 * side
        blisters(k, [u, z - 0.78], [u, z + 0.78], -0.41 * side, buff)
      }
    }
  })
}

export default {
  ribbon: histonLanes,
  *paint(k) {
    yield* paintYard(k, borders)
    crossings(k)
    yield
    for (const { flag, cabin } of stops) {
      stand(k, [flag[0], flag[1]], flag[2], () => busStop(k))
      if (cabin) {
        const [x, z, yaw, depth] = cabin
        stand(k, [x, z], yaw, () => busShelter(k, 3.18, depth))
      }
      yield
    }
    stand(k, binAt, 0, () => bin(k, '#39464a'))
    // The enamel sign at the grass corner in the 2016 Gilbert Close view.
    stand(k, gilbert, Math.PI, () => {
      for (const x of [-0.5, 0.5]) k.box(x, 0.44, 0, 0.04, 1, 0.04, 'metal:#565b5a')
      k.box(0, 0.93, 0, 1.31, 0.19, 0.056, 'metal:#4e5556')
      k.sign(0, 0.93, 0.032, 1.29, 0.168, 'GILBERT CLOSE', '#e6e5df', '#333934', 0, {
        border: false,
        weight: 700,
      })
    })
    for (const p of lamps) {
      lampColumn(k, ...p, 8.2)
      yield
    }
  },
} satisfies Place
