import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Ainsworth Place, town houses of three floors with garages, built with the flats of
// Chancellors Court at the south end.
//
// Seen at the edge of an undated photograph of those flats at
// https://www.rightmove.co.uk/properties/167440616 (online on 26 December 2026), for
// the south end of the east row: pale yellow brick, a small and a wide white window
// on the top floor, blue-green doors at the foot, a balcony in a blue-green steel
// frame before the first floor, slates and a deep dark gutter. Doors in pairs follow
// from the small windows either side of the pipe.
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: the
// roof climbs from the street to 10 m, 5.3 m in, and drops 1.7 m to a flat roof behind.
// Estimated: the number of houses, from the width of the one in the photograph, and
// that the other two rows look the same. ../places/ainsworthPlace.ts adds the balconies.
const teal = '#5fa9a6'
const row = {
  type: 'garageTown',
  eaves: 8.05,
  ridge: 9.95,
  depth: 5.3,
  mono: 'rear',
  rear: {
    eaves: 8.2,
    ridge: 8.2,
    walls: {
      rear: {
        lower: [
          [0.27, 1.8, 2, 2.15, 2.05],
          [0.74, 1.1, 2],
        ],
        upper: [
          [0.27, 1.4, 2, 5.2],
          [0.74, 1.1, 2, 5.2],
        ],
      },
    },
  },
  wall: 'gault:#c9b083',
  cover: 'slate:#50535a',
  crest: '#3f4247',
  trim: '#23262a',
  gutter: '#23262a',
  frame: '#f0eee8',
  sill: '#d8cba9',
  porch: 'none',
  stack: 'none',
  doorStyle: 'half',
  paint: teal,
  storePaint: teal,
  door: 0.85,
  lower: [[0.69, 2.3, 0]],
  upperWindows: [
    [0.22, 0.75, 1],
    [0.65, 1.5, 2],
  ],
  tall: [1.2, 1.2],
  garden: 'open',
  drive: 'front',
  paving: 'block',
  bins: false,
  footway: 3.2,
  flatBacks: true,
} satisfies Partial<HomeRow>

export default {
  // The lane is paved from wall to wall.
  homes: [
    {
      ...row,
      homes: [
        // West side, from the south. The first two stand back.
        [
          'w37652060',
          'RLRLRLRLRL',
          {
            edge: [0, 2],
            at: [5.3, 10.6, 15.86, 21.12, 26.38, 31.64, 36.9, 42.16, 47.42],
            each: { 0: { setBack: 1.8 }, 1: { setBack: 1.8 } },
          },
        ],
        // East side, from the north
        ['w134468507', 'RLRL', { edge: 2, garden: 'none' }],
        ['w134468505', 'LRL', { edge: [4, 6], at: [6, 11.45], each: { 0: { setBack: 3.3 } } }],
      ],
    },
  ],
} satisfies StreetStudy
