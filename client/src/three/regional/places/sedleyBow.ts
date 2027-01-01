import { path } from '../adamsRoadParts'
import type { Place } from '../placePainters'
import { along, hedge, pave } from '../placeParts'
import { frameAt } from '../solidSpans'
import { door, hedgeLine, rail, west } from './plans/sedleyBow'

// Opposite, the garage of No. 25 is 6.4 m behind the street wall.
// Turn from the entrance drive, clear of the lime and No. 24's lane.
// https://media.onthemarket.com/properties/4010239/doc_1_1.pdf#page=1
const apron = frameAt([1145.2, 2642.9], Math.atan2(-7, 0.5))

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
    yield
    pave(
      k,
      [
        apron(7.12, -6.34),
        apron(12.92, -6.34),
        apron(12.43, 1.09),
        apron(10.37, 3.14),
        apron(7.86, 6.23),
        apron(5.86, 5.12),
        apron(5.86, 0.93),
        apron(7.12, 0.46),
      ],
      -0.024,
      'herringbone:#b9a493'
    )
  },
} satisfies Place
