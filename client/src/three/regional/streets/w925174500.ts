import type { StreetStudy } from '../streetStudies'

// Arlington Manor, on the north-west side of Wellbrook Way.
// https://www.hallmarkcarehomes.co.uk/care-homes/cambridgeshire/arlington-manor/
// Three floors from OSM, 9 m eaves and 10.9 m ridge from the EA 1 m
// composite. The middle bar links two garden fronts. Brick, projecting
// gables, foyer position and individual paired lights are estimates.
export default {
  blocks: [
    [
      'w675122690',
      'gardenCourt',
      {
        front: 3,
        floors: 3,
        eaves: 9,
        ridge: 10.9,
        crown: 5,
        wall: 'gault:#b49a75',
        base: 'brick:#aa7757',
        cover: 'concrete:#595047',
        frame: '#efe9dd',
        lintel: 'brick:#ab7450',
        sill: '#e4d6c0',
        pitch: 3.09,
        usual: ['w'],
        canopy: 'gable',
        door: '#465450',
        walls: {
          3: ['wwwWgWwww', 'wwwWDWwww'],
          5: ['wwwwww'],
          12: ['wwwww'],
          13: ['wwwww'],
          16: ['W'],
          19: ['wwwww'],
          20: ['wwww'],
          21: ['wnww'],
          24: ['wwww'],
          26: ['wgW', 'wDW'],
          28: ['wwwwww'],
          29: ['wnwn'],
          30: ['wwww'],
          31: ['wnwww'],
          35: ['wwwwww'],
          36: ['wwwgwww', 'wwwDwww'],
        },
        bars: [
          { at: [-6.54, 25.32, -0.16, 15.07] },
          { at: [21, 45.23, 1, 16.27] },
          { at: [14.89, 31.26, 6.97, 62.5], ridges: 'across' },
          { at: [13.6, 34.57, 31.14, 39.1], ridge: 10.57 },
          { at: [4.5, 28.2, 55.19, 69.55] },
          { at: [21, 44.64, 53.83, 68.99] },
          { at: [22.35, 29.92, 65.18, 71.13], ridge: 10.25 },
        ],
        gablets: [
          [3, 0.5, 6.64, 2.28],
          [5, 0.72, 5.66, 2.1],
          [28, 0.26, 5.94, 2.18],
          [36, 0.51, 6.9, 2.31],
        ],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
