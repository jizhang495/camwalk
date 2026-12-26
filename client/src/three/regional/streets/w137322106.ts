import type { StreetStudy } from '../streetStudies'

// Rowlinson Way. Street context in Cambridge committee report 16/1030/FUL, 2016.
// https://democracy.cambridge.gov.uk/documents/s35646/161030FUL%20-%20Report.pdf
// The 774e0cc2a outlines give two lengths of 15.6 m, one double that and
// one stepped run of 27.6 m. The divisions, door pairs, panel colours and
// garden treatments are estimates. The shallow ridges follow the EA survey.
export default {
  homes: [
    {
      type: 'lowSemi',
      edge: 2,
      depth: 9.5,
      eaves: 4.95,
      ridge: 6.8,
      wall: 'brick:#995f47',
      trim: '#f2ede8',
      gutter: '#3f3938',
      flatBacks: true,
      heads: [2.24, 4.53],
      porch: 'hood',
      drive: 'none',
      paving: 'flags',
      homes: [
        [
          'w118943793',
          'RLL',
          {
            each: {
              0: { paint: '#344044', paving: 'concrete', drive: 'front' },
              1: { paint: '#dcdcd5', panels: 'board:#564738', garden: 'hedge' },
              2: { paint: '#65332d', garden: 'fence', porch: 'recess' },
            },
          },
        ],
        [
          'w118943798',
          'RLR',
          {
            plot: 5.4,
            each: {
              0: { paint: '#d8d2be', panels: 'board:#e2dccf' },
              1: { paint: '#394e60', paving: 'block', drive: 'front' },
              2: { paint: '#553529', porch: 'recess', walls: { right: { upper: [[0.61, 1.25, 2]] } } },
            },
          },
        ],
      ],
    },
    // Stepped wall overlooking the turning head. Fit each doorway to an
    // actual step. Narrow, single-window ends may be shared entrances.
    {
      type: 'steppedRow',
      edge: [4, 14],
      depth: 9.65,
      eaves: 5.25,
      ridge: 6.9,
      wall: 'brick:#aa6f57',
      gutter: '#514842',
      drive: 'none',
      flatBacks: true,
      homes: [
        [
          'w118943794',
          'CRLRLC',
          {
            at: [2.7, 8.9, 13.8, 19.2, 24.4],
            each: {
              0: { paint: '#455650', lower: [], upperWindows: [[0.5, 1.27, 2]], porch: 'hood', plot: 4.5 },
              1: { paint: '#733d35', porch: 'hood', panels: 'board:#645341' },
              2: { paint: '#e5e2d9', panels: 'board:#695344' },
              3: { paint: '#324653', paving: 'flags', porch: 'recess' },
              4: { paint: '#66372f', drive: 'front', paving: 'block' },
              5: { paint: '#304649', lower: [], upperWindows: [[0.5, 1.55, 2]], porch: 'hood' },
            },
          },
        ],
      ],
    },
    {
      type: 'steppedRow',
      edge: 0,
      depth: 10,
      eaves: 5,
      ridge: 6.9,
      wall: 'brick:#a57257',
      heads: [2.24, 4.56],
      flatBacks: true,
      porch: 'hood',
      drive: 'none',
      plot: 3.7,
      homes: [
        [
          'w48205348',
          'RLRLRL',
          {
            each: {
              0: { paint: '#eae5dc', panels: 'board:#734938' },
              1: { paint: '#485d59', garden: 'hedge' },
              2: { paint: '#443835', garden: 'fence' },
              3: { paint: '#7e4135', panels: 'board:#714b3c', paving: 'flags' },
              4: { paint: '#d2d2cd', glazing: 'top', porch: 'recess' },
              5: { paint: '#2a404e', panels: 'board:#593f38', walls: { right: { upper: [[0.51, 1, 2]] } } },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
