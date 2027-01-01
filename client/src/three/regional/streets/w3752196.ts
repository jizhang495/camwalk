import type { StreetStudy } from '../streetStudies'
import { flats, endGable } from '../galfridRoad'
import { chalk } from '../whitehillRoad'

// Paired gables facing the long green. The most complete view is in
// the June 2014 advert at 11a. The survey shows all four pairs, with
// two short gables and higher returns at the ends of the common ridge.
// The same form informs the three pairs to the north. Roof finishes,
// exact door positions and boundaries outside this view are estimates.
// https://www.rightmove.co.uk/house-prices/details/0f6f3fea-05a3-4a23-96fc-81dcccd48164
export default {
  surface: 'asphalt:#8a8681',
  tarmac: true,
  homes: [
    {
      ...flats,
      depth: 8.49,
      homes: [
        ['w169584636', 'L', { ...endGable(false, 10.76), paint: chalk }],
        ['w430080212', 'R', { ...endGable(true, 10.65), paint: '#3e5354' }],
        ['w169584658', 'L', { ...endGable(false, 10.73), depth: 8.38, paint: '#4f6443' }],
        ['w430080164', 'R', { ...endGable(true, 10.74), depth: 8.38 }],
        ['w169584672', 'L', { ...endGable(false, 10.73), depth: 8.41 }],
        ['w430080119', 'R', { ...endGable(true, 10.63), depth: 8.41, paint: '#48606b' }],
        ['w169584637', 'L', { ...endGable(false, 10.45), depth: 8.13, paint: chalk }],
        ['w430080032', 'R', { ...endGable(true, 10.54), depth: 8.13, paint: '#a89a88', stepColour: '#934131' }],
      ],
    },
  ],
} satisfies StreetStudy
