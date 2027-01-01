import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { offices } from '../trumpingtonMews'
import { annex, mews, office } from './plans/trumpingtonMews'

export default {
  homes: {
    w150898912(k) {
      k.at(mews.origin[0], 0, mews.origin[1], mews.yaw, () => offices(k))
    },
  },
  *paint(k) {
    const p = mews.at
    // Meet the end of w4079992. Stop at the turn in the mapped footpath
    // w871616212 between the mews and Church Lane.
    pave(
      k,
      [
        p(-9.796, 3.803),
        p(-12.384, 3.312),
        p(-12.432, -0.066),
        p(-8.251, -0.668),
        p(-0.018, -0.684),
        p(office[0], office[3]),
        p(annex[0], office[3]),
        p(annex[0], annex[3]),
        p(annex[1], annex[3]),
        p(20.898, 5.386),
        p(8.68, 6.071),
        p(8.604, 8.957),
        p(-7.296, 10.217),
        p(-9.319, 9.698),
      ],
      0.009,
      'asphalt:#92877f'
    )
    yield
  },
} satisfies Place
