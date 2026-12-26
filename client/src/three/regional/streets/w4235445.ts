import type { StreetStudy } from '../streetStudies'

// Devonshire Mews and the backland housing across Devonshire Road. Outlines
// and drives from OpenStreetMap at b4224293, local roof ranges from the EA
// 1 m composite (2022). The mews has two mapped levels under a pitched roof.
// Split its dogleg into three principal ridges and a cross wing. The drives
// w4235445 and w4235446 cross edges 21 and 29 respectively at 3.33 and 6.15 m.
// Widths below the arches, facade divisions, window colours and ends are estimates.
// At the court follow the adjoining w3987071 study for the stepped gables,
// corner brickwork and pale dormers. The council's 2011 Mill Road and St
// Matthew's appraisal, §6.5, dates permission to 2002. Rear projections, the
// garage door and the private flat-roofed house off the lane are estimated.
// https://democracy.cambridge.gov.uk/documents/s4070/Mill%20Road%20and%20St%20Matthews%20CAA.pdf
const buff = 'gault:#c8ae82'
const red = 'brick:#995840'
const white = '#ece9de'
const blue = '#364658'
const tile = 'concrete:#5a5d63'

export default {
  blocks: [
    [
      'w134754319',
      'courtFlats',
      {
        floors: 2,
        front: 21,
        wall: buff,
        roof: 'gable',
        cover: 'concrete:#675045',
        eaves: 6,
        ridge: 7.8,
        head: 2.4,
        bands: [[3.04, 0.14, red]],
        lintel: red,
        frame: white,
        door: blue,
        trim: white,
        canopy: 'hood',
        usual: ['wnw'],
        pitch: 2.8,
        // Carry each slope over the short steps of the outer wall.
        bars: [
          { at: [-25.6, -19.2, -4.98, 6.5], ridges: 'along' },
          { at: [-19.6, 15.8, -1.28, 6.7], ridges: 'along' },
          { at: [7.5, 15.95, 5.8, 22.2], ridges: 'across' },
          { at: [7.8, 60.5, 13.5, 22.95], ridges: 'along' },
          { at: [37.38, 45.5, 13.5, 25.95], ridges: 'across' },
          { at: [53.5, 60.4, 13.6, 24.18], ridges: 'across' },
          { at: [59.85, 74.4, 18.8, 27.1], ridges: 'along' },
        ],
        sizes: { T: [3.64, 2.72, 0], w: [1.2, 1.39, 2], n: [0.72, 1.25, 1], W: [1.67, 1.3, 3] },
        walls: {
          0: ['WwwW', 'wWWw'],
          2: ['ww', 'Ww'],
          4: ['wWw', 'w.w'],
          6: ['WwW', 'wWw'],
          8: ['WwwW', 'wWWw'],
          10: ['wWw', 'WwW'],
          12: ['W.w', 'w.W'],
          13: ['wwnww', 'wW.ww'],
          14: ['wWwWwwWwWww', 'WwWwWwWwWww'],
          16: ['.n.n.'],
          17: ['ww', 'Wd'],
          19: ['WwwWwwWw', 'wDdWwDdW'],
          21: ['nWWnWw', 'wTWddW'],
          22: ['wWnwW', 'dWwWd'],
          23: ['Wnw', 'Wdw'],
          25: ['wWnwW', 'dWwWd'],
          27: ['wWw', 'wdW'],
          29: ['wWW', 'dwT'],
          31: ['Wn', 'Wd'],
          32: ['.n.'],
          33: ['WwnwW', 'WdwdW'],
          34: ['s.s'],
        },
        widths: { 21: [1.33, 4, 2.85, 2, 2.08, 3.16], 29: [1.65, 2.05, 4.9] },
      },
    ],
    [
      'w550659937',
      'store',
      {
        front: 2,
        floors: 2,
        wall: 'gault:#ab987e',
        upper: 'plank:#81674f',
        eaves: 6.4,
        ridge: 6.4,
        parapet: 0.18,
        frame: '#454647',
        door: '#464743',
        head: 2.45,
        walls: { 0: ['.ss.'], 1: ['wws.ww', 'ws..ww'], 2: ['wWw', 'wDw'], 3: ['FwwwwF', 'WwFFwW'] },
      },
    ],
    [
      'w1516915997',
      'store',
      {
        front: 3,
        wall: buff,
        eaves: 3.9,
        ridge: 3.9,
        garageDoor: blue,
        walls: { 3: ['G'] },
        sizes: { G: [2.74, 2.49, 0] },
        bands: [[3.26, 0.15, red]],
      },
    ],
  ],
  homes: [
    {
      road: 'w3987071',
      type: 'gabledVilla',
      thrift: true,
      wall: buff,
      quoins: red,
      lintel: 'render:#ddd3bd',
      band: red,
      bandAt: [3],
      crested: false,
      cover: tile,
      crest: '#5e6166',
      trim: white,
      eaves: 6.25,
      ridge: 9.7,
      depth: 11.3,
      rear: 3,
      heads: [2.45, 5.32],
      tall: [1.56, 1.41],
      bay: false,
      porch: 'hood',
      hood: '#ddd3bd',
      doorStyle: 'half',
      door: 4.6,
      stack: 'none',
      garden: 'open',
      drive: 'front',
      paving: 'block',
      gables: [{ at: 0.5, wide: 4.2, low: 6.25, top: 9.5, wall: buff, window: [1, 2, 1.1, 0.75] }],
      dormers: [
        { at: 0.16, wide: 1.6, lights: 2, high: 1.05, up: 0.5, wall: 'render:#efede5' },
        { at: 0.84, wide: 1.6, lights: 2, high: 1.05, up: 0.5, wall: 'render:#efede5' },
      ],
      lower: [
        [0.17, 2.4, 0],
        [0.57, 1.3, 2],
        [0.84, 1.5, 2],
      ],
      upperWindows: [
        [0.16, 1.2, 2],
        [0.5, 1.7, 2],
        [0.84, 1.2, 2],
      ],
      homes: [
        ['w134751735', 'LL', { edge: 16, each: { 0: { paint: blue }, 1: { paint: '#315147' } } }],
        [
          'w134751723',
          'L',
          {
            edge: 7,
            paint: '#6b3936',
            door: 3.2,
            // The normal from the door meets the turning head just beyond
            // the last mapped segment. Reach the pavement at its rounded end.
            plot: 8.4,
            drive: 'none',
            garden: 'open',
            lower: [
              [0.15, 1.4, 2],
              [0.69, 1.25, 2],
              [0.88, 1.12, 2],
            ],
            gables: [{ at: 0.5, wide: 3.55, low: 6.25, top: 9.4, wall: buff, window: [1, 2, 1.1, 0.72] }],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
