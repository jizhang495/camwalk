import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Humberstone Road, on either side of the entrances to the back paths.
// The north gardens converge on w1571385431. Keep the fronts on w3994649.
// OSM 774e0cc2a for party lines, paired rear wings and garden setbacks.
// EA 1 m composite (2022 edition) for roof breaks. Interpolate missing
// heights along each adjoining row. Tops of dormers can raise the range.
//
// The De Freville appraisal, 2020, pp. 19–20, distinguishes buff terraces
// with red courses, the red terrace in the east, casements in ground bays,
// upper sashes and cross gables. See also the 2009 photos H1–H4.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/De%20Freville%20CAA.pdf
// Individual doors, the gable and dormer positions, colours, boundary
// treatments and the division of extensions into high and low rooms
// are estimates. Keep the rear paths and the break at each alley open.
const red = 'brick:#9f5a42'
const pale = 'gault:#bda77d'
const slate = 'slate:#565c63'
const terrace = {
  road: 'w3994649',
  edge: 5,
  flatBacks: true,
  cover: slate,
  crest: '#9a4c39',
  wall: pale,
  garden: 'wall',
  gardenWall: pale,
  paving: 'tiles',
  panes: [1, 1],
  band: red,
  bandAt: [3.05, 3.75],
  bandOn: 'front',
  porch: 'round',
  doorStyle: 'fan',
  keystone: true,
  outrigger: false,
  bins: false,
  rear: [
    [4.15, [5.2, 6.5, 'gable']],
    [13, [2.45, 3.08, 'lean']],
  ],
} satisfies HomeChange

