import type { Kit } from '../../kit'
import { flag, pavement, pelican, zebraCrossing } from '../greenEndStreetParts'
import { bin, busShelter } from '../huntingdonFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { frameAt, type Frame } from '../solidSpans'
import { noWaiting, stand } from '../yardParts'
import {
  after,
  at,
  beacons,
  before,
  bins,
  flags,
  lights,
  shelter,
  stop,
  turn,
  yaw,
  zebra,
} from './plans/greenEndSchool'

// Small speed cushions on the approaches, n1490179676 and n1490549331.
// Estimate the two widths and taper. Retain the flush walking surface.
function cushions(k: Kit, centre: Frame) {
  for (const side of [-1, 1]) {
    const p = (x: number, z: number) => centre(-side * x, side * (2.07 - z))
    pave(
      k,
      [
        p(-1.72, -0.7),
        p(-1.35, -0.93),
        p(1.35, -0.93),
        p(1.72, -0.7),
        p(1.72, 0.7),
        p(1.35, 0.93),
        p(-1.35, 0.93),
        p(-1.72, 0.7),
      ],
      -0.002,
      'asphalt:#959593'
    )
    pave(k, [p(-1.41, -0.61), p(-1.41, 0.61), p(-0.49, 0)], 0.004, 'marking:#d5d4cc')
  }
}

// Geograph 4958049, N Chadwick, 20 Feb 2016. The zigzags and poles
// leave an open crossing between the two lines of front gardens.
// Yellow lines by Chesterton Primary were extended in the 2019 scheme.
// https://www.greatercambridge.org.uk/sustainable-transport-programme/active-travel-projects/cambridge-north-railway-station-and-science-park
function* paint(k: Kit) {
  zebraCrossing(k, zebra, beacons, 4, (s, z) => (s < 0 ? before(s, z) : after(s, z)))
  noWaiting(k, [before(-40.26, 0), before(-18.99, 0)], [0, 21.27], -4)
  noWaiting(k, [after(18.99, 0), after(31.54, 0)], [0, 12.55], -4)
  cushions(k, frameAt([2068.8, -2016.3], Math.atan2(43.7, 27.8)))
  yield

  pelican(k, at, yaw, lights)
  cushions(k, frameAt([1985.7, -1873.7], Math.atan2(22.6, 19.4)))
  yield
  pave(k, [stop(-0.34, 5.68), stop(5.37, 5.68), stop(5.37, 6.72), stop(-0.34, 6.72)], 0.064, pavement)
  stand(k, shelter, turn + Math.PI, () => busShelter(k, 3.2, 1.12))
  flag(k, flags[0], turn + Math.PI / 2)
  flag(k, flags[1], yaw - Math.PI / 2)
  for (const [i, p] of bins.entries()) stand(k, p, i ? yaw : turn, () => bin(k, 'enamel:#333d38'))
}
export default { paint } satisfies Place
