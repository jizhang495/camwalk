import type { Vec2 } from '../../../geo'
import { rigid, terrain } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { entry, miniRoundabout } from '../laidPavement'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { miniRoundel, noWaiting, paintYard, stand } from '../yardParts'
import { offset } from '../yardPlan'
import { axis, barberries, bed, bollards, pole, roundabout, signs, yard } from './plans/newStreetGround'

// Marks of the roundabout: https://www.geograph.org.uk/photo/4982279 (12 March 2016) and
// https://www.geograph.org.uk/photo/5337034 (27 October 2016). Yellow lines in New Street:
// https://www.geograph.org.uk/photo/5219965 (4 June 2016). Its sign:
// https://www.geograph.org.uk/photo/4583222 (22 July 2015). Red barberries, pole and posts at the end
// of Young Street: https://www.geograph.org.uk/photo/5810766 and https://www.geograph.org.uk/photo/5810763
// (17 June 2018). Estimated: where each line ends and the sizes of the marks, within half a metre.
const kerb = 2.95

export default {
  *paint(k) {
    miniRoundabout(k, roundabout)
    // Lanes that enter it: New Street from the west and the east, Sturton Street and Occupation Road.
    entry(k, offset(axis, 146.4, -0.1), offset(axis, 146.4, -kerb))
    entry(k, offset(axis, 159.9, 0.1), offset(axis, 159.9, kerb))
    const sturton: Vec2[] = [
        [1480.8, -295.3],
        [1452.5, -369.1],
      ],
      occupation: Vec2[] = [
        [1442.5, -411.7],
        [1452.5, -369.1],
      ]
    entry(k, offset(sturton, 72.4, -0.1), offset(sturton, 72.4, -2.7))
    entry(k, offset(occupation, 37, -0.1), offset(occupation, 37, -kerb))
    yield
    for (const [from, to, side] of [
      [6, 53.5, 1],
      [92, 146, 1],
      [6, 146, -1],
      [161, 178, 1],
      [161, 184, -1],
    ])
      noWaiting(k, axis, [from, to], side * kerb)
    yield
    yield* paintYard(k, yard)
    pave(k, bed, 0.014, 'aggregate:#5d4c3c')
    for (const [i, [x, z]] of barberries.entries()) {
      const size = 1.02 + ((i * 3) % 4) * 0.06
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.05, z], 1.75 * size, size, foliage(i % 3 ? '#8a3a44' : '#9b4650'), {
          seed: i * 1.3,
          size: 0.3,
          cards: 95,
        })
      )
      yield
    }
    terrain(k, () => {
      k.cyl(pole[0], 3.7, pole[1], 0.09, 0.125, 7.8, 'matte:#75614b', 9)
      for (const [x, z] of bollards) {
        k.cyl(x, 0.45, z, 0.055, 0.055, 1.1, 'metal:#b9bdbc', 12)
        k.cyl(x, 0.86, z, 0.057, 0.057, 0.05, 'matte:#3c4042', 12)
      }
    })
    for (const [at, [x, z]] of signs) stand(k, at, Math.atan2(x - at[0], z - at[1]), () => miniRoundel(k))
  },
} satisfies Place
