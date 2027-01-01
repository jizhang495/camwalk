import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Houses round the loop of Barton Close, the houses and stores which Wolfson College
// uses, the last house of Selwyn Gardens, and the five houses on the lane to Tyndale Court.
//
// Measured: eaves, ridges, hips and wings, from the Environment Agency 1 m height
// survey of 11 December 2019. It lies 1 to 2 m north-west of the map here.
//
// Seen: Plommer, Norton and Barton House and the way in to Toda House, in the college
// guide to accommodation for 2026 (chapters 2 and 3). Roofs, chimneys and walls of all
// college houses and of the three houses round the loop, in the college aerial
// photograph dated 8 June 2006 (EXIF, the 2018 date is for the edit).
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf
// https://www.wolfson.cam.ac.uk/about/college-timeline
// Uses and outlines of the stores: college plan of July 2023.
// https://www.wolfson.cam.ac.uk/sites/default/files/2023-07/college_plan_colour_latest.pdf
// Toda House is of 1993. The white bay and slatted blinds at Selwyn Gardens House
// face the garden. Undated view in the December 2020 directory.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3786-1024x683.jpg
//
// Estimates: the walls and windows of the five houses on the lane, of the house at the
// end of Selwyn Gardens and of the two houses east of the loop which trees hide. Also the
// fronts of Fuchs and Morrison House, the backs, all doors, gardens and drives, and the
// stores apart from their outlines and heights.
const white = '#eceae2'
const black = '#2b2d2f'
const red = 'brick:#8f5a48'
const brown = 'plain:#5c4a41'
const rust = 'plain:#8f4a3b'
const slate = 'slate:#5d6167'
const buff = 'brick:#c1a889'
const cream = 'render:#e4dfd0'
const pale = 'gault:#b99f77'
const tan = 'brick:#a0765a'

const house: BlockOptions = {
  floors: 2,
  roof: 'hip',
  overhang: 0.35,
  wall: red,
  cover: brown,
  frame: white,
  trim: white,
  gutter: black,
  sill: '#cfc8b8',
  canopy: 'none',
  street: ['w'],
  usual: ['w'],
  pitch: 3.6,
  paths: false,
  sizes: { w: [1.25, 1.2, 2], W: [1.95, 1.25, 3], n: [0.7, 1.1, 1], C: [2.6, 1.7, 3] },
}
/** Brick house of the 1950s with white windows, a door in the middle and hipped tiles. */
const plain: HomeChange = {
  flatBacks: true,
  wall: red,
  sides: red,
  cover: brown,
  roof: 'hip',
  overhang: 0.35,
  frame: white,
  glazing: 'plain',
  gutter: white,
  porch: 'hood',
  doorStyle: 'half',
  paint: '#e6e4dc',
  garden: 'open',
  drive: 'front',
  paving: 'tarmac',
  stack: 'none',
  stackWall: red,
  pots: 2,
  lower: [
    [0.14, 1.9, 3],
    [0.86, 1.9, 3],
  ],
  upperWindows: [
    [0.14, 1.9, 3],
    [0.4, 0.95, 2],
    [0.6, 0.95, 2],
    [0.86, 1.9, 3],
  ],
}
/** Long low store along the northern boundary. */
const store: BlockOptions = {
  eaves: 2.5,
  wall: 'gault:#b08c5e',
  trim: '#6f747a',
  door: '#6f747a',
  street: ['.'],
}
/** Open shelter for bicycles. */
const shelter: BlockOptions = {
  ...store,
  eaves: 2.3,
  wall: 'plank:#7a6650',
  overhang: 0.2,
}

