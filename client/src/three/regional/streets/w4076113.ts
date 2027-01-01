import { bayedMaisonettes, panelled } from '../chatsworthFlats'
import type { StreetStudy } from '../streetStudies'

const left = panelled('left')
const right = panelled('right')
const warm = 'board:#744a39'
const dark = 'board:#5c3d31'
const red = 'tile:#91634d'
const buff = 'tile:#a67b58'

export default {
  tarmac: true,
  // The broadleaf stands in for the green's whitebeam in Council
  // schedule 02225. Position from the No. 22 view and TL4060
  // first returns, 4.84 m crown. Current height estimated.
  // https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=32
  limes: [[4, 3.82, 12.89, 5.9]],
  blocks: [
    // End pair facing the green. The path w89902875 runs outside the
    // two clipped hedges. Keep the side turn to w1005437480 open.
    [
      'w1005437498',
      'councilFlats',
      {
        ...panelled('left', 3),
        wall: 'gault:#c19b60',
        fences: [
          ['hedge', [3.06, -2.66], [6.72, -2.66], 1.72, '#616b33'],
          ['hedge', [0.74, -1.68], [0.74, -0.46], 1.89, '#566633'],
          ['fence', [-9.25, -3.86], [-2.46, -3.86], 1.88, '#8a593f'],
        ],
      },
    ],
    [
      'w1005437499',
      'councilFlats',
      {
        ...panelled('right', 3),
        wall: 'gault:#b99861',
        // The path from w89902875 cuts towards the gable at an angle.
        fences: [['hedge', [0, -2.66], [3.42, -2.66], 1.71, '#606c32']],
      },
    ],
    // TL4060 returns are consistent along the remaining five ridges,
    // with 7.5–7.8 m peaks and lower returns in each passage.
    ['w1005437500', 'councilFlats', { ...left, door: '#424d48' }],
    ['w1005437501', 'councilFlats', { ...right, wall: 'brick:#a1785b' }],
    ['w1005437502', 'councilFlats', { ...left, wall: 'brick:#a36b4e', glazing: 'plain' }],
    ['w1005437503', 'councilFlats', { ...right, wall: 'brick:#a66d50', door: '#62463f' }],
    [
      'w1005437504',
      'councilFlats',
      {
        ...left,
        wall: 'brick:#a67b5e',
        fences: [['hedge', [3.4, -2.8], [6.74, -2.8], 1.69, '#5a6a36']],
      },
    ],
    ['w1005437505', 'councilFlats', { ...right, door: '#344249' }],
    ['w1005437506', 'councilFlats', { ...left, door: '#eee8d9', glazing: 'plain' }],
    [
      'w1005437507',
      'councilFlats',
      { ...right, wall: 'brick:#a47253', fences: [['hedge', [4.44, -2.16], [6.47, -2.16], 1.11, '#596734']] },
    ],
    [
      'w1005437508',
      'councilFlats',
      {
        ...right,
        stacks: [[1.33, 5.29, 1]],
        fences: [['hedge', [0.05, -2.13], [1.49, -2.13], 1.12, '#59642e']],
      },
    ],
    ['w1005437509', 'councilFlats', { ...left, wall: 'brick:#a0785e', door: '#38494c' }],
    // Opposite, the pitched entrances turn the corner beside small bays.
    [
      'w1005437528',
      'councilFlats',
      {
        ...bayedMaisonettes('right', 6, 6.8, dark, red),
        wall: 'brick:#aa7355',
        fences: [
          ['hedge', [0, -2.36], [4.68, -2.36], 1.58, '#627538'],
          ['fence', [0.04, 11.18], [0.04, 15.37], 1.68, '#a37448'],
        ],
      },
    ],
    [
      'w1005437529',
      'councilFlats',
      {
        ...bayedMaisonettes('left', 6, 6.88, dark, red),
        door: '#d7d4cb',
        fences: [['hedge', [0.72, -2.36], [6.88, -2.36], 1.58, '#5c7037']],
      },
    ],
    [
      'w1005437530',
      'councilFlats',
      { ...bayedMaisonettes('right', 6, 6.8, warm, buff), wall: 'brick:#a36b50' },
    ],
    ['w1005437531', 'councilFlats', { ...bayedMaisonettes('left', 6, 6.88, warm, red), door: '#625244' }],
    ['w1005437532', 'councilFlats', { ...bayedMaisonettes('right', 6, 6.94, warm, red), door: '#49504b' }],
    ['w1005437533', 'councilFlats', { ...bayedMaisonettes('left', 6, 6.8, warm, buff), wall: 'brick:#a57357' }],
    [
      'w1005437534',
      'councilFlats',
      { ...bayedMaisonettes('left', 6, 6.88, dark, buff), wall: 'brick:#a05f44' },
    ],
    [
      'w1005437535',
      'councilFlats',
      { ...bayedMaisonettes('right', 6, 6.8, warm, buff), wall: 'brick:#a26750' },
    ],
  ],
} satisfies StreetStudy
