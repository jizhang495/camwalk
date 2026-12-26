import type { StreetStudy } from '../streetStudies'

// St Philip's Road between Cavendish and Sedgwick. OpenStreetMap at
// 774e0cc2a and the EA 1 m roof fits give four short runs to the north
// and a remarkably level line of lower, wider plots to the south.
// Cambridge City Council, Romsey Town Conservation Area Appraisal (2011),
// pp. 16–18, on the detached inspector's house and local terrace details.
// https://democracy.cambridge.gov.uk/documents/s4071/Romsey%20Town%20CAA.pdf#page=16
// Yellow brick and sash windows behind a small wall and porch also seen at
// https://www.onthemarket.com/details/16493840/ . Individual front finishes,
// porch and bay positions, door sides and rear wings are estimates.

export default {
  homes: [
    {
      // Three houses backing away from the Cavendish corner. The first
      // has nearly as much frontage to the side street as to this one.
      type: 'lintelRow',
      edge: 3,
      eaves: 5.92,
      ridge: 7.73,
      depth: 7.32,
      heads: [2.57, 5.35],
      panes: [2, 1],
      wall: 'gault:#b4a17d',
      motif: true,
      scraper: true,
      outrigger: { two: 2.73, one: 2.14, wide: 2.56 },
      homes: [
        [
          'w133502067',
          'R',
          {
            road: 'w3959610',
            paint: '#3c5053',
            sides: 'gault:#ad9a76',
            walls: {
              left: {
                lower: [[0.32, 0.94, 1]],
                upper: [
                  [0.32, 0.86, 1],
                  [0.78, 0.78, 1],
                ],
              },
            },
            outrigger: { one: 3.65, side: 'right' },
          },
        ],
        ['w430813481', 'L', { road: 'w3959610', paint: '#813c34', loft: ['light'] }],
        ['w430813505', 'R', { paint: '#283e51', doorStyle: 'long', coat: 'painted:#e9e1d2' }],
      ],
    },
    {
      // Five 4.24 m fronts directly on the paving.
      type: 'plainRow',
      edge: 3,
      eaves: 5.63,
      ridge: 7.97,
      depth: 7.76,
      heads: [2.49, 5.13],
      tall: [1.68, 1.47],
      panes: [2, 1],
      wall: 'gault:#bba879',
      lintel: 'render:#e5dfcf',
      arch: 'flat',
      lower: [[0.67, 1.13, 1]],
      upperWindows: [[0.64, 1.05, 1]],
      outrigger: { two: 2.64, one: 2.05, wide: 2.3 },
      homes: [
        ['w133502069', 'L', { paint: '#425d6b', doorStyle: 'long', scraper: true }],
        ['w430813332', 'R', { paint: '#313b39', wall: 'gault:#ad9973' }],
        ['w430813388', 'L', { paint: '#8b3c37', loft: ['light'], outrigger: { one: 4.2 } }],
        ['w430813454', 'R', { paint: '#476b58', panes: [1, 1], coat: 'painted:#ece6d8' }],
        ['w430813463', 'L', { paint: '#243945', scraper: true, outrigger: { two: 3.48, one: 2 } }],
      ],
    },
    {
      // Tentative match to Argyle Villa on the 1886 map. The single
      // detached, very deep outline here steps back 2.5 m on its west.
      // Put the entrance in that slate-roofed return, leaving the brick
      // front to the broad mullioned window and tile-hung gable above it.
      type: 'lintelRow',
      edge: 1,
      eaves: 5.87,
      ridge: 8.58,
      depth: 10.38,
      ridges: 'across',
      wall: 'brick:#8a634c',
      upper: 'tile:#8c4b36',
      split: 3.01,
      sides: 'brick:#906a51',
      cover: 'slate:#555d64',
      trim: '#d9d2bd',
      gutter: '#333432',
      lintel: 'brick:#965f47',
      frame: '#e6deca',
      sill: '#c9bfa7',
      heads: [2.64, 5.32],
      tall: [1.77, 1.57],
      glazing: 'top',
      lower: [[0.5, 2.47, 3]],
      upperWindows: [[0.5, 1.71, 2]],
      doorStyle: 'none',
      main: [0, 4.97],
      outrigger: false,
      stack: 'far',
      stackRows: 1,
      pots: 4,
      stackWall: 'brick:#80563d',
      stackBand: 'brick:#a76243',
      walls: {
        right: {
          lower: [[0.66, 1.07, 1]],
          upper: [
            [0.36, 0.87, 1],
            [0.69, 1.04, 1],
          ],
        },
      },
      side: {
        eaves: 2.48,
        ridge: 3.22,
        roof: 'lean',
        cover: 'slate:#565c63',
        wall: 'brick:#876249',
        paint: '#384c42',
        walls: { front: { door: 0.5 }, left: { lower: [[0.47, 1.05, 1]] } },
      },
      rear: [
        [6.2, [4.82, 6.34, 'gable']],
        [3.5, [2.5, 3.31, 'lean']],
      ],
      homes: [['w133502068', 'L']],
    },
    {
      type: 'bandedRow',
      edge: 3,
      eaves: 6.02,
      ridge: 8.36,
      depth: 8.46,
      wall: 'gault:#b8a479',
      heads: [2.62, 5.47],
      tall: [1.71, 1.61],
      panes: [2, 1],
      bandHigh: 0.17,
      bandAt: [3.04],
      cogged: 'eaves',
      lower: [[0.68, 1.23, 1]],
      outrigger: { two: 2.85, one: 2.39 },
      homes: [
        ['w133502071', 'R', { paint: '#274848', doorStyle: 'long', scraper: true }],
        ['w430813469', 'L', { paint: '#734739', panes: [1, 1], loft: ['lights'] }],
        ['w430813471', 'R', { paint: '#253d50', frame: '#dfd6c4', outrigger: { one: 3.35 } }],
      ],
    },
    {
      // The traced last six fronts converge on the eastbound kerb,
      // ending just 2.86 m from the surveyed way axis. Allow for the
      // footway by moving this line in 1.56 m. Shorten the main roof
      // equally so that the rear line remains in its mapped position.
      type: 'lintelRow',
      edge: 3,
      eaves: 6.04,
      ridge: 7.85,
      setBack: 1.56,
      depth: 6.23,
      wall: 'gault:#bda981',
      heads: [2.58, 5.47],
      panes: [2, 1],
      lower: [[0.68, 1.28, 1]],
      upperWindows: [
        [0.2, 0.87, 1],
        [0.69, 1.1, 1],
      ],
      motif: true,
      outrigger: { two: 3.4, one: 2.27, wide: 2.82 },
      homes: [
        ['w133502070', 'R', { paint: '#854335', doorStyle: 'long' }],
        ['w430813474', 'L', { paint: '#304545', frame: '#deddd4' }],
        ['w430813475', 'R', { paint: '#764f42', panes: [1, 1], coat: 'painted:#e4ddcd' }],
        ['w430813476', 'L', { paint: '#365061', outrigger: { one: 4.75 } }],
        ['w430813477', 'R', { road: 'w53195536', paint: '#293635', loft: ['light'] }],
        [
          'w430813479',
          'L',
          {
            road: 'w53195536',
            paint: '#37574c',
            wall: 'gault:#ae9d7a',
            walls: { right: { upper: [[0.66, 0.86, 1]] } },
            outrigger: { one: 3.28, side: 'left' },
          },
        ],
      ],
    },
    {
      // South side, 5.8 m plots. The wall line here leaves nearly 3.2 m
      // of private ground behind the pavement, even after the canted bay.
      type: 'stoneBayRow',
      edge: 1,
      eaves: 5.72,
      ridge: 7.41,
      depth: 8.05,
      heads: [2.48, 5.18],
      tall: [1.6, 1.46],
      panes: [2, 1],
      wall: 'gault:#c2ad80',
      cover: 'slate:#61646a',
      bay: { wide: 2.31, out: 0.57, paint: '#e5dfd0' },
      upperWindows: [
        [0.22, 0.94, 1],
        [0.68, 1.15, 1],
      ],
      gardenWall: 'gault:#af9d76',
      paving: 'tiles',
      outrigger: { two: 2.65, one: 2.72, wide: 3.05 },
      homes: [
        [
          'w430813473',
          'R',
          {
            road: 'w53195536',
            paint: '#484444',
            garden: 'open',
            outrigger: { one: 3.74 },
            walls: {
              left: {
                lower: [[0.72, 0.88, 1]],
                upper: [
                  [0.28, 0.91, 1],
                  [0.72, 0.82, 1],
                ],
              },
            },
          },
        ],
        ['w430813472', 'L', { road: 'w53195536', paint: '#355747', garden: 'privet' }],
        ['w430813470', 'R', { paint: '#6b8690', bay: { paint: '#dad7ca' }, loft: ['light'] }],
        ['w430813468', 'L', { paint: '#7a3a30', doorStyle: 'stained', garden: 'rail' }],
        ['w430813467', 'R', { paint: '#3c5358', panes: [1, 1], paving: 'flags' }],
        ['w430813466', 'L', { paint: '#32383a', garden: 'privet', outrigger: { one: 4.6 } }],
        ['w430813465', 'R', { paint: '#506551', bay: false, lower: [[0.66, 1.67, 2]], porch: 'glazed' }],
        ['w430813464', 'L', { paint: '#853831', coat: 'painted:#e6ddc8', bay: { paint: '#f3ede2' } }],
        ['w430813461', 'R', { paint: '#3f5369', garden: 'rail', paving: 'flags' }],
        ['w430813435', 'L', { paint: '#765140', doorStyle: 'long', outrigger: { two: 3.6, one: 2.4 } }],
        ['w430813362', 'R', { paint: '#303741', garden: 'privet', bay: { top: 'hip' } }],
        ['w430813305', 'L', { paint: '#435d5b', frame: '#dad9cf', loft: ['light'] }],
        ['w430813520', 'R', { paint: '#57646b', garden: 'open', panes: [1, 1], doorStyle: 'half' }],
        ['w430813489', 'L', { paint: '#8b4437', wall: 'gault:#b09e76', outrigger: { one: 4.32 } }],
        ['w430813478', 'R', { road: 'w3959610', paint: '#3b604c', garden: 'open' }],
        // No return wall or projecting bay beside cycleway w53195537.
        [
          'w133502079',
          'L',
          {
            road: 'w3959610',
            paint: '#2e4959',
            garden: 'paved',
            bay: false,
            lower: [[0.67, 1.69, 2]],
            porch: 'none',
            outrigger: { one: 3.34, side: 'left' },
            walls: {
              right: {
                lower: [[0.3, 1.08, 1]],
                upper: [
                  [0.3, 0.91, 1],
                  [0.71, 0.91, 1],
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
