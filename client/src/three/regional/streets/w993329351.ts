import type { HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// East side opposite Aingers Lane. Hugh Venables, 9 April 2022.
// https://www.geograph.org.uk/photo/7188249
// Each projecting gable has its own ridge, with a valley at the party wall.
// The doorway and smaller casement are back under the long eaves. The EA
// 1 m composite gives the high ridge and confirms the fourth pair behind
// the camera. Estimate their openings from the other three pairs. Door
// colours, back windows, drives and bin positions are estimates throughout.
const north = { edge: [3, 5], stack: 'both' } satisfies HomeChange
const south = { edge: [5, 1], stack: 'door' } satisfies HomeChange

const gables: HomeRow = {
  type: 'postWarSemi',
  eaves: 5.45,
  ridge: 8.15,
  overhang: 0.11,
  wall: 'brick:#935748',
  cover: 'plain:#58463c',
  crest: '#604839',
  trim: '#583d34',
  gutter: '#302b29',
  pipe: '#e5e5da',
  stackWall: 'brick:#805345',
  pots: 1,
  stackLong: 0.86,
  stackHigh: 0.8,
  stackIn: 0.36,
  front: {
    eaves: 5.45,
    ridge: 7.17,
    roof: 'gable',
    walls: {
      front: { lower: [[0.5, 2.22, 3, 2.32, 1.49]], upper: [[0.5, 2.22, 3, 4.92, 1.29]] },
      left: {},
      right: {},
    },
  },
  glazing: 'plain',
  lower: [],
  upperWindows: [[0.18, 1.14, 2]],
  walls: {
    left: { upper: [[0.45, 1.14, 2, 4.86, 1.14]] },
    right: { upper: [[0.55, 1.14, 2, 4.86, 1.14]] },
  },
  door: 1.27,
  porch: 'hood',
  porchPaint: '#e6e6dc',
  garden: 'wall',
  gardenWall: 'brick:#9b6e5b',
  divider: 'wall',
  dividerHigh: 0.46,
  drive: 'front',
  bins: true,
  homes: [
    ['w176175830', 'L', { ...north, porch: 'glazed', door: 2, upperWindows: [[0.22, 1.4, 2]] }],
    ['w176175835', 'R', { ...south, paving: 'block', paint: '#444842' }],
    ['w176175839', 'L', { ...north, garden: 'open', drive: 'full', paving: 'block', bins: false }],
    ['w176175836', 'R', { ...south, porch: 'glazed', drive: 'full', screen: true, paint: '#dfdfdb' }],
    ['w176175843', 'L', { ...north, screen: true, drive: 'full', paving: 'tarmac', paint: '#313b47' }],
    ['w176175842', 'R', { ...south, porch: 'glazed', paving: 'concrete', paint: '#e1e1d8', bins: false }],
    ['w176175837', 'L', { ...north, garden: 'privet', paving: 'gravel', paint: '#644034' }],
    ['w176175834', 'R', { ...south, door: 0.98, upperWindows: [[0.14, 1, 2]], screen: true }],
  ],
}

// https://www.geograph.org.uk/photo/5795890 and https://www.geograph.org.uk/photo/5223118
// Looking south past Chancellors Walk. First a plain pair beside the
// gate, then the two-storey white bays of 331 and 329. Beyond them
// two pale pairs with contrasting quoins. Match the high hips and the
// stepped-back rear and side roofs to EA 1 m returns. The roof of 319
// rises above its neighbours. A rear dormer approximates the flat part.
// Estimate the faces behind the trees from the nearest visible pair.
const red = 'brick:#a46858'
const cream = 'dash:#d6cab7'
const tile = 'plain:#514842'

const corner: HomeRow = {
  type: 'postWarSemi',
  roof: 'hip',
  wall: red,
  cover: tile,
  trim: '#e0dfd7',
  gutter: '#dbd9d3',
  depth: 8.4,
  ridge: 7.48,
  eaves: 5.24,
  stack: 'none',
  porch: 'lean',
  porchFoot: 'posts',
  door: 1.4,
  lower: [[0.65, 2.2, 3]],
  upperWindows: [
    [0.21, 1.18, 2],
    [0.66, 1.7, 2],
  ],
  glazing: 'top',
  homes: [
    // The first front garden opens towards Chancellors Walk. Its wall
    // and the splayed return opposite are in places/histonRoadside.
    ['w176165648', 'R', { edge: 0, garden: 'none', paint: '#ebe9e2' }],
    [
      'w176165649',
      'L',
      {
        edge: 2,
        main: [3.03, 10.35],
        side: { eaves: 2.8, ridge: 3.61, roof: 'lean', walls: { front: { lower: [[0.5, 1.66, 2]] } } },
        door: 4.42,
        lower: [[0.74, 2.25, 3]],
        upperWindows: [
          [0.44, 1.22, 2],
          [0.73, 1.8, 2],
        ],
        garden: 'beds',
        paving: 'block',
        porch: 'glazed',
      },
    ],
  ],
}

const buff = { upper: cream, sides: cream, wall: cream, quoins: red } satisfies HomeChange
const hips: HomeRow = {
  type: 'baySemi',
  ...buff,
  eaves: 5.23,
  ridge: 8.04,
  depth: 8.1,
  cover: tile,
  gutter: '#493b33',
  stackWall: 'brick:#95614e',
  stackBand: 'brick:#75463c',
  stack: 'door',
  pots: 3,
  stackIn: 0.47,
  door: 1.1,
  doorStyle: 'half',
  bay: { top: 'hip', wide: 2.83, out: 0.68, apron: 'render:#e2ded6', base: red },
  gardenWall: 'brick:#a57862',
  upperWindows: [[0.2, 1.12, 2]],
  homes: [
    ['w176165650', 'L', { edge: 0, stack: 'both', garden: 'wall', paint: '#404b52' }],
    ['w176165644', 'R', { edge: 0, garden: 'privet', rear: [5.15, 5.78, 'hip'] }],
    ['w170089182', 'L', { edge: 2, garden: 'hedge', ridge: 8.31, drive: 'front', paving: 'block' }],
    ['w176165645', 'R', { edge: 0, garden: 'privet', ridge: 8.37, lower: [], paint: '#e3e0d6' }],
  ],
}

const whiteBay: HomeRow = {
  ...hips,
  depth: 7.7,
  wall: red,
  upper: red,
  sides: red,
  quoins: false,
  gutter: '#d8d8cd',
  stack: 'none',
  stackIn: 0.5,
  porch: 'hood',
  bay: { top: 'flat', wide: 2.96, out: 0.8, apron: 'render:#e1e1db', base: red },
  homes: [
    [
      'w170089167',
      'L',
      {
        edge: 0,
        garden: 'fence',
        paving: 'concrete',
        paint: '#e1ddd3',
        walls: { right: { upper: [[0.57, 1.52, 2]], lower: [] } },
        rear: [2.74, 3.49, 'lean'],
      },
    ],
    ['w176165643', 'R', { edge: 0, garden: 'wall', drive: 'front', paint: '#383a36' }],
  ],
}

const southHips: HomeRow = {
  ...hips,
  edge: 1,
  stack: 'door',
  stackIn: 0.45,
  homes: [
    ['w170089157', 'L', { ridge: 8.63, garden: 'hedge', rearDormers: [[0.51, 3.9, 3]] }],
    ['w176165646', 'R', { ridge: 8.6, garden: 'wall', porch: 'glazed', drive: 'front' }],
    ['w170089147', 'L', { ridge: 7.55, garden: 'privet', bay: { storeys: 1 }, porch: 'hood' }],
    ['w176165647', 'R', { ridge: 7.55, garden: 'hedge', cover: 'plain:#5d4c45', porch: 'hood' }],
  ],
}

// The tall buff gable and several pots beyond the paired roofs in
// https://www.geograph.org.uk/photo/7188249 and the older view
// https://www.geograph.org.uk/photo/5339771 belong to Providence Villa, 312. The EA composite separates the low south
// room from an almost 10 m main ridge. An earlier account records the
// blind south wall above the conservatory. Estimate the front symmetry.
// https://cambridge2000.com/cambridge2000/html/0003/P3250334.html
const villa: HomeRow = {
  type: 'flatFront',
  edge: 3,
  eaves: 6.75,
  ridge: 9.6,
  main: [0, 11.55],
  side: { eaves: 2.55, ridge: 3.3, roof: 'lean', glazed: true },
  wall: 'gault:#c2ad87',
  cover: 'slate:#56585c',
  gutter: '#514943',
  overhang: 0.16,
  stack: 'both',
  stackWall: 'gault:#b49c71',
  stackLong: 1.55,
  stackHigh: 1.24,
  pots: 4,
  potColour: '#9c7257',
  door: 5.76,
  doorStyle: 'long',
  paint: '#404b44',
  porch: 'round',
  heads: [2.74, 5.97],
  tall: [1.93, 1.74],
  lower: [
    [0.147, 1.52, 2],
    [0.643, 1.52, 2],
  ],
  upperWindows: [
    [0.147, 1.52, 2],
    [0.396, 1.22, 2],
    [0.643, 1.52, 2],
  ],
  walls: { right: {} },
  garden: 'wall',
  gardenWall: 'gault:#b09a75',
  paving: 'gravel',
  drive: 'front',
  homes: [['w170089184', 'C']],
}

// Opposite the nameplate, the lower parts of 335 turn the corner.
// Surveyed roof fall and low side room, estimated glazing behind
// the wall and trees. Keep both front doors facing Histon Road.
const northCorner: HomeRow = {
  type: 'postWarSemi',
  eaves: 5.23,
  ridge: 7.8,
  roof: 'hip',
  wall: 'brick:#a76958',
  cover: tile,
  stack: 'none',
  depth: 7.02,
  garden: 'none',
  glazing: 'top',
  porch: 'lean',
  homes: [
    [
      'w176166327',
      'L',
      {
        edge: 2,
        lower: [[0.66, 2.06, 3]],
        upperWindows: [
          [0.22, 1.1, 2],
          [0.68, 1.65, 2],
        ],
        side: {
          eaves: 2.58,
          ridge: 3.48,
          roof: 'lean',
          walls: { front: { lower: [[0.5, 1.45, 2]] }, left: { lower: [[0.42, 1.34, 2]] } },
        },
        rear: [2.54, 3.19, 'hip'],
      },
    ],
    ['w176166333', 'R', { edge: 0, paint: '#46595e' }],
  ],
}

export default {
  homes: [gables, villa, northCorner, corner, whiteBay, hips, southHips],
  // Positions estimated from the three street views. Offsets include
  // the cycle strip and inbound bus lane. Stand behind the separate
  // eastern walk where the verge is too narrow for a column.
  posts: [
    [0, -1, 16.2, 'lamp', 4.4, 8.1],
    [1, 1, 9.1, 'pole', 3.27, 8.2],
    [1, -1, 3.2, 'lamp', 4.14, 8.15],
    [2, -1, 12.3, 'lamp', 8.17, 7.9],
    [2, 1, 23.6, 'pole', 3.84, 8.4],
    [2, -1, 47.1, 'lamp', 3.75, 7.92],
    [3, 1, 24.8, 'pole', 3.02, 8.6],
    [3, -1, 35.1, 'lamp', 3.57, 8.45],
    [4, -1, 24.1, 'pole', 5.84, 8.1],
    [4, -1, 34.3, 'lamp', 6.23, 8.24],
    [4, 1, 65.4, 'lamp', 2.93, 7.75],
  ],
} satisfies StreetStudy
