import type { BlockOptions } from '../homeBlocks'
import type { WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Rudduck Way, the three fan-shaped apartment buildings and the two short
// townhouse terraces opposite. OSM outlines and EA 2022 1 m heights.
// https://alisonbrooksarchitects.com/knights-park-reconnaisance-eddington-cambridge/ (25 August 2023)
// https://www.ribaj.com/buildings/knights-park-cambridge-by-pollard-thomas-edwards-alison-brooks/ (15 May 2025)
// https://www.geograph.org.uk/photo/6317755 (10 November 2019)
// These addresses enclose Veteran Oak Gardens. The 2019 photograph is
// particularly clear about the fold at Ash. At Beech, the field of six
// lights turns onto a longer run facing Turing Way. The two apartments
// forming the link sit on the first and second floors, above w938363222.
// https://homes.bidwells.co.uk/properties/rudduck-way-cambridge-cambridgeshire2/rps_bid-CAM260415/ (photos 17 & 19)
// https://alisonbrooksarchitects.com/project/knights-park-cambridge/
// The garage doors, angled cornices, rails and suspension rods follow the
// same plan in veteranOakGardens. Rear openings and finishes estimated.
const recess = { deep: 0.31, sill: 0.11 }
const glass = { ...recess, screen: { deep: 1.32, frame: '#574c40', glass: '#444744', fullHeight: true } }
const palazzo: BlockOptions = {
  floors: 5,
  eaves: 15.36,
  ridge: 15.36,
  parapet: 0.44,
  ground: 3.06,
  storey: 3.05,
  wall: 'brick:#c9b99d:#e1d6c6:0.85',
  frame: '#594d42',
  sill: '#786758',
  trim: '#7b6c5a',
  head: 2.56,
  pitch: 3.2,
  rail: '#6d5948',
  slab: '#b9aa95',
  usual: ['FPF', 'FFF'],
  panel: 'zinc:#857762',
  door: '#55463c',
  bands: [
    [2.96, 0.12, 'portland:#d7cdbd'],
    [6.01, 0.12, 'portland:#d7cdbd'],
    [9.06, 0.12, 'portland:#d7cdbd'],
    [12.11, 0.12, 'portland:#d7cdbd'],
  ],
  widths: {},
  sizes: { F: [1.45, 2.47, 2], R: [1.86, 2.47, 3], J: [1.57, 2.47, 2], D: [2.12, 2.58, 2] },
  solar: 16,
}
const rear: WallPlan = {
  lower: [[0.5, 4.21, 3, 2.52, 2.4]],
  upper: [
    [0.24, 1.75, 2],
    [0.74, 1.73, 2],
  ],
}
const flank: WallPlan = {
  lower: [
    [0.2, 1.03, 1],
    [0.72, 2.09, 2],
  ],
  upper: [
    [0.26, 1.32, 1],
    [0.73, 2.17, 2],
  ],
}

export default {
  blocks: [
    // Oak. The two faces looking into Veteran Oak Gardens meet at a fold.
    [
      'w640386509',
      'cityFlats',
      {
        ...palazzo,
        front: 5,
        recesses: { 1: recess, 2: recess, 3: recess },
        walls: {
          0: ['RFFJ', 'FFFd'],
          1: ['JFR', 'FFX'],
          2: ['FRFR', 'FFFF', 'FFFd'],
          3: ['FRFFF', 'FFFFF'],
          4: ['FRFF', 'FFFF'],
          5: ['FPgJ', 'FFDF'],
          6: ['FJFR', 'FFdF'],
          7: ['RFF', 'XFJ'],
        },
        widths: { 0: [1.39, 1, 1, 1], 1: [1, 1, 1.41], 5: [1.1, 1, 1.25, 1] },
        clad: { 5: ['..b.', '..b.', '....'] },
        finishes: { b: 'zinc:#857764' },
      },
    ],
    // Ash. Two rooms on the south-east face open into the high-level link.
    [
      'w640386510',
      'cityFlats',
      {
        ...palazzo,
        front: 3,
        wall: 'brick:#c6b496:#ded2bf:0.8',
        recesses: { 0: recess, 1: recess, 5: recess, 6: recess },
        walls: {
          0: ['RFFR', 'FFFF'],
          1: ['RFFFFFR', 'FFFFFFF', 'FF....F', 'FF....F', 'FFFdFFF'],
          2: ['JFRFFJR', 'FFFdFFF'],
          3: ['gF', 'DF'],
          4: ['RFJFFR', 'FFFdFF'],
          5: ['FFFFFFF', 'RFFFFFR', 'FFFdFFF'],
          6: ['RRFR', 'RRFR', 'RFFR', 'RFFR', 'FFFF'],
        },
        widths: { 2: [1, 1, 1.5, 1, 1, 1, 1.5], 4: [1.5, 1, 1, 1, 1, 1.5] },
        clad: { 3: ['b.', '..'] },
        finishes: { b: 'zinc:#736554' },
        // From the five thresholds in face order. Keep the fourth run
        // 10 cm longer to lap both corners under the bend in w938363223.
        paths: [
          [
            [6.257, 29.893],
            [2.88, 32.129],
          ],
          [
            [0.5, 11.214],
            [-12.014, 12.165],
          ],
          [
            [1.476, -0.35],
            [1.476, -0.9],
          ],
          [
            [15.033, 6.285],
            [17.938, 2.338],
          ],
          [
            [25.213, 19.471],
            [29.183, 17.821],
          ],
        ],
      },
    ],
    // Beech. Edge 6 is the west abutment. The shared entrance faces the
    // continuation of Rudduck Way, on edge 3.
    [
      'w640386511',
      'cityFlats',
      {
        ...palazzo,
        front: 6,
        eaves: 15.46,
        ridge: 15.46,
        wall: 'brick:#d4bfa4:#e2d7c7:0.9',
        recesses: { 0: recess, 1: glass, 2: recess, 6: recess },
        walls: {
          // Two vehicle entrances across three upper bays. The little
          // pedestrian doorway alongside remains on its own approach.
          0: ['RRFFFR', 'FFFFFR', '...dFF'],
          1: ['RFFFFFFFFFFR', 'FFFFRFFFFFFR', 'XXFFFFdFFFFF'],
          2: ['FJ', 'FF'],
          3: ['JFPgFFR', 'FFFDFLF'],
          4: ['RFFJF', 'FFdFF'],
          5: ['RJF', 'XFF'],
          6: ['FFFR', 'FFFF', 'F...', 'F...', 'FFFF'],
        },
        widths: { 3: [1, 1, 1, 1.2, 1, 1, 1.45] },
        clad: { 3: ['...b...', '.......'] },
        finishes: { b: 'zinc:#756554' },
        add: [
          {
            type: 'cityFlats',
            at: [3.14, 10.17, -11.43, 0],
            above: 3.04,
            floors: 2,
            storey: 3.06,
            eaves: 9.29,
            ridge: 9.29,
            parapet: 0.09,
            wall: 'zinc:#796c59',
            recesses: { 1: glass, 3: glass },
            walls: { 0: ['.'], 1: ['XXX'], 2: ['.'], 3: ['XXX'] },
            bands: [[5.98, 0.16, 'zinc:#9d896f']],
          },
        ],
      },
    ],
  ],
  homes: [
    // Six houses at the Aston end. The long top line is nearly flat.
    {
      type: 'cubeTown',
      edge: 3,
      depth: 11.84,
      eaves: 9.87,
      ridge: 9.87,
      parapet: 0.42,
      wall: 'brick:#b8aa91',
      upper: 'brick:#ccbea1',
      split: 3.05,
      frame: '#454039',
      paint: '#594e42',
      trim: '#6d6359',
      doorStyle: 'tall',
      door: 1.15,
      tall: [2.44, 2.27],
      heads: [2.58, 5.91],
      lower: [[0.655, 2.99, 3]],
      upperWindows: [
        [0.207, 1.26, 1],
        [0.697, 2.52, 2],
      ],
      juliet: 'bars',
      patches: [
        [0.197, 1.71, 0, 3.01, 'zinc:#65584b'],
        [0.697, 2.78, 6.02, 9.43, 'zinc:#a1937d'],
      ],
      garden: 'beds',
      paving: 'flags',
      flatBacks: true,
      walls: { rear },
      homes: [
        ['w640386495', 'R', { garden: 'open', walls: { rear, left: flank } }],
        ['w906215708', 'R'],
        ['w906215707', 'R'],
        ['w906215706', 'R', { paint: '#514741' }],
        ['w906215705', 'R'],
        ['w906215704', 'R', { walls: { rear, right: flank } }],
      ],
    },
    // Across the continuation of Florey Terrace the zinc cap falls back.
    {
      type: 'cubeTown',
      edge: 3,
      depth: 12.0,
      eaves: 9.25,
      ridge: 10.58,
      mono: 'front',
      parapet: 0,
      wall: 'brick:#c3b399',
      frame: '#4b453e',
      trim: '#7a7267',
      cover: 'zinc:#716d64',
      paint: '#4b4035',
      doorStyle: 'tall',
      door: 1.15,
      heads: [2.59, 5.88],
      tall: [2.45, 2.11],
      lower: [[0.668, 3.01, 3]],
      upperWindows: [
        [0.22, 1.49, 1],
        [0.69, 2.7, 2],
      ],
      juliet: 'bars',
      patches: [[0.69, 3.12, 3.28, 8.92, 'board:#a89a84']],
      garden: 'beds',
      paving: 'flags',
      flatBacks: true,
      walls: { rear },
      homes: [
        ['w640386496', 'L', { garden: 'open', walls: { rear, left: flank } }],
        ['w906215716', 'L'],
        ['w906215715', 'L', { paint: '#685943' }],
        ['w906215714', 'L'],
        ['w906215713', 'L', { walls: { rear, right: flank } }],
      ],
    },
  ],
} satisfies StreetStudy
