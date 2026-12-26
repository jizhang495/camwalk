import type { StreetStudy } from '../streetStudies'

// Behind Cherry Hinton Road, west of St Margaret's Square. The two
// groups back onto one another. The four western plots have access from
// Blinco Grove. The three to the south look into the court of the flats.
// Cambridge City Council planning reports, 11 January 2023 §§2.1, 8.33
// and 11 September 2002 §§1–2 (C/02/0838, a proposal).
// https://democracy.cambridge.gov.uk/documents/s61487/22-02936-FUL%20208-208a%20Cherry%20Hinton%20Rd%20Report.pdf
// https://democracy.cambridge.gov.uk/Data/Planning/20020911/Agenda/C020838FP%2020%20St%20Margarets%20Square%2C%20Cambridge.pdf#page=1
// Use the mapped 16 Dec 2026 divisions. The bedroom dormers face the
// court here, despite the compass point in the earlier report. Colours,
// glazing, roof profiles and the positions of doors remain estimates.
export default {
  homes: [
    // 18/0906/FUL gives one and a half storeys behind No. 208. No EA
    // returns on these four. Omit a garden connection to the unrelated
    // drives on the east. Keep the north gable of plot one blank.
    {
      type: 'lowBungalow',
      edge: 2,
      eaves: 3.08,
      ridge: 6.28,
      roof: 'gable',
      wall: 'gault:#c4af88',
      cover: 'slate:#565c62',
      frame: '#4e5453',
      trim: '#565956',
      doorStyle: 'tall',
      porch: 'hood',
      hood: '#4a5053',
      lower: [[0.67, 1.88, 3]],
      loft: ['lights'],
      stack: 'none',
      garden: 'none',
      drive: 'none',
      flatBacks: true,
      screen: false,
      homes: [
        ['w1262966994', 'R', { paint: '#425355', walls: { left: { lower: [], upper: [], gable: [] } } }],
        ['w1262966997', 'L', { paint: '#534e43', lower: [[0.68, 1.53, 2]], loft: ['light'] }],
        ['w1262966995', 'R', { paint: '#4f574b', porch: 'recess' }],
        [
          'w1262966996',
          'L',
          { paint: '#394a50', lower: [[0.67, 2.08, 3]], walls: { right: { lower: [[0.52, 0.88, 1]] } } },
        ],
      ],
    },
    // Beside the end of the access from Cherry Hinton Road. Two
    // windows to east and south match the 1927 house described in §1.3
    // of C/02/0838. The identity of this particular outline is uncertain.
    {
      type: 'cottage',
      edge: 0,
      eaves: 5.1,
      ridge: 6.6,
      roof: 'gable',
      wall: 'brick:#a26b53',
      cover: 'plain:#725043',
      doorStyle: 'panel',
      lower: [[0.69, 1.32, 2]],
      upperWindows: [[0.68, 1.38, 2]],
      walls: { left: { lower: [[0.45, 1.04, 2]], upper: [[0.45, 1.04, 2]] } },
      garden: 'open',
      drive: 'none',
      plot: 2.1,
      screen: false,
      homes: [['w172294609', 'L', { paint: '#3a473e' }]],
    },
    // EA 2022 composite. The roof sample looks high on the steep
    // slope (4.1–4.2 m). Use the 2.7 m eaves of the proposal here and
    // the measured 6.1–6.3 m ridge. No fencing through the parking court.
    {
      type: 'lowBungalow',
      edge: 0,
      eaves: 2.7,
      ridge: 6.22,
      roof: 'gable',
      cover: 'concrete:#62564e',
      wall: 'gault:#c3a978',
      trim: '#ebe8dd',
      band: 'brick:#a6654b',
      bandAt: [2.38],
      bandHigh: 0.14,
      doorStyle: 'half',
      porch: 'hood',
      hood: '#66625a',
      stack: 'none',
      lower: [[0.66, 1.83, 3]],
      loft: ['dormer'],
      dormerWall: 'board:#e3e0d7',
      garden: 'open',
      drive: 'front',
      paving: 'block',
      screen: false,
      homes: [
        ['w172294613', 'R', { paint: '#564436' }],
        ['w1262966993', 'L', { paint: '#364a55', lower: [[0.67, 1.65, 2]] }],
        ['w1262966992', 'R', { paint: '#414e43', walls: { left: { lower: [[0.54, 0.78, 1, 2, 0.67]] } } }],
      ],
    },
  ],
  // Low outbuilding facing the end of the Cherry Hinton Road drive.
  blocks: [
    [
      'w172294603',
      'store',
      {
        front: 1,
        eaves: 3.4,
        ridge: 4.9,
        roof: 'gable',
        ridges: 'along',
        cover: 'plain:#6d5546',
        wall: 'brick:#a57157',
        door: '#434d45',
        frame: '#eee5d8',
        walls: { 0: ['L'], 1: ['wdw'], 2: ['s'], 3: ['.s.'] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
