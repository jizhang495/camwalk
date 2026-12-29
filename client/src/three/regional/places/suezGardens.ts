import type { Vec2 } from '../../../geo'
import { terrain } from '../../kit'
import type { Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { wheeledBin } from '../yardParts'
import { offset } from '../yardPlan'
import { binPad, bins } from './plans/suezGardens'

// Short cuts and patches on the east pavement outside 77–81.
// John Sutton, 11 October 2017, https://www.geograph.org.uk/photo/5566334
// Estimated metres along segment 3 of w4196805 and back from its kerb.
const road: Vec2[] = [
  [2215.8, 1115.5],
  [2252.9, 947.1],
]
function at(s: number, back: number): Point {
  const [x, z] = offset(road, s, 2.95 + back)
  // Follow the 36 mm crossfall over three metres, 5 mm above the tarmac.
  return [x, 0.035 + 0.012 * back, z]
}

export default {
  *paint(k) {
    for (const bin of bins) wheeledBin(k, ...bin)
    yield
    terrain(k, () => {
      k.convexGround(binPad, -0.014, 'herringbone:#b9a493')
      const patch = (finish: string, a: Point, b: Point, c: Point, d: Point) => {
        k.tri(a, b, c, finish)
        k.tri(a, c, d, finish)
      }
      patch('asphalt:#988e76', at(66.6, 1.05), at(66.6, 1.42), at(71.2, 1.38), at(71.1, 1.09))
      patch('asphalt:#a89979', at(71.1, 1.09), at(71.2, 1.38), at(75.8, 1.45), at(75.8, 1.14))
      patch('asphalt:#9c9074', at(69.9, 1.46), at(70, 2.88), at(70.13, 2.83), at(70.06, 1.48))
      patch('asphalt:#c2b28e', at(71.9, 2.4), at(72.1, 2.96), at(73.5, 2.97), at(73.3, 2.55))
      patch('asphalt:#978c75', at(75, 0.19), at(75, 0.55), at(81.7, 0.64), at(81.8, 0.19))
    })
  },
} satisfies Place
