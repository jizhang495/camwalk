import { terrain } from '../../kit'
import { blisters, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { thicket } from '../ruralParts'
import plan from './plans/clerkGardens'

// HelenK, 26 May 2018, across the mouth towards the eastern refuge.
// https://www.geograph.org.uk/photo/5788369
// Anthony Parkes, 1 October 2022, south from the junction.
// https://www.geograph.org.uk/photo/7300165
export default {
  *paint(k) {
    // Join the two asphalt approaches behind the western return.
    // Keep the kerb, path light and priority sign in clerkRoadside.
    pave(
      k,
      [
        [-1508.1, -916.1],
        [-1507.73, -917.45],
        [-1499.75, -914.75],
        [-1497.3, -913.83],
        [-1498.58, -911.25],
        [-1499.4, -907.1],
        [-1503.9, -908.5],
        [-1503.5, -911.8],
      ],
      -0.024,
      'asphalt:#aea49a'
    )
    terrain(k, () => {
      // Just the worn give-way bars. The road beyond is unlined.
      for (const offset of [0, 0.29])
        stripe(
          k,
          [
            [-1499.43, -914.45],
            [-1495.26, -912.88],
          ],
          offset,
          0.145,
          'marking:#cecbbf',
          0.59,
          0.34
        )
    })
    yield
    // The two lowered kerbs at n4226400778. Keep the existing island
    // and allow for the slight skew of w923185430 across the road.
    terrain(k, () => {
      k.at(-1477.6, -0.02, -911, -0.351, () => {
        for (const side of [-1, 1]) {
          const x = side * 0.38
          blisters(k, [x - 1.05, side * 4.18], [x + 1.05, side * 4.18], side * 0.79, 'tactile:#c3b098')
        }
      })
    })
    yield
    for (const [side, line, depth, height] of plan.walls) {
      thicket(k, line, depth, height, {
        sprays: side === 'north' ? 5 : 7,
        rough: side === 'north' ? 0.075 : 0.19,
        size: 0.65,
        core: ['#415b34', '#425136', '#536435'],
      })
      yield
    }
  },
} satisfies Place
