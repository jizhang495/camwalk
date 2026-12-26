import type { StreetStudy } from '../streetStudies'

// Link between New Street, St Matthew's Gardens and Silverwood Close.
// The two opposing low ranges are very near footpaths. Keep their doors
// on the wall line and omit path-side screens. Use the mapped footprints
// and EA roof profiles. Bungalow eaves, bay rhythm and colours inferred.
// Buff brick, dark roofs and contrasting lintels follow the estate palette
// in the St Matthew's Gardens view dated 2026 in homeBlocks.ts.
export default {
  homes: [
    {
      type: 'buffHouse',
      edge: 0,
      road: 'w884149320',
      garden: 'open',
      drive: 'none',
      stack: 'none',
      cover: 'slate:#595d62',
      wall: 'gault:#cab78c',
      frame: '#e8e6db',
      doorStyle: 'panel',
      thrift: true,
      homes: [
        ['w884149412', 'R', { eaves: 5.9, ridge: 9.6, paint: '#295253', loft: ['light'] }],
        [
          'w884149416',
          'L',
          { floors: 3, eaves: 9.1, ridge: 11.6, paint: '#373d48', glazing: 'top', panels: 'board:#e6e0d3' },
        ],
      ],
    },
    {
      type: 'lowSemi',
      edge: 0,
      road: 'w3875499',
      eaves: 6.4,
      ridge: 8,
      roof: 'gable',
      stack: 'none',
      wall: 'brick:#a8755d',
      panels: 'board:#ded9ce',
      cover: 'concrete:#60574c',
      heads: [2.5, 5.55],
      garden: 'open',
      drive: 'none',
      screen: false,
      thrift: true,
      homes: [
        ['w884388974', 'R', { paint: '#513834', glazing: 'top' }],
        ['w884388975', 'L', { paint: '#384553', paving: 'flags' }],
        ['w884388976', 'R', { paint: '#405147', porch: 'none' }],
        ['w884388977', 'L', { paint: '#483b36', garden: 'none', eaves: 5.8, ridge: 7.6, porch: 'none' }],
      ],
    },
  ],
  blocks: [
    [
      'w339367608',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 6.9,
        ridge: 9.2,
        wall: 'brick:#a2745a',
        cover: 'concrete:#604e45',
        walls: { 0: ['wWssWw', 'wWddWw'], 2: ['sWWWWs'], 3: ['.w.'] },
        glazing: 'top',
        door: '#383c45',
        paths: false,
      },
    ],
    [
      'w697653714',
      'store',
      {
        front: 0,
        roof: 'hip',
        eaves: 2.8,
        ridge: 4.6,
        wall: 'brick:#a97d5f',
        cover: 'concrete:#5d5147',
        glazing: 'top',
        walls: { 0: ['Wdw'], 1: ['s.WW'], 2: ['Ww'], 3: ['Wwds'] },
        door: '#475446',
      },
    ],
    // The angled inner corner is part of the footprint of the flats.
    [
      'w884149410',
      'courtFlats',
      {
        front: 1,
        bars: [
          { edge: 7, deep: 8.6, more: [0, 0.25] },
          { edge: 5, deep: 9.3 },
          { edge: 3, deep: 8.7, more: [0.1, 0.15] },
        ],
        floors: 2,
        eaves: 6.5,
        ridge: 8.7,
        roof: 'hip',
        wall: 'gault:#c6b388',
        cover: 'slate:#5a6066',
        bands: [[3.3, 0.15, 'brick:#985744']],
        walls: { 0: ['w'], 1: ['g', 'D'], 2: ['w'], 3: ['.'], 4: ['wnw'], 5: ['wWww'], 7: ['.'] },
        paths: false,
      },
    ],
    [
      'w884388978',
      'councilFlats',
      {
        front: 2,
        floors: 2,
        eaves: 6,
        ridge: 7.7,
        wall: 'brick:#a67155',
        cover: 'concrete:#5e5143',
        walls: { 2: ['WssW', 'WddW'], 0: ['WwwW'], 1: ['s'], 3: ['s'] },
        door: '#3d4b4c',
        canopy: 'none',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
