import type { StreetStudy } from '../streetStudies'
import type { HomeChange } from '../homeTypes'

// Head of Kingston Street at the Hooper Street cycle link. The narrow
// east side is hard against the footway. Keep both sides in view together.
// Mill Road Conservation Area Appraisal (2011), pp. 39–40, on panelled
// doors, boot scrapers, stone window heads, gault and slate.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/MILL%20CAA.pdf
// EA 1 m heights. The rhythm within each mapped row is inferred from width
// and adjoining plots. Exact party lines, colours and additions are estimates.
const cottages: HomeChange = {
  road: 'w3987054',
  wall: 'gault:#baa780',
  cover: 'slate:#606067',
  panes: [2, 1],
  motif: true,
  flatBacks: true,
  outrigger: false,
  stackBand: 'brick:#94624b',
  scraper: true,
  garden: 'none',
}
export default {
  homes: [
    // West side. The rise towards the public house is visible over the
    // separate ridges. Only the pair of southern runs has a deeper apron.
    {
      ...cottages,
      type: 'lintelRow',
      edge: 0,
      depth: 7.5,
      eaves: 5.8,
      ridge: 7.8,
      garden: 'paved',
      homes: [
        [
          'w134125342',
          'RLRLRLRLRLL',
          {
            each: {
              0: { paint: '#324f54' },
              1: { paint: '#683432' },
              3: { coat: 'painted:#deded6' },
              4: { loft: ['light'] },
              6: { paint: '#24364e' },
              7: { coat: 'render:#e8dfca' },
              9: { paint: '#506154' },
              10: { motif: false },
            },
          },
        ],
      ],
    },
    {
      ...cottages,
      type: 'bandedRow',
      edge: 0,
      eaves: 6.5,
      ridge: 8.3,
      garden: 'open',
      paving: 'flags',
      wall: 'gault:#c1b08a',
      heads: [2.62, 5.42],
      homes: [
        [
          'w134125327',
          'LRLRL',
          { each: { 1: { paint: '#353f44' }, 2: { coat: 'painted:#eee8d9' }, 4: { loft: ['light'] } } },
        ],
        [
          'w134125328',
          'RLRL',
          {
            eaves: 6.2,
            ridge: 8.2,
            cogged: 'eaves',
            each: { 0: { paint: '#733b37' }, 2: { paint: '#3e6259' } },
          },
        ],
      ],
    },
    // East side and the shallow return to the link.
    {
      ...cottages,
      type: 'lintelRow',
      edge: 2,
      eaves: 6.1,
      ridge: 8.2,
      heads: [2.53, 5.28],
      wall: 'gault:#b9a17c',
      homes: [
        [
          'w134128555',
          'L',
          {
            edge: 4,
            depth: 6.3,
            ridge: 9.1,
            rear: [4.9, 6.1],
            lower: [
              [0.32, 1.24, 2],
              [0.57, 1.24, 2],
              [0.83, 1.24, 2],
            ],
            upperWindows: [
              [0.12, 1, 1],
              [0.32, 1.12, 1],
              [0.57, 1.12, 1],
              [0.83, 1.12, 1],
            ],
          },
        ],
        [
          'w134128563',
          'RLRLRLRLL',
          {
            each: {
              0: { coat: 'render:#e0dbcf' },
              1: { paint: '#314950' },
              3: { loft: ['light'] },
              4: { paint: '#723e34' },
              5: { coat: 'painted:#e4e3d8' },
              7: { paint: '#35455d' },
            },
          },
        ],
        [
          'w134128559',
          'LRL',
          { eaves: 6, ridge: 7.6, wall: 'gault:#c5b490', each: { 1: { paint: '#714634' } } },
        ],
        [
          'w134128565',
          'RLRLRLR',
          {
            eaves: 6.2,
            ridge: 8.1,
            each: {
              0: { paint: '#334e50' },
              2: { coat: 'painted:#f0e9d8' },
              5: { loft: ['light'], paint: '#75372c' },
            },
          },
        ],
      ],
    },
    {
      ...cottages,
      type: 'plainRow',
      road: 'w111875311',
      edge: 1,
      eaves: 5.7,
      ridge: 7.3,
      homes: [
        [
          'w134128561',
          'LRL',
          {
            each: {
              1: { paint: '#4c594e' },
              2: {
                coat: 'painted:#e6dece',
                walls: { rear: { lower: [[0.63, 1.04, 1]], upper: [[0.63, 0.92, 1]] } },
              },
            },
          },
        ],
      ],
    },
  ],
  // 33 Kingston Street. The black frontage, arched lights, fascia and
  // lanterns continue in blocks/w134125339.ts. The bar steps in at the back.
  blocks: [
    [
      'w134125339',
      'courtFlats',
      {
        front: 2,
        floors: 2,
        eaves: 6.2,
        ridge: 8.1,
        ground: 3.34,
        roof: 'gable',
        ridges: 'along',
        wall: 'painted:#242428',
        upper: 'painted:#f1ebdc',
        cover: 'slate:#53565b',
        frame: '#eee6d4',
        door: '#2c302f',
        bands: [],
        sill: '#ede5cd',
        lintel: 'render:#e6decb',
        trim: '#e6dec9',
        overhang: 0.15,
        canopy: 'none',
        glazing: 'plain',
        head: 2.39,
        walls: { 2: ['.www.', 'WWWWW'], 4: ['ww', 'wd'] },
        sizes: { W: [1.2, 2.69, 1], w: [0.87, 1.98, 1] },
        displayWindows: { 2: [0.03, 2.72] },
        usual: ['.'],
        paths: false,
        stacks: [[6.9, 3.5, 4]],
        stackWall: 'gault:#988267',
      },
    ],
  ],
} satisfies StreetStudy
