import type { StreetStudy } from '../streetStudies'

// Derby Road, from the short northern return down to the west service
// track. The nine mapped fronts on this side measure 4.6 to 4.9 m each.
// The local account records the small houses north of Cherry Hinton Road
// in the late Victorian expansion. Use flat fronts and party stacks here.
// https://capturingcambridge.org/coleridge/cherry-hinton-road/cherry-hinton-road-history/
// EA 1 m composite, 2022. One eaves line through the fluctuations
// on the west side, including the missing sample on w1378825758. Door
// handing, finishes, individual extensions and plot boundaries estimated.
const stock = 'gault:#b7a37b'
const roof = 'slate:#5c5a5a'
export default {
  homes: [
    {
      type: 'redArchRow',
      wall: stock,
      cover: roof,
      eaves: 5.44,
      ridge: 7.5,
      depth: 7.4,
      heads: [2.31, 4.86],
      tall: [1.52, 1.38],
      paving: 'tiles',
      garden: 'beds',
      stackWall: 'gault:#ab9771',
      pots: 6,
      rear: [
        [4.1, [4.83, 5.58, 'gable']],
        [4.55, [2.38, 2.97, 'lean']],
      ],
      homes: [
        [
          'w1378825768',
          'L',
          {
            edge: 0,
            paint: '#36433d',
            garden: 'open',
            rear: [
              [4.1, [4.83, 5.58, 'gable']],
              [4.12, 2.57],
            ],
          },
        ],
        ['w1378825754', 'R', { edge: 0, paint: '#662f27', garden: 'wall', loft: ['light'] }],
        ['w1378825755', 'L', { edge: 0, paint: '#35495d', garden: 'rail', doorStyle: 'fan' }],
        ['w1378825756', 'R', { edge: 2, paint: '#314740', rear: [4.86, 5.56, 'shed'] }],
        [
          'w1378825757',
          'L',
          { edge: 2, paint: '#543831', garden: 'wall', loft: ['light'], coat: 'painted:#ddd7c7' },
        ],
        [
          'w1378825758',
          'R',
          {
            edge: 2,
            paint: '#363941',
            garden: 'rail',
            rear: [
              [4.26, [4.95, 5.58, 'gable']],
              [5.16, 2.46],
            ],
          },
        ],
        [
          'w1378825759',
          'L',
          {
            edge: 2,
            paint: '#513630',
            garden: 'open',
            rear: [
              [5.66, [4.8, 5.72, 'gable']],
              [6.3, 2.72],
            ],
          },
        ],
        ['w1378825753', 'R', { edge: 0, paint: '#39545a', garden: 'wall', doorStyle: 'long' }],
        ['w173283045', 'L', { edge: 2, paint: '#353937', garden: 'beds', rear: [4.77, 5.46, 'gable'] }],
      ],
    },
    // The oblique house on the short arm looks out over its south-east
    // wall. Keep the little return behind the junction clear.
    {
      type: 'cottage',
      road: 'w1262963992',
      edge: 0,
      depth: 6.08,
      eaves: 4.8,
      ridge: 6.8,
      heads: [2.05, 4.38],
      tall: [1.23, 1.18],
      cover: roof,
      wall: 'gault:#ac9b79',
      paint: '#624133',
      drive: 'none',
      garden: 'beds',
      flatBacks: true,
      lower: [
        [0.58, 1.16, 1],
        [0.84, 1.16, 1],
      ],
      upperWindows: [
        [0.19, 0.89, 1],
        [0.58, 1.03, 1],
        [0.84, 1.03, 1],
      ],
      homes: [['w173283049', 'L']],
    },
    // A narrower pair on the east. The last L-shaped house towards the
    // main road leaves very little between its long elevation and the kerb.
    {
      type: 'lintelRow',
      edge: 4,
      depth: 8.02,
      eaves: 5.72,
      ridge: 7.6,
      wall: 'gault:#b29f7d',
      cover: roof,
      lower: [[0.69, 1.05, 1]],
      upperWindows: [
        [0.23, 0.74, 1],
        [0.68, 1, 1],
      ],
      rear: [2.43, 3.08, 'lean'],
      garden: 'open',
      homes: [
        ['w173283062', 'R', { paint: '#764338', doorStyle: 'fan' }],
        ['w173283053', 'L', { paint: '#2e4b51', garden: 'beds' }],
      ],
    },
    {
      type: 'lintelRow',
      edge: 4,
      depth: 4.9,
      eaves: 4.6,
      ridge: 5.9,
      heads: [2.08, 4.12],
      tall: [1.27, 1.14],
      wall: 'painted:#ded8cb',
      stackWall: stock,
      paint: '#344443',
      lower: [
        [0.5, 1.3, 2],
        [0.81, 1.3, 2],
      ],
      upperWindows: [
        [0.17, 0.92, 1],
        [0.5, 1.13, 2],
        [0.81, 1.13, 2],
      ],
      garden: 'none',
      homes: [['w173283061', 'L']],
    },
  ],
} satisfies StreetStudy
