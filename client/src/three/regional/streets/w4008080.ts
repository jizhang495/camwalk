import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// North-south leg of Church Street, west side from Chesterton House to
// the new houses, and two houses opposite. May 2022 Chesterton and Ferry
// Lane appraisal §§4.4.25–28. Height ranges from the EA composite.
// https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=20
// Match the three deep plots to the 2014 houses. The brick boundary
// is open at the approaches, following the 2017 street view.
// https://cambridge2000.com/cambridge2000/html/2017/P6049311m.html
// The position of each opening, rear glass, the older intermediate
// house's hipped main roof and the opposite houses' finishes are inferred.
const modern = {
  front: 1,
  floors: 3,
  eaves: 8.1,
  ridge: 11,
  ridges: 'across',
  wall: 'gault:#c5b38e',
  cover: 'slate:#5d6166',
  trim: '#515455',
  frame: '#4b5255',
  door: '#6a594c',
  gutter: '#393f40',
  glazing: 'plain',
  rail: 'glass',
  balcony: [0.91, false],
  canopy: 'slab',
  overhang: 0.15,
  sizes: { F: [1.99, 2.11, 2], W: [2.25, 1.39, 3] },
  usual: ['.s.'],
  pitch: 3.5,
} satisfies BlockOptions
export default {
  homes: [
    {
      type: 'infill',
      edge: 3,
      wall: 'gault:#c0a97f',
      cover: 'concrete:#645851',
      roof: 'gable',
      glazing: 'top',
      porch: 'hood',
      drive: 'none',
      garden: 'open',
      paving: 'flags',
      bins: false,
      homes: [
        ['w131311063', 'R', { eaves: 5.8, ridge: 8.1, paint: '#375954', frame: '#ebe8db' }],
        [
          'w131311064',
          'L',
          {
            eaves: 6,
            ridge: 7.8,
            paint: '#604135',
            garden: 'beds',
            roof: 'hip',
            lower: [
              [0.36, 1.49, 2],
              [0.7, 2.78, 4],
            ],
            upperWindows: [
              [0.16, 1.19, 2],
              [0.46, 2.07, 3],
              [0.79, 1.88, 3],
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    // NHLE 1322398 gives six positions, the two on the left blind.
    // One attic dormer and two entrances. Simplified door hoods.
    // https://historicengland.org.uk/listing/the-list/list-entry/1322398
    [
      'w131300427',
      'mansardFlats',
      {
        front: 3,
        floors: 2,
        eaves: 6.7,
        ridge: 10,
        knee: [2.32, 1.16],
        ridges: 'along',
        wall: 'gault:#b6a584',
        cover: 'plain:#735442',
        stacks: [
          [0.61, 2.95, 3],
          [11.91, 3.22, 4],
          [22.58, 3.35, 4],
        ],
        stackWall: 'gault:#a99978',
        bars: [
          { edge: 3, deep: 6.75 },
          { edge: 5, deep: 4.8, eaves: 5.95, ridge: 8.35, roof: 'gable' },
        ],
        dormers: [22.7, 1.14, 1.12],
        dormerWall: 'board:#dfd8c7',
        glazing: 'bars',
        gutter: '#383536',
        frame: '#f0ebdd',
        sill: '#d5cbb7',
        trim: '#dcd1bc',
        door: '#283a36',
        canopy: 'hood',
        walls: { 3: ['..wwww', '..DwDw'], 4: ['wwn'], 5: ['wwww'], 0: ['n'], 1: ['wn'], 2: ['.w'] },
        sizes: { w: [1.46, 1.87, 3] },
        fences: [
          ['wall', [0.1, -1.94], [8.64, -1.94], 1.68, '#b6a584'],
          ['wall', [10.76, -1.94], [16.46, -1.94], 1.68, '#b6a584'],
          ['wall', [18.57, -1.94], [23.08, -1.94], 1.68, '#b6a584'],
        ],
      },
    ],
    // The narrow house in front of the wider rear return.
    [
      'w131300437',
      'councilFlats',
      {
        front: 3,
        wall: 'gault:#baa985',
        roof: 'hip',
        eaves: 5.84,
        ridge: 8.25,
        floors: 2,
        cover: 'plain:#744d3d',
        door: '#3e493e',
        gutter: '#3c3933',
        glazing: 'bars',
        bars: [
          { edge: 3, deep: 17.96, ridges: 'across' },
          { edge: 0, deep: 8.59, eaves: 4.95, ridge: 7.59 },
        ],
        walls: { 3: ['ww', 'dw'], 4: ['.ws.ww'], 2: ['n.w.'], 0: ['Ww'], 1: ['nw'], 5: ['.'], 7: ['w'] },
        stacks: [[4.51, 4.73, 2]],
      },
    ],
    [
      'w878027582',
      'councilFlats',
      {
        ...modern,
        bars: [
          { at: [-0.15, 7.28, 0, 17.7] },
          { at: [6.32, 9.36, -2.13, 5.65], eaves: 5.65, ridge: 5.65, roof: 'flat' },
        ],
        walls: { 1: ['Wn', 'WJ', 'Wd'], 3: ['s', 'n'], 7: ['BF', 'BF', 'XF'], 0: ['.sw..'], 6: ['.s..'] },
        fences: [['wall', [-0.18, -14], [3.61, -13.52], 1.74, '#ba9f76']],
      },
    ],
    [
      'w878027583',
      'councilFlats',
      {
        ...modern,
        walls: { 1: ['nW', 'JW', 'dW'], 3: ['FB', 'FB', 'FX'], 0: ['.s...'], 2: ['..s..'] },
        fences: [['wall', [4.82, -13.14], [7.48, -12.84], 1.74, '#ba9f76']],
      },
    ],
    [
      'w878027584',
      'councilFlats',
      {
        ...modern,
        walls: { 1: ['Wn', 'WJ', 'Wd'], 3: ['BF', 'BF', 'XF'], 0: ['w.s.n'], 2: ['.s...'] },
        fences: [['wall', [0.07, -11.95], [3.96, -11.45], 1.74, '#ba9f76']],
      },
    ],
  ],
} satisfies StreetStudy
