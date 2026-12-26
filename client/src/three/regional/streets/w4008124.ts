import type { StreetStudy } from '../streetStudies'

// Logan's Way, east side. OSM 16 December 2026 and EA 2022 regional
// height ranges. Roof of the scout hall is fitted along the long axis.
// Match the other end of this stretch of semis in w42287830. The north
// detached house is tagged one storey despite a high survey return.
// Entrances, upper finishes, rear additions and the breaks in the three
// ranges of Willowbank are estimates. No cut through the grounds.
export default {
  homes: [
    {
      type: 'lowSemi',
      edge: 7,
      depth: 6.72,
      eaves: 5.8,
      ridge: 7.3,
      wall: 'brick:#aa755c',
      rear: [5.28, 6.82, 'gable'],
      side: [5.28, 6.82, 'gable'],
      garden: 'beds',
      drive: 'none',
      paving: 'flags',
      homes: [['w131417828', 'LR', { each: { 0: { paint: '#44473a' }, 1: { paint: '#365767' } } }]],
    },
  ],
  blocks: [
    // A long brick hall with small high side windows and its SE gable
    // facing St Andrew's House. Keep the vehicle turn open on the east.
    [
      'w170220752',
      'store',
      {
        front: 0,
        roof: 'gable',
        eaves: 2.9,
        ridge: 4.5,
        cover: 'concrete:#5f554f',
        wall: 'brick:#ab7759',
        trim: '#486059',
        door: '#345446',
        frame: '#d7d9d1',
        glazing: 'top',
        canopy: 'hood',
        walls: { 0: ['wDw'], 1: ['ss.ss.ss.L'], 2: ['.L.'], 3: ['.ss.ss.ss.'] },
        head: 2.34,
        sizes: { s: [1.69, 0.82, 2], w: [1.32, 1.29, 2] },
      },
    ],
    [
      'w131415824',
      'store',
      {
        front: 2,
        roof: 'hip',
        eaves: 4.53,
        ridge: 7.2,
        wall: 'gault:#bb9d70',
        cover: 'concrete:#60514b',
        door: '#354c5b',
        frame: '#e6e3d9',
        dormers: [4.25, 1.19, 1.05],
        canopy: 'hood',
        walls: { 0: ['WwF'], 1: ['sww'], 2: ['WdW'], 3: ['.ws.'] },
        head: 2.65,
        sizes: { W: [2.1, 1.56, 3], F: [2.17, 2.24, 3] },
        stacks: [[4.3, 7.51, 2]],
      },
    ],
    [
      'w131417841',
      'gardenCourt',
      {
        front: 1,
        eaves: 7.5,
        ridge: 11.6,
        roof: 'hip',
        floors: 2,
        wall: 'gault:#c7af81',
        cover: 'concrete:#654e41',
        door: '#354d4d',
        trim: '#edece4',
        pitch: 3.47,
        usual: ['Ww'],
        glazing: 'top',
        bars: [
          { at: [-0.1, 25.18, -0.1, 16.96], crown: 5 },
          { at: [24.77, 32.75, -11.1, 25.92], eaves: 7.47, ridge: 10.3 },
          { at: [-0.1, 9.92, 14.67, 39.19], eaves: 7.5, ridge: 10.76 },
          { at: [-19.55, 0.31, 16.54, 33.09], crown: 4.97 },
        ],
        walls: {
          0: ['wWwWw'],
          1: ['WwwgwWw', 'WwwDwWw'],
          2: ['wnw'],
          3: ['Ww'],
          4: ['WwWwWwwWwWw', 'WwWwWwwWwWw'],
          6: ['wnw'],
          7: ['WwWw'],
          8: ['wwWwWww'],
          11: ['WwWwWw'],
          12: ['wnWnw'],
          13: ['wWwgwW', 'wWwDwW'],
        },
        sizes: { W: [2.03, 1.63, 3], w: [1.26, 1.54, 2] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
