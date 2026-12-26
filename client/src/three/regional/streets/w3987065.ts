import type { StreetStudy } from '../streetStudies'

// Bury Court, flats behind Stone Street. The outline and the heights of its five roofs are
// measured in the 1 m survey of the Environment Agency flown on 11 December 2019: two floors
// in the wings to the east and west, three in the middle and in the long wing to the south.
// No photograph was found. Brick, bands, windows and doors are estimates after flats of the
// same years nearby.
export default {
  blocks: [
    [
      'w134440046',
      'courtFlats',
      {
        front: 9,
        eaves: 8.1,
        ridge: 10.6,
        bars: [
          { at: [0, 7.2, 0, 8.3], eaves: 5.4, ridge: 7.6, ridges: 'along' },
          { at: [7, 11.9, 0, 8.7], ridge: 10.6, ridges: 'across' },
          { at: [11.7, 17.7, 3.1, 9.1], eaves: 6.2, ridge: 8.7, ridges: 'along' },
          { at: [17.5, 30.1, 1.1, 9.15], eaves: 5.4, ridge: 7.7, ridges: 'along' },
          { at: [7, 16.1, 8.5, 25.7], ridge: 10.5, ridges: 'across' },
          { at: [9.7, 18.4, 23.6, 38.1], ridge: 10.5, ridges: 'across' },
        ],
        wall: 'gault:#bda577',
        cover: 'concrete:#5b4a40',
        walls: {
          9: ['....w', 'wW.Ww', 'wW.Ww'],
          10: ['.'],
          11: ['...', 'w.w', '.D.'],
          12: ['.'],
          13: ['......', 'wW..Ww', 'wW..Ww'],
          14: ['...', 'w.w', 'w.w'],
          15: ['......', 'wWwwW.', 'wWwwW.'],
          0: ['.wWwWw', '.wWwWw', '.wWDWw'],
          1: ['.'],
          2: ['wWwWw', 'wWwWw', 'wWDWw'],
          3: ['w.w', 'w.w', 'w.w'],
          4: ['wW.Ww', 'wW.Ww', 'wW.Ww'],
          5: ['.'],
          6: ['wW.Ww', 'wW.Ww', 'wW.Ww'],
          7: ['..', 'wW', 'wW'],
          8: ['...', 'w.w', 'w.w'],
        },
      },
    ],
  ],
} satisfies StreetStudy
