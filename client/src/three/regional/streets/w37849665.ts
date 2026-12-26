import type { StreetStudy } from '../streetStudies'

// River Lane. Follow the change from the two-storey houses to the student
// court mentioned in the 2015 council briefing for 217 Newmarket Road.
// https://democracy.cambridge.gov.uk/mgAi.aspx?ID=15189
// Heights from EA profiles. Terrace divisions inferred from the overall
// spans, with open ends at the mapped path between the two longer groups.
// The metal roofs echo the dormers on the 2019 Newmarket Road frontage.
// Rear openings, exact room counts and garage height are estimates.
export default {
  homes: [
    {
      type: 'steppedRow',
      edge: 3,
      eaves: 5.5,
      ridge: 6.7,
      roof: 'gable',
      ridges: 'along',
      garden: 'open',
      drive: 'none',
      stack: 'none',
      porch: 'hood',
      cover: 'concrete:#625952',
      wall: 'brick:#a0735c',
      screen: false,
      thrift: true,
      homes: [
        [
          'w118943792',
          'RLR',
          {
            panels: 'board:#d5cdc0',
            paint: '#46484a',
            garden: 'beds',
            each: {
              1: { paint: '#eff0e7', doorStyle: 'half' },
              2: { paint: '#41564b', glazing: 'top' },
            },
          },
        ],
        [
          'w48205347',
          'RLRL',
          {
            panels: 'board:#d8d3c9',
            paint: '#395453',
            each: {
              0: { paint: '#523637', doorStyle: 'panel' },
              2: { paint: '#675249', frame: '#e5dfd4' },
              3: { doorStyle: 'half', glazing: 'top' },
            },
            lower: [[0.66, 1.92, 3]],
            upperWindows: [
              [0.22, 0.89, 1],
              [0.68, 1.77, 3],
            ],
          },
        ],
        [
          'w48205349',
          'LRLRL',
          {
            eaves: 5.6,
            ridge: 6.8,
            paint: '#563a34',
            each: {
              0: { panels: 'board:#cac6b8', paint: '#484b52' },
              1: { paint: '#e6e0d6', doorStyle: 'half' },
              3: { paint: '#363e47', glazing: 'top' },
              4: { paint: '#314e4f', frame: '#e8e4d8' },
            },
            lower: [[0.66, 2, 3]],
            upperWindows: [
              [0.22, 0.94, 1],
              [0.68, 1.84, 3],
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    // North L around the small court. Concentrate windows and doors on
    // the two inside walls, leaving the end of each wing much quieter.
    [
      'w697653703',
      'studentRooms',
      {
        front: 0,
        floors: 3,
        eaves: 8.5,
        ridge: 11.2,
        roof: 'gable',
        parapet: 0,
        wall: 'gault:#b5a386',
        cover: 'zinc:#696d72',
        panel: 'zinc:#60676c',
        walls: { 0: ['PPPgPPP', 'PPPDPPP'], 1: ['gg', 'DX'], 2: ['P..P'], 4: ['.PP.'], 7: ['.PP.'] },
        roofLights: 3.05,
        paths: false,
      },
    ],
    [
      'w697653704',
      'studentRooms',
      {
        front: 0,
        eaves: 10.4,
        ridge: 14.7,
        roof: 'mansard',
        knee: [3.1, 1.4],
        parapet: 0,
        cover: 'zinc:#676e74',
        wall: 'gault:#b49c7e',
        panel: 'zinc:#535b5e',
        dormerWall: 'zinc:#646c70',
        dormers: [3.13, 1.1, 1.55],
        walls: { 0: ['PPgPPPPPP', 'PPDXXXPPP'], 2: ['PggP', 'PXDP'], 3: ['PP..PP'], 5: ['n..n'] },
        paths: false,
      },
    ],
    [
      'w733322252',
      'store',
      {
        front: 1,
        eaves: 2.55,
        ridge: 2.55,
        cover: 'felt:#575958',
        wall: 'brick:#95634e',
        walls: { 1: ['GGGGGG'] },
        garageDoor: '#797d7b',
      },
    ],
  ],
} satisfies StreetStudy
