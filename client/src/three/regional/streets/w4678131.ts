import type { StreetStudy } from '../streetStudies'

// The northern courts of the Staffordshire estate. Four mapped levels
// with a shallow pitch at both Wheaton House and Shenstone House (EA
// eaves 9.7–10.2, maximum 11.4). The steps in the latter are individual
// 4.4 m projecting bays with narrower paired lights between them.
// Window pattern and colours estimated from the estate context, including
// the Hilderstone photograph in the 2023 Grafton daylight report §7.18.
export default {
  blocks: [
    [
      'w886348849',
      'councilFlats',
      {
        front: 19,
        floors: 4,
        eaves: 10.22,
        ridge: 11.31,
        overhang: 0.14,
        wall: 'brick:#97725a',
        base: 'brick:#835f4b',
        trim: '#e8e1d4',
        gutter: '#373a3b',
        door: '#394452',
        cover: 'concrete:#58514c',
        bars: [{ edge: 19, more: [0.18, 12.38], deep: 9.53 }],
        walls: {
          1: ['n.n'],
          2: ['w'],
          4: ['W'],
          6: ['nw', 'nd'],
          8: ['W'],
          10: ['wn'],
          12: ['W'],
          14: ['nw', 'nd'],
          16: ['Wn'],
          17: ['.'],
          19: ['WwWwnWWwnWW'],
        },
        usual: ['Wn'],
        pitch: 3.2,
        sizes: { W: [2.76, 1.28, 4], n: [0.86, 1.15, 1] },
      },
    ],
    [
      'w886348850',
      'councilFlats',
      {
        front: 1,
        floors: 4,
        eaves: 10.04,
        ridge: 11.37,
        overhang: 0.2,
        wall: 'brick:#96705a',
        base: 'brick:#835f4b',
        gutter: '#383939',
        door: '#394452',
        cover: 'concrete:#58514c',
        walls: { 1: ['WwnWgWnwWgWnwW', 'WwnWDWnwWDWnwW'], 2: ['.n.n'], 3: ['WnwWWnwWWnwWWnwW'], 4: ['.s.'] },
        sizes: { W: [2.23, 1.23, 3] },
        canopy: 'slab',
      },
    ],
  ],
} satisfies StreetStudy
