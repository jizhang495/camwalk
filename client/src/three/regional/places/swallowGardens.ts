import type { Kit } from '../../kit'
import { laid } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { court } from './plans/swallowGardens'

// John Sutton, 15 June 2022. Herringbone blocks across the court, pale
// screening at the end and parked cars beside the flank of No. 1.
// The trees and parked vehicles are estimates, leaving the lane clear.
// https://www.geograph.org.uk/photo/7201330
// Two street signs in the architect's view across High Street. Keep their
// feet against the railings at Nos. 167 and 169.
function sign(k: Kit) {
  const ink = '#25252b'
  const white = '#eeece4'
  for (const x of [-0.5, 0.5]) k.box(x, 0.37, 0, 0.049, 0.89, 0.05, ink)
  k.box(0, 0.667, 0.045, 1.42, 0.442, 0.053, ink)
  k.sign(0, 0.795, 0.074, 1.4, 0.173, 'SWALLOW GARDENS', white, ink, 0, { height: 0.7, border: false })
  k.sign(-0.126, 0.576, 0.074, 1.15, 0.236, 'NO THROUGH ROAD', white, ink, 0, { height: 0.44, border: false })
  k.box(0.578, 0.576, 0.076, 0.234, 0.236, 0.01, '#254893')
  k.box(0.578, 0.553, 0.084, 0.051, 0.141, 0.011, white)
  k.box(0.578, 0.634, 0.084, 0.171, 0.041, 0.011, '#c84043')
}

export default {
  ribbon: laid('herringbone:#998e89', -0.008),
  *paint(k) {
    yield* paintYard(k, court)
    stand(k, [1713.045, -1546.054], 1.955, () => sign(k))
    stand(k, [1719.461, -1552.481], 0.384, () => sign(k))
  },
} satisfies Place
