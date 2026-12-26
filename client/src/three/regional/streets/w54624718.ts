import type { StreetStudy } from '../streetStudies'

// South side of Norfolk Street. The case officer's 2016/17 description
// of the corner at Blossom gives a shop and dormer among houses.
// https://democracy.cambridge.gov.uk/documents/s37614/161916FUL%20-%20Report.pdf
// Widths and eaves follow the EA survey and the outline. Estimates for
// the shop extent, attic lights, sash divisions and narrower end pair.
// No assumption about the present occupiers of the commercial units.
export default {
  homes: [
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 6.2,
      ridge: 8.5,
      wall: 'gault:#b9a27b',
      doorStyle: 'long',
      heads: [2.62, 5.34],
      tall: [1.66, 1.64],
      panes: [2, 1],
      outrigger: false,
      homes: [
        [
          'w134381467',
          'RLRLRLRL',
          {
            each: {
              0: { paint: '#204246', scraper: true },
              1: { paint: '#633633', panes: [1, 1] },
              2: { paint: '#33475d' },
              3: { paint: '#3a3831', wall: 'gault:#c6af83' },
              4: { paint: '#585945' },
              5: { paint: '#435253', loft: ['light'] },
              6: { paint: '#25313a', loft: ['dormer'], coat: 'painted:#ece6db' },
              7: {
                paint: '#383634',
                lower: [],
                shop: { paint: '#415b58', door: 'left', stall: 0.47, high: 3.15 },
              },
            },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 1,
      road: 'w54624704',
      depth: 9.65,
      eaves: 5.78,
      ridge: 7.77,
      outrigger: false,
      wall: 'gault:#b7a17b',
      doorStyle: 'fan',
      motif: true,
      homes: [
        ['w134381432', 'R', { paint: '#3b494b' }],
        ['w134381426', 'L', { paint: '#644342', panes: [2, 1], wall: 'gault:#bda784' }],
        ['w134381469', 'R', { paint: '#2d4e5b', coat: 'painted:#dcd9cd' }],
        ['w134381466', 'L', { paint: '#404432', scraper: true }],
      ],
    },
    {
      type: 'shopRow',
      edge: 1,
      wall: 'gault:#bca883',
      eaves: 5.45,
      ridge: 6.95,
      outrigger: false,
      doorStyle: 'none',
      homes: [
        [
          'w134383283',
          'RLL',
          {
            each: {
              0: { shop: { paint: '#293a45', door: 'right', stall: 0.52 } },
              1: { shop: { paint: '#395046', door: 'left', stall: 0.4, awning: '#976a52' } },
              2: { shop: { paint: '#5b4141', door: 'middle', stall: 0.4 } },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w134381424',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.45,
        ridge: 7.7,
        roof: 'gable',
        ridges: 'along',
        overhang: 0.15,
        wall: 'gault:#b29d78',
        lintel: 'render:#ddd6c8',
        cover: 'slate:#676669',
        gutter: '#323434',
        glazing: 'bars',
        walls: { 3: ['nwwn', 'dwwd'], 4: ['.w.w', '.w.n'] },
        door: '#464941',
        pitch: 2.9,
        usual: ['w'],
      },
    ],
    // The changes in bearing at 2 and 3 make two distinct runs of windows.
    [
      'w134383284',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.9,
        ridge: 7.6,
        roof: 'gable',
        overhang: 0.14,
        wall: 'gault:#bbad8e',
        cover: 'slate:#606268',
        gutter: '#3a3837',
        lintel: 'render:#e3ded1',
        glazing: 'bars',
        bars: [
          { edge: 2, deep: 9.13, more: [1.12, 1.86] },
          { edge: 3, deep: 9.18, more: [2.85, 0.08] },
        ],
        walls: { 2: ['wnnw', 'wddw'], 3: ['wnnwwnnw', 'wddwwddw'] },
        pitch: 2.65,
        usual: ['wn'],
        door: '#264955',
        sizes: { w: [1.27, 1.56, 2] },
        stacks: [
          [4.7, 4.5, 4],
          [14.9, 4.5, 4],
        ],
      },
    ],
    // 2 Norfolk Street. The shorter public range faces the street. The
    // lower roof over the long tail steps back towards Staffordshire.
    // See the site record for w134385094 and the additional sign work.
    [
      'w134385094',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.9,
        ridge: 7.5,
        ground: 3.23,
        overhang: 0.14,
        wall: 'gault:#b9a273',
        base: 'painted:#25385d',
        cover: 'slate:#51555a',
        frame: '#dcdace',
        trim: '#303657',
        gutter: '#24293b',
        bars: [
          { edge: 0, deep: 10.1, more: [0.08, 0.35], ridges: 'along' },
          { edge: 1, deep: 12.64, more: [0, 0.4], ridges: 'along', eaves: 5.9, ridge: 6.7 },
        ],
        walls: {
          0: ['ww.ww', 'WWDWW'],
          1: ['.s..w.n.', '..s..d.W'],
          2: ['.s.', 'n.L'],
          3: ['..', '.L'],
          4: ['.w..wn', '..W.WW'],
        },
        widths: { 0: [1, 1, 0.68, 1, 1] },
        canopy: 'none',
        door: '#263261',
        sizes: { w: [1.12, 1.37, 2], W: [2.12, 1.76, 3] },
        head: 2.36,
      },
    ],
  ],
} satisfies StreetStudy
