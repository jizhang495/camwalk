import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Rustat Road, east side at the Davy Road crossing. Cambridge planning
// committee 04/1286/REM, 23 February 2005 §1.3 describes the mid-century
// semis here. The two shallow pairs north of Davy Road take their roof line
// from the northernmost half's fit to the 2022 EA 1 m composite.
// https://democracy.cambridge.gov.uk/Data/Planning/20050223/Agenda/Item%204.2%20-%20Development%20Site%20Rustat%20Avenue%20Cambridge%20Cambridgeshire.pdf
// Depths follow the party walls in the 16 December 2026 map. Roofs south
// of Davy Road are estimated from the next row on w48615153. Openings,
// wall finishes, porch types and garden treatments are interpretations.
const north = {
  edge: 2,
  road: 'w1103585414',
  cover: 'concrete:#645149',
  wall: 'brick:#9f6851',
  split: 2.85,
  upper: 'dash:#ddd1bd',
  gutter: '#464141',
  stack: 'far',
  pots: 4,
  garden: 'hedge',
  drive: 'front',
  paving: 'gravel',
  screen: true,
  flatBacks: true,
} satisfies HomeChange

const south = {
  edge: 2,
  road: 'w48615153',
  wall: 'brick:#a66f54',
  cover: 'plain:#6c5044',
  garden: 'wall',
  gardenWall: 'brick:#9f634a',
  paving: 'block',
  drive: 'front',
  screen: true,
  divider: 'hedge',
  flatBacks: true,
} satisfies HomeChange

export default {
  homes: [
    {
      ...north,
      type: 'postWarSemi',
      depth: 7.35,
      eaves: 5.6,
      ridge: 7.3,
      homes: [
        ['w172513943', 'L', { paint: '#3a5153', porch: 'hood', paving: 'flags' }],
        ['w172513964', 'R', { paint: '#6a3433', garden: 'fence', porch: 'glazed', porchBase: 'brick:#a77259' }],
      ],
    },
    {
      ...north,
      type: 'postWarSemi',
      depth: 7.4,
      eaves: 5.55,
      ridge: 7.32,
      lower: [[0.65, 2.29, 3]],
      upperWindows: [
        [0.21, 1.05, 2],
        [0.65, 2.08, 3],
      ],
      homes: [
        ['w172513949', 'L', { paint: '#343e51', upper: 'render:#e5dfcf', garden: 'open', paving: 'block' }],
        [
          'w172513951',
          'R',
          {
            paint: '#ddd4bf',
            porch: 'lean',
            flank: 'hedge',
            walls: { right: { lower: [[0.26, 1.2, 2]], upper: [[0.55, 0.76, 1]] } },
          },
        ],
      ],
    },
    // Narrow return just south of the junction, with a lit north end.
    {
      ...south,
      type: 'postWarSemi',
      depth: 8.9,
      roof: 'hip',
      eaves: 5.43,
      ridge: 7.52,
      stack: 'middle',
      porch: 'hood',
      lower: [[0.68, 1.82, 3]],
      upperWindows: [
        [0.19, 0.83, 1],
        [0.68, 1.71, 3],
      ],
      flank: 'wall',
      garden: 'privet',
      drive: 'none',
      paint: '#38483c',
      walls: {
        left: {
          lower: [
            [0.24, 1.39, 2],
            [0.7, 1.22, 2],
          ],
          upper: [
            [0.26, 1.31, 2],
            [0.69, 1.29, 2],
          ],
        },
      },
      homes: [['w331739692', 'L']],
    },
    {
      ...south,
      type: 'lowSemi',
      depth: 6.51,
      eaves: 5.44,
      ridge: 7.36,
      panels: 'board:#d6c8ae',
      stack: 'far',
      pots: 2,
      lower: [[0.65, 2.79, 4]],
      homes: [
        ['w331739693', 'L', { paint: '#435061', paving: 'concrete', garden: 'open' }],
        ['w172506955', 'R', { paint: '#723633', porch: 'glazed', panels: 'board:#77604e', garden: 'hedge' }],
      ],
    },
    // The pair immediately above the cycle link has the same generous
    // frontage as the bay houses south of it. Set the bays well apart.
    {
      ...south,
      type: 'baySemi',
      depth: 8.56,
      eaves: 5.65,
      ridge: 8.24,
      upper: 'dash:#e2d6c2',
      gutter: '#393634',
      porch: 'hood',
      stack: 'far',
      lower: [[0.36, 1.45, 2]],
      upperWindows: [
        [0.15, 1.09, 2],
        [0.36, 1.46, 2],
      ],
      bay: { wide: 3.02, at: 0.71, out: 0.65, apron: 'tile:#945743' },
      homes: [
        ['w172506968', 'L', { paint: '#774132', garden: 'hedge', paving: 'gravel' }],
        ['w172506961', 'R', { paint: '#314650', porch: 'gable', bay: { apron: 'render:#e9e2d2' } }],
      ],
    },
  ],
} satisfies StreetStudy
