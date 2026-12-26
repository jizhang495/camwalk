import type { StreetStudy } from '../streetStudies'

// Bowling green side of the Fen Causeway paths. The pavilion and its
// smaller neighbour are positioned from OSM and face the green, away
// from the footpath. EA 2022 for w210219935. The other height, cladding,
// verandah colours and glazed door positions are estimates.
export default {
  blocks: [
    [
      'w210219935',
      'store',
      {
        front: 2,
        eaves: 3.1,
        ridge: 3.1,
        wall: 'board:#e3ded0',
        base: 'board:#e3ded0',
        cover: 'felt:#797972',
        frame: '#415b49',
        door: '#355047',
        trim: '#355047',
        walls: { 2: ['XDX'], 3: ['WwW'], 4: ['swLd'], 5: ['ww'] },
        bands: [[2.78, 0.2, 'board:#486952']],
        canopy: 'slab',
        overhang: 0.39,
      },
    ],
    [
      'w210219928',
      'store',
      {
        front: 0,
        eaves: 2.49,
        ridge: 3.26,
        roof: 'gable',
        wall: 'plank:#87735c',
        cover: 'felt',
        trim: '#616253',
        door: '#355047',
        street: ['LdL'],
        usual: ['s'],
        pitch: 2.8,
      },
    ],
  ],
} satisfies StreetStudy
