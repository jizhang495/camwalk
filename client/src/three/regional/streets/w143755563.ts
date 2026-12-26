import type { StreetStudy } from '../streetStudies'

// Sedgwick Street above the Broadway. OSM outlines and roof tags at 774e0cc2a,
// EA 2022 composite heights. Compare Geograph 4844968, 4844974, 4844967,
// 4849955 and 4849956 (joinery and gault), and the 2011 Mill Road appraisal.
// The west rows step back twice. Reserve projecting bays and walled gardens
// for that side. Party lines, door colours, lofts and back additions estimated.
export default {
  homes: [
    {
      type: 'bandedRow',
      edge: 2,
      wall: 'gault:#b6a079',
      heads: [2.55, 5.29],
      homes: [
        [
          'w133491515',
          'RLRLRLRLRLRL',
          {
            eaves: 6.3,
            ridge: 8.3,
            each: {
              0: { scraper: true, paint: '#31544e' },
              1: { doorStyle: 'long', paint: '#252e38' },
              2: { coat: 'painted:#e0daca', panes: [1, 1] },
              3: { paint: '#924637', loft: ['lights'] },
              4: { panes: [2, 1] },
              5: { panes: [2, 1], doorStyle: 'stained' },
              6: { wall: 'gault:#9a896c', paint: '#36465b' },
              7: { frame: '#c4cec3', scraper: true },
              8: { coat: 'render:#e4ded4', loft: ['light'] },
              9: { paint: '#4d2e34', panes: [2, 1] },
              10: { paint: '#345552', doorStyle: 'long' },
              11: { wall: 'gault:#ab9978', scraper: true },
            },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 2,
      homes: [
        [
          'w133491489',
          'L',
          { eaves: 6.1, ridge: 7.8, motif: true, paint: '#632f36', porch: 'round', stack: 'both', pots: 4 },
        ],
        [
          'w133491496',
          'R',
          {
            eaves: 4.9,
            ridge: 7.6,
            heads: [2.21, 4.47],
            tall: [1.46, 1.23],
            coat: 'painted:#ded9c5',
            loft: ['light'],
            paint: '#384848',
          },
        ],
        [
          'w133491528',
          'L',
          {
            eaves: 6.4,
            ridge: 7.9,
            doorStyle: 'stained',
            wall: 'gault:#c1ac87',
            keys: true,
            panes: [2, 1],
            lower: [[0.68, 1.54, 2]],
          },
        ],
        ['w133491511', 'R', { eaves: 6.4, ridge: 8.3, paint: '#683737', scraper: true, loft: ['lights'] }],
      ],
    },
    {
      type: 'redBayRow',
      edge: 0,
      roof: 'hip',
      panes: [2, 1],
      wall: 'gault:#b29c78',
      paving: 'tiles',
      homes: [
        [
          'w133502081',
          'RLRLRLRL',
          {
            eaves: 6.2,
            ridge: 8.1,
            each: {
              0: { garden: 'rail', paint: '#2d4842' },
              1: { loft: ['light'], garden: 'privet' },
              2: { paint: '#824138', doorStyle: 'stained' },
              3: { coat: 'painted:#eee7d8', garden: 'open' },
              4: { garden: 'privet' },
              5: { paint: '#28445e', bay: { paint: '#e2d7bf' } },
              6: { garden: 'hedge', frame: '#eae0cd' },
              7: { garden: 'wall', paint: '#7e362b' },
            },
          },
        ],
        [
          'w133502075',
          'RLRLRLRL',
          {
            eaves: 6.2,
            ridge: 7.9,
            wall: 'gault:#b8a884',
            each: {
              0: { garden: 'beds', doorStyle: 'stained' },
              1: { paint: '#80463d', panes: [1, 1] },
              2: { garden: 'privet', loft: ['light'] },
              3: { paint: '#253547', garden: 'rail' },
              4: { garden: 'rail', paint: '#6a4034' },
              5: { bay: { top: 'parapet' }, coat: 'painted:#eae3db' },
              6: { paint: '#334b46', loft: ['lights'] },
              7: { garden: 'hedge' },
            },
          },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 0,
      eaves: 5.9,
      ridge: 7.6,
      paving: 'flags',
      homes: [
        [
          'w133502078',
          'RLRLRLRLRLRL',
          {
            each: {
              0: { garden: 'rail', paint: '#1f3245' },
              1: { panes: [2, 1], paint: '#943a31' },
              2: { garden: 'privet' },
              3: { garden: 'privet', paint: '#395148' },
              4: { coat: 'painted:#e1dccb', bay: { paint: '#eeeae1' } },
              5: { paint: '#353f52', loft: ['light'] },
              6: { scraper: true, panes: [2, 1] },
              7: { garden: 'rail', paint: '#607b74' },
              8: { wall: 'gault:#bda986', loft: ['lights'] },
              9: { doorStyle: 'stained', paint: '#62414a' },
              10: { garden: 'open', coat: 'render:#e9e0d3' },
              11: { paint: '#433432', garden: 'hedge' },
            },
          },
        ],
      ],
    },
  ],
  // The concrete access w1191473866 passes under this terrace 4.4 m
  // from its south end. Keep the gap clear through to the rear lane.
  blocks: [
    [
      'w133491508',
      'courtFlats',
      {
        front: 2,
        floors: 2,
        eaves: 6.5,
        ridge: 8.7,
        wall: 'gault:#b6a079',
        bands: [
          [3.1, 0.19, 'brick:#945941'],
          [6.2, 0.23, 'brick:#945941'],
        ],
        cover: 'slate:#66686c',
        frame: '#edeadf',
        glazing: 'bars',
        walls: { 2: ['wnnwwnnWnw', 'wddwwdwTdw'], 0: ['wWnwwwnw', 'wdnwwdww'] },
        widths: { 2: [2.4, 2, 2, 2.4, 2.1, 2.1, 1.9, 3, 1.4, 1.5] },
        stacks: [
          [0.6, 4.1, 4],
          [8.8, 4.1, 6],
          [14.4, 4.1, 6],
          [20, 4.1, 4],
        ],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
