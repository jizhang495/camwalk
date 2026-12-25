import type { StreetStudy } from '../streetStudies'

// Hamilton Road, west end: small buildings behind the gardens of Chesterton Road and Pretoria Road.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: eaves, ridges and
// roof directions.
//
// Seen in https://www.geograph.org.uk/photo/8438865 of 19 October 2026: the garages at the head of
// Pretoria Road, dark boards over brown timber doors between strips of ivy, the buff brick and
// slates of 15 and 17 behind a lime, the green half-glazed door of 17 and the slatted fence and
// garage door east of it.
//
// Estimates: 10 and both garden studios, which are in no photograph, and all walls that face away
// from the street.
// The ivy which hides the piers between the garage doors.
const ivy = { roof: 'flat', wall: 'dash:#28361d', cover: 'felt:#2f3f22', trim: '#2b3a1f' } as const

export default {
  tarmac: true,
  homes: [
    // Garages at the head of Pretoria Road.
    {
      type: 'garage',
      edge: 0,
      depth: 4.9,
      eaves: 2.55,
      ridge: 2.55,
      wall: 'plank:#3b2d27',
      sides: 'plank:#4a3a31',
      paint: '#6b4a31',
      trim: '#35302c',
      rear: 2.4,
      garden: 'paved',
      paving: 'block',
      homes: [
        [
          'w179632990',
          'CCCC',
          {
            each: {
              0: { add: [{ at: [4.27, 4.65, -0.4, 0], wing: { eaves: 2.35, ...ivy } }] },
              1: { add: [{ at: [4.27, 4.65, -0.4, 0], wing: { eaves: 2.3, ...ivy } }] },
              2: { add: [{ at: [4.27, 4.65, -0.4, 0], wing: { eaves: 2.4, ...ivy } }] },
            },
          },
        ],
      ],
    },
    // 15 and 17, low houses with their gables to the street.
    {
      type: 'newGabled',
      floors: 1,
      ridges: 'across',
      roof: 'gable',
      cover: 'slate:#6a6d72',
      crest: '#5e5f62',
      trim: '#4a4744',
      wall: 'gault:#c5ab78',
      frame: '#e6e4dc',
      upperWindows: [],
      loft: [],
      garden: 'rail',
      paving: 'block',
      drive: 'none',
      homes: [
        [
          'w179649180',
          'L',
          {
            edge: 2,
            eaves: 4,
            ridge: 5.7,
            depth: 12,
            side: 3.2,
            porch: 'recess',
            doorStyle: 'tall',
            paint: '#2f3a3f',
            lower: [[0.7, 1.4, 2]],
            gableWindows: [[0.5, 1, 2, 4.7, 1.2]],
          },
        ],
        [
          'w179649181',
          'R',
          {
            edge: 0,
            eaves: 3.8,
            ridge: 6.2,
            wall: 'gault:#cdbb98',
            porch: 'none',
            doorStyle: 'half',
            paint: '#4f8059',
            garden: 'beds',
            lower: [[0.7, 1.5, 2]],
            gableWindows: [[0.5, 1.2, 2, 5, 1.3]],
          },
        ],
      ],
    },
    // Flat-roofed house between 17 and Hamilton Court.
    {
      type: 'townHouse',
      eaves: 5.7,
      ridge: 5.7,
      floors: 2,
      parapet: 0.12,
      wall: 'gault:#bda578',
      trim: '#c9c4b6',
      stack: 'none',
      lower: [[0.72, 2.5]],
      upperWindows: [
        [0.25, 1.2, 2],
        [0.72, 1.8, 3],
      ],
      garden: 'fence',
      drive: 'front',
      paving: 'block',
      homes: [['w179649176', 'L', { edge: 0 }]],
    },
    // 10, wide and detached, with a lower flat-roofed wing behind.
    {
      type: 'detached',
      eaves: 5.6,
      ridge: 7.5,
      depth: 7.2,
      rear: 5.8,
      wall: 'brick:#97664f',
      sides: 'brick:#97664f',
      upper: 'render:#e4dfd0',
      split: 2.75,
      bay: { wide: 2.6 },
      lower: [[0.45, 1.8, 3]],
      upperWindows: [
        [0.13, 0.9, 2],
        [0.45, 1.6, 3],
        [0.82, 1.8, 3],
      ],
      garden: 'hedge',
      drive: 'front',
      homes: [['w179632986', 'L', { edge: 3 }]],
    },
    // Garden studios behind 2 Pretoria Road and its neighbours: a garage with a room in the roof.
    {
      type: 'newGabled',
      floors: 1,
      ridges: 'across',
      roof: 'gable',
      cover: 'slate:#6a6d72',
      crest: '#5e5f62',
      trim: '#ddd8ca',
      wall: 'gault:#b7a37a',
      frame: '#e6e4dc',
      doorStyle: 'plank',
      porch: 'none',
      paint: '#4c5a52',
      upperWindows: [],
      loft: ['light'],
      garden: 'open',
      paving: 'concrete',
      drive: 'none',
      homes: [
        [
          'w166374884',
          'L',
          { edge: 1, eaves: 4.1, ridge: 5.4, lower: [[0.64, 2.4]], gableWindows: [[0.5, 1, 2, 4.6, 1.1]] },
        ],
        [
          'w166374927',
          'L',
          {
            edge: 3,
            eaves: 4.5,
            ridge: 6.3,
            side: 3.4,
            lower: [[0.64, 2.4]],
            gableWindows: [[0.5, 1.2, 2, 5.2, 1.2]],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
