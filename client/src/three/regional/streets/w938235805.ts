import { eastRow } from '../orchardTerrace'
import type { StreetStudy } from '../streetStudies'

// The broad fronts of Nos. 97 and 95 follow No. 99 on w1524866761.
// The final, narrower house has a second elevation on Rosehip Road.
export default {
  blocks: [
    ['w262234099', 'gardenCourt', eastRow('#485750')],
    ['w262234100', 'gardenCourt', eastRow('#44624d')],
    ['w262234101', 'gardenCourt', eastRow('#525449', true)],
  ],
} satisfies StreetStudy