export default {
  homes: [
    // A continuous fourteen-house frontage on the north. The six metre
    // eaves continue past the two long full-depth rear extensions.
    {
      ...terrace,
      type: 'stoneBayRow',
      depth: 9.15,
      eaves: 6.2,
      ridge: 7.95,
      dentil: red,
      bay: { wide: 2.5, out: 0.72, lights: 3, at: 0.68, top: 'hip' },
      heads: [2.6, 5.4],
      upperWindows: [
        [0.22, 0.87, 1],
        [0.68, 1.22, 1],
      ],
      homes: [
        [
          'w671819148',
          'R',
          {
            edge: 3,
            paint: '#395444',
            rear: [
              [5.2, [5.3, 6.4, 'gable']],
              [7, 2.84],
            ],
          },
        ],
        [
          'w671819147',
          'L',
          {
            edge: 3,
            paint: '#394861',
            loft: ['light'],
            rear: [
              [5.3, [5.3, 6.4, 'gable']],
              [11, 2.8],
            ],
          },
        ],
        ['w671819146', 'R', { paint: '#683a36', garden: 'privet', loft: ['lights'] }],
        [
          'w671819145',
          'L',
          {
            paint: '#353536',
            rear: [
              [5.25, [5.4, 6.5, 'gable']],
              [7, 2.85],
            ],
          },
        ],
        ['w671819144', 'R', { paint: '#4b6265', garden: 'rail' }],
        ['w671819143', 'L', { depth: 8.89, paint: '#7b4937', bay: { paint: '#dad2c1' } }],
        ['w671819142', 'R', { depth: 8.89, paint: '#385d49', loft: ['light'] }],
        [
          'w671819141',
          'L',
          {
            paint: '#284152',
            garden: 'privet',
            rear: [
              [6.5, [5.5, 6.72, 'gable']],
              [9, 2.79],
            ],
          },
        ],
        ['w671819140', 'R', { paint: '#465742', loft: ['lights'] }],
        [
          'w671819139',
          'L',
          {
            paint: '#863e33',
            rear: [
              [4.55, [5.4, 6.6, 'gable']],
              [9, 2.69],
            ],
          },
        ],
        [
          'w671819138',
          'R',
          {
            edge: 7,
            paint: '#464242',
            rear: [
              [5.2, [5.15, 6.22, 'gable']],
              [6.5, 2.61],
            ],
          },
        ],
        ['w671819137', 'L', { paint: '#5e706b', loft: ['light'] }],
        ['w671819136', 'R', { paint: '#394f5e', garden: 'hedge' }],
        [
          'w671819135',
          'L',
          {
            paint: '#633339',
            rear: [
              [6.45, [5.3, 6.7, 'gable']],
              [5, 2.82],
            ],
          },
        ],
      ],
    },
    // The isolated pair sits nearly a metre behind the terrace.
    {
      ...terrace,
      type: 'turretVilla',
      thrift: true,
      eaves: 6.4,
      ridge: 8.65,
      depth: 9,
      doorStyle: 'stained',
      bay: { wide: 2.56, at: 0.68, rise: 1.55 },
      crested: false,
      homes: [
        ['w671819134', 'R', { paint: '#32484b' }],
        [
          'w671819133',
          'L',
          {
            edge: 3,
            paint: '#333b49',
            garden: 'privet',
            rear: [
              [4.9, [5.3, 6.35, 'gable']],
              [4, 2.78],
            ],
          },
        ],
      ],
    },
    // Red terrace towards Elizabeth Way. White sills and render infill
    // in the crossing gables against a common slate roof.
    {
      ...terrace,
      type: 'redBayRow',
      depth: 9.05,
      eaves: 5.86,
      ridge: 7.8,
      wall: 'brick:#a4614d',
      stackWall: 'brick:#8f5847',
      gardenWall: red,
      band: 'brick:#7c4939',
      bandAt: [2.9],
      doorStyle: 'half',
      bay: { at: 0.68, top: 'hip', paint: '#f0ede4', lights: 3 },
      homes: [
        ['w671819132', 'R', { paint: '#303c4a', bay: { wide: 2.05 } }],
        ['w671819131', 'L', { paint: '#3a4941', loft: ['light'] }],
        [
          'w671819130',
          'R',
          {
            paint: '#7d3934',
            garden: 'privet',
            gables: [{ wide: 3.2, timber: '#463832', wall: 'render:#e5dfd4' }],
          },
        ],
        ['w671819129', 'L', { paint: '#4d555a', loft: ['lights'] }],
        ['w671819128', 'R', { paint: '#586956', garden: 'rail' }],
        [
          'w671819127',
          'L',
          { paint: '#513732', gables: [{ wide: 3.2, timber: '#453a33', wall: 'render:#eae3d5' }] },
        ],
        ['w671819126', 'R', { paint: '#2e424a', rear: [5.12, 6.3, 'gable'] }],
        ['w671819125', 'L', { paint: '#473738', loft: ['light'], garden: 'privet' }],
      ],
    },

    // South, from the eastern end. Both detached homes are tagged one
    // storey. For w170216396 the 5.9–8.1 m return suggests an upper floor.
    // The neighbouring w170216474 has no reliable height fit.
    {
      type: 'bungalow',
      road: 'w3994649',
      edge: 1,
      depth: 9.2,
      eaves: 3.3,
      ridge: 6.1,
      lower: [
        [0.21, 1.5, 2],
        [0.79, 1.5, 2],
      ],
      wall: pale,
      garden: 'hedge',
      drive: 'front',
      porch: 'hood',
      rear: [2.8, 3.85, 'lean'],
      homes: [['w170216474', 'C', { paint: '#475244' }]],
    },
    {
      ...terrace,
      type: 'stoneBayRow',
      edge: 3,
      depth: 9.05,
      eaves: 5.9,
      ridge: 8.1,
      bay: { at: 0.68, wide: 2.8 },
      upperWindows: [
        [0.2, 0.95, 1],
        [0.67, 1.72, 2],
      ],
      rear: [2.8, 3.6, 'lean'],
      homes: [['w170216396', 'L', { paint: '#64463d', garden: 'privet' }]],
    },
    {
      ...terrace,
      type: 'tallBayRow',
      edge: 3,
      depth: 9.1,
      eaves: 5.9,
      ridge: 8.4,
      bay: { at: 0.69, wide: 2.44, top: 'hip' },
      homes: [
        ['w671819085', 'R', { paint: '#253e41', loft: ['light'] }],
        ['w671819086', 'L', { paint: '#414c56', garden: 'rail' }],
      ],
    },
    {
      ...terrace,
      type: 'stoneBayRow',
      edge: 3,
      depth: 7.75,
      eaves: 6.12,
      ridge: 8.35,
      bay: { at: 0.68, wide: 2.38, top: 'parapet', roundels: true },
      upperWindows: [
        [0.21, 0.85, 1],
        [0.68, 1.32, 1],
      ],
      heads: [2.56, 5.35],
      homes: [
        ['w671819087', 'R', { edge: 1, paint: '#2a4146', loft: ['light'], garden: 'privet' }],
        ['w671819088', 'L', { edge: 1, paint: '#375341', rear: [5.3, 6.5, 'gable'] }],
        ['w671819089', 'L', { paint: '#6d3734', bay: { wide: 2.78 }, porch: 'recess' }],
        ['w671819090', 'R', { paint: '#394d5c', loft: ['light'] }],
        ['w671819091', 'L', { paint: '#445b54', garden: 'hedge', dormers: [{ at: 0.5, lights: 2 }] }],
        ['w671819092', 'R', { paint: '#733f3b', garden: 'wall' }],
        ['w671819093', 'L', { paint: '#404746', loft: ['lights'] }],
      ],
    },
    // The row beside Belvoir Road is taller. Keep its ridge above the
    // two-storey bays, stepping down at the eastern break.
    {
      ...terrace,
      type: 'tallBayRow',
      edge: 3,
      depth: 9.96,
      eaves: 6.95,
      ridge: 9.17,
      bay: { at: 0.68, wide: 2.4, top: 'flat' },
      heads: [2.81, 5.92],
      tall: [1.85, 1.7],
      bandAt: [3.35, 4.05],
      upperWindows: [[0.21, 0.86, 1]],
      rear: [
        [5.2, [5.7, 6.9, 'gable']],
        [9, 2.9],
      ],
      homes: [
        ['w671819099', 'R', { paint: '#42554c', dormers: [{ at: 0.5, wide: 1.8, lights: 2, roof: 'flat' }] }],
        ['w671819098', 'L', { edge: 1, paint: '#485055', loft: ['light'] }],
        ['w671819097', 'R', { paint: '#753b3b', garden: 'rail' }],
        ['w671819100', 'L', { edge: 1, paint: '#415a68', loft: ['light'] }],
        ['w671819101', 'R', { paint: '#363739', garden: 'privet', loft: ['lights'] }],
        ['w671819102', 'L', { paint: '#415653', dormers: [{ at: 0.5, wide: 1.65, lights: 2 }] }],
        ['w671819103', 'R', { paint: '#56373e', dormers: [{ at: 0.5, wide: 1.65, lights: 2 }] }],
        // The end pair steps in 40 cm earlier under the shared roof.
        // Match their party line so the rear seam ends at the return.
        ['w671819104', 'L', { depth: 9.55, paint: '#425854', garden: 'privet' }],
        ['w671819105', 'R', { edge: 1, depth: 9.55, paint: '#283442', bay: { top: 'hip' }, loft: ['light'] }],
      ],
    },
  ],
  blocks: [
    // This single long footprint reaches nearly to Lovers Walk. The
    // 3.3–7.9 m range suggests a lower rear range. The front division
    // follows adjacent plot widths. Occupancy and use are unconfirmed.
    [
      'w671819658',
      'councilFlats',
      {
        front: 5,
        floors: 2,
        eaves: 5.85,
        ridge: 7.9,
        wall: pale,
        cover: slate,
        frame: '#ebe8df',
        bands: [[2.9, 0.16, red]],
        bars: [
          { at: [-0.25, 16.6, -0.3, 10.3], ridges: 'along' },
          {
            at: [-0.25, 16.6, 9.9, 37.9],
            eaves: 3.06,
            ridge: 3.65,
            roof: 'zigzag',
            gables: 3,
            cover: 'zinc:#686e6b',
          },
          { at: [10.7, 15.4, 37.45, 41], eaves: 2.68, ridge: 2.68, roof: 'flat' },
        ],
        walls: { 5: ['wnnwwn', 'WddWWd'], 1: ['L'], 3: ['sLsw'] },
        sizes: { w: [1.18, 1.45, 1], n: [0.86, 1.42, 1], W: [1.8, 1.54, 2] },
        usual: ['s..'],
        canopy: 'none',
        door: '#455752',
        stacks: [
          [5.4, 5.1, 4],
          [15.6, 5.1, 3],
        ],
        stackWall: 'gault:#a99775',
      },
    ],
  ],
} satisfies StreetStudy
