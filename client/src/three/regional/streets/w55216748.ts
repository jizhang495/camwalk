import type { StreetStudy } from '../streetStudies'

// South side of Barton Road from the pair at nos. 79 and 81 to the new house at 95.
// The EA 1 m returns pick out the garages, ridges and low front additions.
// Garden edges and window spacing are estimates.
export default {
  homes: [
    {
      type: 'detached',
      screen: false,
      bay: false,
      bins: false,
      stack: 'none',
      frame: '#efede5',
      garden: 'beds',
      drive: 'garage',
      homes: [
        // 83. The two-storey house stands behind a much lower garage.
        // The long ridge runs along the road. A shorter one turns south
        // at the eastern end. The gap to 81 lights both floors here.
        // https://www.ukmoho.co.uk/html/building/22687.html
        // https://democracy.cambridge.gov.uk/documents/s55021/2004188HFUL%20-%20Report.pdf#page=7
        [
          'w175888406',
          'C',
          {
            edge: [3, 5],
            main: [5.3, 16.08],
            depth: 9.24,
            eaves: 5.35,
            ridge: 7.33,
            roof: 'gable',
            ridgeAt: 4.98,
            overhang: 0.27,
            wall: 'brick:#b48663',
            cover: 'plain:#685449',
            trim: '#58443b',
            gutter: '#493d35',
            porch: 'hood',
            porchSize: [2, 0.8],
            door: 6.76,
            sideLight: true,
            paint: '#354b4e',
            glazing: 'top',
            paving: 'gravel',
            lower: [
              [0.597, 2.27, 3],
              [0.843, 2.19, 3],
            ],
            upperWindows: [
              [0.424, 1.32, 2],
              [0.603, 2.23, 3],
              [0.844, 2.41, 4],
            ],
            side: { eaves: 2.86, roof: 'flat', walls: { left: { lower: [[0.45, 1.39, 2, 2.36, 0.87]] } } },
            front: {
              eaves: 2.45,
              roof: 'flat',
              garage: true,
              paint: '#615349',
              walls: { left: { lower: [] }, right: { lower: [] } },
            },
            rear: {
              eaves: 5.39,
              ridge: 6.97,
              roof: 'gable',
              walls: { left: { lower: [[0.63, 2.04, 3]], upper: [[0.61, 1.58, 3]] } },
            },
          },
        ],
        // 87. White west gable, white window frames and the shallow box
        // beneath them at the left edge of the neighbouring photographs.
        // https://www.nparchitects.co.uk/portfolios/89-barton-road-single-dwelling/
        [
          'w175888457',
          'C',
          {
            edge: 1,
            setBack: 3.1,
            depth: 7.34,
            eaves: 5.64,
            ridge: 8.04,
            roof: 'gable',
            wall: 'painted:#eceae3',
            cover: 'concrete:#74584d',
            trim: '#f0ece4',
            gutter: '#dcd9cf',
            porch: 'hood',
            porchSize: [2.27, 0.78],
            paint: '#3b515c',
            door: 6.88,
            paving: 'block',
            glazing: 'top',
            add: [
              {
                at: [0, 3.75, -3.1, 0],
                wing: { eaves: 2.69, ridge: 5.66, roof: 'lean', garage: true, paint: '#d9dedb' },
              },
              {
                at: [8.53, 13.4, -1.56, 0],
                wing: {
                  eaves: 2.78,
                  roof: 'flat',
                  trim: '#777474',
                  walls: { front: { lower: [[0.5, 3.23, 5, 2.34, 1.58]] }, right: { lower: [] } },
                },
              },
            ],
            lower: [[0.36, 1.52, 2]],
            upperWindows: [
              [0.142, 1.85, 3],
              [0.396, 1.42, 2],
              [0.593, 0.92, 2],
              [0.827, 2.29, 4],
            ],
            walls: { right: { lower: [], upper: [], gable: [] } },
          },
        ],
        // 91. The west return carries a second ridge almost as high as
        // the long one. The garage strip at the other end is below 3 m.
        [
          'w175888404',
          'C',
          {
            edge: [1, 3],
            main: [2.55, 17.69],
            eaves: 5.36,
            ridge: 7.51,
            roof: 'gable',
            garden: 'open',
            drive: 'none',
            wall: 'render:#e3dac6',
            cover: 'plain:#765446',
            paint: '#344637',
            gutter: '#413c37',
            front: {
              eaves: 5.32,
              ridge: 7.45,
              roof: 'gable',
              walls: { front: { lower: [[0.5, 2.28, 4]], upper: [[0.5, 2.14, 3]] } },
            },
            side: { eaves: 2.78, roof: 'flat', garage: true, paint: '#4b5358' },
            porch: 'lean',
            porchSize: [2.09, 0.92],
            door: 9.88,
            glazing: 'top',
            paving: 'gravel',
            lower: [
              [0.235, 2.31, 3],
              [0.407, 1.67, 2],
            ],
            upperWindows: [
              [0.235, 2.31, 3],
              [0.407, 1.64, 2],
              [0.61, 1.7, 3],
            ],
          },
        ],
        // 93. The high red-brick west gable has separate loft and first
        // floor lights. See the 2026 aerial in the sale particulars of 97
        // and the dual-aspect room in 16/0837/FUL, §§8.17–20.
        // https://www.cheffins.co.uk/residential/property/5-bed-barton-road-cambridge-cb3-34934890
        // https://democracy.cambridge.gov.uk/documents/s37355/160837FUL%20-%2095%20Barton%20Road.pdf
        [
          'w175888443',
          'C',
          {
            edge: 3,
            depth: 9.13,
            main: [5.28, 17.52],
            eaves: 5.78,
            ridge: 9.79,
            roof: 'gable',
            garden: 'open',
            drive: 'none',
            wall: 'brick:#a0593e',
            cover: 'agedClay:#795747',
            trim: '#755141',
            paint: '#39453a',
            gutter: '#403735',
            side: { eaves: 2.68, roof: 'flat', garage: true, paint: '#e2e1d4' },
            porch: 'gable',
            door: 11.32,
            glazing: 'bars',
            paving: 'concrete',
            bay: {
              shape: 'square',
              storeys: 2,
              wide: 3.82,
              out: 0.68,
              top: 'gable',
              walls: 'brick:#a0593e',
              gable: 'brick:#a0593e',
              lights: 4,
              at: 0.427,
            },
            lower: [[0.836, 2.29, 4]],
            upperWindows: [
              [0.647, 1.12, 2],
              [0.836, 2.29, 4],
            ],
            walls: {
              right: {
                lower: [[0.237, 1.86, 3]],
                upper: [
                  [0.186, 1.09, 2],
                  [0.62, 1.17, 2],
                ],
                gable: [[0.5, 1.37, 3, 8.14, 1.33]],
              },
            },
          },
        ],
      ],
    },
    // 79 and 81 were built together. The existing north elevation on
    // sheet EX(400) shows the doors together and a square, gabled bay.
    // The 2021 consent does not establish whether the dormers were built.
    // https://capturingcambridge.org/newnham/barton-road/79-81-barton-road/
    // https://democracy.cambridge.gov.uk/documents/b15942/Drawing%20Pack%203%20Mar%2003rd-Mar-2021%2010.00%20Planning.pdf?T=9#page=6
    {
      type: 'gabletSemi',
      upper: 'render:#dfd9c8',
      wall: 'brick:#935d4a',
      roof: 'gable',
      eaves: 5.6,
      ridge: 7.9,
      depth: 7.9,
      flatBacks: true,
      drive: 'front',
      garden: 'hedge',
      stack: 'far',
      door: 0.814,
      doorStyle: 'half',
      porch: 'none',
      glazing: 'top',
      frame: '#eeeae3',
      bay: {
        shape: 'square',
        storeys: 2,
        at: 0.622,
        wide: 2.713,
        out: 0.813,
        top: 'gable',
        lights: 5,
        apron: 'render:#e6e0d0',
        base: 'brick:#995f44',
        gable: 'render:#e8e1d8',
      },
      lower: [],
      upperWindows: [[0.151, 0.957, 2, 5.17, 1.491]],
      homes: [
        [
          'w192941361',
          'R',
          {
            edge: 3,
            paint: '#375047',
            rear: [
              [5.4, [5.6, 7.1, 'gable']],
              [9, 3.2],
            ],
          },
        ],
        [
          'w175888409',
          'L',
          {
            edge: 1,
            // Set the hedge behind the bend in the pavement, and carry
            // the path beside the protected tree out to the footway.
            footway: 6.36,
            crossing: 5.94,
            drive: 'none',
            paint: '#414b5c',
            rear: [
              [5.4, [5.6, 7.1, 'gable']],
              [9, 3.2],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
