import type { StreetStudy } from '../streetStudies'

// Parker's Terrace, five sooty cottages under red pantiles in a concrete yard off East
// Road. Early Victorian by look, no date was found.
//
// Seen on a photograph: https://www.geograph.org.uk/photo/4583241 (2 to 5, 22 July 2015).
// Measured: eaves, ridge and rear wings, Environment Agency 1 m height survey flown on
// 11 December 2019. Estimated: the front of 1, the door sides of 1 and 5, all backs.
const soot = 'gault:#786950',
  white = '#eceae3'
export default {
  tarmac: true,
  homes: [
    {
      type: 'lintelRow',
      edge: 5,
      stretch: [0, 0, 0.4],
      depth: 6.1,
      levels: [11.45, 13.6],
      wall: soot,
      stackWall: soot,
      cover: 'pantile:#7f4636',
      crest: '#774134',
      trim: '#6d5e48',
      gutter: '#e9e7e0',
      lintel: 'render:#eeece4',
      upperLintel: 'gault:#8b7759',
      sill: white,
      plinth: 'render:#e4e1d8',
      frame: '#f3f2ee',
      glazing: 'plain',
      heads: [2.15, 4.5],
      tall: [1.5, 1.25],
      storePaint: '#e6e4dc',
      stack: 'middle',
      pots: 2,
      stackRows: 1,
      potColour: '#c3a777',
      door: 0.6,
      doorStyle: 'half',
      garden: 'none',
      upperWindows: [[0.55, 0.85, 1]],
      lower: [[0.52, 0.9, 1]],
      outrigger: false,
      homes: [
        [
          'w134638370',
          'L',
          { paint: '#3e4a55', rear: [5.1, 6.4, 'shed'], walls: { left: { lower: [], upper: [] } } },
        ],
        [
          'w134638371',
          'L',
          {
            paint: '#6d4a72',
            rear: [4.9, 6.4, 'shed'],
            lower: [
              [0.5, 0.9, 1],
              [0.87, 0.72, 0],
            ],
          },
        ],
        ['w134638373', 'L', { paint: '#eeece6', rear: [5.1, 6.4, 'shed'] }],
        [
          'w134638375',
          'L',
          {
            paint: '#e9e7e0',
            rear: [4.9, 6.4, 'shed'],
            // A narrow light beside the door.
            sideLight: true,
            door: 0.86,
            lower: [[0.74, 0.85, 1]],
            upperWindows: [[0.7, 0.85, 1]],
          },
        ],
        [
          'w134638376',
          'L',
          {
            paint: '#d9cfae',
            rear: [4.9, 6.2, 'gable'],
            lower: [
              [0.36, 0.72, 0],
              [0.72, 0.85, 1],
            ],
            upperWindows: [[0.7, 0.85, 1]],
            walls: { right: { lower: [], upper: [] } },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
