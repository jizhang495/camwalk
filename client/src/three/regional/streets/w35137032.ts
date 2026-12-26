import type { StreetStudy } from '../streetStudies'

// Blossom Street. Gault front walls on the footway, light-coloured lintels,
// paired fanlights and the higher eaves opposite the short row.
// Grafton Centre heritage assessment (2024), §§4.100–112
// https://greatercambridgeplanning.org/media/seqfhqfu/cd240a-heritage-assessment-part-1.pdf#page=33
// No. 10 is an end house with attic accommodation, per the 8 July 2009 report.
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20090708/Agenda/Item%209.2%20-%2010%20Blossom%20Street%20Cambridge.pdf
// The precise correspondence of doors with numbers, the few painted fronts,
// attic light and pots are estimates. Two pairs share 10 m survey outlines.
export default {
  homes: [
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 5.7,
      ridge: 7.2,
      outrigger: false,
      wall: 'gault:#bca781',
      doorStyle: 'long',
      stackWall: 'gault:#a28d69',
      scraper: true,
      homes: [
        [
          'w134389419',
          'R',
          { eaves: 6.1, ridge: 7.85, paint: '#213f53', loft: ['light'], wall: 'gault:#c3b08a', panes: [2, 1] },
        ],
        ['w134389418', 'L', { eaves: 6.05, ridge: 7.65, paint: '#732d31', panes: [2, 1] }],
        [
          'w134389415',
          'RL',
          {
            eaves: 5.6,
            ridge: 7.05,
            each: { 0: { paint: '#36564c' }, 1: { paint: '#454e56', coat: 'painted:#e9e5d7' } },
          },
        ],
        ['w134389412', 'R', { paint: '#283a47', frame: '#dcdacb', motif: true }],
        [
          'w134389413',
          'LR',
          { each: { 0: { paint: '#577681', panes: [1, 1] }, 1: { paint: '#923f34', wall: 'gault:#b5a07a' } } },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 2,
      eaves: 6.15,
      ridge: 7.75,
      outrigger: false,
      wall: 'gault:#b8a37e',
      lintel: 'render:#ece8de',
      doorStyle: 'fan',
      heads: [2.55, 5.23],
      panes: [2, 1],
      pots: 6,
      homes: [
        [
          'w134389426',
          'RLRLRLRLR',
          {
            each: {
              0: { paint: '#872f35' },
              1: { paint: '#254844' },
              2: { paint: '#415968', panes: [1, 1] },
              3: { paint: '#364045', wall: 'gault:#aa9976' },
              4: { paint: '#733931', scraper: true },
              5: { paint: '#557562', coat: 'painted:#e9e3cf' },
              6: { paint: '#353b42', panes: [1, 1] },
              7: { paint: '#2b4d5c', loft: ['light'] },
              8: { paint: '#8b4433' },
            },
          },
        ],
        ['w134389430', 'L', { paint: '#496761', eaves: 5.95, ridge: 7.75, wall: 'gault:#b09a77' }],
        [
          'w134381442',
          'R',
          { eaves: 5.6, ridge: 7.4, wall: 'gault:#b8a67f', lower: [[0.67, 1.45, 2]], paint: '#365054' },
        ],
      ],
    },
  ],
  // The four flats in the return have their own approach on Blossom.
  // https://democracy.cambridge.gov.uk/documents/s37614/161916FUL%20-%20Report.pdf
  blocks: [
    [
      'w1188726879',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.9,
        ridge: 7.8,
        wall: 'gault:#c2ad83',
        lintel: 'render:#dedacd',
        gutter: '#373738',
        cover: 'slate:#69676a',
        overhang: 0.13,
        canopy: 'none',
        door: '#23424d',
        walls: { 0: ['wwwnww', 'wDwDwW'], 3: ['n', 'n'] },
        usual: ['wwn'],
        pitch: 2.6,
        sizes: { w: [1.05, 1.47, 2] },
        bars: [
          { edge: 0, deep: 6.5 },
          { edge: 4, deep: 4.4, roof: 'lean', ridge: 6.5 },
        ],
      },
    ],
  ],
} satisfies StreetStudy
