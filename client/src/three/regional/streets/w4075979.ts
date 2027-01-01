import type { StreetStudy } from '../streetStudies'

// Wavell Way, the short west terrace north of Brimley Road.
// https://www.rightmove.co.uk/house-prices/cb4/wavell-way.html
// The two archive views at Nos. 7 and 9 face the same porch from
// opposite ends. Ridge heights follow the 2022 EA composite.
export default {
  tarmac: true,
  homes: [
    {
      type: 'lowSemi',
      edge: 0,
      eaves: 5.04,
      ridge: 6.68,
      cover: 'concrete:#5f5350',
      crest: '#584542',
      wall: 'brick:#925643',
      trim: '#817566',
      gutter: '#473f39',
      sill: '#804134',
      glazing: 'top',
      heads: [2.19, 4.89],
      tall: [1.24, 0.98],
      lower: [
        [0.408, 1.44, 2],
        [0.79, 2.13, 3],
      ],
      upperWindows: [
        [0.263, 1.42, 2],
        [0.786, 1.54, 2],
      ],
      door: 0.94,
      doorStyle: 'panel',
      sideLight: false,
      paint: '#e2dfd8',
      porch: 'hood',
      porchSize: [1.65, 0.53],
      hood: '#d7d3ca',
      stack: 'middle',
      stackWall: 'brick:#754a38',
      pots: 1,
      paving: 'concrete',
      homes: [
        [
          'w1350943630',
          'L',
          {
            ridges: 'across',
            stack: 'none',
            doorStyle: 'none',
            porch: 'none',
            walls: { left: { door: 0.57 } },
            lower: [[0.5, 2.29, 3]],
            upperWindows: [[0.5, 2.01, 2]],
            drive: 'side',
            garden: 'wall',
          },
        ],
        ['w1350943626', 'R', { garden: 'hedge', drive: 'front', paint: '#533d31' }],
        ['w1350943627', 'L', { garden: 'picket', drive: 'front', paint: '#4e5859', paving: 'flags' }],
        [
          'w1350943628',
          'R',
          {
            // The entrance is in the left return. The front shows one
            // small casement beneath the slate pitch.
            porch: 'none',
            doorStyle: 'none',
            door: 2.37,
            drive: 'full',
            paving: 'concrete',
            bins: false,
            wall: 'brick:#945845',
            add: [
              {
                at: [5.61, 7.44, -1.54, 0],
                wing: {
                  eaves: 2.41,
                  ridge: 3.34,
                  roof: 'lean',
                  cover: 'slate:#44474a',
                  paint: '#ebe9e0',
                  trim: '#27282a',
                  walls: { left: { door: 0.52 }, front: { lower: [[0.47, 0.57, 1, 2.04, 0.86]] }, right: {} },
                },
              },
            ],
            fences: [['hedge', [-0.024, -5.96], [-0.024, -0.31], 2.49]],
          },
        ],
        [
          'w1350943629',
          'L',
          {
            paint: '#f0eee8',
            porchSize: [1.52, 0.45],
            drive: 'full',
            paving: 'gravel',
            bins: false,
            fences: [['hedge', [7.68, -6.32], [7.68, -1.57], 2.66]],
          },
        ],
        [
          'w171781907',
          'R',
          {
            ridges: 'across',
            doorStyle: 'none',
            porch: 'none',
            walls: { right: { door: 0.37 } },
            lower: [[0.5, 2.32, 3]],
            upperWindows: [[0.5, 2.06, 2]],
            drive: 'side',
            garden: 'open',
            paving: 'tarmac',
            stack: 'none',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
