import type { StreetStudy } from '../streetStudies'

// Stanley Road and the gravel access parallel to Newmarket Road.
// Late C19 road layout: Cambridge City Council, Cambridge Suburbs and
// Approaches, Newmarket Road (2011), pp 23-24.
// https://www.greatercambridgeplanning.org/media/zexlm0tk/suburbs-and-approaches-newmarket-road.pdf
// Dec 2026 mapped footprints and uses, EA 2022 heights except the
// corner return (interpolated). Splits, colours, openings and gardens
// estimated. For the paired workshops see places/stanleyWorks.ts.
export default {
  // The workshop-side pavement is tarred across the drive, visible
  // looking north from the opposite verge. https://www.geograph.org.uk/photo/7607482
  walks: [[2, 1, 'asphalt:#988f86']],
  homes: [
    {
      type: 'bandedRow',
      edge: 0,
      road: 'w4322882',
      garden: 'open',
      plot: 2.6,
      eaves: 5.7,
      ridge: 6.9,
      homes: [
        [
          'w137332132',
          'RLRLRLR',
          {
            each: {
              0: { coat: 'painted:#ded5c0', paint: '#365459' },
              2: { paint: '#803939', garden: 'paved' },
              3: { panes: [2, 1] },
              5: { coat: 'painted:#eae6dc' },
              6: { paint: '#353f50' },
            },
          },
        ],
      ],
    },
    // More distant parallel row. No mapped boundary through the gap.
    {
      type: 'redArchRow',
      edge: 0,
      plot: 3.2,
      road: 'w4322882',
      garden: 'open',
      eaves: 5.8,
      ridge: 7.7,
      homes: [
        [
          'w137332146',
          'RLRL',
          {
            wall: 'gault:#b5a07b',
            each: { 1: { paint: '#2e5360' }, 2: { paint: '#654a42', coat: 'render:#dad2b7' } },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 1,
      garden: 'none',
      eaves: 5.7,
      ridge: 7.5,
      homes: [
        [
          'w137332141',
          'LRL',
          {
            each: {
              0: { paint: '#536964' },
              1: { coat: 'painted:#ede2c7', paint: '#36455c' },
              2: { paint: '#6f2f2b' },
            },
          },
        ],
      ],
    },
    {
      type: 'redArchRow',
      edge: 3,
      plot: 1.2,
      eaves: 6.1,
      ridge: 7.6,
      homes: [
        [
          'w137340966',
          'RLRLRL',
          {
            each: {
              1: { coat: 'painted:#dbdfd4' },
              2: { paint: '#7a3633' },
              3: { paint: '#435c51', panes: [2, 1] },
              5: { coat: 'render:#e6e1cc', paint: '#353f4b' },
            },
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 5,
      garden: 'none',
      eaves: 5.9,
      ridge: 7.5,
      outrigger: false,
      homes: [['w137340964', 'R', { paint: '#486053', wall: 'gault:#b69e7d' }]],
    },
  ],
  blocks: [
    // Meeting hall. A pitched roof well below its neighbours, high
    // lights on the sides and a glazed lobby set into the long wall.
    [
      'w137332145',
      'store',
      {
        front: 1,
        eaves: 3,
        ridge: 4.3,
        roof: 'hip',
        overhang: 0.44,
        wall: 'brick:#a16d50',
        cover: 'concrete:#5b5453',
        frame: '#e3e1d4',
        door: '#354a54',
        bands: [[2.64, 0.14, 'brick:#724433']],
        walls: { 1: ['.sssXDXsss.'], 2: ['s.s..d.'], 3: ['..ss...ss.'], 0: ['.s.s.Ld'] },
        canopy: 'slab',
        paths: undefined,
      },
    ],
  ],
} satisfies StreetStudy
