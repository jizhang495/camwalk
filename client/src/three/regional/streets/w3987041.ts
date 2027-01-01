import type { StreetStudy } from '../streetStudies'

// Flower Street, south of the green. The kitchen and entrance face the
// traffic-free side. Cars go in behind the courtyard. Three floors, two
// house widths and a bright door under a shallow hood in the particulars:
// https://www.onthemarket.com/details/15840110/
// https://www.onthemarket.com/details/16740762/
// Open space at the centre of the street in the City Council's June 2023
// play area review. The steps in the building line come from the outlines.
// Door colours, short garden depths and lights are estimates. The 8 m
// eaves and the two lower ends follow the EA samples.
export default {
  homes: [
    {
      type: 'garageTown',
      edge: 1,
      eaves: 7.95,
      ridge: 10.1,
      wall: 'gault:#bfa27c',
      cover: 'concrete:#58514d',
      gutter: '#414143',
      trim: '#eae5d8',
      drive: 'none',
      garden: 'beds',
      plot: 3.2,
      paving: 'flags',
      porch: 'hood',
      hood: '#edeadd',
      doorStyle: 'tall',
      lower: [[0.69, 1.61, 2]],
      upperWindows: [
        [0.22, 0.88, 1],
        [0.68, 1.75, 3],
      ],
      tall: [1.17, 1.42],
      panels: 'board:#ddd8ca',
      homes: [
        [
          'w134386805',
          'RL',
          {
            eaves: 7.4,
            ridge: 9.25,
            plot: 4,
            wall: 'gault:#b79e79',
            each: { 0: { paint: '#257886' }, 1: { paint: '#b44a33', garden: 'open', plot: 1.6 } },
          },
        ],
        ['w134386807', 'L', { paint: '#455a9a' }],
        ['w134386806', 'R', { paint: '#b98324', garden: 'hedge' }],
        ['w134386802', 'L', { paint: '#336455', plot: 4.1, frame: '#e4e2d9' }],
        ['w134386810', 'R', { paint: '#b44538', plot: 4.1, garden: 'privet' }],
        ['w134386814', 'L', { paint: '#3976a1', plot: 4.1 }],
        ['w134386812', 'R', { paint: '#21807b', depth: 9.42, lower: [[0.68, 1.86, 3]] }],
        [
          'w134386813',
          'LR',
          {
            edge: 3,
            depth: 9.42,
            lower: [[0.69, 1.38, 2]],
            upperWindows: [
              [0.23, 0.76, 1],
              [0.68, 1.54, 2],
            ],
            each: { 0: { paint: '#ad5c24' }, 1: { paint: '#334a77' } },
          },
        ],
        [
          'w134386815',
          'R',
          {
            paint: '#8b3642',
            eaves: 7.7,
            ridge: 9.25,
            upperWindows: [
              [0.2, 0.92, 1],
              [0.67, 2.24, 3],
            ],
            garden: 'hedge',
          },
        ],
        [
          'w134386803',
          'L',
          {
            paint: '#296558',
            eaves: 7.7,
            ridge: 9.25,
            plot: 2.5,
            lower: [[0.67, 2.12, 3]],
            upperWindows: [
              [0.21, 1.12, 2],
              [0.67, 2.5, 3],
            ],
          },
        ],
      ],
    },
    // Two-storey return, looking south to the end of Broad Street.
    {
      type: 'lintelRow',
      edge: 3,
      road: 'w1113762763',
      eaves: 5.8,
      ridge: 8.4,
      wall: 'gault:#b9a17a',
      garden: 'paved',
      outrigger: false,
      homes: [
        [
          'w134395800',
          'RLLR',
          {
            each: {
              0: { paint: '#513333' },
              1: { paint: '#375e60' },
              2: { paint: '#395273', panes: [2, 1] },
              3: { paint: '#5f634a' },
            },
          },
        ],
      ],
    },
  ],
  // 47–51 Norfolk Street. The front court is framed by the returns on
  // the east and west. Keep the two-storey rear workspace under a metal
  // ridge and step the café down to a low link under the loading doors.
  // Operator photographs and the 2011 plan are in the site record.
  blocks: [
    [
      'w225126949',
      'councilFlats',
      {
        front: 13,
        floors: 2,
        eaves: 5.7,
        ridge: 8.2,
        overhang: 0.13,
        wall: 'painted:#e4dac7',
        cover: 'zinc:#b2b4af',
        bars: [
          { at: [-0.05, 27.4, -0.06, 10.93], eaves: 5.318, ridge: 8.2 },
          { edge: 1, deep: 11.18, more: [0.46, 0.52], roof: 'flat', eaves: 2.62, cover: 'felt:#5b5a55' },
          {
            edge: 1,
            deep: 8.376,
            more: [0.46, 0.52],
            roof: 'flat',
            eaves: 5.526,
            parapet: 0.108,
            cover: 'felt:#555253',
          },
          { edge: 12, deep: 6.8, more: [0.11, 0.22] },
          { edge: 8, deep: 6.63, more: [0.36, 0.58] },
        ],
        walls: {
          13: ['WwwWgWwwW', 'WwwWDWwwW'],
          1: ['wnWnww', 'WnDnwW'],
          12: ['WwnwwWw', 'WwnwWwd'],
          2: ['.n', '..'],
          3: ['n.', 'd.'],
          4: ['...', '...'],
          5: ['WWW', 'WdW'],
        },
        widths: { 3: [0.956, 4.602] },
        pitch: 3,
        usual: ['wnW'],
        door: '#405363',
        gutter: '#484847',
      },
    ],
  ],
} satisfies StreetStudy
