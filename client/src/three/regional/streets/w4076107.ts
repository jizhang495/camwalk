import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Lingholme Close. The southern terrace and the lower homes across the
// green follow the different EA 1 m roof profiles at 60b48e4c. A plan
// and rear photograph of No. 28 give the three-storey type, brick below
// render, boards under the windows, enclosed porch and integral garage.
// https://media.onthemarket.com/properties/9909032/1337934419/document-0.pdf
// The detached townhouse also has three storeys and its own drive.
// https://rah.co.uk/property/lingholme-close-cambridge-2/
// Both brochures are undated. EPC age bands chiefly cover 1967–75.
// https://checkmypostcode.uk/cb43hw
// Door positions, garage colours, individual finishes, height of the
// detached house and the gardens either side of the paths are estimates.
const warm = 'brick:#976449'
const cream = 'render:#e6e3d8'
const dark = 'board:#634a3d'
const tiles = 'concrete:#564e49'
const buff = 'gault:#b89b72'

// The low porches and stores at Nos. 34–37, stepping back from
// the first three houses. The pink wall in an older view of No. 36
// has since been painted white in both flanking views.
// https://www.rightmove.co.uk/house-prices/details/65046298-3024-4af6-a448-bd24aedb98a4
// https://www.rightmove.co.uk/house-prices/details/9f7ea9ae-1e7f-426c-ae6b-be78fb5abf9c
// https://www.rightmove.co.uk/house-prices/details/7a635d03-2df9-4926-adf1-99adf724e297
function lowPorch(paint: HomeChange['paint'], storePaint: HomeChange['storePaint']): HomeChange {
  return {
    wall: cream,
    sides: buff,
    upper: cream,
    paint,
    storePaint,
    // The taller dark patch below replaces the short inherited panel.
    panelFrom: 2,
    porch: 'none',
    doorStyle: 'none',
    door: 3.47,
    garden: 'open',
    glazing: 'mixed',
    lower: [[0.19, 1.79, 2, 2.27, 0.95]],
    upperWindows: [
      [0.188, 1.81, 2, 4.78, 1.08],
      [0.696, 1.17, 1, 4.78, 1.16],
    ],
    patches: [
      [0.017, 0.199, 0.02, 4.94, buff],
      [0.188, 1.88, 2.26, 3.7, dark],
    ],
    add: [
      {
        at: [2.89, 6.15, -0.99, 0],
        wing: {
          eaves: 2.44,
          roof: 'flat',
          wall: cream,
          trim: '#4f5048',
          walls: {
            front: {
              door: 0.183,
              lower: [
                [0.439, 0.38, 1, 2.12, 1.86],
                [0.764, 1.42, 0],
              ],
            },
            left: { lower: [[0.488, 0.53, 1, 2.12, 1.24]] },
            right: {},
          },
        },
      },
    ],
  }
}

// The two porch returns face opposite directions. One top light
// sits under each slope. Keep the measured steps in the footprint.
// https://www.rightmove.co.uk/house-prices/details/9e4483f6-7386-4a78-9393-a171bce30ec3
// https://www.rightmove.co.uk/house-prices/details/a3016e55-74ad-4a23-929e-b73126a3b0a5
const paired: HomeChange = {
  wall: cream,
  upper: 'board:#eeece7',
  sides: warm,
  split: 3.88,
  porch: 'none',
  doorStyle: 'none',
  garden: 'open',
  door: 2.625,
  lower: [[0.261, 1.62, 2, 2.33, 1.09]],
  upperWindows: [
    [0.353, 1.63, 2, 5.23, 1.11],
    [0.773, 1.94, 2, 5.23, 1.09],
  ],
  patches: [[0.02, 0.225, 0.02, 5.46, warm]],
  frame: '#eeebe4',
  trim: '#efece6',
  glazing: 'plain',
  gutter: '#dad6cf',
}

