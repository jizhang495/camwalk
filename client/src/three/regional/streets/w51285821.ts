import type { StreetStudy } from '../streetStudies'

// Garlic Row. The 1922 council housing south of the Oyster House is
// recorded here: https://capturingcambridge.org/barnwell/garlic-row/oyster-house-garlic-row/
// Character reference only. The extent of that development, refacing,
// divisions and gardens are inferred. OSM Dec 2026 footprints, EA 2022 heights.
// Leave the narrow north-east plots open along the separate asphalt footway.
export default {
  homes: [
    {
      type: 'councilRow',
      edge: 1,
      drive: 'front',
      screen: false,
      wall: 'gault:#bda57f',
      garden: 'open',
      homes: [
        [
          'w137342727',
          'LR',
          {
            eaves: 5.3,
            ridge: 7.4,
            each: { 0: { paint: '#345450', garden: 'beds' }, 1: { paint: '#7c4742' } },
          },
        ],
        [
          'w137342730',
          'LR',
          {
            eaves: 6,
            ridge: 7.7,
            each: { 0: { paint: '#403a30' }, 1: { wall: 'render:#e4dcc6', paint: '#526373', drive: 'none' } },
          },
        ],
        [
          'w137342732',
          'LR',
          {
            eaves: 5.7,
            ridge: 7.4,
            each: { 0: { paint: '#70817a', drive: 'none' }, 1: { paint: '#3e4e55', garden: 'beds' } },
          },
        ],
        [
          'w137342723',
          'LR',
          {
            eaves: 5.9,
            ridge: 7.4,
            at: [8.5],
            each: { 0: { paint: '#334052' }, 1: { paint: '#3a504b', garden: 'paved' } },
          },
        ],
        [
          'w137342729',
          'LR',
          {
            eaves: 6,
            ridge: 7.8,
            each: { 0: { paint: '#69736c', garden: 'beds' }, 1: { paint: '#782d2a', wall: 'painted:#e1d7bc' } },
          },
        ],
      ],
    },
    {
      type: 'hoodedRow',
      edge: 3,
      drive: 'none',
      screen: false,
      garden: 'open',
      plot: 2.4,
      homes: [
        [
          'w137344389',
          'LR',
          {
            eaves: 5.8,
            ridge: 7.5,
            each: { 0: { paint: '#294755' }, 1: { paint: '#693c37', garden: 'paved' } },
          },
        ],
        [
          'w137344397',
          'RL',
          {
            eaves: 5.5,
            ridge: 7.4,
            each: { 0: { paint: '#325645', garden: 'paved' }, 1: { paint: '#685f4c' } },
          },
        ],
      ],
    },
    {
      type: 'buffHouse',
      edge: 3,
      eaves: 5.9,
      ridge: 9,
      garden: 'paved',
      drive: 'none',
      plot: 2.3,
      screen: false,
      homes: [['w137344392', 'R', { cover: 'plain:#805540', paint: '#614236', loft: ['light'] }]],
    },
    {
      type: 'bandedRow',
      edge: 3,
      eaves: 6.3,
      ridge: 8.2,
      plot: 2.2,
      homes: [['w137344388', 'RL', { each: { 1: { paint: '#525f5b', coat: 'painted:#e3d8bf' } } }]],
    },
    {
      type: 'postWarSemi',
      edge: 3,
      drive: 'none',
      garden: 'open',
      screen: false,
      plot: 2.3,
      homes: [
        ['w137344395', 'L', { eaves: 5.6, ridge: 7.5, wall: 'brick:#ac7958', paint: '#3b5156' }],
        [
          'w137344390',
          'C',
          { eaves: 5.2, ridge: 6.9, wall: 'gault:#c2a77c', paint: '#5f4337', garden: 'paved' },
        ],
      ],
    },
  ],
} satisfies StreetStudy
