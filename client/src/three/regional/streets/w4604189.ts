import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// West from the junction. The first pair have tile hanging, cream
// render and a side return. The next three have plain brick elevations
// with small upright lights. Geograph 7980071 and EA TL4560.
const common = {
  roof: 'hip',
  edge: 1,
  overhang: 0.214,
  stack: 'far',
  stackHigh: 0.906,
  stackWall: 'brick:#874835',
  stackBand: 'brick:#7b4535',
  pots: 4,
  potColour: '#955039',
  trim: '#e5dfcf',
  gutter: '#2f2c28',
  pipe: '#302f2b',
  frame: '#edece2',
  sill: '#dbd8c8',
  drive: 'side',
  screen: false,
  garden: 'wall',
  // Allow for the separate shared path on this side of the road.
  footway: 10.445,
} satisfies HomeChange

const brick = {
  ...common,
  eaves: 5.363,
  ridge: 7.774,
  cover: 'plain:#68503e',
  crest: '#826754',
  wall: 'brick:#bc8964:#c7ad8b:0.58',
  plinth: 'brick:#8d6044',
  stackHigh: 0.786,
  glazing: 'sash',
  door: 1.688,
  doorStyle: 'half',
  paint: '#39433e',
  porch: 'none',
  bay: false,
  lower: [[0.516, 1.057, 1, 2.281, 1.481]],
  upperWindows: [
    [0.233, 0.917, 1, 5.034, 1.387],
    [0.502, 0.96, 1, 5.034, 1.387],
  ],
  walls: {
    left: { upper: [[0.748, 0.772, 1, 4.947, 1.091]] },
    right: { upper: [[0.247, 0.742, 1, 4.916, 1.124]] },
  },
} satisfies HomeChange

const porch = {
  porch: 'lean',
  porchSize: [2.038, 1.21],
  porchFoot: 'posts',
  hood: 'plain:#624639',
} satisfies HomeChange

export default {
  tarmac: true,
  homes: [
    {
      ...common,
      type: 'paleSemi',
      eaves: 5.346,
      ridge: 8.114,
      wall: 'render:#e7dabc',
      upper: 'tile:#924332',
      split: 2.775,
      cover: 'plain:#664635',
      crest: '#805e45',
      door: 1.759,
      doorStyle: 'panel',
      paint: '#693226',
      porch: 'none',
      glazing: 'top',
      bay: { shape: 'square', at: 0.699, wide: 2.811, out: 0.728, top: 'hip', hipRise: 0.498, lights: 3 },
      hood: 'plain:#714934',
      upperWindows: [
        [0.221, 0.993, 1, 4.951, 1.35],
        [0.663, 1.071, 1, 4.951, 1.35],
      ],
      homes: [
        [
          'w127908731',
          'L',
          {
            edge: 3,
            side: { eaves: 5.319, ridge: 6.551, roof: 'hip', wall: 'render:#dbceb2' },
            garden: 'wall',
            gardenWall: 'gault:#b1a17b',
            drive: 'none',
          },
        ],
        ['w429956067', 'R', { paint: '#354344', garden: 'hedge', paving: 'gravel' }],
      ],
    },
    {
      ...brick,
      type: 'paleSemi',
      homes: [
        ['w127908732', 'L', { garden: 'fence', paving: 'tarmac', paint: '#395454' }],
        ['w429956185', 'R', { garden: 'open', paving: 'concrete', paint: '#634130' }],
      ],
    },
    {
      ...brick,
      type: 'paleSemi',
      ridge: 7.829,
      eaves: 5.397,
      wall: 'brick:#b97f59:#d7c4a3:0.62',
      cover: 'plain:#654b3c',
      homes: [
        ['w127908733', 'L', { ...porch, garden: 'wall', paving: 'concrete', paint: '#633a2b' }],
        ['w429955834', 'R', { ...porch, porch: 'gable', garden: 'hedge', drive: 'front', paint: '#e9e4d8' }],
      ],
    },
    {
      ...brick,
      type: 'paleSemi',
      ridge: 7.682,
      eaves: 5.347,
      wall: 'brick:#c18f66:#d0b793:0.66',
      cover: 'plain:#72513d',
      homes: [
        ['w127908734', 'L', { garden: 'hedge', paint: '#3b4745' }],
        ['w429955868', 'R', { garden: 'wall', paving: 'block', paint: '#754941' }],
      ],
    },
  ],
} satisfies StreetStudy
