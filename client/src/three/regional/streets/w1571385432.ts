import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Montague Road, the runs either side of the back walk w1571385432.
// The gardens face w3994648. OSM at 774e0cc2a gives the breaks between
// pairs, the wings and the narrow passage past w169446005. Roof ranges
// from the EA 1 m composite, 2022 edition. Use the shared ridges of the
// adjoining houses where the returns are missing or include a dormer.
//
// De Freville Conservation Area Appraisal (2020), pp. 18–19, describes
// buff brick, low garden walls, tile paths and a two-and-a-half-storey
// south terrace. The turrets are mostly on the north side. Compare the
// 2024 study of the single and two-storey canted bays on this street.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// https://docs.planning.org.uk/20240919/179/SJ0V1HDXG9E00/cizwfm5h8doxf8yb.pdf
// Door sides inferred from paired rear wings. Individual treatments,
// colours, walls, loft openings and the heights of rear rooms estimated.
const red = 'brick:#985645'
const buff = 'gault:#b9a478'
const chalk = '#e8e2d2'
const paired = {
  road: 'w3994648',
  edge: 5,
  wall: buff,
  garden: 'wall',
  gardenWall: buff,
  paving: 'tiles',
  porch: 'round',
  doorStyle: 'stained',
  keystone: true,
  crest: '#9a513f',
  rear: [
    [4.3, [5.2, 6.45, 'gable']],
    [15, [2.5, 3.1, 'lean']],
  ],
  outrigger: false,
  flatBacks: true,
  panes: [1, 1],
  heads: [2.52, 5.14],
  band: red,
  bandAt: [2.96],
  bandOn: 'front',
  bins: false,
} satisfies HomeChange

