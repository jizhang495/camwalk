import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Raised window bays on the long walls face each other across the
// paths at Lucy Cavendish. The 2010 site plan names Bertram House,
// De Brye House, The Knott and the adjoining villas.
// https://democracy.cambridge.gov.uk/documents/s6695/Castle.pdf#page=24
// Keep the paired 34-edge outlines in OSM at 774e0cc2a and the common
// EA 1 m ridge. The deep reveals, banding, colour and stair glazing are
// inferred, as are the number of storeys and the two end entrances.
// No projecting canopies over the narrow footpaths.
const halls = {
  roof: 'hip',
  floors: 3,
  eaves: 8.52,
  ridge: 10.9,
  cover: 'slate:#626067',
  wall: 'gault:#c3a980',
  frame: '#514741',
  trim: '#685f57',
  gutter: '#3b3b3e',
  bands: [
    [0.46, 0.18, 'brick:#995e48'],
    [8.24, 0.137, 'brick:#995e48'],
  ],
  lintel: 'brick:#a96248',
  sill: '#e3d7bf',
  glazing: 'top',
  pitch: 2.33,
  usual: ['.'],
  sizes: { W: [1.63, 1.51, 3], n: [0.73, 1.4, 1] },
  door: '#425351',
  canopy: 'none',
  head: 2.29,
  overhang: 0.21,
  paths: false,
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w130068002',
      'councilFlats',
      {
        ...halls,
        front: 15,
        eaves: 8.5,
        bars: [{ at: [-0.56, 10.43, -0.23, 18.91] }, { at: [4.02, 7.03, -1.58, 2.27], ridge: 9.28 }],
        walls: {
          15: ['wg', 'wD'],
          17: ['W'],
          19: ['w'],
          22: ['W'],
          26: ['W'],
          30: ['W'],
          32: ['www'],
          33: ['gw'],
          1: ['nw'],
          4: ['W'],
          8: ['W'],
          12: ['W'],
          14: ['ww'],
          6: ['n'],
          10: ['n'],
          24: ['n'],
          28: ['n'],
        },
      },
    ],
    [
      'w151911586',
      'councilFlats',
      {
        ...halls,
        front: 1,
        eaves: 8.6,
        door: '#494043',
        bars: [{ at: [-4.56, 6.49, -0.11, 18.93] }, { at: [-1.1, 2.01, 15.54, 20.3], ridge: 9.38 }],
        walls: {
          1: ['wgw', 'wDw'],
          2: ['www'],
          4: ['W'],
          8: ['W'],
          12: ['W'],
          15: ['wn'],
          17: ['W'],
          19: ['w'],
          20: ['ww'],
          22: ['W'],
          26: ['W'],
          30: ['W'],
          33: ['gw'],
          6: ['n'],
          10: ['n'],
          24: ['n'],
          28: ['n'],
        },
      },
    ],
  ],
} satisfies StreetStudy
