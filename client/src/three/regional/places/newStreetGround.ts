import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { entry, mark } from '../laidPavement'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { noWaiting, paintYard, stand } from '../yardParts'
import { offset } from '../yardPlan'
import { axis, barberries, bed, bollards, pole, roundabout, signs, yard } from './plans/newStreetGround'

// Marks of the roundabout: https://www.geograph.org.uk/photo/4982279 (12 March 2016) and
// https://www.geograph.org.uk/photo/5337034 (27 October 2016). Yellow lines in New Street:
// https://www.geograph.org.uk/photo/5219965 (4 June 2016). Its sign:
// https://www.geograph.org.uk/photo/4583222 (22 July 2015). Red barberries, pole and posts at the end
// of Young Street: https://www.geograph.org.uk/photo/5810766 and https://www.geograph.org.uk/photo/5810763
// (17 June 2018). Estimated: where each line ends and the sizes of the marks, within half a metre.
const kerb = 2.95,
  white = 'marking:#dddbd1'

function circle(k: Kit, [x, z]: Vec2) {
  const at = (t: number, r: number): Vec2 => [x + Math.cos(t) * r, z + Math.sin(t) * r]
  pave(k, Array.from({ length: 24 }, (_, i) => at((-i * Math.PI) / 12, 1.55)), 0.004, white)
  for (let i = 0; i < 3; i++) {
    const turn = 0.5 + (i * Math.PI * 2) / 3
    mark(k, Array.from({ length: 7 }, (_, j) => at(turn + j * 0.17, 2.45)), 0.16)
    pave(k, [at(turn + 1.02, 2.1), at(turn + 1.02, 2.8), at(turn + 1.36, 2.45)], 0.0005, white)
  }
}

/** Three white arrows on a blue disc, here as three short bars round the middle. */
function roundel(k: Kit) {
  const grey = 'metal:#8d9292'
  k.cyl(0, 1.25, 0, 0.038, 0.038, 2.6, grey, 8)
  k.cyl(0, 2.32, 0.05, 0.3, 0.3, 0.012, 'enamel:#1f58a5', 20, Math.PI / 2)
  k.cyl(0, 2.32, 0.043, 0.3, 0.3, 0.012, grey, 20, Math.PI / 2)
  for (let i = 0; i < 3; i++) {
    const t = Math.PI / 2 + (i * Math.PI * 2) / 3
    k.at(0.155 * Math.cos(t), 2.32 + 0.155 * Math.sin(t), 0.06, 0, () =>
      k.box(0, 0, 0, 0.15, 0.045, 0.006, 'enamel:#eceae4', 0, 0, t + Math.PI / 2)
    )
  }
}

export default {
  *paint(k) {
    circle(k, roundabout)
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
    for (const [at, [x, z]] of signs) stand(k, at, Math.atan2(x - at[0], z - at[1]), () => roundel(k))
  },
} satisfies Place
