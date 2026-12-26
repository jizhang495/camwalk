import type { StreetStudy } from '../streetStudies'

// The west elevation of Peile faces the Grange Road cycleway. The college
// dates it to 1910. Curved gables, white casements and rubbed brick follow
// https://newn.cam.ac.uk/about/architecture/the-champneys-buildings
// The side ranges turn at the mapped salients. EA 1 m composite for height,
// window spacing, stacks and treatment of the low link estimated. Custom
// pediments and dormers are drawn separately in blocks/w160958903.
export default {
  blocks: [
    [
      'w160958903',
      'gardenCourt',
      {
        front: 29,
        floors: 3,
        eaves: 10.6,
        ridge: 13.7,
        roof: 'gable',
        cover: 'plain:#724638',
        bars: [
          { at: [-11.2, 38, 0, 15.95], roof: 'mansard', ridges: 'along' },
          { at: [-22.75, -8.4, -7.5, 15.95], roof: 'zigzag', gables: 2 },
          { at: [34.15, 49.3, -8, 15.9], ridges: 'across' },
          { at: [-25.9, -18, -2, 15.9], roof: 'hip' },
        ],
        wall: 'brick:#a5553e',
        glazing: 'bars',
        frame: '#f4ead9',
        lintel: 'brick:#bd6344',
        sill: '#dec6a2',
        canopy: 'hood',
        door: '#374843',
        pitch: 3.4,
        usual: ['w'],
        sizes: { w: [1.48, 1.88, 2], n: [0.88, 1.72, 1], W: [2.42, 1.88, 4] },
        head: 2.73,
        walls: {
          0: ['www'],
          1: ['ww'],
          4: ['wwww'],
          12: ['wwww', 'wwDw'],
          14: ['wwwwww'],
          15: ['nwwn'],
          19: ['www', 'wDw'],
          25: ['ww'],
          29: ['wwwWwww', 'wwwDwww'],
          31: ['n'],
          33: ['ww'],
          39: ['www'],
          40: ['wwww'],
        },
        stacks: [
          [-18.7, 4.8, 5],
          [-6.4, 7.6, 4],
          [5, 7.45, 4],
          [21.5, 7.4, 4],
          [34, 8.1, 5],
          [42, -0.3, 4],
        ],
        bands: [
          [0.55, 0.19, 'brick:#804133'],
          [3.4, 0.14, 'brick:#c1704a'],
          [7.02, 0.14, 'brick:#c1704a'],
        ],
        paths: false,
      },
    ],
    // The garden wall on the west of the low range has high lights. Avoid
    // adding a path across the hedge to the cycle track.
    [
      'w176038888',
      'store',
      {
        front: 5,
        eaves: 3.5,
        wall: 'brick:#ac664b',
        cover: 'felt:#595453',
        walls: { 5: ['.'], 6: ['wd'], 9: ['.s.s.s.s.'] },
        usual: ['.'],
        door: '#435449',
        paths: false,
      },
    ],
    [
      'w121541421',
      'store',
      {
        front: 6,
        eaves: 3.24,
        roof: 'gable',
        ridge: 4.28,
        bars: [
          { at: [-0.1, 25.9, 0, 3.15] },
          { at: [0, 2.45, 0, 19.54] },
          { at: [22.41, 25.92, 0, 5.5], roof: 'hip' },
        ],
        wall: 'brick:#a45540',
        cover: 'plain:#734b41',
        frame: '#efdfca',
        glazing: 'bars',
        walls: { 6: ['.'], 2: ['wwwwdw'], 5: ['wwwwwd'], 3: ['wwwww'] },
        usual: ['.'],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
