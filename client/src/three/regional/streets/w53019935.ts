import type { BlockOptions } from '../homeBlocks'
import type { HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Citygate, at the Woodhead Drive turning. EA TL4560 resolves the
// different pitches of the two hips and the higher block behind.
// https://www.geograph.org.uk/photo/823260
const reveal = { deep: 0.148, sill: 0.056 }
const green = '#184738'
const citygate = {
  roof: 'hip',
  overhang: 0.354,
  wall: 'gault:#c8b086:#d9c49e:0.67',
  cover: 'slate:#7e8184',
  bands: [[0.279, 0.112, 'brick:#765546']],
  glazing: 'plain',
  frame: green,
  sill: green,
  door: green,
  gutter: '#212728',
  trim: '#c6bda3',
  canopy: 'none',
  openProfiles: true,
  sheetFrames: true,
  head: 2.34,
  sizes: {
    w: [1.565, 1.292, 3],
    n: [1.281, 1.29, 2],
    W: [2.734, 1.344, 4],
    g: [2.034, 2.18, 3],
    J: [2.02, 2.145, 3],
  },
  paths: false,
} satisfies BlockOptions

// Tile hanging and cream render north of Kendal Way. The upright
// lights and the low bays are clearest in Geograph 5972193. Keep the
// matching buildings from 7097441 distinct at Cook Close.
const hung = {
  edge: 0,
  roof: 'hip',
  eaves: 5.418,
  ridge: 8.137,
  overhang: 0.223,
  cover: 'plain:#675043',
  crest: '#725644',
  trim: '#e9e3d7',
  wall: 'render:#e4d8ba',
  split: 2.747,
  upper: 'tile:#995037',
  gutter: '#382e28',
  pipe: '#392f29',
  frame: '#eeefe6',
  sill: '#e6ddc5',
  stack: 'far',
  stackHigh: 0.901,
  stackWall: 'brick:#89442d',
  stackBand: 'brick:#82442f',
  pots: 4,
  potColour: '#a55537',
  glazing: 'top',
  door: 1.472,
  doorStyle: 'panel',
  paint: '#644334',
  porch: 'none',
  hood: 'plain:#804b34',
  screen: false,
  bay: { shape: 'square', at: 0.664, wide: 2.814, out: 0.657, top: 'hip', hipRise: 0.428, lights: 3 },
  upperWindows: [
    [0.214, 0.904, 1, 4.917, 1.389],
    [0.676, 1.593, 2, 4.917, 1.389],
  ],
  garden: 'hedge',
  drive: 'side',
  footway: 10.865,
  paving: 'gravel',
} satisfies HomeChange
const forecourt = { garden: 'none', drive: 'none', bins: false } satisfies HomeChange
const north: HomeRow[] = [
  {
    ...hung,
    ...forecourt,
    type: 'paleSemi',
    homes: [
      [
        'w128398055',
        'L',
        {
          edge: 2,
          depth: 8.792,
          side: { roof: 'hip', eaves: 5.324, ridge: 6.343, wall: 'render:#d7cbb8' },
          rear: [5.303, 7.287, 'hip'],
          quoins: 'brick:#974830',
          quoinsAt: 'right',
          porch: 'lean',
          porchSize: [2.641, 0.576],
          loft: ['light'],
        },
      ],
      [
        'w876586030',
        'R',
        {
          wall: 'render:#f2eee5',
          upper: 'tile:#a05439',
          paint: '#e9e8e0',
          upperWindows: [
            [0.204, 0.836, 1, 4.911, 1.323],
            [0.682, 1.225, 2, 4.911, 1.323],
          ],
          add: [
            {
              at: [7.578, 10.543, 0.392, 6.941],
              wing: { roof: 'flat', eaves: 2.469, wall: 'render:#ebe8e0', garage: true, paint: '#eeeae2' },
            },
          ],
        },
      ],
    ],
  },
  {
    ...hung,
    type: 'paleSemi',
    ridge: 8.232,
    eaves: 5.428,
    upper: 'tile:#843d31',
    cover: 'plain:#694b3f',
    homes: [
      [
        'w128398064',
        'L',
        { garden: 'hedge', paint: '#484f4d', walls: { left: { upper: [[0.737, 0.673, 1, 4.808, 1.204]] } } },
      ],
      ['w429955967', 'R', { garden: 'wall', doorStyle: 'half', paint: '#812e25', porch: 'hood' }],
    ],
  },
  // Ramsden Square. The scaffolding in 2018 obscures the front. The
  // later roof profile and 2022 approach provide the paired form.
  {
    ...hung,
    type: 'paleSemi',
    ridge: 8.092,
    eaves: 5.417,
    upper: 'tile:#884633',
    wall: 'render:#dfd4ba',
    cover: 'plain:#72513f',
    homes: [
      [
        'w128398065',
        'L',
        { depth: 8.178, rear: [5.263, 6.895, 'hip'], garden: 'hedge', paint: '#34494a', drive: 'front' },
      ],
      [
        'w429955968',
        'R',
        {
          depth: 8.154,
          side: [3.142, 4.503, 'hip'],
          rear: [5.167, 6.917, 'hip'],
          garden: 'wall',
          paint: '#644432',
          drive: 'front',
        },
      ],
    ],
  },
  {
    ...hung,
    type: 'paleSemi',
    ridge: 8.044,
    eaves: 5.363,
    upper: 'tile:#8c4633',
    cover: 'plain:#674738',
    homes: [
      [
        'w128398066',
        'L',
        { depth: 7.87, rear: [5.262, 6.859, 'hip'], garden: 'hedge', paint: '#495441', paving: 'block' },
      ],
      [
        'w876586031',
        'R',
        {
          depth: 7.837,
          side: [5.218, 6.358, 'hip'],
          rear: [5.261, 6.87, 'hip'],
          wall: 'render:#ece7dd',
          paint: '#f1f0e7',
          garden: 'wall',
          paving: 'concrete',
        },
      ],
    ],
  },
  {
    ...hung,
    ...forecourt,
    type: 'paleSemi',
    ridge: 7.937,
    eaves: 5.393,
    upper: 'tile:#8f4431',
    cover: 'plain:#684338',
    wall: 'render:#e6ddc5',
    frame: '#48423a',
    upperWindows: [
      [0.194, 0.938, 1, 4.827, 1.284],
      [0.487, 1.074, 2, 4.827, 1.284],
      [0.789, 1.517, 2, 4.827, 1.284],
    ],
    homes: [
      [
        'w128398056',
        'L',
        {
          edge: 2,
          depth: 7.44,
          rear: [
            [2.941, [5.153, 6.929, 'hip']],
            [10.3, 2.615],
          ],
          door: 1.795,
          paint: '#3c4844',
          porch: 'hood',
        },
      ],
      [
        'w429955975',
        'R',
        {
          edge: 0,
          depth: 7.566,
          side: { eaves: 5.352, roof: 'flat', wall: 'render:#dfd7bc' },
          paint: '#584d40',
          bay: false,
          lower: [[0.728, 1.329, 2, 2.166, 1.428]],
          upperWindows: [
            [0.291, 1.117, 1, 4.892, 1.355],
            [0.676, 1.084, 1, 4.892, 1.355],
          ],
        },
      ],
    ],
  },
]

export default {
  homes: north,
  blocks: [
    [
      'w128504288',
      'gardenCourt',
      {
        ...citygate,
        front: 2,
        floors: 2,
        eaves: 5.892,
        ridge: 11.11,
        bars: [
          { at: [0, 25.06, 0, 11.47], ridge: 8.748 },
          { at: [12.98, 25.06, 0, 41.08], ridge: 11.11 },
        ],
        // W marks the ground windows under the projecting green
        // oriels. Their cheeks, stairs and loft are in miltonRoadside.
        walls: {
          0: ['wJnw', 'wwDw'],
          1: ['wwn'],
          2: ['.wgn.', 'Ww.nW'],
          3: ['.'],
          4: ['.'],
          5: ['.'],
          6: ['.'],
          7: ['w.n.gn..gn.', 'wWn..nWW.nW'],
          8: ['.'],
          9: ['nwJnwJnwJ', 'nwDwWnwDw'],
        },
        widths: {
          2: [6.358, 4.219, 2.97, 2.125, 4.768],
          7: [3.48, 4.014, 1.766, 0.53, 2.838, 2.922, 3.127, 3.259, 3.08, 4.826, 6.09],
        },
        recesses: { 0: reveal, 1: reveal, 2: reveal, 7: reveal, 9: reveal },
      },
    ],
    [
      'w876574970',
      'gardenCourt',
      {
        ...citygate,
        front: 3,
        floors: 3,
        eaves: 8.036,
        ridge: 10.99,
        walls: {
          0: ['.'],
          1: ['wJnw', 'wwDw'],
          2: ['.'],
          3: ['nwJwnw', 'nwwwnw'],
          4: ['wnw'],
          5: ['nw'],
        },
        recesses: { 1: reveal, 3: reveal, 4: reveal, 5: reveal },
      },
    ],
  ],
} satisfies StreetStudy
