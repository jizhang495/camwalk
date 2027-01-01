import type { StreetStudy } from '../streetStudies'

// Green End Road beyond the bend. Local roof profiles use the Environment
// Agency surface and terrain models. There are shared party walls in each pair.
const dark = '#383128'
const white = '#edece7'

export default {
  homes: [
    // D10 B185. The front at 77 has two windows, with the door in the
    // return beside the gate. The later sale next door still shows this face.
    // https://www.rightmove.co.uk/house-prices/details/ded63cad-b432-4d1d-af3f-acffa9f5b17c
    // https://www.rightmove.co.uk/house-prices/details/f68d4469-c708-4c19-91d9-b5c14a43b4b4
    {
      type: 'bungalow',
      edge: 1,
      eaves: 2.708,
      ridge: 5.864,
      roof: 'hip',
      cover: 'slate:#666568',
      trim: dark,
      gutter: dark,
      stack: 'both',
      stackWall: 'gault:#8f765d',
      stackBand: 'brick:#984d35',
      stackIn: 1.381,
      stackHigh: 0.741,
      pots: 2,
      wall: 'dash:#e4dfd2',
      quoins: 'brick:#a95e42',
      plinth: 'brick:#a86043',
      frame: '#49372b',
      glazing: 'top',
      lower: [
        [0.258, 1.718, 3],
        [0.742, 1.584, 3],
      ],
      heads: [2.493, 5.009],
      tall: [1.52, 1.213],
      porch: 'none',
      doorStyle: 'none',
      door: -0.642,
      garden: 'open',
      drive: 'side',
      paving: 'concrete',
      bins: false,
      homes: [
        [
          'w130125955',
          'R',
          {
            walls: {
              right: {
                door: 0.334,
                lower: [
                  [0.593, 0.671, 1, 2.174, 0.923],
                  [0.832, 0.769, 1, 2.174, 1.247],
                ],
              },
            },
          },
        ],
        [
          'w430102631',
          'L',
          {
            frame: white,
            garden: 'hedge',
            stack: 'left',
            walls: {
              left: { door: 0.577, lower: [[0.238, 1.147, 2]] },
            },
          },
        ],
      ],
    },
    // White up-and-over door seen at the end of the side drive.
    {
      type: 'garage',
      edge: 1,
      eaves: 2.391,
      ridge: 2.391,
      wall: 'render:#d5c6af',
      paint: white,
      trim: dark,
      gutter: dark,
      homes: [['w1546992511', 'C']],
    },

    // D10 B225. White casements and pale ochre roughcast at the left of
    // the off-licence. The 2019 photograph confirms the two side lights.
    // https://www.geograph.org.uk/photo/2794956
    // https://www.geograph.org.uk/photo/6754202
    {
      type: 'hoodedRow',
      edge: 0,
      eaves: 5.359,
      ridge: 8.216,
      roof: 'hip',
      cover: 'concrete:#575044',
      wall: 'dash:#bba177',
      upper: 'dash:#b99f75',
      quoins: false,
      trim: white,
      gutter: '#e2dfd4',
      frame: white,
      stack: 'far',
      stackWall: 'brick:#825140',
      stackHigh: 1.129,
      pots: 1,
      door: 0.994,
      doorStyle: 'half',
      porch: 'none',
      paint: '#342924',
      bay: { at: 0.685, wide: 2.594, out: 0.623, hipRise: 0.543 },
      upperWindows: [
        [0.202, 0.746, 1],
        [0.687, 1.646, 3],
      ],
      tall: [1.238, 1.266],
      heads: [2.292, 4.984],
      drive: 'none',
      garden: 'picket',
      homes: [
        [
          'w879060067',
          'R',
          {
            // The low side room stops behind the picket fence on the
            // approach to the red brick gateposts.
            add: [
              {
                at: [5.883, 7.185, 4.529, 8.171],
                wing: {
                  eaves: 2.859,
                  roof: 'flat',
                  wall: 'dash:#bda684',
                  trim: '#635850',
                  walls: {
                    front: { lower: [[0.52, 0.617, 1, 2.186, 0.946]] },
                    right: { lower: [[0.47, 1.169, 2, 2.28, 1.033]] },
                  },
                },
              },
            ],
            walls: {
              right: {
                lower: [],
                upper: [
                  [0.295, 0.78, 1],
                  [0.711, 0.856, 1],
                ],
              },
            },
          },
        ],
        ['w879060068', 'L', { paint: '#4b483d', stack: 'none', garden: 'hedge' }],
      ],
    },

    // D10 B225. No. 165 has a low, tiled utility room, a glazed side
    // door and a broad opening from the garden. No. 163 was replaced
    // after the archived view. Its street detailing is inferred.
    // https://www.rightmove.co.uk/house-prices/details/c0047ae2-79a6-4519-8741-697c10b324bb
    // https://democracy.cambridge.gov.uk/documents/s49505/Appendix1GreaterCambridgeHT5YSDocumentFINAL2.pdf#page=373
    {
      type: 'detached',
      edge: 0,
      eaves: 5.228,
      ridge: 7.615,
      roof: 'hip',
      cover: 'concrete:#674c3e',
      crest: '#72523e',
      stack: 'none',
      wall: 'gault:#c1a47d',
      frame: white,
      trim: white,
      gutter: dark,
      heads: [2.276, 4.958],
      tall: [1.289, 1.158],
      glazing: 'top',
      bay: false,
      door: 4.395,
      doorStyle: 'half',
      paint: white,
      porch: 'hood',
      lower: [
        [0.196, 1.842, 3],
        [0.786, 1.516, 2],
      ],
      upperWindows: [
        [0.195, 1.513, 2],
        [0.474, 0.891, 1],
        [0.777, 1.599, 2],
      ],
      walls: {
        rear: {
          lower: [[0.746, 2.618, 4, 2.216, 2.132]],
          upper: [
            [0.216, 1.171, 2, 4.868, 1.136],
            [0.516, 0.924, 1, 4.863, 1.169],
            [0.815, 1.378, 2, 4.899, 1.113],
          ],
        },
        left: { lower: [], upper: [] },
      },
      add: [
        {
          at: [4.79, 9.011, 9.805, 12.438],
          wing: {
            roof: 'lean',
            eaves: 2.577,
            ridge: 3.468,
            trim: white,
            walls: {
              rear: { lower: [[0.481, 1.728, 2, 2.249, 1.013]] },
              left: { door: 0.511 },
              right: { lower: [] },
            },
          },
        },
      ],
      garden: 'open',
      drive: 'full',
      paving: 'gravel',
      bins: false,
      screen: false,
      homes: [['w135919632', 'L']],
    },
    {
      type: 'detached',
      edge: 0,
      eaves: 5.48,
      ridge: 7.98,
      roof: 'hip',
      cover: 'concrete:#564c43',
      wall: 'gault:#d0b998',
      upper: 'render:#e4dac7',
      stack: 'none',
      frame: '#504a43',
      trim: '#ede4d6',
      gutter: dark,
      bay: false,
      door: 4.682,
      doorStyle: 'half',
      paint: '#3e524c',
      porch: 'hood',
      glazing: 'plain',
      lower: [
        [0.216, 1.965, 3],
        [0.779, 1.925, 3],
      ],
      upperWindows: [
        [0.216, 1.758, 3],
        [0.5, 1.068, 2],
        [0.779, 1.683, 3],
      ],
      drive: 'front',
      paving: 'block',
      // Set the hedge back through the bend, continuing only the drive to the footway.
      footway: 6.64,
      crossing: 6.13,
      garden: 'hedge',
      bins: false,
      screen: false,
      homes: [['w135919633', 'L']],
    },
    // D10 B262. The narrow terrace shares No. 190’s ridgeline. Its
    // rear neighbour faces the driveway through the gap beside Shan’s.
    // https://www.geograph.org.uk/photo/4270377
    // https://democracy.cambridge.gov.uk/documents/s58412/2101791FUL%20-%20Report.pdf#page=1
    {
      type: 'detached',
      edge: 2,
      eaves: 5.345,
      ridge: 7.781,
      roof: 'gable',
      cover: 'slate:#504c47',
      wall: 'painted:#e3decb',
      trim: '#aca997',
      gutter: '#665d50',
      frame: white,
      stack: 'none',
      bay: false,
      door: 0.726,
      doorStyle: 'panel',
      paint: '#284037',
      porch: 'none',
      glazing: 'top',
      lower: [[0.668, 1.376, 2]],
      upperWindows: [[0.497, 1.44, 2]],
      walls: { left: { lower: [], upper: [] }, right: { lower: [], upper: [] } },
      drive: 'none',
      garden: 'paved',
      bins: false,
      screen: false,
      homes: [['w135931077', 'L']],
    },
    {
      type: 'detached',
      edge: 3,
      eaves: 5.248,
      ridge: 6.987,
      roof: 'gable',
      ridges: 'across',
      cover: 'slate:#58504a',
      wall: 'gault:#a68e72',
      upper: 'painted:#d9d2b9',
      trim: '#dcdbd3',
      frame: white,
      gutter: dark,
      stack: 'none',
      bay: false,
      door: 1.542,
      doorStyle: 'half',
      paint: '#453e34',
      porch: 'none',
      glazing: 'top',
      lower: [[0.543, 1.162, 2]],
      upperWindows: [
        [0.284, 0.83, 1],
        [0.573, 1.247, 2],
      ],
      walls: { left: { lower: [], upper: [] } },
      drive: 'none',
      garden: 'paved',
      screen: false,
      bins: false,
      homes: [['w135931075', 'L']],
    },
  ],
} satisfies StreetStudy
