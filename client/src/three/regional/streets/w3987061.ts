import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Ainsworth Court, eight small houses of about 1985 round a yard behind the street.
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019:
// eaves, ridges, their directions and the depths. No. 1 has its ridge across the end
// of the row and its side wall on Ainsworth Street.
// No photograph was found. Brick, tiles, windows, porches and door sides are
// estimates after Kerridge Close, which is as old, as low and just behind.
const row = {
  type: 'leanPorch',
  wall: 'brick:#b5977a',
  cover: 'concrete:#6b5b50',
  crest: '#5c4d44',
  hood: 'concrete:#665549',
  trim: '#4a372c',
  frame: '#4d3528',
  sill: '#7a4c3b',
  gutter: '#332b27',
  porchSize: [1.45, 0.85],
  stack: 'none',
  doorStyle: 'half',
  paint: '#4a3023',
  door: 0.85,
  garden: 'beds',
  drive: 'none',
  paving: 'flags',
  bins: false,
  flatBacks: true,
} satisfies Partial<HomeRow>

export default {
  tarmac: true,
  homes: [
    {
      ...row,
      edge: 1,
      eaves: 5.25,
      ridge: 6.4,
      depth: 4.45,
      plot: 1.05,
      garden: 'open',
      lower: [
        [0.46, 0.6, 1],
        [0.76, 1.5, 2],
      ],
      upperWindows: [
        [0.2, 1.1, 2],
        [0.76, 1.3, 2],
      ],
      homes: [
        [
          'w37797932',
          'L',
          {
            ridges: 'across',
            eaves: 5.3,
            ridge: 6.45,
            depth: 7.5,
            walls: { left: { lower: [[0.7, 1.1, 2]], upper: [[0.28, 0.65, 1], [0.7, 1.1, 2]] } }, // prettier-ignore
          },
        ],
        ['w37797931', 'R', { paint: '#6a2f26' }],
        ['w37797930', 'L'],
      ],
    },
    {
      ...row,
      edge: 0,
      eaves: 5.35,
      ridge: 7.3,
      depth: 7.55,
      plot: 1.6,
      homes: [
        ['w37797928', 'L', { paint: '#2f3d34' }],
        ['w37797929', 'R'],
        ['w37797927', 'L', { paint: '#e4e0d5', frame: '#e8e5dc' }],
        ['w37797926', 'R'],
      ],
    },
    {
      ...row,
      edge: 3,
      eaves: 5.4,
      ridge: 6.6,
      depth: 4.5,
      plot: 1.5,
      lower: [
        [0.16, 1.2, 2],
        [0.84, 1.2, 2],
      ],
      upperWindows: [
        [0.18, 1.1, 2],
        [0.5, 0.6, 1],
        [0.82, 1.1, 2],
      ],
      homes: [['w37797925', 'C', { door: 3.35 }]],
    },
  ],
} satisfies StreetStudy
