import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Hartington Grove, across from the meeting house. The long rear
// gardens are south. Keep the private garden ends open to separate
// study and take the door paths to the street on the north side.
// Street index and the 2019 Savills particulars farther along the same
// side show local villa and terrace forms. Yellow gault, red dressings,
// arched doors, sash bays, tiled paths and low brick walls are based
// on those examples. The north side has more space between houses and
// noticeably lower EA roof ranges. Its finishes are less certain.
// https://capturingcambridge.org/projects/queen-ediths/hartington-grove/
// https://assets.savills.com/properties/GBCARSCAS190180/CAS190180_CAS19003402.PDF
// https://heritage.quaker.org.uk/files/Cambridge%20Hartington%20Grove%20LM.pdf
// Checked 26 December 2026. Use the other half of the pair for the
// missing EA height at w176954418. Estimates include divisions in the
// long ring, storeys of rear additions, glazing and front boundaries.
const light = 'gault:#c3ad83'
const warm = 'gault:#b49e74'
const red = 'brick:#9b6047'
const slate = 'slate:#5e6066'
const cream = 'render:#e7dfca'
const villa = {
  wall: light,
  cover: slate,
  lintel: red,
  arch: 'segment',
  dentil: red,
  porch: 'round',
  band: red,
  bandOn: 'front',
  gutter: '#343638',
  outrigger: false,
  flatBacks: true,
  garden: 'wall',
  gardenWall: warm,
  paving: 'tiles',
  drive: 'none',
  rear: [5.07, 6.36, 'gable'],
} satisfies HomeChange
const north = {
  edge: 0,
  wall: 'brick:#aa7956',
  cover: 'concrete:#655347',
  trim: '#eae6db',
  gutter: '#454542',
  garden: 'beds',
  drive: 'front',
  paving: 'gravel',
  porch: 'hood',
  glazing: 'top',
  screen: true,
  flatBacks: true,
} satisfies HomeChange

