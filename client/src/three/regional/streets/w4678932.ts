import type { StreetStudy } from '../streetStudies'

// Four outlines south of Gilbert Road beside the college drive, OSM
// 16 Dec 2026, EA 2022 regional 1 m composite. Continue the broad bay
// pairs from w1448079275. The 1936 account describes the district.
// https://beta.capturingcambridge.org/wp-content/uploads/2018/10/chesterton.pdf#page=15
// Boundaries, division into pairs, fenestration, hipped roofs, doors
// and garden paving are inferred. Leave the parallel footpath clear.
export default {
  homes: [
    {
      type: 'baySemi',
      road: 'w3994632',
      edge: 1,
      roof: 'hip',
      cover: 'plain:#624e44',
      eaves: 5.9,
      ridge: 8.7,
      wall: 'brick:#985d48',
      upper: 'dash:#e3daca',
      doorStyle: 'stained',
      bay: { wide: 2.91, out: 0.69 },
      garden: 'beds',
      drive: 'front',
      paving: 'gravel',
      homes: [
        [
          'w165739813',
          'LR',
          {
            depth: 9.8,
            eaves: 6.7,
            ridge: 8.7,
            each: { 0: { paint: '#503c37' }, 1: { paving: 'block', paint: '#294e53' } },
          },
        ],
        [
          'w165739843',
          'LR',
          {
            depth: 9.68,
            eaves: 6.4,
            ridge: 8.5,
            wall: 'brick:#a76a4d',
            each: {
              0: { bay: { apron: 'tile:#875243' }, garden: 'open' },
              1: { paint: '#6e3b34', frame: '#e9e6d8' },
            },
          },
        ],
      ],
    },
    // The centre is set back between the two projecting gables.
    {
      type: 'leanPorch',
      edge: 3,
      road: 'w3994632',
      depth: 9.1,
      roof: 'hip',
      eaves: 5.8,
      ridge: 7.4,
      front: { eaves: 5.61, ridge: 7.28, roof: 'gable', wall: 'dash:#ded4bd' },
      side: [5.6, 7.2, 'gable'],
      wall: 'brick:#a26b50',
      cover: 'plain:#674c3d',
      garden: 'open',
      drive: 'front',
      paving: 'flags',
      porch: 'hood',
      homes: [['w165739832', 'LR', { each: { 0: { paint: '#653933' }, 1: { paint: '#45594a' } } }]],
    },
    {
      type: 'gabledDetached',
      edge: 5,
      road: 'w3994632',
      depth: 8.97,
      eaves: 5.9,
      ridge: 8.7,
      wall: 'brick:#98583f',
      upper: 'dash:#e5dfd4',
      cover: 'plain:#724e40',
      rear: [4.9, 7.1, 'hip'],
      side: [5.6, 7.2, 'hip'],
      drive: 'front',
      garden: 'beds',
      paving: 'block',
      homes: [['w165739834', 'L', { paint: '#314846' }]],
    },
  ],
} satisfies StreetStudy
