import type { StreetStudy } from '../streetStudies'
import { slab } from '../stanesfieldRoad'
import { maisonette, endRooms } from '../thorleyeEstate'
import { chalk } from '../whitehillRoad'

// At the end of Galfrid Road two of the three pairs have long
// frontages and low returns. The roof survey resembles the pairs
// around the Whitehill Close green. Their door colours, openings
// and low entrance screens are group estimates.
// https://www.rightmove.co.uk/house-prices/details/492772fd-549a-4e73-bef3-e0bf8b695ee4
// https://www.rightmove.co.uk/house-prices/details/77f86121-2026-46c1-9f6b-9813d28e1e3e
export default {
  surface: 'asphalt:#888781',
  tarmac: true,
  homes: [
    {
      ...slab,
      edge: 3,
      depth: 8.14,
      eaves: 5.06,
      ridge: 7.42,
      homes: [
        ['w168712153', 'L', { paint: '#4b3f32', garden: 'picket', plot: 3.11 }],
        ['w430080241', 'R', { paint: chalk, garden: 'open', plot: 3.88 }],
      ],
    },
    {
      ...maisonette,
      edge: 1,
      depth: 7.76,
      eaves: 5.07,
      ridge: 7.41,
      homes: [
        ['w168714082', 'L', { paint: '#314f66', add: endRooms(0, 7.76), plot: 4.67 }],
        ['w430080328', 'R', { paint: chalk, add: endRooms(7.53, 7.76), garden: 'picket', plot: 4.79 }],
        ['w168714067', 'L', { edge: 2, depth: 7.58, paint: chalk, plot: 2.83, add: endRooms(0, 7.58) }],
        ['w430080297', 'R', { edge: 2, depth: 7.58, paint: '#544a3f', plot: 2.94, add: endRooms(7.53, 7.58) }],
      ],
    },
  ],
} satisfies StreetStudy
