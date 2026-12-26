import type { StreetStudy } from '../streetStudies'

// The paved arm of Stevenson Court. Cambridge Housing Society estate,
// 1994 planning agreement. The 2018-based garden plan and EPC records
// (read 26 December 2026) indicate both houses and flats here.
// https://planindex.co.uk/planning-applications/cambridge/26-01806-s106a
// https://www.chsgroup.org.uk/wp-content/uploads/84.-River-Lane.pdf
// https://www.streetlist.co.uk/cv/cb5/cb5-8/stevenson-court
// EA 1 m regional survey (2022 composite) for the slightly lower and
// deeper block. Entrance grouping, fenestration and finishes estimated.
export default {
  homes: [
    {
      type: 'leanPorch',
      edge: 0,
      eaves: 5.23,
      ridge: 6.83,
      depth: 9.06,
      wall: 'gault:#c1a67f',
      cover: 'concrete:#745144',
      hood: 'concrete:#745144',
      lintel: 'brick:#96543e',
      band: 'brick:#96543e',
      bandAt: [2.65],
      bandHigh: 0.15,
      frame: '#ebe9df',
      trim: '#59483d',
      sill: '#98543e',
      heads: [2.22, 4.61],
      tall: [1.25, 1.16],
      garden: 'paved',
      drive: 'none',
      paving: 'block',
      homes: [
        [
          'w48205341',
          'RLRL',
          {
            each: [
              { paint: '#354854', walls: { left: { upper: [[0.35, 0.88, 1]], lower: [[0.74, 0.83, 1]] } } },
              { paint: '#6a4033' },
              { paint: '#35524c' },
              { paint: '#373f47', walls: { right: { upper: [[0.67, 0.83, 1]] } } },
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    // Three small stair entrances in the 32 m row. Keep the short end
    // overlooking the bend free of canopies and outward projections.
    [
      'w48205330',
      'courtFlats',
      {
        front: 2,
        floors: 2,
        eaves: 4.64,
        ridge: 7.04,
        roof: 'gable',
        wall: 'gault:#bfa57e',
        cover: 'concrete:#725144',
        frame: '#e5e2d8',
        trim: '#56453a',
        bands: [[2.31, 0.14, 'brick:#975c43']],
        glazing: 'top',
        canopy: 'hood',
        head: 2.06,
        walls: {
          0: ['WwwWwwWwwWww', 'WwwWwwWwwWww'],
          1: ['.n.', '..w'],
          2: ['WwnwWWwnwWWwnwW', 'WwDwWWwDwWWwDwW'],
          3: ['w..w', 'w..n'],
        },
      },
    ],
  ],
} satisfies StreetStudy
