import type { StreetStudy } from '../streetStudies'

// East side of the Perne Road roundabout at Birdwood and Radegund roads.
// John Sutton, 20 November 2023, right edge of the view from the crossing.
// https://www.geograph.org.uk/photo/7655892
// The 1 m EA surface gives a continuous ridge near 7.6 m, with an 8.43 m
// return by the party line. Both outlines face the bend in this footway.
// Bay depth, porch positions, obscured right end and tile types are estimates.
const wall = 'brick:#6b493a'

export default {
  homes: [
    {
      type: 'baySemi',
      edge: 3,
      depth: 7.56,
      eaves: 5.55,
      ridge: 7.62,
      ridgeAt: 3.36,
      roof: ['gable', 'hip'],
      wall,
      upper: wall,
      sides: wall,
      quoins: false,
      trim: '#a69d92',
      gutter: '#49423c',
      pipe: '#eeeae1',
      stack: 'far',
      stackHigh: 0.86,
      stackLong: 1.19,
      stackWall: 'brick:#714a3b',
      stackBand: 'brick:#5f4136',
      pots: 3,
      potColour: '#624133',
      bay: { wide: 2.72, at: 0.67, out: 0.62, apron: 'render:#dfdfdb', base: wall },
      // Low triangular fronts with a distinct bargeboard sit immediately
      // over the bay heads. The taller standard cap reaches the rooflights.
      gables: [{ wide: 2.82, out: 0.67, low: 5.41, top: 6.31, wall: 'render:#d2d3d0' }],
      upperWindows: [[0.18, 0.54, 1, 5.02, 1.21]],
      heads: [2.48, 5.14],
      tall: [1.36, 1.28],
      door: 1.17,
      porch: 'arch',
      porchSize: [1.37, 0.32],
      drive: 'none',
      garden: 'open',
      bins: false,
      screen: false,
      homes: [
        [
          'w172808137',
          'L',
          {
            cover: 'plain:#814632',
            crest: '#7f4937',
            loft: ['light'],
            roofLights: [0.21, 0.5, 0.8],
            bay: { lights: 1 },
            paint: '#393f39',
          },
        ],
        [
          'w172914887',
          'R',
          {
            cover: 'plain:#4f4236',
            crest: '#534135',
            bay: { wide: 2.81, out: 0.53, lights: 3 },
            paint: '#3b3836',
            // The hedge runs obliquely across the right plot. EA returns
            // here reach 1.9–2 m. Keep the outer way in to the porch clear.
            plot: 7.72,
            leaves: '#415535',
            fences: [['hedge', [0.35, -6.82], [3.94, -7.69], 1.97]],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
