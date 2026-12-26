import { rigid } from '../../kit'
import { climber } from '../defrevilleParts'
import type { Place } from '../placePainters'
import { noWaiting, paintYard } from '../yardParts'
import { axis, ivy, yard } from './plans/yorkBend'

// Ivy up to the gutter at the corner of the first pair, cars, bins and a boarded fence beside its end
// wall, and double yellow lines along the park: https://www.geograph.org.uk/photo/4868858 (Hugh
// Venables, 6 March 2016). Estimated: the size of the standing, how many cars are in it, and where
// the lines begin and end.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    noWaiting(k, axis, [8, 82], -2.95)
    const [x, z] = ivy.at
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, ivy.yaw, () => {
        // Broad at the foot, with one branch to the gutter.
        climber(
          k,
          [
            [-0.1, 0.1],
            [0, 1.4],
            [-0.15, 2.7],
          ],
          2.1,
          130,
          ['#4f7034', '#5d7f3d', '#43622d'],
          0.24,
          0.06
        )
        climber(
          k,
          [
            [-0.2, 2.4],
            [-0.3, 3.4],
            [-0.2, 4.3],
          ],
          1.1,
          70,
          ['#4f7034', '#5d7f3d', '#43622d'],
          0.2,
          0.05
        )
      })
    )
  },
} satisfies Place
