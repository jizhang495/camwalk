import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Behind Chesterton Hall, two short access courts on the north side
// of the old road. Modern development in the May 2022 Chesterton and
// Ferry Lane appraisal §4.4.12. Twelve compact detached outlines.
// https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=17
// Roof line follows EA 2022 composite flat returns, including the houses
// with no sample by comparison with their neighbours. The single shallow
// pitch is by the west entrance. Cladding, joinery and threshold positions
// are estimates. The long flanks look onto the internal paths.
const court = {
  wall: 'gault:#bfab83',
  upper: 'board:#76685a',
  split: 2.74,
  cover: 'felt:#6a6a66',
  parapet: 0.15,
  eaves: 5.6,
  ridge: 5.6,
  overhang: 0.13,
  trim: '#ebe6db',
  gutter: '#534c47',
  porch: 'recess',
  frame: '#e8e6df',
  glazing: 'top',
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  flatBacks: true,
  bins: false,
} satisfies HomeChange
const broad = {
  lower: [
    [0.39, 1.39, 2],
    [0.74, 2.72, 4],
  ],
  upperWindows: [
    [0.19, 1.56, 2],
    [0.45, 1.53, 2],
    [0.75, 2.46, 3],
  ],
  walls: {
    rear: {
      lower: [
        [0.25, 2.37, 3],
        [0.74, 2.44, 3],
      ],
      upper: [
        [0.27, 2.23, 3],
        [0.7, 1.64, 2],
      ],
      door: 0.49,
    },
  },
} satisfies HomeChange
export default {
  homes: [
    {
      type: 'infill',
      ...court,
      ...broad,
      homes: [
        ['w131306513', 'R', { edge: 1, paint: '#51634e' }],
        [
          'w131306516',
          'L',
          {
            edge: 1,
            paint: '#46555c',
            plot: 2.4,
            eaves: 5.5,
            ridge: 5.5,
            lower: [
              [0.27, 1.35, 2],
              [0.5, 2.14, 3],
              [0.8, 2.93, 4],
            ],
            upperWindows: [
              [0.13, 1.8, 2],
              [0.39, 2.63, 3],
              [0.72, 2.81, 4],
            ],
          },
        ],
        ['w131306514', 'R', { edge: 0, paint: '#743e34', upper: 'board:#645346', plot: 3.8 }],
        ['w131306509', 'L', { edge: 0, paint: '#58544a', plot: 2.54 }],
        ['w131306520', 'R', { edge: 3, paint: '#354743', garden: 'paved' }],
        ['w131306524', 'L', { edge: 3, paint: '#394e5e', eaves: 5.7, ridge: 5.7, garden: 'paved' }],
        ['w131306515', 'R', { road: 'w108328862', edge: 0, paint: '#614037', eaves: 5.7, ridge: 5.7 }],
        ['w131306526', 'L', { road: 'w108328862', edge: 3, paint: '#475d51', garden: 'paved' }],
      ],
    },
    {
      type: 'infill',
      ...court,
      lower: [[0.66, 2.14, 3]],
      upperWindows: [
        [0.23, 1.28, 2],
        [0.7, 1.82, 3],
      ],
      walls: {
        rear: {
          lower: [[0.35, 2.41, 3]],
          upper: [
            [0.28, 1.64, 2],
            [0.76, 1.46, 2],
          ],
          door: 0.8,
        },
      },
      homes: [
        [
          'w131306511',
          'L',
          {
            edge: 3,
            paint: '#6c4333',
            eaves: 5.1,
            ridge: 6,
            parapet: 0,
            mono: 'rear',
            cover: 'concrete:#605956',
            garden: 'paved',
          },
        ],
        ['w131306507', 'R', { edge: 1, road: 'w108328863', paint: '#304643' }],
        ['w131306518', 'L', { edge: 3, road: 'w108328863', paint: '#4b5e62', garden: 'none' }],
        ['w131306530', 'R', { edge: 0, road: 'w108328862', paint: '#6a4c3c', upper: 'board:#694f40' }],
      ],
    },
  ],
  blocks: [
    // Service enclosure on the approach from the Hall.
    [
      'w849959312',
      'store',
      {
        front: 0,
        wall: 'brick:#93604a',
        eaves: 2.58,
        ridge: 2.58,
        door: '#465247',
        cover: 'felt:#515457',
        walls: { 0: ['L'], 1: ['.L'] },
      },
    ],
  ],
} satisfies StreetStudy
