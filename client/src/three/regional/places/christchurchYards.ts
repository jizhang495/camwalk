import { outbuilding } from '../outbuilding'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { yard } from './plans/christchurchYards'

// Yards between the streets round Christ Church. The plan states what was measured.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    // Garages on Tredgold Lane
    w137144562: (k, site) => outbuilding(k, site, { eaves: 2.55, wall: masonry('gault:#b3a27c'), roof: 'matte:#4a4c4d', doors: 5, door: '#c9ccc6', front: 0 }), // prettier-ignore
    w171900527: (k, site) => outbuilding(k, site, { eaves: 3.05, wall: masonry('gault:#a8946c'), roof: 'matte:#55585a', doors: 1, door: '#4d5f57', front: 0 }), // prettier-ignore
    w171900528: (k, site) => outbuilding(k, site, { eaves: 2.5, ridge: 3.6, wall: masonry('gault:#a8946c'), roof: 'slate:#5d6266', doors: 1, door: '#5b4a3c', front: 2, plan: [[946.2, -494.1], [952.5, -495.3], [953.9, -488.6], [947.3, -488.2]] }), // prettier-ignore
  },
} satisfies Place
