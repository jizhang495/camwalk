import { path } from '../adamsRoadParts'
import type { Place } from '../placePainters'
import { along, hedge } from '../placeParts'
import { door, hedgeLine, rail, west } from './plans/sedleyBow'

// Low boundary in Jo Edkins' street photograph. Estimate the
// gate position and drive edge. Leave both sides of the hedge open.
// https://www.theedkins.co.uk/jo/walks/listed/edith.htm
export default {
  *paint(k) {
    path(k, [west(20.85, 4.14), door], 1.51, -0.024, 'aggregate:#c6b7a0')
    hedge(k, hedgeLine, 1.04, 0.69, '#536c37')
    yield
    const oak = 'weatheredOak:#94816a'
    along(k, rail, 1.52, (length, _i, last) => {
      k.box(-length / 2, 0.42, 0, 0.105, 0.98, 0.11, oak)
      if (last) k.box(length / 2, 0.42, 0, 0.105, 0.98, 0.11, oak)
      for (const y of [0.29, 0.69]) k.box(0, y, 0, length, 0.089, 0.057, oak)
      for (let j = 0; j < 9; j++) k.box(((j + 0.5) / 9 - 0.5) * length, 0.435, 0.049, 0.113, 0.84, 0.05, oak)
    })
  },
} satisfies Place
