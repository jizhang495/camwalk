import type { StreetStudy } from '../streetStudies'

// Cavendish Road and the first plots turning into Wetenhall Road.
// OpenStreetMap outlines at 774e0cc2a, EA 1 m composite roof fits. The three
// uninterrupted terrace outlines have estimated divisions, based on nearby
// mapped frontage widths and the rear return opposite Wetenhall Road.
// Yellow brick, white sash surrounds and low walls in the Cavendish street view
// https://www.onthemarket.com/details/19418556/ . For the slate roofs, red
// courses and canted bays see Cambridge City Council, Romsey Town appraisal
// (2011) https://democracy.cambridge.gov.uk/documents/s4071/Romsey%20Town%20CAA.pdf#page=17
// The exact doors, forecourt finishes, extensions and bay positions are inferred.

export default {
  homes: [
    {
      // Two lower, narrower rows south of the change in roof height. The
      // pavement to front-wall gap allows a shallow walled forecourt.
      type: 'lintelRow',
      edge: 0,
      eaves: 5.4,
      ridge: 7.6,
      wall: 'gault:#bea77d',
      heads: [2.42, 4.95],
      panes: [2, 1],
      lower: [[0.67, 1.16, 1]],
      garden: 'wall',
      gardenWall: 'gault:#af9a79',
      divider: 'wall',
      paving: 'flags',
      motif: true,
      scraper: true,
      outrigger: { two: 2.8, one: 2.2, wide: 2.54 },
      homes: [
        [
          'w133495048',
          'RLRLRLRLRL',
          {
            each: {
              0: { paint: '#2f4944', garden: 'rail', outrigger: { one: 4.5 } },
              1: { paint: '#6f3d3c', frame: '#ded6c4' },
              2: { paint: '#32353b', garden: 'privet', doorStyle: 'long' },
              3: { paint: '#a03933', lintel: 'render:#eee8dc' },
              4: { paint: '#3b4b67', panes: [1, 1], loft: ['light'] },
              5: { paint: '#685348', coat: 'painted:#e5dfd1', garden: 'open' },
              6: { paint: '#788c7f', outrigger: { two: 3.8, one: 1.5 } },
              7: { paint: '#4f282c', garden: 'rail', doorStyle: 'half' },
              8: { paint: '#28515b', paving: 'tiles' },
              9: { paint: '#23373a', garden: 'open', sides: 'gault:#ac9978' },
            },
          },
        ],
        [
          'w133495046',
          'LRLRLRLRL',
          {
            eaves: 5.5,
            ridge: 8,
            wall: 'gault:#b9a175',
            heads: [2.45, 5.03],
            arch: 'segment',
            lintel: 'brick:#9b5e48',
            motif: false,
            band: 'brick:#a16950',
            bandAt: [2.83],
            bandOn: 'front',
            each: {
              0: { paint: '#394848', garden: 'open' },
              1: { paint: '#74594b', doorStyle: 'long' },
              2: { paint: '#813330', garden: 'privet', outrigger: { one: 4 } },
              3: { paint: '#3e526d', coat: 'painted:#ede8d9', panes: [1, 1] },
              4: { paint: '#30383b', paving: 'tiles' },
              5: { paint: '#54716b', frame: '#e2dfd9', loft: ['lights'] },
              6: { paint: '#283948', doorStyle: 'half', garden: 'rail' },
              7: { paint: '#81463f', outrigger: { two: 3.1, one: 3.3 } },
              8: { paint: '#3d544c', wall: 'gault:#b39e79', garden: 'privet' },
            },
          },
        ],
      ],
    },
    {
      // Detached infill in the break before the taller terrace.
      type: 'plainRow',
      edge: 0,
      eaves: 5.1,
      ridge: 7.9,
      wall: 'gault:#b5a383',
      heads: [2.3, 4.67],
      porch: 'hood',
      garden: 'privet',
      stackRows: 1,
      pots: 3,
      panes: [1, 1],
      lower: [[0.67, 1.57, 2]],
      upperWindows: [[0.66, 1.36, 2]],
      homes: [['w133495051', 'L', { paint: '#375d65', outrigger: { one: 3.6, wide: 3.14 } }]],
    },
    {
      // The deep return from 31.3 to 36.6 m remains under a secondary
      // gable. Keep the principal roof parallel with the whole 60.6 m front.
      type: 'stoneBayRow',
      edge: 0,
      eaves: 6.4,
      ridge: 8.6,
      depth: 8.03,
      heads: [2.74, 5.75],
      tall: [1.84, 1.74],
      wall: 'gault:#c3ae84',
      panes: [2, 1],
      keys: true,
      bay: { wide: 2.23, out: 0.6, paint: '#e5e0d2' },
      upperWindows: [
        [0.2, 0.82, 1],
        [0.68, 1.09, 1],
      ],
      dentil: 'gault:#cdb792',
      cogged: 'eaves',
      paving: 'tiles',
      outrigger: { two: 3.1, one: 2.15, wide: 2.8 },
      homes: [
        [
          'w133494118',
          'RLRLRLRLRLRL',
          {
            at: [5.21, 10.43, 15.64, 20.85, 26.07, 31.29, 36.64, 41.44, 46.23, 51.03, 55.82],
            rear: [4.9, 6.18, 'gable'],
            each: {
              0: { paint: '#294854', garden: 'rail', outrigger: { one: 3.9 } },
              1: { paint: '#405e59', bay: { paint: '#d5cfbb' } },
              2: { paint: '#72372f', garden: 'privet', loft: ['light'] },
              3: { paint: '#232d33', doorStyle: 'long', panes: [1, 1] },
              4: { paint: '#58717e', coat: 'painted:#eae2d2', bay: { paint: '#f2efe6' } },
              5: { paint: '#935044', garden: 'rail', outrigger: { one: 3.6 } },
              6: { paint: '#284641', outrigger: false, doorStyle: 'stained' },
              // Service link w1191473864 crosses from 39.92 m at the
              // front to 40.15 m at the rear. Keep the throat and both
              // approaches clear, including the neighbouring forecourt.
              7: {
                paint: '#3d495a',
                garden: 'paved',
                bay: false,
                porch: 'none',
                door: 0.82,
                lower: [[0.39, 0.72, 1]],
                passage: [0.707, 2, 'arch'],
                outrigger: false,
              },
              8: { paint: '#78423b', garden: 'open', cover: 'slate:#575d62', loft: ['light'] },
              9: { paint: '#5e7a73', paving: 'flags' },
              10: { paint: '#242e39', garden: 'open', panes: [1, 1] },
              11: { paint: '#943c34', wall: 'gault:#b4a07a', garden: 'rail' },
            },
          },
        ],
      ],
    },
    {
      // Opposite, read the broader individually mapped lots from north
      // to south. Lower the roof over the long former yard at the corner.
      // Capturing Cambridge, 2022 account of the dairy and its conversion:
      // https://capturingcambridge.org/romsey/cavendish-road/72-74-cavendish-road/
      // The exact extent of the old working buildings is uncertain.
      type: 'lintelRow',
      edge: 2,
      eaves: 6.2,
      ridge: 8.08,
      depth: 7.62,
      heads: [2.67, 5.6],
      tall: [1.77, 1.64],
      panes: [2, 1],
      lower: [[0.68, 1.48, 2]],
      upperWindows: [
        [0.2, 0.89, 1],
        [0.68, 1.18, 1],
      ],
      wall: 'gault:#c2ae86',
      lintel: 'render:#f0eadc',
      motif: true,
      garden: 'wall',
      gardenWall: 'gault:#a99675',
      divider: 'wall',
      outrigger: { two: 3.6, one: 2.15, wide: 2.93 },
      homes: [
        [
          'w430813507',
          'L',
          {
            rear: [
              [5.4, [4.9, 6.16, 'gable']],
              [9.5, [2.63, 3.7, 'gable']],
            ],
            outrigger: false,
            paint: '#344649',
            garden: 'open',
            walls: {
              left: {
                lower: [[0.32, 0.98, 1]],
                upper: [
                  [0.33, 0.92, 1],
                  [0.74, 0.8, 1],
                ],
              },
            },
          },
        ],
        ['w430813502', 'R', { paint: '#942f30', doorStyle: 'long' }],
        ['w430813499', 'L', { paint: '#494241', panes: [1, 1], garden: 'rail' }],
        ['w430813495', 'R', { paint: '#48677a', coat: 'painted:#e6dfcf', paving: 'tiles' }],
        ['w430813492', 'L', { paint: '#343a41', outrigger: { one: 4.9 }, garden: 'privet' }],
        ['w430813490', 'R', { paint: '#3c544a', loft: ['light'], scraper: true }],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 2,
      eaves: 6.46,
      ridge: 8.46,
      depth: 7.62,
      heads: [2.73, 5.75],
      tall: [1.78, 1.7],
      panes: [2, 1],
      bay: { wide: 2.32, out: 0.55 },
      upperWindows: [
        [0.21, 0.89, 1],
        [0.68, 1.18, 1],
      ],
      wall: 'gault:#c4ae80',
      gardenWall: 'gault:#ad9874',
      motif: true,
      outrigger: { two: 3.6, one: 2.8, wide: 2.98 },
      homes: [
        ['w430813487', 'L', { paint: '#903f32', garden: 'rail' }],
        ['w430813485', 'R', { paint: '#353539', doorStyle: 'stained', bay: { paint: '#dbd4c5' } }],
        ['w430813484', 'L', { paint: '#284a49', garden: 'privet', loft: ['lights'] }],
        ['w430813483', 'R', { paint: '#6d7d8b', outrigger: { one: 4 }, panes: [1, 1] }],
        ['w133497724', 'L', { paint: '#722d32', garden: 'open', paving: 'tiles' }],
      ],
    },
    {
      // Wetenhall Road, south side. A short 4.9 m rhythm gives way to
      // four deeper, unequal footprints. Eaves of the detached pair are
      // estimated between the end terrace and the fitted 8.7 m front.
      type: 'bandedRow',
      road: 'w3959584',
      edge: 1,
      eaves: 6,
      ridge: 7.55,
      wall: 'gault:#bba57d',
      heads: [2.57, 5.42],
      panes: [2, 1],
      bandHigh: 0.16,
      cogged: 'eaves',
      garden: 'wall',
      divider: 'wall',
      gardenWall: 'brick:#975f49',
      paving: 'flags',
      homes: [
        ['w430813462', 'R', { paint: '#466468', doorStyle: 'long' }],
        ['w430813436', 'L', { paint: '#713733', garden: 'privet', loft: ['light'] }],
        ['w133497718', 'R', { paint: '#283c4d', panes: [1, 1], garden: 'rail' }],
      ],
    },
    {
      type: 'stoneBayRow',
      road: 'w3959584',
      edge: 1,
      wall: 'gault:#c2b18b',
      stackRows: 1,
      pots: 4,
      gardenWall: 'gault:#ac997b',
      outrigger: false,
      homes: [
        [
          'w133497698',
          'L',
          {
            eaves: 5.87,
            ridge: 7.85,
            paint: '#30524c',
            garden: 'privet',
            bay: { wide: 2.12 },
            walls: { rear: { door: 0.18, lower: [[0.67, 1.48, 2]] } },
          },
        ],
        [
          'w133497702',
          'R',
          {
            eaves: 5.75,
            ridge: 8.15,
            depth: 8.9,
            rear: [2.45, 3.34, 'lean'],
            porch: 'hood',
            paint: '#324863',
            garden: 'rail',
            bay: { wide: 2.48, top: 'hip' },
            upperWindows: [
              [0.22, 1.02, 1],
              [0.68, 1.59, 2],
            ],
            paving: 'tiles',
          },
        ],
        [
          'w133497703',
          'C',
          {
            eaves: 5.6,
            ridge: 7.7,
            depth: 8.35,
            rear: [
              [3.4, [4.65, 5.88, 'cross']],
              [3, 2.7],
            ],
            porch: 'gable',
            bay: false,
            paint: '#773f35',
            garden: 'hedge',
            lower: [
              [0.21, 1.67, 2],
              [0.79, 1.67, 2],
            ],
            upperWindows: [
              [0.21, 1.51, 2],
              [0.5, 0.85, 1],
              [0.79, 1.51, 2],
            ],
            stack: 'both',
            wall: 'gault:#b7a588',
            frame: '#eee9dc',
          },
        ],
        [
          'w133497700',
          'L',
          {
            edge: 2,
            eaves: 5.98,
            ridge: 8.06,
            depth: 8.32,
            rear: [
              [6.24, [4.94, 6.29, 'gable']],
              [7, 2.61],
            ],
            paint: '#2f4045',
            bay: { out: 0.54, wide: 2.31 },
            garden: 'wall',
            paving: 'tiles',
            panes: [2, 1],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
