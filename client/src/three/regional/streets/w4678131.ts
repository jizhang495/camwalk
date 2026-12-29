import type { StreetStudy } from '../streetStudies'

// The northern courts of the Staffordshire estate. Four mapped levels
// with a shallow pitch at both Wheaton House and Shenstone House (EA
// lower percentiles 9.7–10.2, maximum 11.4). The steps in the latter are
// 4.4 m rear bays. Wheaton and the rear patterns are estimated from the
// estate context, including Hilderstone in the 2023 Grafton report §7.18.
//
// Shenstone, seen across East Road. Sebastian Ballard, 23 December 2008,
// https://www.geograph.org.uk/photo/1162664 and Mr Ignavy, 27 October 2025,
// https://www.geograph.org.uk/photo/8220140. Six pairs of maisonettes
// and the first light of the seventh fit edge 19. The final projecting
// window turns the slight bend onto edge 0 at the Fazeley end.
const tall = 'F.F'.repeat(6) + 'F'
const middle = '.w.'.repeat(6) + '.'
export default {
  blocks: [
    [
      'w886348849',
      'councilFlats',
      {
        front: 19,
        floors: 4,
        // The lower EA percentile is on the slope. The eave in both
        // views agrees with Fazeley's 4.28 m front run and 1.8 m rise.
        eaves: 9.62,
        storey: 2.47,
        ridge: 11.31,
        ridgeAt: 4.28,
        overhang: 0.22,
        wall: 'gault:#a98f5b',
        base: 'gault:#998254',
        trim: '#e8e1d4',
        gutter: '#373a3b',
        door: '#394452',
        cover: 'slate:#54565b',
        // The short pots and oversailing courses use the estate profile
        // in places/eastRoadSnug.ts.
        bars: [{ edge: 19, more: [0.18, 12.38], deep: 9.53 }],
        walls: {
          0: ['.FWnW', 'w.WnW', '.FWnW', 'w.WnW'],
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
          19: [tall, middle, tall, middle],
        },
        widths: {
          0: [1.64, 1.36, 3.1, 3.1, 3.06],
          19: [...Array.from({ length: 6 }, () => [1.36, 1.9, 1.36]).flat(), 1.66],
        },
        usual: ['Wn'],
        pitch: 3.2,
        sizes: { W: [2.76, 1.28, 4], n: [0.86, 1.15, 1], F: [0.95, 2.12, 1] },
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
