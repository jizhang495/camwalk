import type { StreetStudy } from '../streetStudies'

// Grange Gardens. OSM maps a 59 m range behind the northern access
// and two houses on the opposite side of the southern drive. EA 2022
// puts a shallow cap above three full floors on the long block. Nine bays
// of doors and garages, brick colours, side windows and detailing are
// estimates. Leave the narrow space between the two drives open.
export default {
  homes: [
    {
      type: 'garageTown',
      garden: 'none',
      drive: 'none',
      screen: false,
      bins: false,
      homes: [
        [
          'w161866954',
          'RLLRRLLRL',
          {
            edge: 3,
            eaves: 8.8,
            ridge: 10.1,
            wall: 'brick:#aa6d50',
            cover: 'concrete:#70594a',
            paint: '#355047',
            each: {
              0: { paint: '#323b4b' },
              2: { paint: '#673839' },
              4: { paint: '#415768' },
              7: { paint: '#323b4b' },
            },
          },
        ],
      ],
    },
    {
      type: 'lowSemi',
      road: 'w161866952',
      garden: 'open',
      drive: 'front',
      paving: 'concrete',
      screen: false,
      bins: false,
      homes: [
        [
          'w161867388',
          'L',
          {
            edge: 1,
            eaves: 5.6,
            ridge: 7.6,
            wall: 'gault:#c7b389',
            paint: '#415768',
            cover: 'concrete:#68584d',
            porch: 'hood',
          },
        ],
        [
          'w161867393',
          'R',
          {
            edge: 1,
            eaves: 5,
            ridge: 7.3,
            wall: 'brick:#a96b4d',
            upper: 'board:#dbcda9',
            paint: '#673839',
            cover: 'plain:#785245',
            roof: 'hip',
            lower: [
              [0.39, 2.03, 3],
              [0.73, 3.17, 4],
            ],
            upperWindows: [
              [0.17, 1.26, 2],
              [0.41, 2.18, 3],
              [0.74, 3.09, 4],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
