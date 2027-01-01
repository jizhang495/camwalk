import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// D10 B230. The Green turns from low flats into a continuous roof of
// seven houses. Only the last pair faces a cycle path. The survey places
// the ridge stacks, including the one on the joint between Nos. 15 and 16.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://www.rightmove.co.uk/house-prices/details/c67b2752-24fb-4c2e-9ffc-d5d68d1ef906
// The committee report describes brick and profiled tiles at the flats
// and Nos. 11 and 12. The date of the external insulation work is unknown.
// https://democracy.cambridge.gov.uk/documents/g4854/Public%20reports%20pack%2024th-Jun-2026%2010.00%20Planning.pdf?T=10#page=183
const brick: HomeChange = {
  edge: 2,
  roof: 'gable',
  overhang: 0.142,
  wall: 'brick:#a36149',
  cover: 'concrete:#67584d',
  plinth: 'brick:#76402d',
  frame: '#eae8e2',
  trim: '#f2ede6',
  pipe: '#342f31',
  gutter: '#393433',
  sill: '#ddd8cd',
  doorStyle: 'panel',
  sideLight: false,
  porch: 'none',
  glazing: 'top',
  heads: [2.183, 4.88],
  tall: [1.272, 1.214],
  stack: 'none',
  stackWall: 'brick:#8e4b38',
  potColour: '#98624d',
  pots: 2,
  stackLong: 0.979,
  stackHigh: 0.869,
  drive: 'none',
  garden: 'open',
  bins: false,
  screen: false,
  paving: 'flags',
}
const houses: HomeChange = {
  ...brick,
  door: 1.098,
  lower: [[0.646, 1.969, 3]],
  upperWindows: [
    [0.207, 1.176, 2],
    [0.651, 1.816, 3],
  ],
}
export default {
  homes: [
    {
      type: 'flats',
      ...brick,
      edge: 3,
      eaves: 5.348,
      ridge: 8.017,
      floors: 2,
      roof: 'hip',
      wall: 'brick:#9b614c',
      paint: '#564337',
      porch: 'hood',
      porchSize: [1.625, 0.667],
      homes: [['w130126632', 'C']],
    },
    {
      type: 'postWarSemi',
      ...houses,
      eaves: 5.396,
      ridge: 8.167,
      porch: 'hood',
      homes: [
        ['w130126636', 'L', { paint: '#7b4a37', stack: 'far', garden: 'hedge', leaves: '#697c46' }],
        ['w430102566', 'R', { paint: '#e2dfdb', wall: 'brick:#a3684f', drive: 'front', paving: 'concrete' }],
      ],
    },
    {
      // The numbered run jumps from 12 to 14.
      type: 'postWarSemi',
      ...houses,
      eaves: 5.353,
      ridge: 8.226,
      homes: [
        ['w130126633', 'L', { paint: '#67392b', stack: 'far', wall: 'brick:#a7654d', garden: 'hedge' }],
        ['w876585793', 'R', { paint: '#eeede4', garden: 'hedge', leaves: '#536738' }],
        ['w876585792', 'L', { paint: '#40504b', stack: 'far', garden: 'picket', pickets: '#856f59' }],
        ['w876585791', 'R', { paint: '#57585c', wall: 'brick:#9a5e49', drive: 'front', paving: 'gravel' }],
        ['w876585790', 'L', { paint: '#9d8260', garden: 'hedge', leaves: '#647341' }],
        ['w876585789', 'L', { paint: '#804031', wall: 'brick:#9d6146', stack: 'far', garden: 'hedge' }],
        ['w876585788', 'R', { paint: '#e6e3d9', drive: 'front', paving: 'block' }],
      ],
    },
    {
      type: 'postWarSemi',
      ...houses,
      eaves: 5.304,
      ridge: 8.109,
      door: 1.185,
      doorStyle: 'fan',
      paint: '#eceae4',
      lower: [[0.655, 2.059, 3]],
      upperWindows: [
        [0.202, 1.135, 2],
        [0.636, 1.768, 3],
      ],
      wall: 'brick:#a6573f',
      cover: 'concrete:#685449',
      garden: 'hedge',
      leaves: '#597041',
      paving: 'gravel',
      homes: [
        ['w430102137', 'L', { paint: '#67432e', paving: 'flags', leaves: '#617746' }],
        [
          'w130126637',
          'R',
          {
            stack: 'far',
            doorStyle: 'sunburst',
            door: 1.301,
            drive: 'side',
            divider: 'picket',
            dividerHigh: 0.819,
            pickets: '#866850',
            walls: {
              right: {
                lower: [],
                upper: [
                  [0.519, 0.544, 1, 4.764, 1.038],
                  [0.802, 0.97, 2, 4.711, 1.113],
                ],
              },
            },
            add: [
              {
                at: [6.699, 7.947, 4.731, 7.973],
                wing: {
                  roof: 'flat',
                  eaves: 2.778,
                  trim: '#52413b',
                  walls: { front: { lower: [] }, right: { lower: [[0.342, 0.622, 1, 2.241, 1.203]] } },
                },
              },
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
