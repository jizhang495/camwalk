import type { BlockOptions, BlockRow } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Swallow Gardens, Chesterton. Saunders Boston show four pairs facing the court.
// The terminal pair turns to look back along the lane. On the outside pairs each
// timber surround wraps three lights. Nos. 6 and 8 have a wider light and a slit.
// https://www.saundersboston.co.uk/our-work/view%2Cswallow-gardens_48.htm
// https://www.geograph.org.uk/photo/7201330 (John Sutton, 15 June 2022)
//
// EA 1 m composite: two terraces at 5.35–5.5 and 7.95–8.25 m. The footprints
// and roof samples are offset, most noticeably beside No. 7. Group the heights
// by the pairs. The parapet, rear glazing, setbacks and board colours are estimates.
const weathered = 'board:#675951'
const graphite = '#383d41'
const warm = 'board:#976e4b'
const pale = 'gault:#d3b688'

function mews(id: string, front: number, width: number, left: boolean): BlockRow {
  const outer = (front + (left ? 3 : 1)) % 4,
    party = (outer + 2) % 4,
    rear = (front + 2) % 4
  const end = front === 0
  const pair = [0.79, 0.91, 0.91, 0.38, 1.46, 0.96]
  const bay: NonNullable<BlockOptions['add']>[number] = {
    type: 'oriel',
    at: [left ? 0.02 : 0.64, width - (left ? 0.64 : 0.02), -0.188, 0],
    above: 3.12,
    eaves: 5.19,
    overhang: 0.038,
    wall: weathered,
    frame: graphite,
    trim: '#625850',
    walls: { 0: [end ? (left ? 'Wn' : 'nW') : 'nnn'] },
    sizes: { n: [0.51, 1.46, 1], W: [0.97, 1.46, 1] },
    head: 1.79,
  }
  return [
    id,
    'boxFlats',
    {
      front,
      floors: 2,
      eaves: 5.41,
      ground: 2.64,
      parapet: 0.32,
      overhang: 0.045,
      base: pale,
      wall: 'render:#f0ede8',
      cover: 'felt:#86847e',
      trim: '#5c5b56',
      frame: graphite,
      sill: graphite,
      door: '#9c6138',
      canopy: 'none',
      head: 2.29,
      walls: {
        [front]: ['......', left ? '.ss.d.' : '.d.ss.'],
        [outer]: id === 'w323069635' ? ['..n.', '....'] : ['.'],
        [rear]: ['ww', 'XX'],
      },
      widths: { [front]: left ? pair : pair.reverse() },
      finishes: { t: warm },
      clad: { [front]: ['......', left ? '.tt...' : '...tt.'] },
      sizes: { s: [0.488, 0.975, 1], n: [0.518, 1.28, 1], w: [1.016, 1.325, 1] },
      add: [bay],
      top: {
        high: end ? 2.69 : 2.61,
        back: 1.12,
        keep: [party, rear],
        overhang: 0.065,
        wall: weathered,
        walls: { [front]: ['nnn'], [rear]: ['ww'] },
        usual: ['.'],
      },
      paths: false,
    },
  ]
}

// High Street at the junction. Paired entrances and low railings face
// south. The lower gable on No. 167 looks across the lane. Its depth is
// estimated to leave the footway clear.
// https://www.geograph.org.uk/photo/5257393 (Keith Edkins, 18 January 2017)
const slate = 'slate:#565b65'
const frontage: BlockOptions = {
  front: 0,
  floors: 2,
  eaves: 5.78,
  ridge: 9.09,
  roof: 'gable',
  ridges: 'along',
  cover: slate,
  dormers: [2.48, 1.04, 1.28],
  dormerWall: 'board:#5d656f',
  overhang: 0.17,
  wall: pale,
  stackWall: pale,
  frame: '#f3f1ed',
  sill: '#e1dcd0',
  trim: '#e7e6e2',
  gutter: '#343337',
  glazing: 'plain',
  canopy: 'none',
  door: '#eeeae6',
  sizes: { W: [1.55, 1.47, 2], n: [0.72, 1.38, 1] },
  usual: ['.'],
  walls: { 0: ['Wn', 'Wd'], 2: ['ww', 'Ww'] },
  widths: { 0: [3, 2] },
  stacks: [[0.65, 4.03, 1]],
  fences: [['rail', [0, -1.55], [3.3, -1.55], 0.94]],
}

