import type { StreetStudy } from '../streetStudies'

// West range of Old Court. The four-centred gateway lines up with the
// entry walk, the mapped paved area w138996743 and the court cobbles.
// The tower and six stacks are drawn separately in blocks/w112682573.
// https://historicengland.org.uk/listing/the-list/list-entry/1332182
// EA 1 m composite for the ridge. Eaves estimated below the gables to
// match the return to the north. Storey divisions and positions of
// individual staircase doors are approximate.
export default {
  blocks: [
    [
      'w112682573',
      'gardenCourt',
      {
        front: 16,
        floors: 3,
        ground: 4.24,
        eaves: 11.1,
        ridge: 15.3,
        roof: 'gable',
        cover: 'plain:#7e5044',
        wall: 'brick:#ad6247',
        bars: [
          { at: [-37.84, -6.3, -0.89, 10.06], ridges: 'along' },
          { at: [-8.76, 1.8, -1.87, 7.17], roof: 'flat', eaves: 12.68, ridge: 12.68 },
          { at: [-3.5, 28.76, 0, 10.62], ridges: 'along' },
        ],
        gablets: [
          [6, 0.18, 5.47, 2.98],
          [6, 0.82, 5.47, 2.98],
          [16, 0.18, 5.47, 2.98],
          [16, 0.82, 5.47, 2.98],
          [4, 0.18, 5.47, 2.98],
          [4, 0.82, 5.47, 2.98],
          [0, 0.18, 5.47, 2.98],
          [0, 0.82, 5.47, 2.98],
        ],
        walls: {
          6: ['wWwwwwWw'],
          16: ['wWwwwwWw'],
          14: ['.', 'T'],
          2: ['W', '.'],
          4: ['wwWwwwwWww', 'wwDwwwwDww'],
          0: ['wwWwwwwWww', 'wwDwwwwDww'],
        },
        usual: ['.'],
        bands: [
          [3.92, 0.135, 'render:#d3bfa0'],
          [7.51, 0.14, 'render:#d3bfa0'],
        ],
        lintel: 'render:#d9c7a9',
        sill: '#dcccab',
        frame: '#e3d9c7',
        glazing: 'bars',
        arch: true,
        head: 2.74,
        canopy: 'none',
        door: '#643e2c',
        sizes: { T: [3.82, 3.91, 1], w: [1.21, 1.66, 2], W: [1.91, 1.85, 3] },
        paths: false,
      },
    ],
    // Low lodge to Sidgwick Avenue. The aisle facing the college has the
    // short projected northern bay. Slate, chimney and casements estimated.
    [
      'w119695183',
      'gardenCourt',
      {
        front: 0,
        floors: 2,
        eaves: 6,
        ridge: 8.1,
        wall: 'brick:#a56049',
        cover: 'slate:#656065',
        usual: ['.'],
        walls: { 0: ['ww', 'wd'], 8: ['ww'], 1: ['wwww'], 2: ['wwnw'], 3: ['ww'], 5: ['W'], 7: ['n'] },
        glazing: 'bars',
        door: '#3e554c',
        gablets: [[8, 0.5, 5.37, 2.15]],
        stacks: [
          [2.27, 5.7, 3],
          [-4.6, 4.2, 2],
        ],
        paths: false,
      },
    ],
    [
      'w1211712166',
      'store',
      { front: 0, eaves: 2.27, wall: 'brick:#8c614a', door: '#536153', walls: { 0: ['L'] }, paths: false },
    ],
  ],
} satisfies StreetStudy
