import { bennett } from '../gildenhoweHouses'
import type { StreetStudy } from '../streetStudies'

// West arm of Gildenhowe. The completed terrace has a loggia over each
// garage and paired Juliet rails in a folded zinc front. The crossing
// divides the plots between street files. The last pair is in w906215726.
// https://www.onthemarket.com/details/17778159/
// https://theicon-eddington.co.uk/wp-content/uploads/32806-Hill-Knights-Park-Newsletter-Spring-Summer-2023.pdf
// Heights, roof slopes and garden openings are estimates. No EA fit.
export default {
  // The warm paving continues across the narrow carriageway.
  surface: 'herringbone:#ceb189',
  walks: [
    [0, -1, 'flags:#cfb58f'],
    [0, 1, 'flags:#cfb58f'],
  ],
  homes: [
    {
      ...bennett,
      homes: [
        ['w1127507056', 'R', { wall: 'brick:#b8a48c' }],
        ['w1127507057', 'R'],
        ['w1127507058', 'R'],
        ['w1127507059', 'R', { paint: '#343439' }],
        ['w1127507060', 'R'],
        ['w1127507061', 'R'],
      ],
    },
  ],
} satisfies StreetStudy
