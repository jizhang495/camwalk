import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// D08 B216. The taller halves face one another at Fen View Court.
// Three rows of patio doors face the Cam, the top two with dark railed
// balconies. Estimate the court entrances on the unseen landward side.
// https://www.geograph.org.uk/photo/8052233 (John Sutton, 20 May 2025)
// Heights follow the EA 1 m surface survey, TL4560. Split the roofs at
// the mapped joins between w1312356644/45 and w1312356646/47.
const court = {
  front: 0,
  floors: 3,
  roof: 'gable',
  ridges: 'across',
  eaves: 7.92,
  ridge: 10.12,
  overhang: 0.21,
  wall: 'brick:#935843',
  cover: 'concrete:#685c50',
  trim: '#473d37',
  crest: '#745444',
  gutter: '#3a3331',
  frame: '#eeeae2',
  sill: '#dfd9ce',
  rail: '#422e2b',
  slab: '#594039',
  balcony: [1.13],
  openProfiles: true,
  sheetFrames: true,
  usual: ['.'],
  head: 2.22,
  sizes: {
    B: [2.27, 2.21, 2],
    F: [2.27, 2.21, 2],
    n: [0.71, 1.27, 1],
    w: [1.02, 1.27, 2],
  },
  paths: false,
} satisfies BlockOptions

const wing = { eaves: 5.19, ridge: 7.03 }

export default {
  blocks: [
    [
      'w131037271',
      'councilFlats',
      {
        ...court,
        bars: [
          { at: [-0.06, 5.01, 0, 16.21], ...wing },
          { at: [5.01, 15.08, 0, 13.91], ridge: 10.12 },
        ],
        walls: {
          0: ['.BB', 'BBB', 'FFF'],
          1: ['nwnw'],
          2: ['wgw', 'wDw'],
          4: ['..', 'nw', 'nw'],
          5: ['....', 'wnnw', 'wnnw'],
        },
        widths: { 0: [5.01, 5.03, 5.03] },
      },
    ],
    [
      'w131037289',
      'councilFlats',
      {
        ...court,
        bars: [{ at: [0, 9.15, 0, 13.39] }, { at: [9.15, 16.11, 0, 15.84], ...wing }],
        walls: {
          0: ['BB.', 'BBB', 'FFF'],
          1: ['...', 'wnw', 'wnw'],
          4: ['..', 'nw', 'nw'],
          6: ['wgw', 'wDw'],
          7: ['nwnw'],
        },
        widths: { 0: [4.54, 4.61, 6.94] },
      },
    ],
  ],
} satisfies StreetStudy
