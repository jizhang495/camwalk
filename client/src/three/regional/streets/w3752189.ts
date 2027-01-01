import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'
import { rendered } from '../galfridRoad'

// D07 B415. A pair and six short frontages. The 1995 agreement and
// address list distinguish 1/1A and 3–8 from the converted building
// on Newmarket Road. Only the upper row is visible beyond the flats.
// The 2019 EA section sets the pitch and eaves. The low hoods, door
// panels and window divisions are estimates of the local type.
// https://planindex.co.uk/planning-applications/cambridge/26-00988-s106a
// https://area360.uk/house-prices/CB5-8NU
// https://www.onthemarket.com/details/18909498/
const cottages = {
  ...rendered,
  road: 'w37566472',
  drive: 'none',
  garden: 'open',
  eaves: 5.17,
  ridge: 6.56,
  roof: 'gable',
  depth: 7.81,
  wall: 'gault:#cda877:#e5c18d:0.33',
  cover: 'concrete:#63544b',
  pipe: '#423d36',
  gutter: '#383734',
  trim: '#e6e2cf',
  plinth: 'brick:#94533b',
  stack: 'none',
  lower: [[0.632, 1.91, 3, 2.19, 1.33]],
  upperWindows: [
    [0.254, 1.06, 2, 4.84, 1.17],
    [0.648, 1.89, 3, 4.84, 1.17],
  ],
  porchSize: [1.57, 0.55],
  hood: '#82705b',
  door: 1.39,
  doorStyle: 'panel',
  paint: '#563e33',
} satisfies Omit<HomeRow, 'homes'>

export default {
  surface: 'asphalt:#938c81',
  tarmac: true,
  homes: [
    {
      ...cottages,
      edge: 2,
      plot: 2.11,
      homes: [
        ['w169994351', 'L', { paint: '#564f45' }],
        ['w430553267', 'R', { paint: '#4d6155' }],
      ],
    },
    {
      ...cottages,
      edge: 1,
      depth: 7.86,
      plot: 0.82,
      wall: 'gault:#c9a473:#deb884:0.38',
      // No new drives. The footway at the base of the steps passes
      // within two metres of the long front, with a little more room
      // for the two western thresholds.
      homes: [
        [
          'w169994352',
          'LRLRLR',
          {
            each: {
              1: { paint: '#755448' },
              2: { paint: '#506164' },
              3: { paint: '#46332e' },
              4: { plot: 1.75, paint: '#496052' },
              5: { plot: 1.81, paint: '#56483a' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
