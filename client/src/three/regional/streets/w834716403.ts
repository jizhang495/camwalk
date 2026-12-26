import type { StreetStudy } from '../streetStudies'

// North frontage of Newmarket Road, Stanley Road to beyond Garlic Row.
// Cambridge City Council (2011), Newmarket Road pp 22-23, photograph
// and description of 465-495, 451 and the earlier cottages, 437-439.
// https://www.greatercambridgeplanning.org/media/zexlm0tk/suburbs-and-approaches-newmarket-road.pdf
// EA 2022 rooflines and Dec 2026 OSM outlines. Colours, door sides,
// rear wings, former pub windows and corner shop treatment are estimates.
// Keep gardens short of the separately mapped pedestrian and cycle strips.
export default {
  homes: [
    {
      type: 'lintelRow',
      edge: 0,
      road: 'w834716412',
      garden: 'none',
      eaves: 5.7,
      ridge: 7.4,
      homes: [
        [
          'w137331187',
          'RLRLRLR',
          {
            each: {
              1: { paint: '#7d382e' },
              2: { coat: 'painted:#e7e0ce', paint: '#536e68' },
              4: { paint: '#293a4b', panes: [2, 1] },
              6: { wall: 'brick:#a36950', paint: '#4a4a41' },
            },
          },
        ],
      ],
    },
    {
      type: 'bandedRow',
      edge: 0,
      plot: 1.1,
      eaves: 5.8,
      ridge: 7.1,
      homes: [
        [
          'w137340968',
          'LRLRL',
          {
            each: {
              0: { coat: 'painted:#ded8bf' },
              2: { paint: '#335254', panes: [2, 1] },
              3: { coat: 'render:#dad7c8', paint: '#68483f' },
            },
          },
        ],
      ],
    },
    // The short western cottage has unusually low returns in the height
    // survey. Keep the attic window heads under the eaves.
    {
      type: 'plainRow',
      edge: 0,
      plot: 2.3,
      homes: [
        [
          'w137340962',
          'R',
          {
            eaves: 4.9,
            ridge: 6.3,
            heads: [2.23, 4.53],
            tall: [1.35, 1.18],
            paint: '#495756',
            coat: 'render:#e0d9c8',
            panes: [2, 2],
          },
        ],
        [
          'w137340963',
          'L',
          { eaves: 6.5, ridge: 7.7, paint: '#653a35', coat: 'painted:#efebdf', loft: ['light'] },
        ],
      ],
    },
    {
      type: 'quoinedSemi',
      edge: 0,
      eaves: 5.4,
      ridge: 7,
      plot: 2.8,
      garden: 'open',
      drive: 'none',
      screen: false,
      homes: [['w137342135', 'LR', { each: { 1: { paint: '#47545a', garden: 'paved' } } }]],
    },
    // 16 two-storey fronts in two outlines. Stone lintels, red brick
    // courses and dark plain tiles. Separate paint and sash replacements.
    {
      type: 'bandedRow',
      edge: 0,
      eaves: 5.9,
      ridge: 7.7,
      wall: 'brick:#a16f54',
      lintel: 'render:#e2dbca',
      cover: 'plain:#6a5143',
      stackWall: 'brick:#8c5b47',
      plot: 1.25,
      homes: [
        [
          'w137342137',
          'RLRLRLRL',
          {
            road: 'w43666134',
            each: {
              0: { paint: '#34515a' },
              1: { paint: '#723d35' },
              3: { paint: '#355343', coat: 'painted:#e2dbcc' },
              5: { paint: '#363835', panes: [2, 1] },
              6: { paint: '#506357' },
              7: { paint: '#833e39' },
            },
          },
        ],
        [
          'w137342140',
          'RLRLRLRL',
          {
            road: 'w834716404',
            ridge: 7.8,
            wall: 'brick:#9b684f',
            each: {
              0: { paint: '#533533' },
              2: { paint: '#37525c', panes: [2, 1] },
              3: { paint: '#484c41' },
              4: { coat: 'painted:#e6dec6', paint: '#603631' },
              6: { paint: '#56564a' },
              7: { paint: '#314453', panes: [2, 1] },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    // Turning from the high street onto Stanley Road. Splayed shop window,
    // steep double pitch and a much plainer flat entrance next door.
    [
      'w137340958',
      'store',
      {
        front: 3,
        floors: 2,
        eaves: 5.95,
        ridge: 7.9,
        roof: 'mansard',
        knee: [1.35, 0.5],
        cover: 'slate:#5e5e60',
        wall: 'brick:#995e43',
        frame: '#354944',
        door: '#354944',
        bands: [[2.62, 0.43, 'board:#364d48']],
        walls: { 0: ['ww', 'XX'], 3: ['ww', 'XD'] },
        paths: undefined,
      },
    ],
    [
      'w137340960',
      'store',
      {
        front: 1,
        floors: 2,
        eaves: 6.8,
        ridge: 8.2,
        roof: 'gable',
        wall: 'painted:#d8c6a7',
        cover: 'slate:#626468',
        walls: { 1: ['www', 'WwD'], 2: ['.ww.', '.sw.'], 5: ['ws'] },
        glazing: 'top',
        canopy: 'hood',
        paths: undefined,
      },
    ],
    // No. 451. Keep the faceted corner, including the short narrow lights,
    // and the long return. No current use inferred from the old pub name.
    [
      'w137342131',
      'store',
      {
        front: 10,
        floors: 2,
        eaves: 5.7,
        ridge: 7,
        roof: 'hip',
        wall: 'painted:#eee5cf',
        base: 'brick:#98604a',
        cover: 'plain:#735546',
        frame: '#ebe7db',
        glazing: 'bars',
        door: '#394641',
        bands: [[2.56, 0.19, 'render:#e9e0cc']],
        walls: {
          0: ['sw'],
          1: ['.w'],
          2: ['s'],
          3: ['wn'],
          5: ['n'],
          6: ['n'],
          7: ['n'],
          8: ['n'],
          9: ['n'],
          10: ['wwnww', 'WWDWW'],
          11: ['ww.s.ww', 'Ww.s.dw'],
          13: ['.s'],
          14: ['wss.ww', 'wws.ww'],
          15: ['w.s'],
        },
        canopy: 'hood',
        paths: undefined,
      },
    ],
  ],
} satisfies StreetStudy