export default {
  tarmac: true,
  homes: [
    // The listing reduced in September 2026 shows dark casements.
    // A dark door under a tiled strip is on the right of the drive.
    // https://www.rightmove.co.uk/properties/93522657
    {
      type: 'garageTown',
      edge: 1,
      depth: 8.2,
      eaves: 8.11,
      ridge: 9.39,
      wall: warm,
      upper: cream,
      sides: warm,
      split: 2.78,
      cover: tiles,
      frame: '#393633',
      gutter: '#282729',
      trim: '#ebe8d8',
      doorStyle: 'sunburst',
      porch: 'lean',
      porchSize: [5.31, 0.69],
      porchAt: 0.5,
      hood: 'concrete:#665644',
      porchPaint: '#d5d3c9',
      garden: 'open',
      drive: 'full',
      paving: 'block',
      door: 1.35,
      paint: '#4c3e39',
      lower: [[0.658, 1.31, 2, 2.19, 1.24]],
      upperWindows: [
        [0.259, 1.23, 2, 5.25, 1.24],
        [0.64, 1.24, 2, 5.25, 1.24],
      ],
      patches: [
        [0.028, 0.264, 0.02, 8.07, warm],
        [0.972, 0.264, 0.02, 8.07, warm],
      ],
      flatBacks: true,
      homes: [['w126946672', 'R']],
    },
    // The garage sits to the right of the porch at both Nos. 29 and 30.
    // The older roof and the sequence of aprons continue to No. 26.
    // https://www.rightmove.co.uk/house-prices/details/e9cc66c6-9c77-4343-be0b-7c71947b023b
    // https://www.rightmove.co.uk/house-prices/details/5dd02268-c81c-46f9-9115-4dcc4c670ba1
    {
      type: 'garageTown',
      edge: 1,
      depth: 8.3,
      eaves: 8.2,
      ridge: 9.2,
      wall: warm,
      upper: cream,
      split: 2.61,
      cover: tiles,
      band: 'board:#44342d',
      bandAt: [2.56],
      bandHigh: 0.166,
      bandOn: 'front',
      porch: 'glazed',
      door: 1.28,
      drive: 'none',
      garden: 'open',
      paving: 'concrete',
      glazing: 'mixed',
      frame: '#e9e8df',
      paint: '#ecebe2',
      flatBacks: true,
      lower: [[0.749, 2.48, 0]],
      upperWindows: [
        [0.283, 2.05, 3, 5.12, 1.39],
        [0.749, 2.42, 3, 5.12, 1.39],
      ],
      heads: [2.22, 5.12],
      homes: [
        [
          'w430114084',
          'L',
          {
            patches: [
              [0.282, 2.09, 2.61, 7.73, dark],
              [0.978, 0.27, 0.03, 8.13, warm],
            ],
          },
        ],
        ['w430114079', 'L', { patches: [[0.282, 2.09, 2.61, 7.73, dark]], paving: 'block' }],
        [
          'w430114078',
          'L',
          {
            crossing: 3.92,
            patches: [[0.282, 2.12, 2.61, 7.73, 'plank:#795848']],
            walls: {
              rear: {
                door: 0.391,
                lower: [
                  [0.179, 1.58, 2, 2.28, 1.117],
                  [0.763, 1.79, 2, 2.26, 1.43],
                ],
                upper: [
                  [0.284, 2.17, 3, 5.07, 1.15],
                  [0.749, 1.82, 2, 5.04, 1.16],
                ],
              },
            },
          },
        ],
        [
          'w430114075',
          'L',
          {
            crossing: 3.89,
            paving: 'block',
            patches: [[0.283, 2.08, 2.61, 7.73, dark]],
            walls: {
              rear: {
                lower: [
                  [0.286, 2.27, 3, 2.24, 1.48],
                  [0.749, 1.58, 2, 2.19, 1.14],
                ],
                upper: [
                  [0.284, 2.17, 2, 5.07, 1.15],
                  [0.749, 1.82, 2, 5.04, 1.16],
                ],
              },
            },
          },
        ],
        ['w126946655', 'L', { crossing: 4.02, patches: [[0.283, 2.06, 2.61, 7.73, dark]] }],
      ],
    },
    // The lower rows opposite step past one another by about two metres.
    // The panels and broad windows carry on at the new level.
    {
      type: 'lowSemi',
      crossing: 3.99,
      edge: 3,
      depth: 7.05,
      eaves: 4.95,
      ridge: 6.5,
      wall: buff,
      cover: tiles,
      panels: 'board:#ded9cd',
      porch: 'canopy',
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      heads: [2.15, 4.52],
      tall: [1.28, 1.12],
      flatBacks: true,
      homes: [
        ['w885693267', 'L', { paint: '#334b51', garden: 'beds', flank: 'hedge' }],
        ['w885693268', 'R', { paint: '#693d38', panels: dark }],
        ['w885693269', 'L', { paint: '#42443c', garden: 'hedge' }],
        ['w885693264', 'L', { ...lowPorch('#257354', '#765f45'), crossing: 3.99 }],
        ['w885693265', 'L', lowPorch('#eeece2', '#dfdfd8')],
        ['w885693266', 'L', { ...lowPorch('#714537', '#dddcd4'), crossing: 3.88 }],
        ['w885693270', 'L', lowPorch('#e8e7da', '#494f50')],
      ],
    },
    // The upper run is reached via the transverse asphalt footway, with
    // backs to the grass path. The TL4060 1 m surface (EA 2022
    // composite) has one continuous high ridge along all five plans.
    // Keep the doors recessed beside the projecting ground-floor rooms.
    // Extend the paths to w126289973, further where it turns at the end.
    {
      type: 'steppedRow',
      crossing: 0.76,
      edge: 1,
      road: 'w126289973',
      depth: 7.95,
      eaves: 5.5,
      ridge: 6.55,
      wall: warm,
      cover: tiles,
      panels: 'board:#e2dfd6',
      porch: 'hood',
      garden: 'beds',
      drive: 'none',
      paving: 'flags',
      flatBacks: true,
      homes: [
        ['w885693263', 'R', { edge: 3, paint: '#6d3e33', rear: [2.45, 3, 'lean'] }],
        [
          'w885693262',
          'L',
          {
            setBack: 2.2,
            paint: '#434c50',
            garden: 'open',
            lower: [],
            add: [
              { at: [2.92, 6.37, -2.16, 0], wing: [2.64, 3.12, 'lean'] },
              { at: [0.09, 6.32, 7.95, 10.39], wing: [2.68, 3.18, 'lean'] },
            ],
          },
        ],
        ['w885693261', 'R', { paint: '#314844', garden: 'open' }],
        [
          'w885693260',
          'R',
          {
            ...paired,
            edge: [1, 3],
            paint: '#3c4041',
            upperWindows: [
              [0.201, 2.34, 4, 5.2, 1.09],
              [0.726, 1.65, 3, 5.22, 1.11],
            ],
            patches: [
              [0.02, 0.22, 0.11, 5.46, warm],
              [0.979, 0.235, 0.11, 5.46, warm],
            ],
            front: {
              eaves: 2.47,
              ridge: 3.83,
              roof: 'lean',
              wall: cream,
              walls: { front: { lower: [[0.36, 0.59, 1, 2.13, 1.21]] }, right: { door: 0.63 }, left: {} },
            },
          },
        ],
        [
          'w885693259',
          'L',
          {
            ...paired,
            crossing: 0.02,
            edge: [3, 5],
            paint: '#684332',
            front: {
              eaves: 2.47,
              ridge: 3.83,
              roof: 'lean',
              wall: cream,
              walls: {
                front: { lower: [[0.489, 1.89, 3, 2.13, 1.34]] },
                left: { door: 0.63, lower: [[0.16, 0.44, 1, 2.15, 1.04]] },
                right: {},
              },
            },
            rear: 2.6,
          },
        ],
      ],
    },
  ],
  // The garage row faces the mapped access off the western turning head.
  blocks: [
    [
      'w185133390',
      'store',
      { front: 0, wall: buff, garageDoor: '#dad8cf', walls: { 0: ['GGGGGGG'] }, cover: 'felt:#555a5b' },
    ],
  ],
} satisfies StreetStudy
