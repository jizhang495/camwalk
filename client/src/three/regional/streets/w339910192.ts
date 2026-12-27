import type { StreetStudy } from '../streetStudies'

// Madingley Rise, on the inside of the drive west of the laboratory.
// South and west, Mark Hurn, 28 March 2007:
// https://www.geograph.org.uk/photo/380242 https://www.geograph.org.uk/photo/380247
// The Stables and the new building behind the house:
// https://ai4er-cdt.esc.cam.ac.uk/about/find-us
// https://www.accessable.co.uk/university-of-cambridge/madingley-rise/access-guides/madingley-rise-house
// Original ring order from CamWalk b4224293. Heights follow the 2022 EA
// composite except the long shed w137226502. The fitted ranges do not
// establish individual ridges. Bays, stacks and materials are approximations.
// Keep w137226485 to the south door and w1268781418 inside the curved court.
export default {
  blocks: [
    [
      'w119245414',
      'store',
      {
        front: 1,
        floors: 2,
        eaves: 6.5,
        ridge: 8.6,
        roof: 'gable',
        wall: 'brick:#b47457',
        cover: 'plain:#804f3d',
        overhang: 0.28,
        trim: '#e4daca',
        bars: [
          { edge: 15, deep: 21.9, more: [0.35, 0.36], ridges: 'across' },
          { edge: 3, deep: 21.1, more: [0.36, 0.6], ridges: 'across', ridge: 8.52 },
          { edge: 7, deep: 9.56, more: [1.4, 0.88], ridge: 8.31 },
          { edge: 1, deep: 14.1, more: [0.44, 0.31], ridge: 8.28, roof: 'hip' },
        ],
        stacks: [
          [-4.9, 8.3, 3],
          [10.35, 4.72, 3],
          [0.92, 14.1, 3],
        ],
        sizes: { w: [1.35, 1.79, 2], n: [0.87, 1.7, 2] },
        usual: ['w'],
        door: '#70432e',
        walls: {
          1: ['wnw', 'wDw'],
          15: ['.s.', 'www', 'www'],
          3: ['.s.', 'nwn', 'www'],
          4: ['wws', 'www'],
          7: ['.'],
          14: ['www', 'wnw'],
        },
        glazing: 'bars',
        lintel: 'brick:#944731',
        sill: '#e6d7bd',
        canopy: 'hood',
        bands: [
          [3.19, 0.13, 'brick:#853e31'],
          [5.96, 0.09, 'gault:#dabf95'],
        ],
      },
    ],
    // The concave wall faces the stable yard. The attached link shares
    // its long south side with the house, with the higher range behind.
    [
      'w23438948',
      'store',
      {
        front: 7,
        floors: 2,
        eaves: 6.9,
        ridge: 10,
        roof: 'flat',
        cover: 'felt',
        wall: 'brick:#ae694c',
        bars: [
          { edge: 1, deep: 4.56, more: [4.7, 0.5] },
          { edge: 13, deep: 13.5, more: [0.5, 0.65], eaves: 8.34 },
          { edge: 17, deep: 13.8, more: [15.6, 10.8], roof: 'mono', eaves: 6.9, ridge: 10 },
          { edge: 19, deep: 11.4, more: [0.5, 0.5], eaves: 7.4 },
          { at: [14, 19, -6.55, -3.5], eaves: 8.34 },
        ],
        frame: '#41464a',
        glazing: 'top',
        canopy: 'slab',
        usual: ['W'],
        piers: 0.11,
        walls: {
          1: ['.'],
          4: ['WWWWW'],
          5: ['g'],
          6: ['X'],
          7: ['X', 'D'],
          8: ['X'],
          9: ['g'],
          11: ['.'],
          13: ['W.WW', 's.LL'],
        },
        bands: [[3.42, 0.19, 'zinc:#767f7d']],
        parapet: 0.19,
      },
    ],
    // The Stables. Two dormers overlooking the courtyard and a central
    // chimney in the newer of the two photographs (Spring 2024, p. 3).
    // https://www.esc.cam.ac.uk/files/geocam_spring_2024_issue_21_single_web.pdf#page=3
    // Estimate their sizes, the matching pair on the rear slope and the pots.
    [
      'w137226459',
      'store',
      {
        front: 3,
        eaves: 4.7,
        ridge: 7.3,
        roof: 'gable',
        wall: 'brick:#b16d51',
        cover: 'plain:#855444',
        dormers: [7.5, 1.3, 1.1],
        stacks: [[7.9, 4.65, 2]],
        walls: { 3: ['WwDwW'], 0: ['.s.', 'ww.'], 1: ['w..sw'], 2: ['.'] },
        trim: '#e2d7c4',
        door: '#435649',
        glazing: 'bars',
        lintel: 'brick:#8b4534',
        overhang: 0.25,
        sizes: { w: [1.2, 1.7, 2], W: [2.36, 2.09, 3] },
      },
    ],
    [
      'w137226502',
      'store',
      {
        front: 1,
        eaves: 2.79,
        ridge: 3.61,
        roof: 'gable',
        cover: 'slate:#626461',
        wall: 'brick:#ac7358',
        walls: { 1: ['GGLGG'], 3: ['.s.s.'], 0: ['s'] },
        garageDoor: '#64685e',
        piers: 0.11,
      },
    ],
  ],
} satisfies StreetStudy
