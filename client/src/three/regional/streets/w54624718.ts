import type { StreetStudy } from '../streetStudies'

// The eight houses at the Blossom Street corner, including Norfolk House,
// share the stepped roof and rear passage in the model for w134381467.
// The adjacent four houses and the extent of the three shop fronts are
// estimates from the survey and footprint. Occupiers may have changed.
export default {
  homes: [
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
