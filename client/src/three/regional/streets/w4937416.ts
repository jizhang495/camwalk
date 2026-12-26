import type { StreetStudy } from '../streetStudies'

// New Street to the narrow path at its eastern end. EA eaves drop from
// about 6 m on the western pairs to just over 5 m along the rank of eight.
// The survey puts the eaves on the long back walls of this and the next
// three groups. Let their matching front slopes face the street and path.
// Plot splits, low canopies, joinery and garden edges inferred from OSM
// widths and the local low-rise estate forms. The two small store heights
// are estimates. Keep the gap to the cycle link free of fences.
export default {
  homes: [
    {
      type: 'lowSemi',
      edge: 2,
      eaves: 5.95,
      ridge: 7.75,
      roof: 'gable',
      ridges: 'along',
      stack: 'middle',
      pots: 2,
      garden: 'open',
      paving: 'concrete',
      cover: 'concrete:#5d5249',
      wall: 'brick:#a07157',
      thrift: true,
      homes: [
        [
          'w137314648',
          'LR',
          {
            paint: '#394951',
            doorStyle: 'half',
            garden: 'beds',
            upperWindows: [
              [0.2, 1.15, 2],
              [0.69, 2.4, 3],
            ],
          },
        ],
        ['w137314643', 'RL', { paint: '#5d4038', drive: 'none', glazing: 'top' }],
      ],
    },
    {
      type: 'steppedRow',
      edge: 2,
      eaves: 5.2,
      ridge: 7.9,
      roof: 'gable',
      ridges: 'along',
      stack: 'none',
      garden: 'open',
      drive: 'none',
      porch: 'hood',
      wall: 'brick:#a5745b',
      panels: 'board:#e3ddcf',
      cover: 'concrete:#68574b',
      thrift: true,
      homes: [
        [
          'w137316430',
          'RLRLRLRL',
          {
            paint: '#334b57',
            garden: 'beds',
            paving: 'flags',
            each: {
              0: { panels: 'board:#d6c7b4', paint: '#613b32' },
              1: { glazing: 'top', doorStyle: 'half' },
              2: { paint: '#475a53', frame: '#efece5' },
              3: { paint: '#354246', panels: 'board:#cfcabe' },
              5: { paint: '#e4dfd2', doorStyle: 'panel' },
              6: { paint: '#61483b', glazing: 'top' },
              7: { paint: '#42544e', doorStyle: 'half' },
            },
          },
        ],
        ['w137314649', 'RL', { road: 'w3987007', paint: '#623e39', panelFrom: 1.05, glazing: 'top' }],
        ['w137314639', 'LR', { road: 'w3987007', paint: '#425049', panels: 'board:#d7cfc4', eaves: 5.05 }],
        ['w137314645', 'RL', { paint: '#484651', eaves: 5.1, ridge: 7.8, road: 'w4678075', garden: 'none' }],
      ],
    },
    {
      type: 'lowSemi',
      edge: 1,
      roof: 'gable',
      stack: 'none',
      garden: 'none',
      drive: 'none',
      wall: 'brick:#9d7059',
      thrift: true,
      homes: [
        ['w137314638', 'RL', { eaves: 6, ridge: 7.6, paint: '#3b4b4c', glazing: 'top' }],
        [
          'w137314634',
          'RLR',
          {
            road: 'w367718571',
            eaves: 6.4,
            ridge: 7.8,
            paint: '#4e3930',
            panels: 'board:#d3cabc',
            heads: [2.52, 5.45],
          },
        ],
      ],
    },
  ],
  blocks: [
    // H plan. Two entrance gables either side of a recessed gallery facing
    // New Street. Use separate roof bars so neither return spans a court.
    [
      'w137314640',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.9,
        ridge: 7.6,
        wall: 'brick:#a77256',
        glazing: 'top',
        door: '#47544f',
        bars: [
          { edge: 2, deep: 8.65, more: [1.12, 0.55] },
          { edge: 5, deep: 8.4 },
          { edge: 11, deep: 8.9 },
        ],
        walls: {
          0: ['WnW', 'WDW'],
          4: ['WnW', 'WDW'],
          2: ['wsWwsW', 'wdWwdW'],
          8: ['WWsWWsW'],
          5: ['WwsWWsw'],
          11: ['wsWWswW'],
        },
        paths: false,
      },
    ],
    [
      'w137314647',
      'store',
      {
        front: 0,
        eaves: 2.65,
        ridge: 2.65,
        wall: 'brick:#99664c',
        cover: 'felt:#686661',
        walls: { 0: ['L.L'], 3: ['s'] },
      },
    ],
    [
      'w875547778',
      'store',
      {
        front: 3,
        wall: 'brick:#985d49',
        cover: 'felt:#5c5f60',
        door: '#485357',
        walls: { 3: ['L'], 0: ['s'] },
      },
    ],
  ],
} satisfies StreetStudy
