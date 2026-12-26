import type { StreetStudy } from '../streetStudies'

// Charles Street below the garage entrance. The OSM run at 774e0cc2a
// turns towards Greville Road. The 2022 EA composite roof sample here
// gives 5.8 / 7.7 m, slightly lower at the gutter than w133170636.
// Continue the cream brick and dark slates seen at 2 Charles Street
// (Pocock & Shaw, 2022), with wider fronts on this deeper footprint.
// https://media.onthemarket.com/properties/11515043/1388715116/document-0.pdf
// Six equal plots, bays, individual finishes and garage widths estimated.
export default {
  homes: [
    {
      type: 'redBayRow',
      edge: 0,
      depth: 8.29,
      eaves: 5.8,
      ridge: 7.7,
      wall: 'gault:#bba883',
      gardenWall: 'gault:#ac956d',
      cover: 'slate:#5d6165',
      bay: { wide: 2.13, out: 0.55, at: 0.67 },
      outrigger: { one: 2.08 },
      homes: [
        [
          'w133170633',
          'RLRLRL',
          {
            each: {
              0: { paint: '#254848', garden: 'beds', outrigger: false },
              1: { paint: '#733838', wall: 'gault:#c9b798', panes: [2, 1] },
              2: { paint: '#3e4f5b', doorStyle: 'fan', gardenWall: 'brick:#965b45' },
              3: { paint: '#232f38', coat: 'painted:#e2dfd3', garden: 'hedge' },
              4: { paint: '#61705c', bay: { paint: '#e9e4d5' }, keys: true },
              5: { paint: '#403331', wall: 'gault:#b39c74', garden: 'open', outrigger: false },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w256225442',
      'store',
      {
        front: 2,
        eaves: 2.62,
        ridge: 2.62,
        cover: 'felt:#525357',
        wall: 'brick:#956849',
        garageDoor: '#657071',
        walls: { 2: ['GGGGG'] },
        sizes: { G: [2.16, 2.06, 0] },
      },
    ],
  ],
} satisfies StreetStudy
