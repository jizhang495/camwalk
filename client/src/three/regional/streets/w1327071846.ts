import type { StreetStudy } from '../streetStudies'

// 37 Milton Road. Existing elevations and survey, p43–44, 6 November 2024.
// https://democracy.cambridge.gov.uk/documents/s67225/Committee%2BPlans%2BPack%2B6th%2BNovember.pdf#page=44
// The return wall is just visible on the left of the photograph of 39.
// Local EA TL4555 returns distinguish the cross roof from the narrow rear extension.
// A 2026 application for approval of details does not establish a replacement.
export default {
  homes: [
    {
      type: 'tallBaySemi',
      homes: [
        [
          'w166075629',
          'L',
          {
            edge: 4,
            eaves: 4.63,
            ridge: 7.81,
            depth: 10.175,
            ridges: 'across',
            roof: 'gable',
            overhang: 0.147,
            wall: 'gault:#bc9b73',
            cover: 'plain:#744d3b',
            quoins: false,
            trim: '#ebe2cc',
            gutter: '#342c26',
            stack: 'far',
            stackWall: 'gault:#ad865d',
            stackHigh: 1.018,
            pots: 1,
            bay: {
              shape: 'canted',
              wide: 3.083,
              at: 0.511,
              out: 0.451,
              top: 'flat',
              lights: 2,
              apron: 'gault:#c7ab83',
            },
            tall: [1.424, 1.385],
            heads: [2.227, 4.518],
            glazing: 'top',
            frame: '#3f3b35',
            upperWindows: [],
            doorStyle: 'none',
            porch: 'none',
            sideLight: false,
            side: {
              eaves: 4.283,
              ridge: 7.643,
              roof: 'gable',
              walls: {
                front: {
                  door: 0.183,
                  lower: [[0.477, 0.813, 2, 1.986, 1.035]],
                  upper: [[0.477, 0.832, 2, 4.029, 1.039]],
                },
              },
            },
            rear: [2.731, 3.846, 'gable'],
            garden: 'open',
            drive: 'full',
            paving: 'gravel',
            screen: false,
            bins: false,
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