export default {
  // Dark walks on both approaches to the bend by No. 100, April 2026.
  // https://www.google.com/maps/@?api=1&map_action=pano&pano=INcJX6B8ir6W1obJVVntfQ&heading=145&pitch=-10&fov=90
  tarmac: true,
  homes: [
    // West of the long run. The extensions behind the bays are already
    // captured in the rings and the second pair has a deeper main range.
    {
      ...villa,
      type: 'stoneBayRow',
      edge: 4,
      eaves: 5.9,
      ridge: 7.8,
      depth: 8.77,
      rear: [
        [5.22, [4.93, 6.2, 'gable']],
        [3.16, [2.67, 3.16, 'lean']],
      ],
      homes: [
        ['w176954416', 'R', { paint: '#4f413c', garden: 'privet', paving: 'flags', doorStyle: 'stained' }],
      ],
    },
    {
      ...villa,
      type: 'redBayRow',
      eaves: 5.57,
      ridge: 7.38,
      depth: 9.18,
      wall: warm,
      homes: [
        ['w176954415', 'L', { edge: 4, paint: '#394e54', garden: 'wall', loft: ['light'] }],
        [
          'w176954425',
          'R',
          {
            edge: 2,
            paint: '#6b362f',
            garden: 'hedge',
            drive: 'front',
            paving: 'gravel',
            rear: [2.7, 3.41, 'lean'],
          },
        ],
      ],
    },
    {
      ...villa,
      type: 'tallBayRow',
      eaves: 6,
      ridge: 7.5,
      depth: 9.02,
      wall: 'gault:#bfab82',
      doorStyle: 'stained',
      homes: [
        [
          'w176954427',
          'L',
          {
            edge: 6,
            paint: '#313f55',
            bay: { paint: '#e4ddcb', moulded: true },
            rear: [
              [3.95, [5.03, 6.33, 'gable']],
              [2.15, 2.83],
            ],
          },
        ],
        [
          'w176954418',
          'R',
          {
            edge: 4,
            paint: '#435448',
            garden: 'privet',
            footway: 5.15,
            crossing: 4.68,
            bay: { paint: '#eeeade', moulded: true },
            paving: 'flags',
          },
        ],
      ],
    },
    // A continuous 33.32 m front. Match the western and eastern ends
    // to the breaks in the rear wall rather than forcing equal plots.
    {
      ...villa,
      type: 'tallBayRow',
      edge: 14,
      eaves: 6.1,
      ridge: 8.7,
      depth: 8.01,
      at: [5.14, 10.73, 16.69, 22.12, 27.73],
      wall: 'gault:#b7a27d',
      doorStyle: 'stained',
      bandHigh: 0.115,
      rear: [
        [4.14, [5.1, 6.32, 'gable']],
        [3.52, [2.78, 3.48, 'lean']],
        [3.09, 2.71],
      ],
      keys: true,
      cogged: 'both',
      bay: { wide: 2.35, paint: '#e8e2d4', moulded: true },
      homes: [
        [
          'w176954413',
          'LRLRLR',
          {
            each: {
              // No. 98. Return the low palings beside the drive to 98A.
              // The automatic divider would run down the middle of the
              // drive. Keep the original tiled path and gate positions.
              0: {
                paint: '#3b4b56',
                wall: 'render:#e4ded1',
                garden: 'open',
                panes: [2, 1],
                fences: [
                  ['picket', [-0.61, -8.2], [0.42, -8.18], 0.9],
                  ['picket', [1.48, -8.16], [5.06, -8.08], 0.9],
                  ['picket', [-0.57, -8.17], [-0.57, -0.08], 0.9],
                ],
              },
              1: { paint: '#763b34', paving: 'flags', garden: 'privet', loft: ['light'] },
              2: { paint: '#394b43', garden: 'rail', doorStyle: 'fan', bay: { paint: '#ddd3b9' } },
              3: { paint: '#344766', porch: 'round', scraper: true },
              4: { paint: '#544439', garden: 'privet', paving: 'flags', glazing: 'top' },
              5: { paint: '#314b55', garden: 'wall', loft: ['lights'], bay: { paint: '#efebe0' } },
            },
          },
        ],
      ],
    },
    // Two pairs turning towards the east. The final kitchen reaches
    // substantially farther down the garden than its neighbour.
    {
      ...villa,
      type: 'stoneBayRow',
      edge: 4,
      eaves: 6.45,
      ridge: 8.19,
      depth: 9.23,
      wall: light,
      lintel: cream,
      keys: true,
      bandHigh: 0.1,
      upperWindows: [
        [0.21, 0.86, 1],
        [0.66, 1.24, 1],
      ],
      homes: [
        ['w176954428', 'L', { paint: '#723f3d', garden: 'rail', paving: 'flags', loft: ['light'] }],
        // No. 100. The drive passes on the right of its hedge. Positions
        // and heights estimated. See hartingtonYard for the sources.
        [
          'w176954421',
          'R',
          {
            paint: '#3d5155',
            doorStyle: 'fan',
            wall: 'brick:#a04e38',
            garden: 'open',
            fences: [
              ['hedge', [0.05, -8.925], [4.2, -8.49], 0.98],
              ['hedge', [5.32, -8.375], [6.01, -8.305], 0.94],
              ['wall', [0.145, -8.69], [0.145, -1.07], 0.72],
            ],
          },
        ],
      ],
    },
    {
      ...villa,
      type: 'tallBayRow',
      edge: 2,
      eaves: 6.4,
      ridge: 8.46,
      depth: 9.19,
      wall: warm,
      doorStyle: 'stained',
      rear: [
        [5.96, [5.23, 6.53, 'gable']],
        [4.52, [2.65, 3.44, 'lean']],
      ],
      homes: [
        ['w176954429', 'L', { paint: '#3f5344', garden: 'hedge', bay: { moulded: true } }],
        ['w176954420', 'R', { paint: '#334558', garden: 'wall', paving: 'flags', bay: { paint: '#ded6c2' } }],
      ],
    },
    // Four 1980s houses west of the meeting house, as described in
    // Friends of Rock Road Library's 2021 walk, p. 3. The two central
    // OSM rings share a side despite being listed as detached. Keep that join and
    // leave the deep front gardens clear on the approach to the bend.
    // https://friendsofrockroadlibrary.wordpress.com/wp-content/uploads/2021/11/coleridge_frrl_kyp_quiz_4.pdf
    {
      ...north,
      type: 'detached',
      eaves: 5.4,
      ridge: 7.1,
      depth: 8.94,
      edge: [0, 2],
      front: [2.45, 3.61, 'hip'],
      wall: 'brick:#ab7a5b',
      upper: 'render:#e0d5bb',
      // Walk into the recess east of the broad projecting wing.
      garden: 'open',
      drive: 'none',
      screen: false,
      door: 2.28,
      homes: [['w172228387', 'R', { paint: '#3c5451', bay: false, lower: [[0.66, 1.84, 3]] }]],
    },
    {
      ...north,
      type: 'lowSemi',
      eaves: 5.46,
      ridge: 6.78,
      depth: 8.85,
      roof: 'hip',
      rear: [2.64, 3.48, 'lean'],
      upper: cream,
      garden: 'privet',
      divider: 'hedge',
      homes: [
        ['w172228379', 'L', { paint: '#634033', porch: 'lean', paving: 'block', garden: 'open' }],
        ['w172228386', 'R', { paint: '#425359', porch: 'glazed', garden: 'open' }],
      ],
    },
    {
      ...north,
      type: 'detached',
      eaves: 5.5,
      ridge: 7.1,
      depth: 9.04,
      wall: 'brick:#b4805f',
      roof: 'hip',
      stack: 'middle',
      porch: 'gable',
      drive: 'front',
      paving: 'block',
      bay: false,
      lower: [
        [0.23, 2.16, 3],
        [0.77, 2.16, 3],
      ],
      upperWindows: [
        [0.22, 1.93, 3],
        [0.5, 1.09, 2],
        [0.78, 1.93, 3],
      ],
      homes: [['w172228382', 'C', { paint: '#35434d', garden: 'hedge' }]],
    },
  ],
} satisfies StreetStudy
