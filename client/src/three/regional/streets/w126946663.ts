import type { StreetStudy } from '../streetStudies'

// The original Westbrook offices before redevelopment. Three
// office floors over a dark parking level in two bent ranges. Keep the
// courtyard mouths open. Match the hips to the four angled outer walls
// of the north range and the two of the south range. Add screening at
// parking level around the open ends of the courts. Public
// through routes below the slab are unconfirmed.
// 17 Nov 2012 https://www.geograph.org.uk/photo/3229286
// 25 Jan 2024 https://democracy.cambridge.gov.uk/mgAi.aspx?ID=32556
// 24 Jul 2024 https://democracy.cambridge.gov.uk/documents/b18220/Committee%2BPlans%2BPack%2B24th-Jul-2024%2B10.00%2BPlanning.pdf?T=9#page=8
// OSM returns, EA 1 m roof ranges at 774e0cc2a (26 Dec 2026).
// Bay counts, columns, door sides and positions of louvres inferred.
const brick = 'brick:#a0604c'
const panel = 'zinc:#494844'
const coping = 'render:#c4b9a6'
const shade = 'brick:#5b4740'
const tile = 'concrete:#664d43'
export default {
  blocks: [
    [
      'w26987570',
      'store',
      {
        front: 10,
        floors: 4,
        ground: 2.91,
        eaves: 14.5,
        ridge: 17,
        roof: 'hip',
        cover: tile,
        wall: brick,
        base: shade,
        panel,
        trim: '#684737',
        frame: '#493f39',
        sill: '#beab99',
        slab: '#c5bcae',
        piers: 0.14,
        canopy: 'slab',
        door: '#463b35',
        bands: [
          [2.91, 0.27, coping],
          [6.72, 0.19, coping],
          [10.52, 0.19, coping],
          [14.14, 0.14, coping],
        ],
        bars: [
          { edge: 8, deep: 17.42, more: [4.65, 3.1] },
          { edge: 9, deep: 17.44, more: [3.27, 3.25] },
          { edge: 10, deep: 17.46, more: [3.4, 3.48] },
          { edge: 11, deep: 17.34, more: [3.48, 4.53] },
        ],
        sizes: { W: [3.13, 1.81, 3], w: [2.15, 1.81, 2], n: [1.07, 1.81, 1] },
        head: 2.83,
        walls: {
          10: ['WWWWwWWwWWWW', 'L..LwLLwL..L'],
          9: ['WWWwWWwWWW', 'L.LwLLwL.L'],
          8: ['WWwWWwWW', 'LLw..wLL'],
          11: ['WWwWWwWW', 'LLw..wLL'],
          0: ['WgW', 'nDn'],
          1: ['www', 'nLn'],
          2: ['WWwWW', 'L.w.L'],
          3: ['WWgWgWW', 'wLDwDLw'],
          4: ['WWwW', 'nLwL'],
          5: ['WWwWW', 'L.w.L'],
          6: ['www', 'nLn'],
          7: ['WgW', 'nDn'],
        },
      },
    ],
    [
      'w26987571',
      'store',
      {
        front: 0,
        floors: 4,
        ground: 2.7,
        eaves: 13.5,
        ridge: 16.2,
        roof: 'hip',
        cover: tile,
        wall: brick,
        base: shade,
        panel,
        trim: '#684737',
        frame: '#493f39',
        sill: '#beab99',
        slab: '#c5bcae',
        piers: 0.14,
        canopy: 'slab',
        door: '#463b35',
        bands: [
          [2.7, 0.27, coping],
          [6.27, 0.19, coping],
          [9.84, 0.19, coping],
          [13.14, 0.14, coping],
        ],
        bars: [
          { edge: 0, deep: 17.15, more: [4.78, 3.55] },
          { edge: 1, deep: 17.34, more: [3.45, 5.1] },
        ],
        sizes: { W: [3.07, 1.78, 3], w: [2.11, 1.78, 2], n: [1.06, 1.78, 1] },
        head: 2.69,
        walls: {
          0: ['WWWWwWWwWWwWWWW', 'L..LwLLwLLwL..L'],
          1: ['WWWwWWwWWW', 'L.LwLLwL.L'],
          2: ['WgW', 'nDn'],
          3: ['www', 'nLn'],
          4: ['WWwWgWW', 'L.wLDnL'],
          5: ['WWgWWwWWgWW', 'LnDL.w.LDnL'],
          6: ['www', 'nLn'],
          7: ['WgW', 'nDn'],
        },
      },
    ],
  ],
} satisfies StreetStudy
