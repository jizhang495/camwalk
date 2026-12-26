import type { StreetStudy } from '../streetStudies'

// Newmarket Road, north side between River Lane and the retail park.
// Cambridge City Council, Riverside and Stourbridge Common appraisal, 2012.
// https://www.greatercambridgeplanning.org/media/eryhzohw/riverside-and-stourbridge-common-conservation-area-appraisal.pdf
// Footprints and EA heights at 774e0cc2a. Match party lines and keep the
// narrow pavement clear. Finishes, upstairs subdivisions and shop joinery
// inferred. Mapped services take precedence over unrecorded rear additions.
export default {
  homes: [
    {
      type: 'plainRow',
      edge: 0,
      depth: 7.1,
      eaves: 4.95,
      ridge: 6.45,
      heads: [2.26, 4.49],
      tall: [1.38, 1.24],
      wall: 'gault:#bfa97e',
      cover: 'slate:#625f5d',
      stack: 'far',
      pots: 3,
      outrigger: false,
      rear: [2.55, 3.28, 'lean'],
      garden: 'none',
      homes: [
        ['w1424742622', 'R', { paint: '#354e45', upperWindows: [[0.6, 1.12, 1]], rear: [4.7, 5.6, 'shed'] }],
        ['w137326159', 'L', { paint: '#50302b', wall: 'painted:#eae7dc', doorStyle: 'fan' }],
        [
          'w1424742623',
          'R',
          {
            edge: 2,
            paint: '#2e3940',
            upperWindows: [
              [0.22, 0.76, 1],
              [0.69, 1.07, 1],
            ],
          },
        ],
        ['w1424742624', 'L', { paint: '#dcd9cf', wall: 'gault:#b1a07d', glazing: 'plain' }],
      ],
    },
    {
      type: 'shopRow',
      edge: 2,
      depth: 7.6,
      eaves: 5.2,
      ridge: 6.7,
      heads: [2.29, 4.8],
      tall: [1.35, 1.37],
      outrigger: false,
      rear: 2.85,
      wall: 'painted:#ddd5c6',
      doorStyle: 'panel',
      paint: '#3e3937',
      garden: 'none',
      shop: { paint: '#3d4446', fascia: '#59332d', door: 'middle', stall: 0.48 },
      upperWindows: [
        [0.18, 1.16, 1],
        [0.51, 1.16, 1],
        [0.82, 1.16, 1],
      ],
      homes: [['w1424742625', 'L']],
    },
    // No. 247. Listed 3 February 1994. The list fixes the right hand entrance,
    // left stack, sash arrangement, two-light dormer and tiled mansard.
    // https://historicengland.org.uk/listing/the-list/list-entry/1300768
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5,
      ridge: 8.1,
      knee: [1.94, 1.12],
      cover: 'plain:#7c503d',
      wall: 'gault:#c5ad7f',
      dentil: 'gault:#c7af85',
      stack: 'far',
      stackWall: 'gault:#af966f',
      pots: 3,
      doorStyle: 'panel',
      paint: '#384842',
      heads: [2.31, 4.57],
      tall: [1.55, 1.48],
      glazing: 'bars',
      lower: [[0.62, 1.19, 1]],
      upperWindows: [[0.62, 1.19, 1]],
      dormers: [[0.54, 1.26, 2]],
      outrigger: false,
      garden: 'none',
      homes: [['w137326157', 'R']],
    },
    // East of the retail access, looking across to the shops. The first
    // property wraps back around a court. The broad shop near the other end
    // has a low rear wing along the service drive, visible in the height data.
    {
      type: 'shopRow',
      edge: 0,
      depth: 7,
      eaves: 5.05,
      ridge: 6.5,
      outrigger: false,
      garden: 'none',
      doorStyle: 'none',
      wall: 'gault:#bba67d',
      cover: 'slate:#606064',
      heads: [2.27, 4.57],
      tall: [1.4, 1.31],
      homes: [
        [
          'w137326151',
          'L',
          {
            rear: { eaves: 3.07, roof: 'flat', wall: 'brick:#926e58' },
            paint: '#443630',
            doorStyle: 'panel',
            shop: { paint: '#43473d', door: 'left', stall: 0.56, round: 1.9 },
            upperWindows: [
              [0.27, 1.14, 1],
              [0.74, 1.14, 1],
            ],
            walls: {
              left: {
                lower: [[0.53, 1.08, 1]],
                upper: [
                  [0.27, 1.05, 1],
                  [0.69, 1.05, 1],
                ],
              },
            },
          },
        ],
        [
          'w137326138',
          'R',
          {
            wall: 'painted:#e6e2d5',
            shop: { paint: '#415844', door: 'right', stall: 0.4, awning: '#435746' },
            upperWindows: [[0.54, 1.3, 2]],
          },
        ],
        [
          'w137326148',
          'L',
          {
            shop: { paint: '#435464', fascia: '#2f3e47', door: 'left', stall: 0.61 },
            upperWindows: [[0.53, 1.24, 1]],
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 0,
      depth: 7,
      eaves: 5.05,
      ridge: 6.5,
      heads: [2.25, 4.58],
      tall: [1.43, 1.29],
      pots: 3,
      outrigger: false,
      garden: 'none',
      homes: [
        ['w137326143', 'R', { paint: '#712c2a', wall: 'gault:#b69c74' }],
        ['w137326149', 'L', { paint: '#374c40', wall: 'painted:#e4dece' }],
      ],
    },
    {
      type: 'shopRow',
      edge: 0,
      garden: 'none',
      outrigger: false,
      homes: [
        [
          'w137326154',
          'R',
          {
            eaves: 5.3,
            ridge: 7.1,
            depth: 7.7,
            rear: { eaves: 2.92, roof: 'flat', wall: 'brick:#945e4c' },
            wall: 'painted:#d8d5c5',
            paint: '#474140',
            shop: { paint: '#494b51', fascia: '#2d3955', door: 'middle', stall: 0.43 },
            upperWindows: [
              [0.17, 1.44, 2],
              [0.5, 1.44, 2],
              [0.83, 1.44, 2],
            ],
          },
        ],
        [
          'w137326145',
          'L',
          {
            eaves: 5.9,
            ridge: 7.6,
            wall: 'brick:#99634c',
            doorStyle: 'none',
            shop: { paint: '#37393a', fascia: '#494543', door: 'left', stall: 0.33 },
            upperWindows: [
              [0.27, 1.63, 2],
              [0.73, 1.63, 2],
            ],
            walls: { left: { upper: [[0.54, 1.09, 2]] } },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 5.8,
      ridge: 7.2,
      outrigger: false,
      garden: 'none',
      wall: 'gault:#c2ab7f',
      pots: 4,
      cover: 'slate:#67686a',
      homes: [
        [
          'w137326153',
          'RLL',
          {
            each: {
              0: { paint: '#48594c', doorStyle: 'fan' },
              1: { paint: '#613835', wall: 'painted:#e6e3dc' },
              2: { paint: '#343d4b', glazing: 'plain' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
