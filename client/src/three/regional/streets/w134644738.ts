import type { StreetStudy } from '../streetStudies'

// Three low ranges opposite Hilderstone House. The survey has matching
// eaves and peak at each. The narrow ends stand directly against the
// east-west paths, so keep them clear of doors and overhangs. Estimated
// modules to the west (Staffordshire Street), broader lights looking east.
// The middle outline is mapped as flats and has shared entrances. Its
// neighbours are mapped as terraces. Photographic coverage is incomplete.
export default {
  blocks: [
    [
      'w3987096',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.19,
        ridge: 5.19,
        roof: 'flat',
        parapet: 0.17,
        overhang: 0.05,
        wall: 'gault:#ad9676',
        base: 'brick:#947058',
        trim: '#525052',
        door: '#3b5156',
        walls: {
          3: ['nWWnnWWnnWWnnWWn', 'dWWddWWddWWddWWd'],
          1: ['WwwWWwwWWwwWWwwW'],
          0: ['.s.', '...'],
          2: ['.n.', '...'],
        },
        sizes: { W: [1.91, 1.32, 3] },
        head: 2.11,
      },
    ],
    [
      'w3987099',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.17,
        ridge: 5.17,
        roof: 'flat',
        parapet: 0.21,
        overhang: 0.05,
        wall: 'gault:#ad9676',
        base: 'brick:#947058',
        trim: '#525052',
        door: '#445061',
        walls: {
          3: ['WwgnWwnWwgWwnWngwW', 'WwDnWwnWwDWwnWnDwW'],
          1: ['WwnWwWWwnWwWWwnWwW'],
          0: ['.s.', '...'],
          2: ['.n.', '...'],
        },
        sizes: { W: [2.19, 1.32, 3] },
        head: 2.11,
        canopy: 'slab',
      },
    ],
    [
      'w3987102',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.19,
        ridge: 5.19,
        roof: 'flat',
        parapet: 0.17,
        overhang: 0.05,
        wall: 'gault:#ad9676',
        base: 'brick:#947058',
        trim: '#525052',
        door: '#3e5348',
        walls: {
          3: ['WnnWWnnWWnnWWn', 'WddWWddWWddWWd'],
          1: ['wWWwwWWwwWWwwW'],
          0: ['.s.', '...'],
          2: ['.n.', '...'],
        },
        sizes: { W: [1.95, 1.32, 3] },
        head: 2.11,
      },
    ],
  ],
} satisfies StreetStudy
