import type { StreetStudy } from '../streetStudies'

// Western Barton Road approach. The north side backs onto the Stukeley
// plots. Large detached houses in staggered gardens.
// https://www.greatercambridgeplanning.org/media/sglbrhgx/suburbs-and-approaches-barton-road.pdf
// OSM wings and the EA 2022 composite give the scale. Doors, materials,
// driveways, roof junctions and stacks are estimates unless noted. Hold
// the north gardens behind the separate cycleway w1580780539.
export default {
  homes: [
    {
      type: 'gabledDetached',
      garden: 'open',
      drive: 'front',
      paving: 'gravel',
      screen: false,
      bins: false,
      footway: 17.4,
      homes: [
        [
          'w175888426',
          'R',
          {
            edge: 3,
            eaves: 4.9,
            ridge: 7.9,
            wall: 'brick:#a5694d',
            paint: '#355047',
            cover: 'plain:#81513e',
            stack: 'door',
          },
        ],
        [
          'w175888421',
          'L',
          {
            edge: 5,
            eaves: 6.3,
            ridge: 8.6,
            wall: 'brick:#a45843',
            upper: 'dash:#ded1b8',
            cover: 'plain:#96543e',
            paint: '#673839',
            stack: 'far',
            rear: [5.43, 7.81, 'hip'],
          },
        ],
      ],
    },
    {
      type: 'detached',
      garden: 'open',
      drive: 'front',
      paving: 'block',
      screen: false,
      bins: false,
      footway: 17.4,
      homes: [
        [
          'w175888415',
          'L',
          {
            edge: 3,
            eaves: 6.5,
            ridge: 8.6,
            wall: 'render:#dfd7c5',
            cover: 'plain:#905033',
            paint: '#323b4b',
            stack: 'both',
            porch: 'hood',
            upperWindows: [
              [0.14, 1.3, 2],
              [0.42, 1.77, 3],
              [0.79, 2.1, 3],
            ],
          },
        ],
        [
          'w175888411',
          'R',
          {
            edge: 7,
            eaves: 5.6,
            ridge: 8,
            wall: 'brick:#a7644a',
            upper: 'render:#e6dece',
            paint: '#415768',
            cover: 'plain:#79483e',
            depth: 6.33,
            rear: [4.56, 7.06, 'hip'],
            lower: [[0.34, 1.54, 2]],
            upperWindows: [
              [0.16, 1.66, 3],
              [0.41, 1.39, 2],
              [0.77, 2.35, 4],
            ],
          },
        ],
      ],
    },
    {
      type: 'timberedSemi',
      garden: 'open',
      drive: 'front',
      paving: 'gravel',
      screen: false,
      bins: false,
      footway: 17.4,
      homes: [
        [
          'w175888431',
          'C',
          {
            edge: 3,
            eaves: 5.6,
            ridge: 7.5,
            wall: 'brick:#aa6347',
            upper: 'dash:#e6dcc2',
            cover: 'plain:#874837',
            paint: '#355047',
            bay: { twin: true, wide: 3.69 },
            stack: 'both',
            lower: [
              [0.35, 1.67, 3],
              [0.65, 1.67, 3],
            ],
            upperWindows: [
              [0.36, 1.69, 3],
              [0.64, 1.69, 3],
            ],
          },
        ],
      ],
    },
    // South side, between Gough Way and Bin Brook. No. 97 is drawn in
    // blocks/w175888407 with the angled sweep over its garage.
    {
      type: 'detached',
      bay: false,
      garden: 'hedge',
      drive: 'front',
      screen: false,
      bins: false,
      paving: 'gravel',
      gutter: '#393332',
      homes: [
        // Bidwells' 2026 listing, frontage and aerial. Integrated garage
        // at the east end, with a second tier of lights over the landing.
        // https://www.onthemarket.com/details/19589601/
        [
          'w175888429',
          'C',
          {
            edge: 1,
            eaves: 5.92,
            ridge: 8.72,
            wall: 'brick:#be744e',
            cover: 'agedClay:#8d654a',
            crest: '#82604d',
            trim: '#80604a',
            lintel: undefined,
            stackWall: 'brick:#98553d',
            stack: 'both',
            pots: 0,
            stackLong: 1.23,
            stackIn: 3.5,
            stackHigh: 1.34,
            door: 9.85,
            doorStyle: 'panel',
            sideLight: false,
            paint: '#543727',
            porch: 'hood',
            hood: '#443b38',
            porchSize: [4.05, 1.04],
            porchFoot: 'posts',
            porchPaint: '#3c3129',
            glazing: 'bars',
            frame: '#edeadc',
            sill: '#c4b59c',
            heads: [2.39, 5.37],
            tall: [1.41, 1.43],
            lower: [
              [0.091, 2.9, 0],
              [0.294, 2.52, 4],
              [0.409, 0.59, 1],
              [0.537, 0.59, 1],
              [0.68, 0.72, 1, 2.08, 1.04],
              [0.821, 2.43, 4],
            ],
            upperWindows: [
              [0.09, 1.96, 3],
              [0.246, 1.65, 3],
              [0.357, 1.25, 2],
              [0.478, 1.21, 2],
              [0.639, 2.42, 4],
              [0.639, 1.18, 2, 3.83, 0.64],
              [0.821, 2.43, 4],
            ],
            add: [
              {
                at: [14.85, 19.4, 9.76, 15.3],
                wing: { eaves: 2.85, ridge: 4.1, roof: 'hip', glazed: true },
              },
            ],
            // The two entrances to the forecourt and the hedge between
            // them are drawn separately in places/bartonDrives.
            garden: 'open',
            drive: 'full',
            footway: 10,
          },
        ],
        // The side extension and renewed gravel at 109 are described in
        // the South Newnham street appraisal (Area B, p. 9). White walls
        // and the brown tiles show on the right in the aerial of 107.
        [
          'w175888452',
          'C',
          {
            edge: 1,
            stretch: [2.1, 0],
            main: [2.1, 14.9],
            side: {
              eaves: 5.18,
              ridge: 7.1,
              roof: 'hip',
              walls: { front: { lower: [[0.5, 1.05, 2]], upper: [[0.5, 1.05, 2]] } },
            },
            add: [{ at: [4.63, 9.3, 8, 10.5], wing: [5.23, 7.35, 'hip'] }],
            eaves: 5.55,
            ridge: 8.34,
            wall: 'render:#eee9e0',
            cover: 'plain:#774b39',
            stack: 'both',
            stackIn: 2.46,
            pots: 2,
            door: 8.12,
            porch: 'hood',
            porchPaint: '#e4e3dc',
            paint: '#354650',
            garden: 'open',
            drive: 'full',
            lower: [
              [0.331, 2.31, 4],
              [0.793, 2.23, 4],
            ],
            upperWindows: [
              [0.331, 2.17, 4],
              [0.548, 1.18, 2],
              [0.793, 2.11, 4],
            ],
          },
        ],
        // 111. A neo-Georgian relative of the hipped house opposite
        // (Barton Road appraisal, pp. 14–15). Low flat wing on the east.
        [
          'w175888419',
          'C',
          {
            edge: 8,
            eaves: 5.86,
            ridge: 8.34,
            depth: 9.51,
            main: [-0.1, 13.5],
            side: { eaves: 2.84, garage: true, paint: '#405143' },
            rear: [5.55, 8.04, 'hip'],
            wall: 'brick:#9b5845',
            cover: 'plain:#755340',
            glazing: 'sash',
            frame: '#efeadd',
            sill: '#e9e3d3',
            lintel: 'brick:#ae6045',
            doorStyle: 'fan',
            paint: '#314339',
            porch: 'hood',
            porchSize: [2.02, 0.82],
            hood: '#656461',
            porchPaint: '#eee9d9',
            stack: 'both',
            stackIn: 2.02,
            pots: 3,
            garden: 'open',
            // Two gaps. Keep the left-hand drive clear of the wing.
            fences: [
              ['hedge', [-1.04, -12.61], [5.2, -15.43], 1.35],
              ['hedge', [8.65, -16.88], [14.84, -19.56], 1.35],
              ['hedge', [14.84, -19.56], [14.84, -1.02], 1.45],
            ],
            lower: [
              [0.11, 1.24, 2],
              [0.302, 1.24, 2],
              [0.698, 1.24, 2],
              [0.89, 1.24, 2],
            ],
            upperWindows: [
              [0.11, 1.19, 2],
              [0.302, 1.19, 2],
              [0.5, 1.19, 2],
              [0.698, 1.19, 2],
              [0.89, 1.19, 2],
            ],
          },
        ],
      ],
    },
    // The aerial in the 2026 sale of 97 shows the red-brick south wall
    // at 99. Wide white casements above a lower garden room with two
    // projecting wings, each glazed down to the terrace.
    // https://www.cheffins.co.uk/residential/property/5-bed-barton-road-cambridge-cb3-34934890
    {
      type: 'detached',
      homes: [
        [
          'w175888402',
          'C',
          {
            edge: 3,
            depth: 7.56,
            eaves: 5.38,
            ridge: 7.53,
            roof: 'gable',
            cover: 'agedClay:#875e4b',
            wall: 'brick:#a86249',
            stack: 'both',
            stackIn: 2.76,
            stackLong: 0.86,
            pots: 0,
            paint: '#334354',
            frame: '#f1f1eb',
            gutter: '#514943',
            garden: 'hedge',
            bins: false,
            screen: false,
            bay: false,
            glazing: 'bars',
            porch: 'gable',
            porchSize: [2.1, 1.13],
            door: 9.76,
            lower: [
              [0.125, 2.35, 4],
              [0.355, 2.06, 3],
              [0.775, 2.24, 4],
              [0.924, 1.29, 2],
            ],
            upperWindows: [
              [0.13, 2.31, 4],
              [0.351, 2.19, 4],
              [0.626, 2.19, 4],
              [0.85, 2.31, 4],
            ],
            walls: {
              left: { lower: [[0.57, 1.7, 3]], upper: [[0.51, 1.56, 3]] },
              right: { lower: [[0.43, 1.42, 2]], upper: [[0.49, 1.56, 3]] },
              rear: {
                upper: [
                  [0.14, 2.39, 4],
                  [0.355, 2.39, 4],
                  [0.65, 2.39, 4],
                  [0.86, 2.39, 4],
                ],
              },
            },
            rear: {
              eaves: 2.72,
              ridge: 3.92,
              roof: 'hip',
              walls: {
                rear: { lower: [[0.5, 2.76, 4, 2.32, 2.16]] },
                right: { lower: [[0.58, 1.93, 3, 2.32, 2.16]] },
              },
            },
            add: [
              {
                at: [12.15, 16.66, 7.56, 13.08],
                wing: {
                  eaves: 2.71,
                  ridge: 3.9,
                  roof: 'hip',
                  walls: {
                    rear: { lower: [[0.5, 2.76, 4, 2.32, 2.16]] },
                    left: { lower: [[0.58, 1.93, 3, 2.32, 2.16]] },
                  },
                },
              },
              {
                at: [4.53, 12.15, 7.56, 9.74],
                wing: {
                  eaves: 2.66,
                  ridge: 3.91,
                  roof: 'lean',
                  walls: {
                    rear: {
                      lower: [
                        [0.22, 2.45, 4, 2.36, 2.19],
                        [0.78, 2.45, 4, 2.36, 2.19],
                      ],
                    },
                  },
                },
              },
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w175888413',
      'gardenCourt',
      {
        front: 3,
        eaves: 6.6,
        ridge: 8.6,
        glazing: 'bars',
        sill: '#eee5d5',
        lintel: 'render:#e4dac6',
        wall: 'brick:#9d5440',
        cover: 'plain:#794432',
        roof: 'hip',
        floors: 2,
        door: '#355047',
        canopy: 'hood',
        usual: ['wnw', 'wwW'],
        pitch: 3.52,
        bay: [2.78, 0.88],
        bands: [[3.27, 0.13, 'render:#e4dac6']],
        head: 2.47,
        sizes: { w: [1.19, 1.59, 2], W: [1.83, 1.62, 3] },
        walls: { 1: ['W', 'C'], 3: ['w', 'D'], 5: ['W', 'C'], 6: ['wWwnw', 'wwWww'] },
        gablets: [
          [1, 0.5, 4.38, 2.06],
          [5, 0.5, 3.94, 2.02],
        ],
        stacks: [
          [-1.69, 5.4, 4],
          [5.93, 6.84, 4],
        ],
        paths: false,
      },
    ],
    [
      'w175888440',
      'gardenCourt',
      {
        front: 3,
        eaves: 5.8,
        ridge: 7.4,
        floors: 2,
        wall: 'brick:#b77955',
        upper: 'board:#e2d7bd',
        cover: 'concrete:#73584b',
        roof: 'hip',
        glazing: 'top',
        door: '#323b4b',
        usual: ['wW', 'Ww'],
        walls: { 0: ['nwWw', 'WwwW'], 1: ['W', 'W'], 3: ['wn', 'Dw'], 7: ['w', 'w'] },
        stacks: [[4.18, 6.9, 3]],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
