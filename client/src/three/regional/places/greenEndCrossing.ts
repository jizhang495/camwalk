import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { zebra } from '../graftonFittingsParts'
import { cycleTrack, flag, pavement, platform, stencil, tactile, zebraCrossing } from '../greenEndStreetParts'
import { busShelter } from '../huntingdonFurniture'
import { entry, mark, miniRoundabout } from '../laidPavement'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { frameAt } from '../solidSpans'
import { miniRoundel, stand } from '../yardParts'
import {
  approachYaw,
  at,
  beacons,
  flags,
  nuffield,
  roundel,
  shelter,
  stop,
  turn,
  yaw,
} from './plans/greenEndCrossing'

// https://www.geograph.org.uk/photo/4958057 N Chadwick, 20 Feb 2016.
// The crossing survives. The parking pockets and lines of timber posts
// have since given way to the segregated tracks. Estimate the remaining
// beds and tree positions in the space between track and kerb.
function* gardens(k: Kit) {
  for (const [s, t] of [
    [-26.64, -22.52],
    [-13.28, -3.21],
    [2.29, 5.76],
  ]) {
    const inner = (x: number) => -3.16 + Math.min(x, 0) * 0.024
    platform(
      k,
      [
        at(s, inner(s) - 0.42),
        at(s, -6.14),
        at(s + 0.43, -6.57),
        at(t - 0.43, -6.57),
        at(t, -6.14),
        at(t, inner(t) - 0.42),
        at(t - 0.42, inner(t)),
        at(s + 0.43, inner(s)),
      ],
      0.082,
      'aggregate:#685043'
    )
    const count = Math.round((t - s) / 0.95)
    for (let i = 0; i < count; i++) {
      const x = s + ((i + 0.5) * (t - s)) / count
      shrub(
        k,
        ...at(x, -4.79 + Math.sin(2.47 * i) * 0.73),
        0.74 + 0.16 * Math.cos(i * 2.24),
        ['#809162', '#657541', '#675133', '#708347'][i % 4]
      )
    }
    yield
  }
}

function crossing(k: Kit) {
  const approach = frameAt([2066.3, -2395.5], Math.atan2(-26.3, 15))
  zebraCrossing(k, at, beacons, 2.95, (s, z) => (s < 0 ? approach(s, z) : at(s, z)))
  // The two tables are flush with the pavements. The side tracks
  // cross the same path as the zebra so leave a clear space at each end.
  for (const [s, z] of [
    [0.13, -8.27],
    [-0.07, 6.05],
  ]) {
    const side = Math.sign(z)
    const a = side * 3.07,
      b = z + side * 1.98
    pave(k, [at(s - 1.46, a), at(s + 1.46, a), at(s + 1.46, b), at(s - 1.46, b)], 0.075, pavement)
    zebra(k, at(s, z - 1.12), at(s, z + 1.12), 2.69, 0.082)
    tactile(k, at(s - 1.36, z + side * 1.19), at(s + 1.36, z + side * 1.19), side * 0.76, 0.083)
  }
}

// Follow the retained w167037109 and w701664956 geometry. Short breaks
// at side roads keep the priority clear at the vehicle crossings.
function* lanes(k: Kit) {
  const east: Vec2[] = [
    [2057.6, -2426.7],
    [2097.3, -2358.1],
    [2112.3, -2327.1],
    [2122.4, -2301],
    [2128.8, -2278.7],
  ]
  const west: Vec2[] = [
    [2118.9, -2276],
    [2101, -2321.9],
    [2085.3, -2351.5],
    [2061.1, -2392.4],
    [2046.5, -2418.7],
  ]
  cycleTrack(k, east, 5.31, 107.76, true)
  cycleTrack(k, east, 118.19, 154.98, true)
  // The path to the salon, including the former parking strip.
  pave(k, [at(-25.91, -5.11), at(13.5, -4.29), at(13.5, -7.02), at(-25.91, -7.59)], 0.002, pavement)
  stencil(k, at(-18.7, -8.47), yaw)
  stencil(k, at(12.8, -7.92), yaw)
  yield
  cycleTrack(k, west, 4.09, 42.8, false)
  cycleTrack(k, west, 55.04, 154.83, false)
  stencil(k, at(8.71, 6.12), yaw, true, 0.082)
  stencil(k, stop(22.09, 6.28), turn, true, 0.082)
}

function stops(k: Kit) {
  platform(k, [stop(4.34, -3.11), stop(4.82, -5.24), stop(9.32, -5.29), stop(10.16, -4.07), stop(10.16, -3.11)])
  stand(k, shelter, turn, () => busShelter(k, 3.2, 1.06))
  flag(k, flags[0], turn - Math.PI / 2)
  flag(k, flags[1], turn + Math.PI / 2)
  tactile(k, stop(5.28, -3.19), stop(7.38, -3.19), -0.81, 0.089, true)
  tactile(k, stop(-12.04, 4.22), stop(-10.1, 4.04), 0.82, 0.082, true)
}

// https://www.geograph.org.uk/photo/4958054 N Chadwick, 20 Feb 2016.
// The arms were later realigned. Keep painted arrows and triangles,
// without reintroducing an island in the narrowed approach.
function circle(k: Kit) {
  miniRoundabout(k, nuffield)
  stand(k, roundel, approachYaw + Math.PI / 2, () => miniRoundel(k))
  for (const [yaw, half] of [
    [approachYaw, 2.95],
    [Math.atan2(-47.4, -1.9), 4],
  ]) {
    const arm = frameAt(nuffield, yaw)
    entry(k, arm(5.72, 0.02), arm(5.72, half))
    const z = half * 0.5
    mark(k, [arm(7.3, z - 0.67), arm(7.3, z + 0.67), arm(9.68, z), arm(7.3, z - 0.67)], 0.125)
  }
}

function* paint(k: Kit) {
  yield* lanes(k)
  yield
  crossing(k)
  yield
  yield* gardens(k)
  stops(k)
  yield
  circle(k)
}
export default { paint } satisfies Place
