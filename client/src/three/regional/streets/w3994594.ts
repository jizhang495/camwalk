import type { StreetStudy } from '../streetStudies'
import { gault, pale } from '../victoriaParkParts'

// Westbrook Drive and what lies round it: the bungalows of the Cambridge
// Victoria Homes and three buildings behind Gilbert Road.
//
// The Victoria Homes were founded in 1837 and are sixteen bungalows today. Two
// rows are of pale brick under grey roofs, with two front doors behind each
// round arch, white bays and tall stacks. The long row is of red brick under
// brown tiles with white gabled porches on posts. Its pictures:
// https://cambridgevictoriahomes.chessck.co.uk (panorama and terrace, undated)
// https://www.geograph.org.uk/photo/5116117 (April 2016, the pair of 1927 at the
// gate, which has the same arch and bays in red)
// The charity dates the newer bungalows to the 1970s.
//
// Measured: ridges and the roofs behind Gilbert Road, from the Environment
// Agency 1 m height survey flown on 11 December 2019.
//
// The modern row has three visible gables about 8.5 m apart in the
// photograph. The end beside the pavilion falls outside it. Four bays
// fit the frontage, including provision for an office and guest room.
// https://cambridgevictoriahomes.chessck.co.uk/History
// Estimates: the internal divisions, the low parts at the back, and
// the openings and finishes behind Gilbert Road and beside the hotel.
const redBrick = 'brick:#965f4c'
export default {
  homes: [
    {
      type: 'bungalow',
      eaves: 2.85,
      ridge: 5.4,
      depth: 8,
      roof: 'gable',
      wall: pale,
      cover: 'slate:#5b5a5f',
      trim: '#595045',
      gutter: '#3b3c39',
      crest: '#55585c',
      stack: 'far',
      stackWall: gault,
      pots: 2,
      porch: 'arch',
      door: 0.798,
      glazing: 'top',
      porchSize: [1.245, 0.651],
      lintel: pale,
      bay: { shape: 'canted', storeys: 1, wide: 2, out: 0.45, top: 'flat', lights: 2, at: 0.66 },
      lower: [],
      paint: '#eceae2',
      rear: 2.5,
      garden: 'none',
      drive: 'none',
      road: 'w3994588',
      flatBacks: true,
      homes: [
        ['w162250132', 'RLRL', { edge: 0 }],
        ['w162273304', 'RLRL', { edge: 2 }],
      ],
    },
    // Bring the porch posts to the mapped front and stand the wall
    // behind them. The path w126946645 runs against the porch steps.
    {
      type: 'lowBungalow',
      setBack: 0.821,
      depth: 7.309,
      eaves: 2.6,
      ridge: 4.5,
      wall: redBrick,
      cover: 'plain:#5f4a40',
      crest: '#574840',
      gutter: '#383739',
      glazing: 'top',
      door: 3.969,
      porch: 'gable',
      porchFoot: 'posts',
      porchSize: [1.853, 0.694],
      porchAt: 0.5,
      porchFace: 'board:#dddcd5',
      hood: 'slate:#555355',
      paint: '#eceae2',
      lower: [
        [0.299, 1.236, 2, 2.297, 1.271],
        [0.573, 0.377, 1, 2.281, 1.683],
        [0.702, 1.234, 2, 2.297, 1.271],
      ],
      garden: 'none',
      road: 'w3994588',
      flatBacks: true,
      homes: [['w162273305', 'CCCC', { edge: 2 }]],
    },
    {
      type: 'detached',
      road: 'w3994632',
      wall: redBrick,
      upper: 'render:#e4dfd0',
      split: 2.75,
      garden: 'none',
      drive: 'none',
      flatBacks: true,
      homes: [
        ['w165739814', 'R', { edge: 4, eaves: 5.6, ridge: 8.3 }],
        ['w165739833', 'L', { edge: 0, eaves: 5.4, ridge: 7.6 }],
      ],
    },
  ],
  blocks: [
    // Pavilion of the Victoria Homes: the older part, and the hall under brighter
    // tiles beyond the recessed entrance. blocks/w162250127.ts adds the lantern.
    [
      'w162250127',
      'courtFlats',
      {
        front: 9,
        floors: 1,
        eaves: 2.75,
        ridge: 4.5,
        roof: 'hip',
        overhang: 0.35,
        wall: redBrick,
        lintel: 'render:#e9e7de',
        bands: [],
        // A glazed strip stands between the apron and the event hall.
        // The entrance is still in the recessed centre.
        displayWindows: { 9: 'clear', 1: 'clear', 3: 'clear' },
        glazing: 'bars',
        frame: '#e9e7de',
        gutter: '#423e36',
        head: 2.368,
        canopy: 'none',
        bars: [
          { at: [0, 10.2, 0, 12.5], cover: 'pantile:#7c5344' },
          { at: [10, 17.9, 2.8, 10.6], cover: 'pantile:#a2674e' },
          { at: [12.8, 17.7, 0, 8], cover: 'pantile:#a2674e' },
        ],
        walls: {
          9: ['FWF'],
          1: ['D'],
          3: ['W'],
          4: ['.w.w.'],
          5: ['w.w'],
          7: ['.w.'],
          8: ['w.w.w'],
        },
        usual: ['.'],
        widths: { 9: [2.831, 4.531, 2.831] },
        sizes: { F: [2.083, 2.317, 1], W: [4.117, 2.314, 2], D: [1.644, 2.294, 2] },
      },
    ],
    [
      'w860343221',
      'boxFlats',
      {
        front: 0,
        floors: 1,
        eaves: 4.4,
        parapet: 0.3,
        wall: pale,
        base: pale,
        walls: { 0: ['WWWDWWWW'], 1: ['.'], 2: ['w.w.w.w'], 3: ['L'] },
        sizes: { W: [2.6, 2.3, 3] },
      },
    ],
  ],
} satisfies StreetStudy
