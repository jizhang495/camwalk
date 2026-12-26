import type { StreetStudy } from '../streetStudies'

// Brandon Place, with Eve House and the two cottages north of its car park. Both face the paved
// end of John Street. Outlines are from the map, eaves and ridges from the Environment Agency
// 1 m height survey (2022 composite). No photograph of these fronts was found, so brick,
// windows, doors and colours are estimates after the houses around them.
export default {
  homes: [
    {
      type: 'plainRow',
      wall: 'gault:#ab9b79',
      road: 'w3986838',
      eaves: 5,
      ridge: 6.7,
      depth: 9.2,
      outrigger: false,
      garden: 'paved',
      homes: [
        ['w172029472', 'R', { edge: 5, paint: '#2f4a3c' }],
        ['w172029471', 'L', { edge: 5, paint: '#26405e' }],
      ],
    },
  ],
  blocks: [
    [
      'w388188869',
      'courtFlats',
      {
        front: 0,
        eaves: 4.6,
        ridge: 6.1,
        floors: 2,
        wall: 'gault:#bda981',
        walls: { 0: ['wwwww', 'wwDww'], 1: ['.w.'] },
        gablets: [],
      },
    ],
  ],
} satisfies StreetStudy
