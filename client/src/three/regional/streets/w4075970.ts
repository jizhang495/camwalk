import type { BlockOptions, BlockRow } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The two abutting six-flat blocks on Hurst Park Avenue. The brick
// pier between them and the paired upper lights survive in both views.
// https://www.cambridge2000.com/cambridge2000/html/0004/P4100690.html
// https://www.onthemarket.com/details/16334713/
// EA 2022 TL4555 and TL4560. A single level parapet crosses falling ground.
const range: BlockOptions = {
  front: 1,
  floors: 3,
  roof: 'flat',
  levels: [14.018, 14.018],
  parapet: 0.147,
  overhang: 0.086,
  wall: 'brick:#995b47',
  cover: 'felt:#665f5a',
  frame: '#ebeae6',
  trim: '#343335',
  gutter: '#322d2b',
  finishes: { t: 'tile:#655851', g: 'gault:#bdaa8c', p: 'brick:#635b56' },
  clad: { 1: ['.ttttttttttt.', '.gggpgggpggg.'] },
  widths: { 1: [1.1, 2.98, 1.05, 1.27, 0.41, 1.93, 2.45, 1.93, 0.41, 1.27, 1.05, 2.98, 1.1] },
  sizes: {
    W: [2.61, 1.455, 2],
    w: [1.618, 1.448, 2],
    n: [0.957, 1.451, 1],
    F: [2.6, 1.945, 2],
    s: [1.007, 0.98, 1],
  },
  head: 2.218,
  glazing: 'top',
  sheetFrames: true,
  canopy: 'slab',
  door: '#414c57',
  recesses: { 1: { deep: 0.096, sill: 0.06 }, 3: { deep: 0.104, sill: 0.06 } },
}
function dale(id: string, end: 0 | 2): BlockRow {
  // A narrow vertical window and dark infill split the two bricks on the exposed end.
  return [
    id,
    'councilFlats',
    {
      ...range,
      widths: { ...range.widths, [end]: end === 0 ? [3.4, 1.24, 4.59] : [4.59, 1.24, 3.4] },
      clad: { ...range.clad, [end]: end === 0 ? ['gp.'] : ['.pg'] },
      walls: {
        0: end === 0 ? ['.n.'] : ['.'],
        1: ['.W.n.w.w.n.W.', '.F.n.w.w.n.F.'],
        2: end === 2 ? ['.n.'] : ['.'],
        3: ['WswggwsW', 'WswgDwsW'],
      },
    },
  ]
}
// The adjoining pair of flat-roofed semis across the road, beside No. 2A.
// https://www.onthemarket.com/details/10332457/
// The horizontal steel lights, porch and private hedge follow the same
// edge in places/hurstPair.ts. The two paths lead to separate front doors.
const pair: BlockRow = [
  'w170739124',
  'councilFlats',
  {
    front: 5,
    floors: 2,
    roof: 'flat',
    levels: [12.47, 12.47],
    overhang: 0.024,
    parapet: 0.118,
    wall: 'gault:#d8c6a3',
    cover: 'felt:#756f68',
    gutter: '#4a4140',
    trim: '#b9a989',
    frame: '#e4e2d9',
    sill: '#827e70',
    door: '#859eb2',
    canopy: 'none',
    sheetFrames: true,
    ground: 2.631,
    head: 2.335,
    widths: { 5: [0.417, 2.862, 1.655, 2.873, 1.59, 2.865, 2.058, 2.858, 0.376] },
    recesses: { 5: { deep: 0.092, sill: 0.082 } },
    sizes: {
      W: [2.549, 0.978, 0],
      w: [2.551, 1.214, 0],
      n: [1.34, 1.171, 3],
      s: [0.886, 0.929, 2],
      d: [1.147, 2.326, 1],
    },
    walls: {
      0: ['..n..s.', '..s..s.'],
      1: ['nssn', 'nsnn'],
      2: ['.s.'],
      3: ['nsn', 'nnn'],
      4: ['.sn..s.', '.ns..s.'],
      5: ['.W.W.W.W.', '.wdw.wdw.'],
    },
  },
]

