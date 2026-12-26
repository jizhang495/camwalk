import type { StreetStudy } from '../streetStudies'

// Barnwell. Cambridge City Council, Riverside and Stourbridge Common
// Conservation Area Appraisal (2012), pp 20–22, 44. Gault and slate, the
// repeated tulip lintels of the west villas and the mixed bays to the east.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/RIVERSIDE%20CAA.pdf
// The OSM plots and EA 2022 composite at 774e0cc2a give the wall lines and
// roof ranges. Fit consecutive ridges together through the party walls,
// discounting isolated hits on stacks and back additions. Door pairings,
// particular bay styles, positions of stone ornament, gardens, extensions
// and colours are estimates. The survey does not identify individual numbers.

export default {
  homes: [
    // The row backs onto Elizabeth Way. Its 5.25 m fronts face the curve
    // of Abbey Road through short gardens. Read from south to north. Keep
    // a long, quiet eaves line behind the separate red and cream chimney pots.
    {
      type: 'stoneBayRow',
      edge: 1,
      eaves: 6.06,
      ridge: 8.48,
      overhang: 0.105,
      outrigger: { two: 2.58, one: 0 },
      wall: 'gault:#b8a580',
      sides: 'gault:#a08d6a',
      stackWall: 'gault:#a89472',
      motif: true,
      doorHead: 'render:#e1d7bf',
      scraper: true,
      porch: 'none',
      garden: 'wall',
      gardenWall: 'gault:#baa881',
      paving: 'tiles',
      bay: { wide: 2.5, out: 0.76, moulded: true, paint: '#e4dfce' },
      panes: [2, 1],
      homes: [
        [
          'w137124134',
          'L',
          { wall: 'gault:#c9b996', paint: '#394944', bay: { top: 'flat' }, garden: 'open', outrigger: false },
        ],
        ['w831397077', 'R', { paint: '#653a32', frame: '#f0eada', garden: 'rail', bay: { top: 'flat' } }],
        ['w831397076', 'L', { paint: '#2c4643', bay: { top: 'flat' }, garden: 'rail' }],
        ['w831397075', 'R', { paint: '#324859', outrigger: { two: 2.88, one: 0 }, panes: [1, 1] }],
        ['w831397074', 'L', { paint: '#213333', loft: ['light'], band: 'brick:#975843', bandAt: [3.03] }],
        ['w831397073', 'R', { coat: 'painted:#e3ddcc', paint: '#405453', garden: 'privet' }],
        ['w831397072', 'L', { paint: '#864a3f', garden: 'privet', bay: { base: 'gault:#ac9a78' } }],
        ['w831397071', 'R', { paint: '#292f39', bay: { top: 'flat' }, panes: [1, 1] }],
      ],
    },
    // Full-height limestone bay at the transition. Plot identification
    // follows the order in the appraisal and remains approximate.
    {
      type: 'tallBayRow',
      edge: 1,
      eaves: 6.06,
      ridge: 8.48,
      overhang: 0.105,
      outrigger: { two: 2.58, one: 0 },
      wall: 'gault:#b6a27e',
      bay: { wide: 2.66, out: 0.81, moulded: true, paint: '#d6c6a8' },
      garden: 'rail',
      gardenWall: 'gault:#ad9979',
      paint: '#453736',
      homes: [['w831397070', 'L', { keys: true, doorHead: 'render:#d9c5a7' }]],
    },
    {
      type: 'stoneBayRow',
      edge: 1,
      eaves: 6.06,
      ridge: 8.48,
      overhang: 0.105,
      outrigger: { two: 2.58, one: 0 },
      wall: 'gault:#b29e78',
      stackWall: 'gault:#998668',
      sides: 'gault:#a18d71',
      bay: { wide: 2.46, out: 0.72, top: 'parapet', moulded: true },
      motif: true,
      panes: [2, 1],
      doorHead: 'render:#e5dfd1',
      porch: 'none',
      garden: 'wall',
      gardenWall: 'gault:#b29e78',
      paving: 'flags',
      homes: [
        ['w831397069', 'R', { paint: '#25453a', garden: 'rail', stackHigh: 1.63 }],
        ['w831397068', 'L', { paint: '#713539', garden: 'rail', stackHigh: 1.63 }],
        ['w831397067', 'R', { paint: '#394d5e', bay: { paint: '#d7ccb9' }, scraper: true }],
        ['w831397066', 'L', { paint: '#802f27', outrigger: { two: 3.07, one: 2.18 } }],
        ['w831397065', 'R', { paint: '#445248', panes: [1, 1], garden: 'privet' }],
        ['w831397064', 'L', { paint: '#292e39', loft: ['box'], garden: 'open' }],
        ['w831397063', 'R', { paint: '#345043', garden: 'rail', paving: 'tiles' }],
        ['w831397062', 'L', { paint: '#515960', garden: 'wall', doorStyle: 'half' }],
        ['w831397061', 'R', { paint: '#6f392e', garden: 'wall', bay: { base: 'gault:#ad9879' } }],
        ['w831397060', 'L', { paint: '#38465b', panes: [1, 1], garden: 'rail' }],
        ['w831397059', 'R', { paint: '#5f7b74', garden: 'privet', outrigger: { two: 2.49, one: 3.18 } }],
        [
          'w831397058',
          'L',
          { outrigger: false, pipes: 'corner', paint: '#213c36', garden: 'rail', paving: 'tiles' },
        ],
        ['w831397057', 'R', { paint: '#c6c0ae', plinth: 'render:#655e53', garden: 'open' }],
        ['w831397056', 'L', { paint: '#823e36', bay: { paint: '#e8dec5' }, scraper: true }],
        ['w831397055', 'R', { paint: '#32333d', garden: 'privet', panes: [1, 1] }],
      ],
    },
    // Eastern frontage above Beche Road. The end by the junction is
    // considerably closer to the pavement. Preserve the service break
    // at w137124140, and the 1.5 m gap between the next sets.
    {
      type: 'bandedRow',
      edge: 3,
      depth: 8.4,
      eaves: 6.1,
      ridge: 8.14,
      wall: 'gault:#bfaa86',
      band: 'brick:#ad6453',
      outrigger: false,
      rear: [5.14, 6.01, 'gable'],
      garden: 'wall',
      homes: [
        [
          'w67558813',
          'R',
          {
            paint: '#3d3432',
            garden: 'paved',
            porch: 'none',
            walls: { right: { lower: [[0.32, 0.84, 1]], upper: [[0.28, 0.94, 1]] } },
          },
        ],
        ['w67558815', 'L', { paint: '#2c4743', garden: 'rail', porch: 'round', ridge: 8.21 }],
      ],
    },
    {
      type: 'redBayRow',
      edge: 3,
      eaves: 6.14,
      ridge: 8.37,
      depth: 8.3,
      wall: 'gault:#b5a17e',
      bay: { wide: 2.38, out: 0.57 },
      outrigger: false,
      rear: [5.09, 6.04, 'gable'],
      garden: 'wall',
      homes: [
        ['w67558812', 'R', { paint: '#334854', bay: { top: 'flat' }, garden: 'rail' }],
        ['w67558793', 'L', { paint: '#753b33', paving: 'tiles' }],
        ['w67558792', 'R', { paint: '#2a443d', bay: { base: 'gault:#a38d69' } }],
      ],
    },
    {
      type: 'lintelRow',
      edge: 3,
      depth: 8.34,
      outrigger: false,
      homes: [
        [
          'w67558798',
          'L',
          {
            eaves: 5.8,
            ridge: 8,
            wall: 'gault:#cab899',
            garden: 'open',
            paint: '#3e4d5c',
            upperWindows: [
              [0.24, 1.05, 1],
              [0.71, 1.05, 1],
            ],
            rear: [4.76, 5.63, 'hip'],
          },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 3,
      eaves: 6.34,
      ridge: 8.45,
      depth: 8.32,
      outrigger: false,
      rear: [5.02, 6.13, 'gable'],
      bay: { out: 0.55 },
      garden: 'wall',
      homes: [
        ['w67558795', 'R', { paint: '#33343b', bay: { base: 'gault:#baa576' } }],
        ['w67558808', 'L', { paint: '#752f2a', garden: 'open', bay: { top: 'flat' } }],
      ],
    },
    {
      type: 'lintelRow',
      edge: 3,
      eaves: 5.98,
      ridge: 8.56,
      depth: 8.22,
      outrigger: false,
      rear: [4.96, 5.85, 'gable'],
      garden: 'wall',
      wall: 'gault:#b39c72',
      stackHigh: 1.59,
      keys: true,
      homes: [
        ['w67558794', 'R', { paint: '#6a3c32', garden: 'privet', loft: ['light'] }],
        ['w67558807', 'L', { paint: '#334956', doorStyle: 'fan' }],
        ['w67558818', 'R', { paint: '#3c4a3d', panes: [2, 1], garden: 'open' }],
      ],
    },
    // The pair with lower fitted eaves, parallel to edges 1 and 3.
    {
      type: 'plainRow',
      edge: 3,
      eaves: 4.84,
      ridge: 7.9,
      depth: 8.26,
      heads: [2.23, 4.43],
      garden: 'open',
      outrigger: false,
      rear: [3.01, 4.04, 'gable'],
      homes: [
        ['w67558800', 'L', { paint: '#273a46' }],
        ['w67558810', 'R', { paint: '#743a39', garden: 'wall' }],
      ],
    },

    // The north side of Beche Road faces Abbey House. The gabled houses
    // behind the 10 m substation wall sit at a slight angle to the street.
    {
      type: 'lintelRow',
      road: 'w3875508',
      edge: 0,
      eaves: 6,
      ridge: 7.86,
      depth: 8.21,
      garden: 'wall',
      wall: 'gault:#c5b391',
      outrigger: false,
      rear: [4.65, 5.63, 'gable'],
      homes: [
        ['w831397045', 'R', { paint: '#32504b', garden: 'open', motif: true }],
        ['w831397046', 'L', { paint: '#77443a', doorStyle: 'fan', motif: true }],
        [
          'w137126145',
          'R',
          { paint: '#2f485e', porch: 'hood', eaves: 6.12, ridge: 8.23, band: 'brick:#ad6652', panes: [2, 1] },
        ],
      ],
    },

    // Priory Road west side, facing the road on edge 1. Brick lean-to
    // hoods then stone parapets up the paired villas towards Riverside.
    {
      type: 'roofedBayRow',
      edge: 1,
      road: 'w3875507',
      eaves: 5.92,
      ridge: 7.96,
      depth: 8.57,
      rear: [4.96, 6.06, 'gable'],
      outrigger: false,
      homes: [
        ['w73502708', 'R', { paint: '#384541', garden: 'rail' }],
        ['w73502702', 'L', { paint: '#62342c' }],
      ],
    },
    {
      type: 'redBayRow',
      edge: 1,
      road: 'w3875507',
      eaves: 6.08,
      ridge: 8.11,
      depth: 9.55,
      bay: { wide: 2.07, out: 0.58 },
      garden: 'wall',
      paving: 'tiles',
      panes: [2, 1],
      homes: [
        ['w73502692', 'L', { paint: '#6f3e37', garden: 'rail' }],
        ['w73502697', 'R', { paint: '#29444e', garden: 'rail' }],
        ['w73502701', 'L', { paint: '#36473b', bay: { top: 'parapet' } }],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 1,
      road: 'w3875507',
      eaves: 6.14,
      ridge: 8.16,
      depth: 9.75,
      bay: { wide: 2.46, paint: '#dbd1b7' },
      wall: 'gault:#b8a886',
      garden: 'wall',
      homes: [
        ['w73502700', 'R', { paint: '#315144', scraper: true }],
        ['w73502707', 'L', { paint: '#48312c', motif: true, panes: [2, 1] }],
        ['w73502685', 'R', { paint: '#444950', garden: 'privet', bay: { top: 'flat' } }],
      ],
    },
  ],
} satisfies StreetStudy
