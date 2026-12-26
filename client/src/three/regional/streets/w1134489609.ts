import type { StreetStudy } from '../streetStudies'

// Chesterton Road between the Crescent and De Freville Avenue. The
// northern pairs narrow from 5½ to 4½ m each, with very long backs.
// OSM outlines and levels, common roof heights from EA metre composite
// (flight unknown). Materials, dressings, proportions and walls based
// on the De Freville Conservation Area Appraisal, 2020, pp.17–18.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// The old double-fronted villa at 231 was in club use from 1976.
// https://capturingcambridge.org/chesterton-2/chesterton-road/231-chesterton-road-polonia-club/
// Frontage reference for the bays and hedge, undated visitor photographs
// https://www.tripadvisor.co.uk/Restaurant_Review-g186225-d3170015-Reviews-Polonia_Club-Cambridge_Cambridgeshire_England.html
// Estimate its height from neighbours. The doors, fenestration, planting,
// shape of the rear roofs and other individual treatments are estimates.
const buff = 'gault:#bda780'
const red = 'brick:#995c46'
const stone = 'render:#ded3b9'
export default {
  homes: [
    {
      type: 'stoneBayVilla',
      edge: 0,
      depth: 10.6,
      eaves: 6.8,
      ridge: 9.4,
      wall: buff,
      stack: 'both',
      pots: 4,
      stackWall: buff,
      band: red,
      bandAt: [3.27, 4.05, 6.14],
      bay: { twin: true, wide: 2.9, at: 0.78, shape: 'square', lights: 2 },
      sideLight: true,
      upperWindows: [[0.5, 1.05, 1]],
      rear: [5.6, 7.1, 'cross'],
      walls: {
        left: {
          lower: [
            [0.17, 1.2, 1],
            [0.5, 1.1, 1],
            [0.8, 1.2, 1],
          ],
          upper: [
            [0.17, 1.2, 1],
            [0.5, 1.1, 1],
            [0.8, 1.2, 1],
          ],
        },
      },
      garden: 'privet',
      piers: 'cap',
      paving: 'tiles',
      homes: [['w128541168', 'C', { paint: '#3a4144' }]],
    },
    {
      type: 'gabledVilla',
      edge: 0,
      eaves: 7.15,
      ridge: 10.1,
      depth: 9.65,
      heads: [2.91, 6.4],
      tall: [1.9, 1.76],
      bay: { at: 0.67, wide: 2.57, lights: 1 },
      gables: [{ wide: 3.1, wall: stone, timber: '#48403c', window: [0.92, 1] }],
      porch: 'round',
      wall: buff,
      band: red,
      garden: 'wall',
      rear: [
        [5.8, [5.55, 7.2, 'gable']],
        [3, 2.9],
      ],
      homes: [
        ['w166372168', 'R', { paint: '#374e52', garden: 'beds', paving: 'flags' }],
        ['w181437588', 'L', { paint: '#7b4132', rear: [5.5, 7.1, 'gable'] }],
      ],
    },
    {
      type: 'stoneBayVilla',
      edge: 0,
      eaves: 6.7,
      ridge: 9.1,
      depth: 9.35,
      wall: buff,
      band: red,
      stackWall: buff,
      bay: { wide: 2.42, at: 0.68, out: 0.72 },
      garden: 'wall',
      rear: [
        [5.3, [5.2, 6.6, 'gable']],
        [2.8, 2.72],
      ],
      homes: [
        ['w166372172', 'R', { paint: '#364a40', loft: ['light'] }],
        ['w181437587', 'L', { paint: '#343f59', garden: 'privet' }],
      ],
    },
    {
      type: 'gaultBay',
      flatBacks: true,
      edge: 0,
      eaves: 6.3,
      ridge: 7.9,
      depth: 9.4,
      wall: red,
      band: buff,
      bay: { at: 0.69, wide: 2.54 },
      garden: 'privet',
      rear: [5.45, 7, 'cross'],
      stackWall: red,
      porch: 'none',
      doorStyle: 'fan',
      pots: 3,
      homes: [['w166372190', 'L', { paint: '#314445' }]],
    },
    // South side. Retain the wide change in eaves at the first party wall.
    {
      type: 'stoneBayVilla',
      edge: 4,
      eaves: 7.9,
      ridge: 9.7,
      depth: 11.65,
      wall: buff,
      heads: [3.2, 6.93],
      tall: [1.96, 1.83],
      bay: { at: 0.68, wide: 3.4, lights: 2, shape: 'square' },
      bandAt: [3.6, 4.52, 7.1],
      upperWindows: [[0.2, 1.16, 1]],
      garden: 'privet',
      piers: 'cap',
      rear: [5.8, 7.2, 'gable'],
      homes: [['w166369148', 'L', { paint: '#3b524e' }]],
    },
    {
      type: 'verandaVilla',
      edge: 4,
      eaves: 6.4,
      ridge: 8.6,
      depth: 9.3,
      wall: buff,
      band: red,
      bay: { at: 0.68, wide: 2.95 },
      upperWindows: [
        [0.23, 1.13, 1],
        [0.68, 1.88, 2],
      ],
      garden: 'wall',
      piers: 'cap',
      rear: 3,
      homes: [['w235812191', 'R', { paint: '#6d4239' }]],
    },
    // The two halves at the De Freville corner have different end
    // walls and a single roof line. Add sashes to the avenue return.
    {
      type: 'stoneBayVilla',
      edge: 4,
      depth: 9.25,
      eaves: 6.75,
      ridge: 9.05,
      wall: buff,
      band: red,
      crested: true,
      bay: { wide: 3, at: 0.7, lights: 2 },
      upperWindows: [[0.22, 1.1, 1]],
      garden: 'privet',
      piers: 'cap',
      rear: [5.48, 6.9, 'gable'],
      homes: [
        [
          'w436557277',
          'R',
          {
            paint: '#344a4f',
            walls: {
              left: {
                lower: [
                  [0.34, 1.25, 1],
                  [0.73, 1.25, 1],
                ],
                upper: [
                  [0.34, 1.25, 1],
                  [0.73, 1.25, 1],
                ],
              },
            },
          },
        ],
        ['w166369153', 'L', { paint: '#743834', garden: 'wall', loft: ['light'] }],
      ],
    },
  ],
  blocks: [
    // Long cross-wing and broad, two-storey front over several households.
    [
      'w166369106',
      'courtFlats',
      {
        front: 8,
        floors: 2,
        eaves: 6.1,
        ridge: 9.4,
        roof: 'hip',
        wall: buff,
        lintel: red,
        bands: [
          [3.04, 0.16, red],
          [3.72, 0.13, red],
        ],
        cover: 'slate:#5e6165',
        walls: { 8: ['WwwnwwW', 'WwwDwwW'], 0: ['wwww', 'wwdw'], 4: ['ww', 'wF'] },
        widths: { 8: [1.38, 1, 1, 1.15, 1, 1, 1.38] },
        usual: ['w'],
        head: 2.52,
        glazing: 'bars',
        canopy: 'hood',
        door: '#354641',
        gablets: [
          [8, 0.1, 4.05, 2.05],
          [8, 0.9, 4.05, 2.05],
        ],
        stacks: [
          [5, 5.8, 4],
          [16, 5.8, 4],
        ],
        stackWall: buff,
      },
    ],
    // An outrigger touching 191. Its own entrance is off the yard.
    [
      'w235812193',
      'courtFlats',
      {
        front: 2,
        floors: 2,
        eaves: 5.25,
        ridge: 6.9,
        wall: buff,
        lintel: red,
        cover: 'slate:#676970',
        bands: [],
        walls: { 2: ['ww', 'wd'], 3: ['wnw', 'wsw'], 4: ['.'] },
        usual: ['s'],
        paths: false,
        door: '#3c5558',
      },
    ],
  ],
} satisfies StreetStudy
