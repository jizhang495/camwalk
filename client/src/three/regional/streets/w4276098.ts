import type { StreetStudy } from '../streetStudies'

// Three sides of the Carter Bridge ramp. Continue the Ravensworth and
// St Barnabas Court studies (w4235438, w3987071) across the batch line,
// following the actual streets for the doors, not the elevated cycleway.
// OSM at b4224293, EA composite roof ranges. Mill Road Conservation Area
// appraisal, 2011, notes the 2002 development off St Barnabas Road.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/MILL%20CAA.pdf#page=50
// https://www.geograph.org.uk/photo/7906810 (Ravensworth Gardens, July 2023)
// The splits of the larger outlines, entrance positions, paint, lofts,
// yard divisions and extent of the lower rear wings are estimates.
const red = 'brick:#bd7050',
  cream = 'render:#ded3b8',
  slate = 'slate:#585c62',
  stock = 'gault:#c9b48c'
export default {
  homes: [
    // The two 8.9 m party walls close the dormer terrace behind the
    // bridge ramp. Hold its ridge through the pair, then step down.
    {
      type: 'townHouse',
      road: 'w4235438',
      edge: 3,
      depth: 8.88,
      thrift: true,
      floors: 2,
      eaves: 7.25,
      ridge: 10.02,
      wall: red,
      sides: red,
      cover: slate,
      lintel: cream,
      frame: '#f0eee6',
      glazing: 'bars',
      sill: '#ded3b8',
      band: cream,
      bandAt: [2.96],
      bandHigh: 0.14,
      heads: [2.58, 5.58],
      tall: [1.47, 1.46],
      overhang: 0.2,
      dentil: 'brick:#a45f46',
      porch: 'hood',
      lower: [[0.7, 1.14, 2]],
      upperWindows: [
        [0.27, 0.82, 2],
        [0.72, 0.9, 2],
      ],
      drive: 'none',
      garden: 'rail',
      gardenWall: red,
      divider: 'hedge',
      paving: 'block',
      stack: 'none',
      loft: [],
      dormers: [{ at: 0.5, wide: 1.44, lights: 2, high: 1.03, roof: 'gable', wall: 'board:#efede3' }],
      homes: [
        ['w884948910', 'L', { paint: '#384358', crossing: 4.55 }],
        ['w884948909', 'R', { paint: '#67433f', garden: 'beds' }],
        [
          'w884948908',
          'L',
          {
            paint: '#3f4b44',
            eaves: 6.5,
            ridge: 8.8,
            depth: 9.52,
            heads: [2.46, 5.12],
            dormers: [],
            garden: 'privet',
          },
        ],
      ],
    },
    // Set three and two broad fronts on the south side of St Barnabas
    // Court. Keep garages in the wall rather than projecting into the drive.
    {
      type: 'gabledVilla',
      thrift: true,
      road: 'w3987071',
      wall: stock,
      quoins: 'brick:#9a5442',
      lintel: cream,
      arch: 'flat',
      band: 'brick:#9a5442',
      bandAt: [3.2],
      dentil: undefined,
      crested: false,
      finial: undefined,
      cover: 'concrete:#5e6166',
      trim: '#efede5',
      roof: 'gable',
      eaves: 7.3,
      ridge: 9.65,
      depth: 11.35,
      ridgeAt: 5.55,
      rearEaves: 7.3,
      rear: 3,
      heads: [2.57, 5.78],
      tall: [1.61, 1.5],
      bay: false,
      porch: 'hood',
      hood: '#ded3b8',
      doorStyle: 'half',
      door: 3.28,
      gables: [{ at: 0.52, wide: 3.55, low: 7.3, top: 9.52, wall: stock, window: [1, 2, 1.13, 0.75] }],
      lower: [
        [0.22, 2.27],
        [0.78, 1.35, 2],
      ],
      upperWindows: [
        [0.21, 1.13, 2],
        [0.53, 1.21, 2],
        [0.8, 1.04, 2],
      ],
      stack: 'none',
      garden: 'open',
      drive: 'front',
      paving: 'block',
      bins: false,
      homes: [
        [
          'w134751742',
          'LLR',
          {
            edge: 12,
            at: [7.69, 14.51],
            each: { 0: { paint: '#3d5446' }, 1: { paint: '#51424a' }, 2: { paint: '#304a5a' } },
          },
        ],
        [
          'w134751721',
          'RL',
          {
            edge: 8,
            door: 3.02,
            lower: [
              [0.22, 2.03],
              [0.79, 1.09, 2],
            ],
            // The road stops 5 m along this front. Flare the last drive to reach its end.
            each: { 0: { paint: '#313943', plot: 6.36, drive: 'full' }, 1: { paint: '#70413b' } },
          },
        ],
      ],
    },
  ],
  blocks: [
    // Earlier terrace hugging the bend in Devonshire Road. Split the
    // roof at the two turns and run three perpendicular lower wings
    // into the yard. Keep the footway at the bend clear of projections.
    [
      'w134666190',
      'store',
      {
        front: 3,
        floors: 2,
        eaves: 6,
        ridge: 7.8,
        roof: 'gable',
        cover: slate,
        wall: 'gault:#b89e75',
        frame: '#eae6d9',
        gutter: '#3f413e',
        lintel: 'render:#ddd3bc',
        door: '#3d5057',
        sill: '#e2d9c7',
        bands: [[0.28, 0.17, 'brick:#826551']],
        overhang: 0.12,
        bars: [
          { edge: 3, deep: 7.84, more: [3.3, 0.75], ridges: 'along' },
          { edge: 1, deep: 7.9, more: [5.9, 4.7], ridges: 'along' },
          { edge: 20, deep: 7.9, more: [0.22, 2.3], ridges: 'along' },
          { edge: 7, deep: 6.1, more: [1.05, 0.2], roof: 'lean', eaves: 4.18, ridge: 5.26 },
          { edge: 12, deep: 5.04, eaves: 4.8, ridge: 6.2 },
          { edge: 16, deep: 5.02, eaves: 4.85, ridge: 6.12 },
        ],
        stacks: [
          [3.1, 3.82, 4],
          [8.8, 3.9, 4],
          [-6.2, 6.5, 4],
          [-14.9, 10.1, 4],
        ],
        sizes: { w: [1.04, 1.54, 2], W: [1.55, 1.6, 2], d: [0.96, 2.22, 0] },
        walls: {
          20: ['wwww', 'WddW'],
          0: ['ww', 'dW'],
          1: ['ww', 'Wd'],
          2: ['w', 'w'],
          3: ['wwwww', 'dWWdW'],
          4: ['.s.'],
          6: ['w.'],
          7: ['s'],
          8: ['w.'],
          9: ['s'],
          10: ['w'],
          11: ['s.'],
          12: ['ww', 'dw'],
          13: ['s.'],
          14: ['w'],
          15: ['.s'],
          16: ['ww', 'wd'],
          17: ['.s'],
          19: ['.w.'],
        },
      },
    ],
  ],
} satisfies StreetStudy
