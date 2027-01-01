import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Citygate, at the Woodhead Drive turning. EA TL4560 resolves the
// different pitches of the two hips and the higher block behind.
// https://www.geograph.org.uk/photo/823260
const reveal = { deep: 0.148, sill: 0.056 }
const green = '#184738'
const citygate = {
  roof: 'hip',
  overhang: 0.354,
  wall: 'gault:#c8b086:#d9c49e:0.67',
  cover: 'slate:#7e8184',
  bands: [[0.279, 0.112, 'brick:#765546']],
  glazing: 'plain',
  frame: green,
  sill: green,
  door: green,
  gutter: '#212728',
  trim: '#c6bda3',
  canopy: 'none',
  openProfiles: true,
  sheetFrames: true,
  head: 2.34,
  sizes: {
    w: [1.565, 1.292, 3],
    n: [1.281, 1.29, 2],
    W: [2.734, 1.344, 4],
    g: [2.034, 2.18, 3],
    J: [2.02, 2.145, 3],
  },
  paths: false,
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w128504288',
      'gardenCourt',
      {
        ...citygate,
        front: 2,
        floors: 2,
        eaves: 5.892,
        ridge: 11.11,
        bars: [
          { at: [0, 25.06, 0, 11.47], ridge: 8.748 },
          { at: [12.98, 25.06, 0, 41.08], ridge: 11.11 },
        ],
        // W marks the ground windows under the projecting green
        // oriels. Their cheeks, stairs and loft are in miltonRoadside.
        walls: {
          0: ['wJnw', 'wwDw'],
          1: ['wwn'],
          2: ['.wgn.', 'Ww.nW'],
          3: ['.'],
          4: ['.'],
          5: ['.'],
          6: ['.'],
          7: ['w.n.gn..gn.', 'wWn..nWW.nW'],
          8: ['.'],
          9: ['nwJnwJnwJ', 'nwDwWnwDw'],
        },
        widths: {
          2: [6.358, 4.219, 2.97, 2.125, 4.768],
          7: [3.48, 4.014, 1.766, 0.53, 2.838, 2.922, 3.127, 3.259, 3.08, 4.826, 6.09],
        },
        recesses: { 0: reveal, 1: reveal, 2: reveal, 7: reveal, 9: reveal },
      },
    ],
    [
      'w876574970',
      'gardenCourt',
      {
        ...citygate,
        front: 3,
        floors: 3,
        eaves: 8.036,
        ridge: 10.99,
        walls: {
          0: ['.'],
          1: ['wJnw', 'wwDw'],
          2: ['.'],
          3: ['nwJwnw', 'nwwwnw'],
          4: ['wnw'],
          5: ['nw'],
        },
        recesses: { 1: reveal, 3: reveal, 4: reveal, 5: reveal },
      },
    ],
  ],
} satisfies StreetStudy
