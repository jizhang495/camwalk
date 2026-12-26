import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Perowne Street. The houses turn their ends towards Emery Road.
// Cambridge City Council, Mill Road Conservation Area Appraisal (2011),
// pp. 39–40, for the scale, gault, stone heads and slate roofs.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/MILL%20CAA.pdf
// The west ridges use EA 1 m data. The east rows lack a height return,
// so match the facing street and step up towards the south. The number
// of doors, their colours, former repairs and roof lights are estimates.
const perowne: HomeChange = {
  garden: 'none',
  outrigger: false,
  flatBacks: true,
  wall: 'gault:#bda984',
  cover: 'slate:#575960',
  panes: [2, 1],
  stackBand: 'brick:#976452',
}
export default {
  homes: [
    {
      ...perowne,
      type: 'plainRow',
      edge: 0,
      eaves: 5.4,
      ridge: 7.7,
      depth: 7.5,
      scraper: true,
      lintel: 'gault:#a28e6a',
      homes: [
        [
          'w134560251',
          'LRLRLRLRLRL',
          {
            each: {
              1: { paint: '#45544e' },
              3: { coat: 'painted:#ece8dd' },
              4: { paint: '#773c37' },
              6: { loft: ['light'] },
              7: { paint: '#353e4e' },
              8: { coat: 'render:#dfd6c6' },
              10: { paint: '#304f53' },
            },
          },
        ],
      ],
    },
    {
      ...perowne,
      type: 'lintelRow',
      edge: 0,
      depth: 7.4,
      eaves: 5.7,
      ridge: 7.6,
      motif: true,
      lower: [
        [0.39, 1.07, 1],
        [0.77, 1.12, 1],
      ],
      upperWindows: [
        [0.18, 0.88, 1],
        [0.45, 1.07, 1],
        [0.77, 1.12, 1],
      ],
      homes: [['w134560247', 'RL', { each: { 0: { paint: '#39464c' }, 1: { paint: '#703c31' } } }]],
    },
    {
      ...perowne,
      type: 'lintelRow',
      edge: 0,
      eaves: 5.7,
      ridge: 8.2,
      depth: 7.38,
      motif: true,
      scraper: true,
      homes: [
        [
          'w134560255',
          'RLRLRLRLRLRL',
          {
            each: {
              0: { paint: '#38455d' },
              1: { paint: '#88493e' },
              3: { loft: ['light'] },
              5: { coat: 'painted:#eee7d9' },
              6: { paint: '#405651' },
              9: { coat: 'render:#ded6ca' },
              10: { paint: '#314653' },
            },
          },
        ],
      ],
    },
    {
      ...perowne,
      type: 'lintelRow',
      edge: 2,
      depth: 7.4,
      eaves: 5.55,
      ridge: 7.9,
      wall: 'gault:#b5a17b',
      lintel: 'render:#e6dfcb',
      homes: [
        [
          'w134560239',
          'RLRLRLRLRLRLRL',
          {
            each: {
              0: { paint: '#6e3d32' },
              1: { coat: 'painted:#f0eada' },
              3: { paint: '#3c4b48' },
              4: { loft: ['light'] },
              5: { motif: true },
              6: { motif: true },
              8: { paint: '#384854' },
              10: { coat: 'render:#e7dec5' },
              11: { paint: '#805040' },
              13: { paint: '#415a57' },
            },
          },
        ],
      ],
    },
    {
      ...perowne,
      type: 'redArchRow',
      edge: 2,
      depth: 7.55,
      eaves: 5.75,
      ridge: 8.1,
      homes: [['w134560254', 'RLRL', { each: { 0: { paint: '#334a53' }, 2: { paint: '#68534a' } } }]],
    },
  ],
} satisfies StreetStudy