// Former mill frontage, Hurst Park Avenue. The dated photograph at
// https://hpehistory.uk/the-mill/ is monochrome. Local colour is approximate.
// EA 2022 TL4560 gives the two main ridges near 8 m and the garage at 3.9 m.
export default {
  // Stop the Dalegarth verge before the access drive w4076131.
  // A second break at the old mill gives both houses their driveways.
  walks: [
    [0, -1, 'asphalt:#807b76'],
    [2, 1, 'asphalt:#837b73'],
    [3, 1, 'asphalt:#837b73'],
  ],
  verges: [
    [0, -1, 32.55, 72.73, 5.48, 53.71],
    [2, 1, 12.676, 18.121],
    [3, 1, 0.744, 10.24],
  ],
  posts: [[0, -1, 42.23, 'lamp', 0.31, 6.39]],
  blocks: [dale('w191235193', 0), dale('w27117957', 2), pair],
  homes: [
    {
      type: 'timberedSemi',
      // The arch and the side of the canted bay have a common wall line.
      // The jog in the map here would set the door about two metres behind it.
      edge: [5, 1],
      flatBacks: false,
      roof: 'hip',
      eaves: 5.45,
      ridge: 8.498,
      ridgeAt: 4.418,
      fill: true,
      depth: 11.65,
      wall: 'dash:#b9ae98',
      upper: 'dash:#b9ae98',
      trim: '#382d29',
      cover: 'plain:#5b473d',
      door: 2.107,
      porch: 'arch',
      porchSize: [1.89, 0.39],
      ring: 'brick:#7a4632',
      glazing: 'top',
      gables: [
        { at: 0.687, wide: 4.413, out: 0.691, low: 5.271, top: 7.719, timber: '#45362f', wall: 'dash:#c0b8ac' },
      ],
      bay: {
        at: 0.676,
        shape: 'canted',
        storeys: 2,
        wide: 2.755,
        out: 0.593,
        lights: 3,
        top: 'flat',
        apron: 'dash:#b5ab9c',
        base: 'brick:#874938',
        paint: '#eee9de',
      },
      heads: [2.28, 5.15],
      tall: [1.676, 1.531],
      lower: [],
      upperWindows: [[0.272, 1.287, 2]],
      add: [
        {
          at: [11.52, 16.59, 4.218, 10.366],
          wing: {
            eaves: 2.245,
            ridge: 3.958,
            roof: 'gable',
            garage: true,
            walls: { left: {}, right: {}, rear: {} },
            trim: '#ece7dd',
            paint: '#eee7d9',
            wall: 'dash:#c4b9ab',
          },
        },
      ],
      stack: 'none',
      stackWall: 'brick:#905338',
      pots: 2,
      garden: 'open',
      screen: false,
      bins: false,
      drive: 'none',
      paving: 'gravel',
      footway: 5.21,
      crossing: 4.127,
      homes: [['w170739152', 'L']],
    },
    {
      type: 'detached',
      edge: [11, 3],
      eaves: 2.736,
      ridge: 8.152,
      roof: 'gable',
      ridges: 'along',
      ridgeAt: 5.672,
      rearEaves: 4.553,
      depth: 11.324,
      wall: 'brick:#80503e',
      upper: 'render:#eeeade',
      split: 2.604,
      trim: '#ece4d6',
      gutter: '#3c3431',
      cover: 'plain:#665244',
      bay: false,
      porch: 'none',
      door: 2.04,
      lower: [],
      upperWindows: [],
      heads: [2.246, 5.213],
      front: {
        eaves: 5.18,
        ridge: 7.511,
        roof: 'gable',
        wall: 'render:#e7e2d7',
        walls: { front: { lower: [[0.489, 1.918, 3]], upper: [[0.47, 1.408, 2]] } },
      },
      walls: {
        left: {
          gable: [
            [0.28, 0.461, 1, 5.282, 1.127],
            [0.501, 1.38, 2, 5.328, 1.23],
            [0.773, 1.746, 3, 4.087, 1.196],
          ],
        },
      },
      upperLintel: 'brick:#81503f',
      glazing: 'top',
      stack: 'none',
      pots: 1,
      stackWall: 'render:#e7e0d2',
      stackBand: 'brick:#88503e',
      garden: 'open',
      drive: 'none',
      paving: 'gravel',
      screen: false,
      bins: false,
      footway: 5.21,
      crossing: 4.127,
      homes: [['w170739125', 'L']],
    },
    {
      type: 'postWarSemi',
      edge: 3,
      eaves: 5.13,
      ridge: 7.076,
      roof: 'hip',
      ridges: 'across',
      wall: 'brick:#986c56',
      cover: 'pantile:#72503c',
      walls: {
        left: {
          upper: [
            [0.401, 1.466, 2, 4.97, 1.041],
            [0.742, 1.494, 2, 4.956, 1.012],
          ],
        },
      },
      porch: 'hood',
      stack: 'none',
      stackWall: 'brick:#8f523f',
      pots: 1,
      screen: false,
      drive: 'front',
      garden: 'hedge',
      footway: 5.21,
      crossing: 4.127,
      homes: [['w170739026', 'R']],
    },
  ],
} satisfies StreetStudy