export default {
  homes: [
    // Door to the flat and the white top light are just inside the architect's
    // High Street photograph. The salon fittings and fascia are estimates.
    {
      type: 'shopRow',
      road: 'w1131185572',
      edge: 0,
      eaves: 5.56,
      ridge: 8.31,
      depth: 7.59,
      cover: 'concrete:#685147',
      wall: 'render:#e2dac9',
      frame: '#edece7',
      door: 0.65,
      doorLintel: false,
      glazing: 'top',
      upperWindows: [
        [0.19, 1.04, 1],
        [0.68, 1.53, 2],
      ],
      outrigger: false,
      stack: 'none',
      bins: false,
      shop: { paint: '#e0dfd7', fascia: '#413b3c', door: 'middle', stall: 0.51 },
      homes: [['w135746508', 'L', { paint: '#382c2a' }]],
    },
  ],
  blocks: [
    // Right of No. 123. The upper casement and the shared ridge are
    // visible over the hedge. Mirror the lower finish of No. 123.
    // https://www.rightmove.co.uk/properties/92202786
    [
      'w430102102',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.66,
        ridge: 8.03,
        roof: 'hip',
        gableEnd: 'left',
        ridges: 'along',
        cover: 'plain:#785348',
        wall: 'render:#e8dfcc',
        base: 'brick:#aa644c',
        stackWall: 'brick:#9c5841',
        stacks: [[0.65, 4.12, 3]],
        frame: '#52362b',
        glazing: 'top',
        sizes: { W: [2.36, 1.42, 3], w: [1.15, 1.42, 2] },
        widths: { 3: [4.13, 3.37] },
        door: '#445251',
        canopy: 'hood',
        walls: { 0: ['.s.'], 1: ['wW', 'WX'], 2: ['.'], 3: ['Ww', 'Wd'] },
        paths: false,
      },
    ],
    // Nos. 1 and 3, then 5 and 7, up the west side.
    mews('w323063715', 1, 5.64, true),
    mews('w323063716', 1, 5.55, false),
    mews('w323069627', 1, 5.3, true),
    mews('w323063713', 1, 5.76, false),
    // Nos. 4 and 2, then 6 and 8 at the turn.
    mews('w323063714', 3, 6.3, true),
    mews('w323069635', 3, 5.33, false),
    mews('w323063709', 0, 5.97, true),
    mews('w323069631', 0, 5.97, false),
    ['w323062195', 'councilFlats', frontage],
    [
      'w323062197',
      'councilFlats',
      {
        ...frontage,
        walls: { 0: ['nW', 'dW'], 2: ['ww', 'wW'] },
        widths: { 0: [2, 3] },
        stacks: [[4.45, 4.05, 1]],
        fences: [
          ['rail', [1.69, -1.55], [5.07, -1.55], 0.94],
          ['rail', [5.07, -1.55], [5.07, 0], 0.94],
        ],
        add: [
          {
            type: 'store',
            at: [4.9, 5.94, 0.28, 5.46],
            eaves: 2.72,
            ridge: 4.36,
            roof: 'gable',
            ridges: 'along',
            wall: pale,
            overhang: 0.13,
            cover: slate,
            walls: { 1: ['ww'] },
            sizes: { w: [1.02, 1.36, 2] },
          },
        ],
      },
    ],
    ['w323062196', 'councilFlats', { ...frontage, ridge: 8.94, stacks: [[0.64, 3.78, 1]] }],
  ],
} satisfies StreetStudy