export default {
  homes: [
    // Red brick with a stack at either end and a garage on the left.
    {
      ...plain,
      type: 'postWarSemi',
      edge: 3,
      eaves: 5.9,
      ridge: 8.8,
      depth: 9,
      stack: 'both',
      stackHigh: 0.8,
      stackIn: 0.5,
      homes: [
        [
          'w175664021',
          'C',
          { add: [{ at: [-3.4, 0, 1.4, 7], wing: { eaves: 2.6, garage: true, paint: '#e6e4dc' } }] },
        ],
      ],
    },
    // Render under grey-brown tiles, with roof lights and a low wing at the back.
    {
      ...plain,
      type: 'postWarSemi',
      edge: 6,
      eaves: 5.4,
      ridge: 8.3,
      depth: 9.2,
      main: [0.2, 14.2],
      rear: 3,
      side: 3,
      wall: cream,
      sides: cream,
      cover: brown,
      stack: 'far',
      loft: ['lights'],
      homes: [['w175664022', 'C']],
    },
    {
      ...plain,
      type: 'postWarSemi',
      edge: 3,
      eaves: 5.7,
      ridge: 8.2,
      depth: 9,
      road: 'w193148231',
      stack: 'far',
      garden: 'none',
      drive: 'none',
      homes: [['w175890604', 'C']],
    },
    // The last house of Selwyn Gardens, about 1900.
    {
      type: 'gabledVilla',
      flatBacks: true,
      wall: red,
      sides: red,
      cover: 'plain:#6b4a3e',
      crest: '#7d4636',
      crested: false,
      lintel: 'brick:#9f5540',
      sill: '#8a5641',
      band: 'brick:#9f5540',
      bandAt: [3],
      stackWall: red,
      glazing: 'top',
      road: 'w3997890',
      roof: 'hip',
      edge: 0,
      eaves: 6.7,
      ridge: 10.5,
      depth: 10.9,
      main: [0, 15.6],
      side: { eaves: 5.9, ridge: 7.6, roof: 'cross' },
      bay: {
        shape: 'canted',
        storeys: 1,
        wide: 2.6,
        out: 0.7,
        top: 'hip',
        lights: 3,
        at: 0.8,
        paint: white,
        moulded: false,
        base: red,
        apron: 'tile:#8f4a3b',
      },
      gables: [{ wide: 4, at: 0.8, top: 9.6, wall: 'tile:#8f4a3b', window: [1.2, 3] }],
      lower: [[0.42, 1.2, 2]],
      upperWindows: [
        [0.14, 1.1, 2],
        [0.44, 1.1, 2],
      ],
      porch: 'gable',
      garden: 'hedge',
      drive: 'side',
      paving: 'gravel',
      stack: 'both',
      stackHigh: 0.8,
      // Clear of the lower wing at the end, where a pipe would hang in the air.
      stackIn: 4.27,
      pipes: 'stack',
      homes: [['w161867964', 'L']],
    },
    // On the lane to Tyndale Court.
    {
      ...plain,
      type: 'postWarSemi',
      road: 'w161866952',
      edge: 3,
      eaves: 5.8,
      ridge: 8.8,
      depth: 11.6,
      main: [0, 8.8],
      side: 5.9,
      ridges: 'each',
      upperWindows: [
        [0.16, 1.6, 3],
        [0.56, 1.6, 3],
      ],
      lower: [[0.5, 1.9, 3]],
      stack: 'far',
      stackIn: 3.3,
      pipes: 'stack',
      garden: 'none',
      drive: 'none',
      homes: [['w161867394', 'L']],
    },
    {
      ...plain,
      type: 'postWarSemi',
      road: 'w161866952',
      edge: 1,
      eaves: 5.3,
      ridge: 7.4,
      depth: 8.9,
      main: [7.4, 19.5],
      side: { eaves: 3.6, ridge: 5.4, roof: 'cross' },
      wall: tan,
      sides: tan,
      door: 13.4,
      lower: [
        [0.49, 1.9, 3],
        [0.87, 1.9, 3],
      ],
      upperWindows: [
        [0.49, 1.6, 3],
        [0.69, 0.95, 2],
        [0.89, 1.6, 3],
      ],
      stack: 'far',
      homes: [['w161867392', 'L']],
    },
  ],
  blocks: [
    // On the lane to Tyndale Court.
    [
      'w161867391',
      'store',
      {
        ...house,
        paths: undefined,
        front: 1,
        eaves: 5.6,
        ridge: 7.1,
        roof: 'gable',
        wall: pale,
        door: '#3d4a44',
        bars: [
          { at: [-0.1, 13.4, 0, 7.2] },
          { at: [-3.9, 15.2, 7.2, 10.6], roof: 'flat', eaves: 3.1 },
          { at: [-3.9, 0, 3.1, 7.2], roof: 'flat', eaves: 3.1 },
          { at: [10.2, 15.2, -7.2, 0], roof: 'flat', eaves: 3.1 },
          { at: [13.4, 15.2, 0, 7.2], roof: 'flat', eaves: 3.1 },
        ],
        walls: { 1: ['WnW', 'Wdn'], 3: ['.', 'G'], 5: ['wwww'], 4: ['..w.w'] },
        sizes: { ...house.sizes, G: [2.4, 2.05, 0] },
        garageDoor: '#dcd9cf',
      },
    ],
    [
      'w161867390',
      'councilFlats',
      {
        ...house,
        paths: undefined,
        front: 3,
        eaves: 5.7,
        ridge: 7.6,
        roof: 'gable',
        wall: pale,
        door: '#3d4a44',
        canopy: 'slab',
        slab: '#d9d6cc',
        bars: [
          { at: [0, 16.8, 0, 6.2] },
          { at: [0, 6.4, 0, 11.2], ridges: 'across' },
          { at: [6.4, 11.2, 6.2, 11.2], roof: 'flat', eaves: 2.6 },
          { at: [11.2, 16.8, 6.2, 11.2], roof: 'flat', eaves: 3.8 },
          { at: [16.8, 21, 0, 11.2], roof: 'flat', eaves: 2.6 },
        ],
        walls: { 3: ['WnWnW.', 'WDWnW.'], 0: ['..'], 1: ['...w'], 2: ['w.w'] },
      },
    ],
    [
      'w161867389',
      'store',
      {
        ...house,
        paths: undefined,
        front: 3,
        eaves: 5,
        ridge: 6.9,
        roof: 'gable',
        wall: tan,
        door: '#5c3b2e',
        bars: [
          { at: [2.2, 24.5, 0, 7.2] },
          { at: [0, 2.2, 0, 7.2], roof: 'flat', eaves: 3.6 },
          { at: [18.1, 24.5, 7.2, 13.2], eaves: 3, ridge: 4.2 },
        ],
        walls: { 3: ['.WnwnW', '.WdnwW'], 1: ['wwwww'] },
      },
    ],
    // East of the loop, behind trees.
    [
      'w175890603',
      'store',
      {
        ...house,
        paths: undefined,
        front: 0,
        eaves: 5.4,
        ridge: 6.9,
        roof: 'gable',
        door: '#3d4a44',
        bars: [
          { at: [0, 12.3, 0, 6.9] },
          { at: [7.3, 12.3, 0, 11.4], ridges: 'across' },
          { at: [12.3, 14, 5.9, 11.3], roof: 'flat', eaves: 3.4 },
          { at: [14, 20.7, 5.9, 17.3], eaves: 2.7, ridge: 4, ridges: 'across' },
        ],
        walls: { 0: ['WnW', 'WdW'], 9: ['w'], 8: ['wn'] },
      },
    ],
    // President's Lodge.
    [
      'w117302166',
      'store',
      {
        ...house,
        front: 6,
        eaves: 5.6,
        ridge: 8,
        wall: cream,
        cover: slate,
        crest: '#888b89',
        door: '#31424a',
        glazing: 'bars',
        bars: [
          { at: [-9.2, 8.4, -0.16, 8.05] },
          { at: [-9.2, -2.22, -0.16, 11.24], ridges: 'across', ridge: 7.7 },
          { at: [-0.55, 5.64, 0, 10.2], ridges: 'across', ridge: 7.7 },
          { at: [8.3, 10.53, 3.9, 7.37], roof: 'flat', eaves: 2.8 },
          { at: [-3.24, 0.04, -2.16, 0], roof: 'flat', eaves: 3 },
        ],
        walls: {
          0: ['w.w', 'W.W'],
          2: ['.', 'n'],
          3: ['.', 'n'],
          4: ['.', 'n'],
          6: ['w.w.w', 'W.w.W'],
          7: ['w'],
          14: ['w.w', 'wdn'],
          16: ['.'],
          18: ['w.w'],
          19: ['w.w.w'],
        },
        // A short paved threshold meets the private drive on the north.
        paths: [
          [
            [2.57, 10.12],
            [2.67, 12.62],
          ],
        ],
        stacks: [
          [-6, 5.4, 3],
          [4.6, 5.2, 3],
        ],
      },
    ],
    // Norton House: white, with a gable at each end under red tiles.
    [
      'w117302487',
      'store',
      {
        ...house,
        front: 2,
        eaves: 5.46,
        ridge: 8.52,
        roof: 'gable',
        wall: cream,
        cover: 'plain:#674f48',
        door: '#5c3b2e',
        canopy: 'slab',
        slab: '#e6e4dc',
        frame: '#dfe2e4',
        bars: [
          { at: [-0.37, 6.97, 0, 10.77], ridges: 'across' },
          { at: [-7.37, 2, 1.31, 9.58], ridges: 'along', ridge: 8.32 },
        ],
        walls: {
          0: ['w.w', 'W.n'],
          1: ['.'],
          2: ['ww', 'dW'],
          3: ['w..w'],
          4: ['.WW.', '.WW.'],
          5: ['.'],
          6: ['W.W', 'W.W'],
          7: ['.w.', 'w.w', 'W.w'],
        },
        // The west gable has a broad bank of windows behind the tree.
        // The adjoining tiled slope is uninterrupted in the guide.
        widths: { 4: [1.67, 1.99, 1.99, 1.61], 6: [2.94, 0.77, 3.23] },
        glazing: 'top',
        displayWindows: { 6: [0.85, 2.36] },
        stacks: [[3.4, 6.6, 3]],
      },
    ],
    // Barton House: brown brick under brown pantiles.
    [
      'w137260113',
      'store',
      {
        ...house,
        front: 6,
        eaves: 5.4,
        ridge: 7.7,
        wall: 'brick:#80503f',
        cover: 'pantile:#5c4a41',
        glazing: 'top',
        garageDoor: '#2f5a4a',
        door: '#e6e4dc',
        bars: [
          { at: [-0.07, 11.02, 0, 11.01], ridges: 'along', ridgeAt: 3.17 },
          { at: [-1.91, 4.16, 4.18, 13.4], ridges: 'across', eaves: 5, ridge: 6.7 },
        ],
        walls: {
          0: ['W.w', 'w.W'],
          1: ['.'],
          2: ['W', 'G'],
          3: ['w..'],
          5: ['w', 'n'],
          6: ['WwW', 'WwW'],
          7: ['w.w.w', 'W.d.W'],
        },
        sizes: { ...house.sizes, W: [2.07, 1.28, 4], w: [1.48, 1.26, 3], G: [2.4, 2.05, 0] },
        widths: { 6: [4.58, 2.1, 4.31] },
        displayWindows: { 6: [0.91, 2.27] },
        stacks: [[7.94, 4.21, 2]],
      },
    ],
    // Plommer House: roughcast under red tiles, with a white dormer to the south.
    [
      'w24620650',
      'store',
      {
        ...house,
        front: 8,
        eaves: 5.9,
        ridge: 9.4,
        wall: 'dash:#dfd8c4',
        cover: 'plain:#604d41',
        stackWall: 'brick:#5a4139',
        glazing: 'top',
        door: '#3d4a44',
        overhang: 0.5,
        bars: [
          { at: [-0.02, 17.86, 0, 9.94], ridges: 'along' },
          { at: [-0.02, 7.42, 0, 14.17], ridges: 'across', ridge: 8.5 },
          { at: [7.4, 11.44, 9.8, 14.17], roof: 'flat', eaves: 3.2 },
          { at: [11.4, 21.85, 9.8, 12.25], roof: 'flat', eaves: 3.1 },
          { at: [7.27, 10.71, -1.95, 0], eaves: 2.7, ridge: 3.5, roof: 'mono' },
        ],
        walls: {
          8: ['w.w', 'W.w'],
          0: ['w.w', 'w.W'],
          1: ['W.W', 'W.W'],
          10: ['.', 'd'],
          7: ['w.w.w', 'w.W.w'],
          6: ['ww.', 'W.w'],
        },
        widths: { 1: [4.44, 1.03, 4.36] },
        displayWindows: { 1: [0.87, 2.62] },
        stacks: [
          [6.4, 6, 4],
          [13.4, 6.4, 3],
        ],
        add: [
          {
            at: [13.6, 16.42, 2.92, 7.02],
            above: 6.85,
            eaves: 8.57,
            ridge: 8.57,
            type: 'oriel',
            wall: `board:${white}`,
            frame: white,
            trim: white,
            street: ['.'],
            walls: { 1: ['X'] },
          },
        ],
      },
    ],
    // Selwyn Gardens House: gault brick with a white bay to Lee Court.
    [
      'w137260087',
      'store',
      {
        ...house,
        front: 1,
        eaves: 5.8,
        ridge: 8.5,
        wall: 'gault:#bc9e76:#b59d7e:0.43',
        cover: brown,
        glazing: 'bars',
        door: '#31424a',
        bay: [2.7, 0.8],
        displayWindows: { 1: [0.78, 2.32] },
        bars: [
          { at: [-0.012, 13.625, 0, 7.89] },
          { at: [5.3, 13.625, 0, 10.455], ridges: 'across' },
          { at: [-1.62, 0.01, 1.6, 7.89], eaves: 5.6, ridge: 7, roof: 'hip' },
        ],
        walls: {
          1: ['Cw.ww', 'Cw.ww'],
          2: ['w.w', 'w.w'],
          3: ['w.w', 'w.d'],
          5: ['ww', 'wn'],
          7: ['.'],
        },
        stacks: [
          [2.2, 4.8, 3],
          [10.6, 5.6, 3],
        ],
      },
    ],
    // Toda House, 1993: buff brick with darker bands under slates with lead hips.
    [
      'w24620676',
      'store',
      {
        ...house,
        front: 12,
        eaves: 5.7,
        ridge: 7.7,
        wall: buff,
        cover: 'slate:#4c525b',
        crest: '#b9bdbf',
        glazing: 'bars',
        door: '#46382e',
        bands: [
          [2.58, 0.225, 'brick:#aa896d'],
          [3.48, 0.15, 'brick:#b19371'],
        ],
        bars: [
          { at: [-0.02, 7.23, -0.02, 11.12] },
          { at: [-1.13, 7.04, 2.81, 17.05], ridges: 'across' },
          { at: [0, 12.72, 3, 11.15], ridges: 'along' },
          { at: [12.39, 15, 6.22, 8.76], roof: 'flat', eaves: 3.4 },
        ],
        walls: {
          0: ['w.w', 'w.w'],
          1: ['w'],
          6: ['w.w'],
          7: ['w.w'],
          8: ['w.w'],
          9: ['w.w.w.w'],
          12: ['w.w', 'w.w'],
          13: ['.', 'd'],
          5: ['.'],
        },
        displayWindows: { 0: [0.79, 2.35] },
        widths: { 0: [2.45, 0.45, 2.45] },
        sizes: { ...house.sizes, w: [0.96, 1.5, 2] },
      },
    ],
    // Fuchs House: two hipped roofs side by side and a low wing at each end.
    [
      'w117302492',
      'store',
      {
        ...house,
        front: 1,
        eaves: 5.2,
        ridge: 6.9,
        wall: 'gault:#bda884',
        cover: slate,
        crest: '#7c8084',
        door: '#31424a',
        canopy: 'slab',
        slab: '#d9d3c3',
        bars: [
          { at: [0, 13.1, 0, 7.6] },
          { at: [0, 13.1, 7.6, 15.6] },
          { at: [13.1, 19.5, 0, 9.7], eaves: 3, ridge: 4.6 },
          { at: [9, 15.2, 14, 24.1], eaves: 4.4, ridge: 6 },
          { at: [-1.5, 0.5, 0.7, 5.2], roof: 'flat', eaves: 3 },
          { at: [-1.5, 0.3, 7.8, 13], roof: 'flat', eaves: 3 },
        ],
        walls: { 1: ['w.w.w....', 'W.D.W.w.w'] },
      },
    ],
    // Morrison House. The clinic's side entrance faces the car park,
    // across the path through the existing yews. The original south
    // entrance, white walls and red hip remain.
    // https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-information-students
    [
      'w117302486',
      'store',
      {
        ...house,
        front: 3,
        eaves: 5.4,
        ridge: 8.3,
        wall: 'render:#e6e2d6',
        cover: rust,
        door: '#46382e',
        canopy: 'slab',
        slab: '#e6e4dc',
        bars: [{ at: [-5.2, 5.6, -0.4, 10.5] }, { at: [-5, 1.3, 2, 13.7], ridges: 'across', ridge: 7.1 }],
        walls: {
          11: ['W', 'W'],
          3: ['w', 'D'],
          5: ['w', 'w'],
          6: ['w...w', 'w.D.w'],
          10: ['w.w.w'],
          9: ['w.w'],
          7: ['w'],
        },
        widths: { 6: [2.4, 1.8, 2.58, 0.93, 1.93] },
        paths: [
          [
            [5.58, 6.28],
            [10.85, 6.8],
          ],
        ],
        stacks: [[2.6, 6, 3]],
      },
    ],
    // Stores and shelters.
    ['w117302491', 'store', { ...store, front: 3, eaves: 3.4, ridge: 3.4, street: ['L'] }],
    ['w137663841', 'store', { ...store, front: 3, eaves: 2.6, street: ['..L..'], usual: ['.'], pitch: 2.4 }],
    ['w137260106', 'store', { ...shelter, front: 3, usual: ['.'] }],
    ['w137260105', 'store', { ...shelter, front: 0 }],
    ['w137260109', 'store', { ...shelter, front: 0 }],
    ['w137266266', 'store', { ...store, front: 0, eaves: 3, street: ['.L.s'], pitch: 1.6 }],
    [
      'w25349224',
      'store',
      {
        ...store,
        front: 0,
        eaves: 3.2,
        ridge: 5.9,
        roof: 'hip',
        overhang: 0.4,
        cover: rust,
        frame: black,
        street: ['w.w'],
        usual: ['w'],
        sizes: { w: [1.2, 1.2, 2] },
      },
    ],
  ],
} satisfies StreetStudy
