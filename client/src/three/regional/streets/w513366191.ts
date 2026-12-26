import type { StreetStudy } from '../streetStudies'

// End pairs on Radegund Road and Langham Road. Continue the bay and
// steep cap along Radegund (20 Nov 2023) and wider slate-coloured hips
// and tiled cowls along Langham (March 2017 and June 2023).
// https://www.geograph.org.uk/photo/7655891
// https://www.geograph.org.uk/photo/5302634
// https://www.geograph.org.uk/photo/7518209
// OSM Dec 2026 and EA 1 m ranges from the 2022 composite. Roof ranges
// on w173140695, w173141550, w173141571 and w172788362 anchor each run.
// Infer the other eaves and the division between the main house and rear
// additions. Door colours, window divisions and gardens are estimates.
const white = 'render:#e1dfd9'
const ochre = 'dash:#b0a289'
const red = 'brick:#905b46'
const dark = 'plain:#564b42'
export default {
  homes: [
    // South-facing plots beside the school access. Keep the gardens back
    // behind a broad green strip. No additions on the drive to the west.
    {
      type: 'gabletSemi',
      road: 'w3733133',
      edge: 3,
      eaves: 5.9,
      ridge: 8,
      depth: 8.69,
      wall: red,
      upper: ochre,
      cover: dark,
      stackWall: red,
      bay: { gable: ochre },
      footway: 8.5,
      crossing: 4.67,
      screen: false,
      garden: 'hedge',
      drive: 'front',
      gutter: '#343331',
      homes: [
        ['w172783985', 'L', { paint: '#632d2a', paving: 'gravel', garden: 'beds' }],
        ['w173140695', 'R', { paint: '#324047', paving: 'block', upper: white, bay: { gable: white } }],
        ['w172783962', 'L', { depth: 9.21, paint: '#284a40', drive: 'side', loft: ['light'] }],
        [
          'w173140696',
          'R',
          { depth: 9.21, paint: '#513c36', drive: 'side', garden: 'open', upper: white, bay: { gable: white } },
        ],
      ],
    },
    // North-facing ends. Long backs return under lower lean-tos.
    {
      type: 'gabletSemi',
      road: 'w3733133',
      edge: 1,
      eaves: 6.03,
      ridge: 8.03,
      depth: 7.88,
      cover: dark,
      upper: white,
      bay: { gable: white },
      stackWall: red,
      wall: red,
      gutter: '#3f3b37',
      screen: false,
      garden: 'wall',
      gardenWall: 'brick:#875742',
      drive: 'front',
      paving: 'block',
      homes: [
        [
          'w172783959',
          'R',
          {
            paint: '#30454d',
            rear: [
              [3.32, [5.11, 6.22, 'hip']],
              [4, 2.84],
            ],
          },
        ],
        ['w173141550', 'L', { paint: '#613931', garden: 'privet', upper: ochre, rear: [2.6, 3.48, 'lean'] }],
        [
          'w172783981',
          'R',
          {
            paint: '#3a4546',
            garden: 'open',
            loft: ['lights'],
            rear: [
              [5.7, [5.3, 6.9, 'gable']],
              [4, 3.1],
              [6, 2.56],
            ],
          },
        ],
        ['w173141549', 'L', { edge: 3, paint: '#744236', garden: 'hedge', drive: 'side', rear: 2.76 }],
        [
          'w172783960',
          'R',
          {
            paint: '#3a3c44',
            eaves: 5.44,
            ridge: 7.65,
            rear: [
              [3.5, [4.9, 5.8, 'hip']],
              [4, 2.6],
            ],
          },
        ],
        [
          'w173141571',
          'L',
          { paint: '#294936', eaves: 5.44, ridge: 7.65, upper: ochre, garden: 'open', rear: 2.85 },
        ],
      ],
    },
    {
      type: 'baySemi',
      road: 'w4196885',
      edge: 3,
      depth: 7.25,
      eaves: 5.02,
      ridge: 7.35,
      cover: 'plain:#514d44',
      wall: red,
      upper: ochre,
      stackWall: 'gault:#b49d75',
      drive: 'side',
      garden: 'hedge',
      screen: false,
      homes: [
        ['w172788362', 'L', { paint: '#3f484f', paving: 'concrete' }],
        ['w172927403', 'R', { paint: '#355447', wall: white, garden: 'open', paving: 'gravel' }],
        ['w172788353', 'R', { paint: '#663d37', rear: [2.38, 3.18, 'lean'], garden: 'wall', upper: white }],
        ['w172928892', 'L', { edge: 1, paint: '#3d4d58', upper: white, drive: 'front', paving: 'block' }],
      ],
    },
  ],
} satisfies StreetStudy
