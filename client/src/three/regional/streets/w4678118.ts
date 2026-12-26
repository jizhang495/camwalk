import type { StreetStudy } from '../streetStudies'

// Norfolk Terrace. Compare the narrow unbroken terrace east of the
// carriageway with the shorter and deeper blocks opposite. The character
// of the historic row follows the 2024 Grafton heritage assessment.
// https://greatercambridgeplanning.org/media/seqfhqfu/cd240a-heritage-assessment-part-1.pdf#page=33
// The ten 4.55 m bays on the eastern side are inferred from frontage
// width. The two courts to the west do not continue this module.
export default {
  homes: [
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 5.75,
      ridge: 7.6,
      wall: 'gault:#b7a27b',
      doorStyle: 'long',
      outrigger: false,
      lintel: 'render:#e3ded3',
      scraper: true,
      pots: 6,
      stackHigh: 1.18,
      homes: [
        [
          'w134391517',
          'RLRLRLRLRL',
          {
            each: {
              0: { paint: '#242d35', wall: 'gault:#b39e78' },
              1: { paint: '#325146', panes: [2, 1] },
              2: { paint: '#7b3834' },
              3: { paint: '#324c58', coat: 'painted:#e9e5db' },
              4: { paint: '#3b4145' },
              5: { paint: '#54756d', loft: ['light'] },
              6: { paint: '#7a332e', wall: 'gault:#c0ab84' },
              7: { paint: '#314757', panes: [1, 1] },
              8: { paint: '#597172' },
              9: { paint: '#242b32' },
            },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 6.35,
      ridge: 8.3,
      heads: [2.63, 5.45],
      tall: [1.75, 1.65],
      wall: 'gault:#bfa97b',
      outrigger: false,
      doorStyle: 'fan',
      homes: [
        [
          'w134391521',
          'RLRLR',
          {
            each: {
              0: { paint: '#643b32' },
              1: { paint: '#304857' },
              2: { paint: '#536659' },
              3: { paint: '#1d3435', panes: [1, 1] },
              4: { paint: '#723a3c' },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w134391525',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 6.3,
        ridge: 8.1,
        overhang: 0.17,
        wall: 'gault:#c1ac81',
        cover: 'slate:#646266',
        gutter: '#3b4044',
        door: '#304657',
        canopy: 'hood',
        walls: { 0: ['wnWwnWwnW', 'wdWwdWwdW'], 2: ['WnwWnwWnw', 'WnwWnwWnw'] },
        usual: ['n'],
        pitch: 3.8,
      },
    ],
    // Hall on the bend. Low sill-less side lights estimated. The long
    // north-south ridge and height come from the mapped rectangular hall.
    [
      'w134381454',
      'councilFlats',
      {
        front: 1,
        floors: 1,
        eaves: 4.3,
        ridge: 7.7,
        roof: 'gable',
        ridges: 'across',
        overhang: 0.19,
        wall: 'gault:#b39a74',
        cover: 'slate:#595d63',
        lintel: 'brick:#905747',
        gutter: '#373836',
        glazing: 'bars',
        door: '#632f2e',
        walls: { 1: ['.s.', 'wDw'], 0: ['.wwwwww.'], 2: ['.wwwwww.'], 3: ['.n.', 'nwn'] },
        sizes: { w: [1.3, 1.98, 2] },
        head: 3.08,
        canopy: 'none',
      },
    ],
  ],
} satisfies StreetStudy
