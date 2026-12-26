import type { StreetStudy } from '../streetStudies'

// South side of High Street between the two courts. Gabled roof lines
// from OSM and EA composite ranges. Colours and entrances are estimated.
// No. 38 has three mapped plots. Use the council's proposed buff brick,
// slate and lower rear projections. The report is not an as-built survey.
// https://democracy.cambridge.gov.uk/documents/g4089/Public%20reports%20pack%2028th-Apr-2021%2010.00%20Planning.pdf?T=10#page=22
// The short terrace and passage opposite the old corn depot follow the
// June 2009 appraisal appendix 2 and the May 2022 appraisal §4.4.8.
// https://democracy.cambridge.gov.uk/Data/Environment%20Scrutiny%20Committee/20090623/Agenda/Item%2017%20-%20CHESTERTON%20CONSERVATION%20AREA%20APPRAISAL_2.pdf#page=51
// https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=16
const slate = 'slate:#64696e'
const gault = 'gault:#b6a37e'
export default {
  homes: [
    {
      type: 'infill',
      edge: 2,
      ridge: 8.1,
      depth: 9.2,
      wall: gault,
      cover: slate,
      glazing: 'top',
      porch: 'hood',
      door: 1.36,
      doorStyle: 'panel',
      // The playable edge follows the kerb here. Keep both front
      // gardens open to leave a continuous approach to the court.
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      bins: false,
      homes: [
        ['w131311061', 'R', { eaves: 6.2, paint: '#21483d', stack: 'far', stackWall: gault, pots: 2 }],
        ['w131311057', 'L', { eaves: 6, paint: '#434b54', wall: 'gault:#c1ab84', porch: 'recess' }],
      ],
    },
    {
      type: 'infill',
      edge: 2,
      depth: 8.17,
      eaves: 5.93,
      ridge: 8.47,
      wall: 'gault:#c6b488',
      cover: slate,
      overhang: 0.14,
      gutter: '#3d4042',
      trim: '#565553',
      frame: '#424a4c',
      paint: '#484845',
      porch: 'recess',
      doorStyle: 'tall',
      glazing: 'plain',
      lower: [[0.64, 1.92, 2]],
      upperWindows: [
        [0.22, 0.88, 1],
        [0.67, 1.79, 2],
      ],
      tall: [1.76, 1.65],
      rear: 2.93,
      garden: 'open',
      drive: 'none',
      paving: 'block',
      bins: false,
      homes: [
        ['w1379373253', 'R', { drive: 'front', paint: '#59534a' }],
        ['w1379373254', 'L', { paint: '#3e4845', loft: ['light'] }],
        ['w1379373255', 'R', { drive: 'front', paint: '#44464a', rear: [2.59, 3.22, 'lean'] }],
      ],
    },
    {
      // Three round-headed entrances and one narrower arched passage.
      // Street level only. Break to the lower roof at the east end.
      type: 'roundDoorRow',
      edge: 2,
      depth: 7.39,
      eaves: 6.5,
      ridge: 8.3,
      wall: gault,
      cover: slate,
      outrigger: false,
      heads: [2.69, 5.61],
      tall: [1.69, 1.6],
      garden: 'wall',
      gardenWall: gault,
      drive: 'none',
      paving: 'flags',
      bins: false,
      door: 1.06,
      lower: [[0.7, 1.3, 1]],
      upperWindows: [[0.7, 1.15, 1]],
      stackWall: gault,
      stack: 'far',
      pots: 3,
      homes: [
        [
          'w131311031',
          'LLL',
          {
            at: [4.93, 11.84],
            each: {
              0: { paint: '#294944' },
              1: {
                paint: '#423132',
                passage: [0.14, 1.16, 'arch'],
                door: 3.32,
                lower: [[0.79, 1.34, 1]],
                upperWindows: [
                  [0.25, 0.82, 1],
                  [0.79, 1.15, 1],
                ],
                glazing: 'top',
              },
              2: { paint: '#304250', garden: 'open', stack: 'none', glazing: 'top', frame: '#f3f1e9' },
            },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 5.4,
      ridge: 6.9,
      wall: 'painted:#e3ddce',
      cover: slate,
      outrigger: false,
      garden: 'paved',
      porch: 'none',
      lower: [[0.63, 2.61, 3]],
      upperWindows: [
        [0.23, 1.17, 2],
        [0.67, 1.65, 2],
      ],
      stack: 'none',
      glazing: 'top',
      bins: false,
      homes: [['w131311034', 'R', { paint: '#394944' }]],
    },
  ],
} satisfies StreetStudy