export default {
  homes: [
    // North pavement, west to east. The last house of the preceding
    // pair and a free gap before each new pair or short row.
    {
      ...paired,
      type: 'stoneBayRow',
      depth: 8.25,
      eaves: 5.95,
      ridge: 8.3,
      bay: { wide: 2.45, top: 'battlement' },
      homes: [['w671736901', 'L', { paint: '#253d36', garden: 'privet' }]],
    },
    {
      ...paired,
      type: 'tallBayRow',
      depth: 8.75,
      eaves: 5.8,
      ridge: 8.05,
      bay: { wide: 2.4, at: 0.68, top: 'hip' },
      homes: [
        ['w671736900', 'R', { paint: '#48444c' }],
        [
          'w671736898',
          'L',
          {
            paint: '#3c5764',
            loft: ['light'],
            rear: [
              [5.9, [5.35, 6.6, 'gable']],
              [6, 2.7],
            ],
          },
        ],
      ],
    },
    {
      ...paired,
      type: 'stoneBayRow',
      depth: 8.95,
      eaves: 5.8,
      ridge: 8.2,
      bay: { wide: 2.4, top: 'battlement', paint: chalk },
      upperWindows: [
        [0.19, 0.8, 1],
        [0.68, 1.34, 1],
      ],
      dentil: red,
      homes: [
        ['w671736897', 'R', { paint: '#375752', loft: ['light'] }],
        ['w671736895', 'L', { paint: '#722f30', garden: 'privet' }],
        ['w671736893', 'R', { paint: '#30404d', bay: { paint: '#d6c8a6' } }],
        ['w671736892', 'L', { depth: 8.37, paint: '#4d5144', rear: [5.2, 6.25, 'gable'] }],
      ],
    },
    {
      ...paired,
      type: 'turretVilla',
      thrift: true,
      depth: 8.8,
      eaves: 6.25,
      ridge: 8.65,
      bay: { wide: 2.42, at: 0.67, rise: 1.48 },
      crested: false,
      homes: [
        ['w671736890', 'R', { paint: '#26394c' }],
        ['w671736889', 'L', { depth: 8.62, paint: '#65363c', garden: 'privet' }],
      ],
    },
    {
      ...paired,
      type: 'tallBayRow',
      depth: 9.4,
      eaves: 6.3,
      ridge: 8.8,
      bay: { wide: 2.56, at: 0.68, paint: '#dbd2bc' },
      upperWindows: [[0.21, 0.92, 1]],
      bandAt: [3.1, 3.75],
      homes: [
        ['w671736887', 'R', { paint: '#4d635e', loft: ['light'] }],
        ['w671736886', 'L', { paint: '#584236' }],
        [
          'w671736884',
          'R',
          { paint: '#282f37', garden: 'hedge', dormers: [{ at: 0.48, wide: 1.45, lights: 2 }] },
        ],
      ],
    },
    {
      ...paired,
      type: 'stoneBayRow',
      depth: 8.8,
      eaves: 5.75,
      ridge: 8.45,
      bay: { wide: 2.48, top: 'hip' },
      rear: [5.1, 6.25, 'gable'],
      homes: [
        ['w671736882', 'R', { paint: '#455664', loft: ['lights'] }],
        ['w671736881', 'L', { edge: 3, paint: '#743a31', rear: [3.8, 5.25, 'lean'] }],
      ],
    },
    {
      ...paired,
      type: 'tallBayRow',
      depth: 8.2,
      eaves: 5.85,
      ridge: 8.05,
      bay: { wide: 2.45, at: 0.67 },
      homes: [
        ['w671736879', 'R', { paint: '#39453a', garden: 'privet' }],
        ['w671736878', 'L', { paint: '#374e63', loft: ['light'] }],
      ],
    },
    {
      ...paired,
      type: 'turretVilla',
      thrift: true,
      depth: 8.55,
      eaves: 6,
      ridge: 8.1,
      bay: { wide: 2.45, at: 0.68, rise: 1.36 },
      crested: false,
      homes: [
        ['w671736876', 'R', { paint: '#54333c' }],
        ['w671736875', 'L', { paint: '#394543', porch: 'recess' }],
      ],
    },
    {
      ...paired,
      type: 'stoneBayRow',
      depth: 8.3,
      eaves: 6.05,
      ridge: 8,
      bay: { wide: 2.38, top: 'battlement' },
      rear: [5.3, 6.55, 'gable'],
      homes: [
        ['w671736874', 'R', { paint: '#53646d', loft: ['light'] }],
        ['w671736873', 'L', { paint: '#2c4940', garden: 'rail' }],
      ],
    },
    {
      ...paired,
      type: 'stoneBayRow',
      depth: 8.8,
      eaves: 5.8,
      ridge: 8.1,
      bay: { wide: 2.42, top: 'hip', at: 0.69 },
      homes: [
        ['w671736872', 'R', { edge: 3, paint: '#403e45', rear: [3.7, 5.25, 'lean'] }],
        ['w671736871', 'L', { paint: '#6f3531', loft: ['lights'], garden: 'privet' }],
      ],
    },
    // Garden building beyond the pair, almost square with a low ridge.
    {
      type: 'shed',
      road: 'w3994648',
      edge: 3,
      eaves: 3.1,
      ridge: 4,
      roof: 'gable',
      wall: 'gault:#ac9875',
      cover: 'slate:#69696b',
      homes: [['w170220749', 'L', { lower: [[0.67, 1.65, 2]], paint: '#515956' }]],
    },

    // South pavement, east to west. Keep the hands of the mirrored
    // kitchen wings as the street narrows towards the back passages.
    {
      ...paired,
      type: 'stoneBayRow',
      edge: 3,
      depth: 7.95,
      eaves: 5.65,
      ridge: 8.35,
      porch: 'recess',
      bay: { wide: 2.46, top: 'hip' },
      homes: [
        [
          'w671736824',
          'R',
          {
            edge: 1,
            paint: '#293443',
            rear: [
              [4, [5, 6.2, 'gable']],
              [6, 2.6],
            ],
          },
        ],
        ['w671736825', 'L', { paint: '#446365', loft: ['light'] }],
        ['w671736826', 'R', { edge: 1, paint: '#66342c', garden: 'privet' }],
        ['w671736828', 'L', { depth: 7.69, paint: '#4c4a44', bay: { paint: '#d3c5ac' } }],
      ],
    },
    {
      ...paired,
      type: 'tallBayRow',
      edge: 1,
      depth: 7.65,
      eaves: 6.2,
      ridge: 8.4,
      bay: { wide: 2.32, at: 0.68 },
      bandAt: [3, 3.63],
      homes: [
        ['w671736829', 'R', { paint: '#455969', garden: 'privet' }],
        ['w671736830', 'L', { paint: '#2e4533' }],
        ['w671736831', 'R', { paint: '#773e35', dormers: [{ at: 0.53, wide: 1.5, lights: 2 }] }],
        ['w671736832', 'L', { edge: 3, depth: 7.35, paint: '#534641', bay: { wide: 2.02 } }],
        ['w671736834', 'R', { edge: 3, depth: 7.43, paint: '#314753', loft: ['light'] }],
      ],
    },
    {
      ...paired,
      type: 'stoneBayRow',
      edge: 3,
      depth: 9.2,
      eaves: 6.15,
      ridge: 8.6,
      bay: { wide: 2.75, at: 0.68, top: 'battlement' },
      rear: [
        [5.1, [5.6, 6.95, 'gable']],
        [8, 2.8],
      ],
      homes: [['w169446005', 'L', { paint: '#465456', garden: 'privet' }]],
    },
    // Eight higher houses. The 9.2–9.5 m ridges and almost level
    // upper returns are consistent with rooms in the roof.
    {
      ...paired,
      type: 'stoneBayRow',
      edge: 3,
      depth: 9.95,
      eaves: 6.85,
      ridge: 9.3,
      doorStyle: 'half',
      porch: 'recess',
      heads: [2.68, 5.77],
      bay: { wide: 2.61, out: 0.75, lights: 3, top: 'hip', at: 0.67 },
      upperWindows: [
        [0.21, 0.88, 2],
        [0.68, 1.55, 3],
      ],
      glazing: 'top',
      bandAt: [3.2, 4.15],
      rear: [
        [5.15, [5.7, 6.9, 'gable']],
        [6.2, 2.85],
      ],
      dormers: [{ at: 0.48, wide: 1.75, lights: 2, high: 1, roof: 'gable' }],
      homes: [
        ['w671736835', 'R', { paint: '#323941' }],
        ['w671736837', 'L', { paint: '#4c5d65', garden: 'privet' }],
        ['w671736838', 'R', { paint: '#743b34' }],
        ['w671736840', 'L', { paint: '#35483f', garden: 'wall' }],
        ['w671736842', 'R', { paint: '#344352' }],
        ['w671736843', 'L', { paint: '#535952', bay: { paint: chalk } }],
        ['w671736845', 'R', { paint: '#324b4e', garden: 'privet' }],
        ['w671736846', 'L', { paint: '#713d33' }],
      ],
    },
    {
      ...paired,
      type: 'tallBayRow',
      edge: 3,
      depth: 8.25,
      eaves: 6,
      ridge: 8.55,
      bay: { at: 0.68, wide: 2.45, top: 'hip' },
      homes: [
        ['w671736848', 'R', { paint: '#2b3d50', loft: ['lights'] }],
        ['w671736849', 'L', { paint: '#7c423f', garden: 'hedge' }],
      ],
    },
    {
      ...paired,
      type: 'stoneBayRow',
      edge: 3,
      depth: 7.75,
      eaves: 6.05,
      ridge: 8.3,
      bay: { wide: 2.5, top: 'battlement' },
      homes: [
        ['w671736851', 'R', { paint: '#44605b' }],
        ['w671736852', 'L', { paint: '#393536', loft: ['light'] }],
      ],
    },
    {
      ...paired,
      type: 'tallBayRow',
      depth: 8.3,
      eaves: 6.1,
      ridge: 8.65,
      bay: { wide: 2.42, at: 0.68 },
      rear: [
        [5.3, [5.4, 6.6, 'gable']],
        [9.5, 2.75],
      ],
      homes: [
        ['w169445986', 'R', { paint: '#3c515e', garden: 'privet' }],
        ['w671736853', 'R', { paint: '#35443d', bay: { wide: 2.7, top: 'hip' }, loft: ['light'] }],
      ],
    },
  ],
} satisfies StreetStudy
