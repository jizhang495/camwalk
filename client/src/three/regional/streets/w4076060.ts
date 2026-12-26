import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// East of the Thornton Close spur in Girton. OSM outlines (16 Dec 2026),
// EA regional 1 m composite 2022, flight date unconfirmed. The two slopes
// at w171772078 are fitted. For the other roofs use the measured ranges,
// except the irregular house at the head which borrows neighbouring heights.
// The 1960s two-storey detached houses, integral garages, garden setbacks
// and later additions follow the street particulars used for w4076059.
// Exact finish, handedness, drive widths and windows remain estimates.
// https://media.onthemarket.com/properties/8407933/1292016079/document-0.pdf
// https://media.onthemarket.com/properties/1496272/doc_0_0.pdf
// https://media.onthemarket.com/properties/1998152/doc_0_1.pdf
const integral: HomeChange = {
  edge: 2,
  roof: 'gable',
  wall: 'brick:#9c6951',
  cover: 'concrete:#60534d',
  flatBacks: true,
  porch: 'recess',
  doorStyle: 'half',
  garden: 'beds',
  drive: 'full',
  paving: 'block',
  lower: [
    [0.16, 2.54, 0],
    [0.77, 2.69, 4],
  ],
  upperWindows: [
    [0.19, 2.24, 3],
    [0.5, 1.08, 2],
    [0.79, 2.37, 3],
  ],
}

export default {
  homes: [
    {
      type: 'lowSemi',
      ...integral,
      homes: [
        [
          'w171772062',
          'L',
          {
            depth: 8.17,
            eaves: 5.8,
            ridge: 7.5,
            door: 4.57,
            wall: 'gault:#af9373',
            upper: 'board:#e1ddcf',
            paint: '#3a5960',
          },
        ],
        [
          'w171772075',
          'R',
          {
            depth: 8.47,
            eaves: 5.4,
            ridge: 7.5,
            door: 4.12,
            wall: 'brick:#91604c',
            paint: '#614639',
            rear: [2.54, 3.24, 'lean'],
            paving: 'gravel',
          },
        ],
        [
          'w171772078',
          'L',
          {
            depth: 8.37,
            eaves: 4.9,
            ridge: 7.7,
            door: 4.38,
            paint: '#384f59',
            cover: 'concrete:#534f4c',
            heads: [2.22, 4.55],
          },
        ],
      ],
    },
    {
      type: 'lowSemi',
      cover: 'concrete:#664f41',
      wall: 'brick:#9f604b',
      garden: 'beds',
      drive: 'front',
      paving: 'gravel',
      flatBacks: true,
      porch: 'hood',
      doorStyle: 'half',
      lower: [
        [0.2, 2.27, 3],
        [0.8, 2.09, 3],
      ],
      upperWindows: [
        [0.2, 1.94, 3],
        [0.5, 1.05, 1],
        [0.8, 1.95, 3],
      ],
      homes: [
        [
          'w171772094',
          'C',
          {
            edge: 4,
            depth: 9.69,
            eaves: 5.4,
            ridge: 7.3,
            paint: '#76473e',
            upper: 'render:#e1dbce',
            rear: { eaves: 2.49, ridge: 3.07, roof: 'lean', glazed: true },
          },
        ],
        [
          'w171772100',
          'C',
          {
            edge: 2,
            depth: 6.57,
            eaves: 5.8,
            ridge: 7.4,
            paint: '#365858',
            wall: 'brick:#8b594c',
            garden: 'open',
            plot: 6.8,
            porch: 'glazed',
          },
        ],
      ],
    },
  ],
  blocks: [
    // Deep offset wings on either side of the common hall. The forward
    // part presents the garage to the turning head, the door is set back.
    [
      'w171772093',
      'courtFlats',
      {
        front: 11,
        mitrePaths: true,
        floors: 2,
        eaves: 5.48,
        ridge: 7.54,
        roof: 'hip',
        overhang: 0.25,
        wall: 'brick:#9d6850',
        cover: 'concrete:#65554c',
        door: '#39555f',
        garageDoor: '#d8d7cd',
        canopy: 'none',
        bands: [[2.78, 0.16, 'board:#e2ded1']],
        walls: {
          0: ['s'],
          1: ['Ww'],
          2: ['wn'],
          3: ['Ww'],
          4: ['W'],
          5: ['W'],
          6: ['wwW'],
          7: ['w'],
          8: ['s'],
          9: ['wnW', 'wdW'],
          10: ['s'],
          11: ['Ww', 'Gw'],
          12: ['wWn'],
          13: ['.'],
        },
      },
    ],
  ],
} satisfies StreetStudy
