import type { StreetStudy } from '../streetStudies'

// D13 B080. The five pairs here predate Franklin Gardens. Redmayne
// Arnold & Harris date No. 20 to 1966. Pages 1 and 4 show its frosted
// entrance, the boarded panel below the wide casement and the side garage.
// https://alto2-live.s3.amazonaws.com/LIBBrc2QFTr1GA5MGOIsOxYcJeg/xfnrP-ePUKEGHkydjjNIuLF7Xu4/Brochure/%5B0%5D/NQISgnKaYkOznnjDdj8dXg.pdf
// Another view on the street shows a gravel drive and low fence.
// https://www.onthemarket.com/details/17203861/
// EA 1 m last returns show five unbroken ridges just above 5 m, and a
// flat extension to the back slope of No. 16. The exact door and window
// replacements, tints and garden treatments away from No. 20 are estimates.
const white = '#e9e9e3'
const grass = 'grass:#899c58'
export default {
  // From Histon Road, N Chadwick, 18 June 2016.
  // https://www.geograph.org.uk/photo/5223120
  // The December 2026 map retains the separate walk w1551797608,
  // signed 20 mph limit and nine trees n14116167253 through n14116167261.
  // Keep the original stems and leave the crossing w971155028 clear.
  tarmac: true,
  // The Histon Road junction drops the kerb for 5.9 m. Keep its 1.5 m
  // ramp and the separate crossing free of the grass strip. Stop
  // before the wide driveway of No. 3 on the next stretch.
  verges: [
    [0, -1, 7.6, 11.52],
    [1, -1, 1.28, 6.19],
  ],
  walks: [
    [2, -1, grass],
    [3, -1, grass],
    [4, -1, grass],
  ],
  posts: [[1, -1, 2.64, 'limit', 0.34]],
  homes: [
    {
      type: 'lowBungalow',
      edge: 3,
      eaves: 2.56,
      ridge: 5.44,
      wall: 'brick:#ac6447',
      cover: 'concrete:#5a554b',
      crest: '#70604c',
      overhang: 0.16,
      gutter: white,
      trim: white,
      porch: 'none',
      door: 2.02,
      doorStyle: 'tall',
      sideLight: true,
      paint: white,
      // Only the two narrow outer lights have high opening panes.
      glazing: 'mixed',
      lower: [[0.74, 2.48, 3, 2.32, 1.28]],
      patches: [[0.74, 2.48, 0.1, 1.04, 'board:#e6e5de']],
      drive: 'side',
      paving: 'concrete',
      homes: [
        [
          'w176167312',
          'R',
          {
            garden: 'beds',
            wall: 'brick:#a36449',
            // The garden turns the corner behind the footpath.
            fences: [
              ['hedge', [8.56, -1.23], [8.56, 4.21], 1.65],
              ['hedge', [8.56, -1.23], [10.34, -0.96], 1.09],
            ],
          },
        ],
        ['w170091677', 'L', { paving: 'gravel', garden: 'open' }],
        ['w176167308', 'R', { garden: 'open' }],
        ['w170091609', 'L', { wall: 'brick:#aa694b', garden: 'picket', paving: 'gravel' }],
        ['w176167311', 'R', { garden: 'beds', paving: 'block' }],
        ['w170091687', 'L', { garden: 'open' }],
        ['w176167309', 'R', { garden: 'beds', paving: 'block' }],
        ['w170091622', 'L', { loft: ['box'], paving: 'gravel', wall: 'brick:#aa5d45' }],
        ['w176167310', 'R', { garden: 'open', glazing: 'plain' }],
        [
          'w170091629',
          'L',
          {
            // Keep the cycle link w1301832094 and footway w1551797608 open.
            // https://dgra.cam/blog/2026-11-09-planning-meeting/
            wall: 'brick:#b76745',
            garden: 'hedge',
            divider: 'hedge',
            dividerHigh: 0.8,
            bins: false,
            leaves: '#728748',
            walls: {
              left: {
                lower: [
                  [0.42, 0.78, 1, 2.25, 0.8],
                  [0.69, 1.18, 2, 2.25, 1.1],
                ],
                door: 0.56,
              },
            },
            fences: [
              ['hedge', [-3.86, -4.36], [-3.86, 0.23], 1.37],
              ['hedge', [2.93, -1.34], [3.06, -0.32], 0.73],
            ],
            add: [
              {
                at: [-3.58, -0.84, 0.31, 5.78],
                wing: {
                  eaves: 2.39,
                  cover: 'felt:#737067',
                  garage: true,
                  paint: white,
                  trim: white,
                  walls: { left: {}, right: {}, rear: {} },
                },
              },
            ],
          },
        ],
      ],
    },
    // Three detached bungalows on the south side of the bend. The ridge
    // runs back from each front gable in the EA 1 m surface. No. 3 has a
    // paved apron and plain end. Estimate the partially hidden openings.
    // https://www.geograph.org.uk/photo/5339775
    // https://www.geograph.org.uk/photo/5223120
    {
      type: 'lowBungalow',
      edge: 1,
      eaves: 2.59,
      ridge: 4.97,
      ridges: 'across',
      wall: 'brick:#ad7357',
      cover: 'concrete:#57504c',
      overhang: 0.17,
      gutter: white,
      trim: white,
      frame: white,
      doorStyle: 'tall',
      door: 1.28,
      porch: 'none',
      glazing: 'top',
      lower: [[0.67, 3.01, 4, 2.28, 1.24]],
      paving: 'concrete',
      drive: 'front',
      homes: [
        [
          'w170091667',
          'R',
          { garden: 'open', drive: 'side', ridge: 4.91, paint: '#58636a', wall: 'brick:#b68a6b' },
        ],
        [
          'w170091664',
          'R',
          { garden: 'open', drive: 'full', lower: [], ridge: 4.97, paint: '#3f4540', wall: 'gault:#bb966b' },
        ],
        ['w170091639', 'L', { garden: 'beds', ridge: 5.15, paint: '#5a4843', wall: 'brick:#b37b5c' }],
      ],
    },
  ],
} satisfies StreetStudy
