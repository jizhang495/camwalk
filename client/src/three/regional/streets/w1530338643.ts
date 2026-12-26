import type { StreetStudy } from '../streetStudies'

// Mill Road between Emery and Ditchburn. The odd side looks across to
// the parade on the south, ending at the splayed Mawson Road corner.
// The city archive identifies Pulling Terrace and the larger villas.
// The 2025 statement at no. 69 confirms a setback, bays, buff brick and slate.
// https://capturingcambridge.org/projects/mill-road-area/mill-road/
// https://docs.planning.org.uk/20250801/179/SZYQLNDXHUG00/87ugxlu6agm27s6v.pdf
// EA 1 m heights. Party lines, door handing, changes of finish and all
// shop uses except the two separately recorded restaurants are estimates.
export default {
  homes: [
    {
      type: 'stoneBayRow',
      edge: 5,
      eaves: 6.1,
      ridge: 7.9,
      depth: 8.24,
      wall: 'gault:#c3af86',
      cover: 'slate:#565962',
      outrigger: false,
      flatBacks: true,
      garden: 'open',
      drive: 'none',
      paving: 'tiles',
      panes: [2, 1],
      motif: true,
      bay: { roundels: true, wide: 2.35 },
      rear: [4.87, 6.25, 'gable'],
      homes: [
        [
          'w134912773',
          'RLRLRLRLRL',
          {
            each: {
              0: { paint: '#315856' },
              2: { paint: '#6e373d' },
              3: { coat: 'painted:#e4ded2' },
              4: { paint: '#344c52' },
              5: { paint: '#474541' },
              6: { coat: 'render:#e8decb' },
              8: { paint: '#41535f' },
            },
          },
        ],
      ],
    },
    {
      type: 'tallBayRow',
      edge: 3,
      eaves: 6.9,
      ridge: 9.2,
      depth: 9.6,
      wall: 'gault:#b4a27a',
      cover: 'slate:#5b5e61',
      outrigger: false,
      flatBacks: true,
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      panes: [2, 1],
      heads: [2.73, 5.8],
      tall: [1.78, 1.73],
      porch: 'round',
      keystone: true,
      bay: { wide: 2.6, moulded: true },
      stackBand: 'brick:#945d52',
      homes: [
        [
          'w134912774',
          'RLRL',
          {
            each: {
              0: { paint: '#344654' },
              1: { paint: '#673735' },
              2: { coat: 'painted:#eeeadd' },
              3: { paint: '#294642' },
            },
          },
        ],
      ],
    },
  ],
  // One frontage per plot other than the broad paired unit. The first
  // listed edge of the corner shop looks up Mill Road, away from Mawson.
  parade: [
    ['w135033203', { edge: 1, wall: 'stock:#d2bd96', heights: [5.7, 9.6], floors: 2, shops: ['pine'] }],
    [
      'w135032821',
      { edge: 3, wall: 'brick:#be7e66', heights: [9.4, 13], floors: 3, shops: ['black', 'pearl'] },
    ],
    ['w135032825', { edge: 4, wall: 'stock:#d8c39c', heights: [5.6, 7.3], floors: 2, shops: ['ochre'] }],
    [
      'w135032823',
      { edge: 1, wall: 'stock:#d6c8aa', heights: [5.7, 7.5], floors: 2, casements: true, shops: ['gallery'] },
    ],
    ['w135032818', { edge: 3, wall: 'brick:#b68064', heights: [5.6, 7.4], floors: 2, shops: ['berry'] }],
  ],
  // Restaurant shopfronts at 60 and 62 are modelled in their own blocks.
  // Shared side walls have no glazing. The setback at the back of no. 62
  // leaves a narrow service return under the lower part of the roof.
  blocks: [
    [
      'w135032824',
      'courtFlats',
      {
        front: 1,
        floors: 3,
        ground: 3.35,
        eaves: 9.7,
        ridge: 12,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#bfaa82',
        cover: 'slate:#5e5e63',
        overhang: 0.15,
        frame: '#eee9da',
        sill: '#d4c9b1',
        glazing: 'bars',
        bands: [[6.42, 0.13, 'gault:#d0b987']],
        lintel: 'render:#ddd5c3',
        walls: { 1: ['ww', 'ww', '..'], 3: ['ww', 'wn', 'wd'] },
        usual: ['.'],
        paths: false,
        stacks: [[4.9, 3.36, 4]],
        stackWall: 'gault:#998567',
      },
    ],
    [
      'w135032827',
      'courtFlats',
      {
        front: 2,
        floors: 2,
        ground: 3.12,
        eaves: 5.72,
        ridge: 8.1,
        roof: 'gable',
        ridges: 'along',
        wall: 'painted:#e6dfce',
        cover: 'slate:#535761',
        overhang: 0.14,
        frame: '#eeecdf',
        sill: '#cbbea4',
        bands: [],
        lintel: 'render:#f1ebd8',
        walls: { 2: ['ww', '..'], 7: ['wn', 'wd'] },
        usual: ['.'],
        paths: false,
        bars: [
          { edge: 2, deep: 7.54, more: [0.6, 0.4] },
          { at: [-1.45, 3.38, 6.95, 18.92], eaves: 2.95, roof: 'lean', ridge: 3.64 },
        ],
        stacks: [[0.54, 3.74, 3]],
        stackWall: 'gault:#ab9772',
      },
    ],
  ],
} satisfies StreetStudy
