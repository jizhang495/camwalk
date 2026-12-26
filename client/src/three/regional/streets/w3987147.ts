import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// South side of Rustat Close. Two shallow falls approximate the camber
// of the Baily Garner roofs seen in Cambridge 2000, 19 April 2007.
// https://cambridge2000.com/cambridge2000/html/2007/P41919861e.html
// Compare the treatment on the north side in w143731100 and w143731097.
// OSM outlines at 774e0cc2a and EA 2022 composite roof heights.
// Bay count, timber panels, stair positions and rear glazing estimated.
const flats = {
  floors: 3,
  roof: 'gable',
  ridges: 'along',
  wall: 'gault:#c5a778',
  panel: 'board:#936c50',
  cover: 'zinc:#777f85',
  frame: '#e3e3da',
  trim: '#83888b',
  door: '#465459',
  rail: '#555d5b',
  sizes: { W: [1.96, 1.45, 3], w: [1.22, 1.32, 2], J: [1.62, 2.1, 2] },
  finishes: { b: 'board:#936c50', z: 'zinc:#757c7f' },
} satisfies BlockOptions

export default {
  blocks: [
    // The short east gable meets the projecting west stair on
    // w143731125. Keep the centre of this gable unglazed.
    [
      'w1150412368',
      'slopeFlats',
      {
        ...flats,
        front: 1,
        eaves: 8.5,
        ridge: 9.8,
        walls: {
          0: ['n.n'],
          1: ['WwgwPPwgwW', 'WwDwWwwDwW'],
          2: ['wnW', 'wsW'],
          3: ['JwwWwwWwwJ', 'WwwWwwWwwW'],
        },
        widths: { 0: [1.82, 4.4, 1.84] },
        clad: { 1: ['..b....b..', '..........'] },
      },
    ],
    // Long elevation to Rustat Road. The 3 m west projection
    // has a roof of its own below the main ridge.
    [
      'w143731125',
      'slopeFlats',
      {
        ...flats,
        front: 2,
        eaves: 8.6,
        ridge: 10,
        bars: [
          { edge: 2, deep: 7.68, more: [0.14, 0.14] },
          { edge: 6, deep: 4.27, more: [0.11, 0.14], ridge: 9.18, ridges: 'across' },
        ],
        walls: {
          0: ['wwWw'],
          1: ['s.n'],
          2: ['WwJwgwJwW', 'WwWwDwWwW'],
          3: ['Wwn'],
          4: ['wPwW'],
          5: ['g'],
          6: ['.'],
          7: ['g'],
        },
        clad: { 2: ['..b...b..', '.........'], 6: ['z'] },
      },
    ],
    // Return at the cycle link. The centre of the south wall abuts
    // the link building above w888266082, leaving a small eastern reveal.
    [
      'w143731185',
      'slopeFlats',
      {
        ...flats,
        front: 0,
        eaves: 8.8,
        ridge: 10.1,
        walls: { 0: ['WwgwJP', 'WwDwWw'], 1: ['n.n'], 2: ['wJwwJw', 'wWwwWw'], 3: ['.w'] },
        widths: { 3: [6.69, 3.7] },
        clad: { 0: ['..b...', '......'] },
      },
    ],
    // The detached flat-topped mews house has a 6.3 m EA sample.
    // Approach its ground-floor entrance from the drive to the south.
    [
      'w172505335',
      'slopeFlats',
      {
        ...flats,
        front: 3,
        floors: 2,
        roof: 'flat',
        eaves: 6.3,
        ridge: 6.3,
        parapet: 0.24,
        overhang: 0.04,
        cover: 'felt:#5b6061',
        walls: { 0: ['nw'], 1: ['wWwW', 'wWwF'], 2: ['wn'], 3: ['WnwP', 'WdwG'] },
        widths: { 3: [3.1, 1.87, 2.22, 3.3] },
        garageDoor: '#606563',
      },
    ],
  ],
} satisfies StreetStudy
