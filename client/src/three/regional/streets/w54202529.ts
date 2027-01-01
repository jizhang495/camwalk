import type { HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// North side of Newmarket Road beyond Ditton Walk. Richard Vince, 3 February
// 2018, https://www.geograph.org.uk/photo/5690929. The four pairs seen up
// the rise have outer entrances, shared stacks and red arches in buff brick.
// Individual halves differ even where the main roof runs through.
const gault = 'gault:#ae9f82:#817968:0.43'
const red = 'brick:#7e402b:#5e3325:0.34'
const pair = {
  type: 'tallBaySemi',
  edge: 3,
  eaves: 5.42,
  ridge: 8.19,
  cover: 'agedClay:#483d32',
  crest: '#513e34',
  overhang: 0.17,
  gutter: '#302925',
  trim: '#453632',
  stackHigh: 0.95,
  stackLong: 1.44,
  stackWall: gault,
  stackBand: red,
  pots: 4,
  potColour: '#533d32',
  wall: red,
  upper: gault,
  sides: gault,
  split: 1.47,
  quoins: red,
  ring: red,
  keystone: true,
  door: 1.44,
  porchSize: [1.41, 0.46],
  paint: '#47473b',
  stepColour: '#82695b',
  sideLight: false,
  heads: [2.52, 5.16],
  tall: [1.58, 1.44],
  upperWindows: [[0.224, 1.19, 2]],
  bay: {
    wide: 2.92,
    out: 0.72,
    at: 0.704,
    top: 'hip',
    hipRise: 0.45,
    apron: 'dash:#e8dfc9',
    base: red,
    lights: 3,
  },
  garden: 'wall',
  gardenWall: 'brick:#9c6047:#864731:0.4',
  drive: 'side',
  divider: 'wall',
  dividerHigh: 0.64,
  piers: 'cap',
  screen: true,
  // The shared pavement is wider here, where the cycle path and bus stop
  // join it. abbeyRoadside carries the additional strip and foreground drives.
  footway: 10.3,
} satisfies Omit<HomeRow, 'homes'>

const peaks: HomeChange = {
  ridge: 8.48,
  cover: 'agedClay:#4b4038',
  trim: '#352c2d',
  bay: { top: 'flat', apron: 'render:#ebe8de' },
  gables: [{ wide: 3.07, out: 0.73, top: 6.99, wall: 'render:#f0eadc', timber: '#382e30' }],
  finial: '#362a28',
  garden: 'open',
  drive: 'full',
  paving: 'block',
}

export default {
  tarmac: true,
  footway: 3.84,
  posts: [
    [4, 1, 11.85, 'lamp', 0.38, 9.8],
    [4, 1, 32.2, 'pole', 0.31],
    [3, 1, 32.4, 'pole', 0.31],
    [3, 1, 19.2, 'lamp', 0.38, 9.8],
    [2, 1, 69.5, 'lamp', 0.38, 9.8],
    [2, 1, 58.3, 'pole', 0.31],
    [2, 1, 41.17, 'lamp', 0.38, 9.8],
  ],
  homes: [
    {
      ...pair,
      // This pair stands a garden's depth farther back. The upper lights
      // and colour behind the nearest fence are estimates from its neighbours.
      homes: [
        ['w430080585', 'L', { garden: 'open', paving: 'block', drive: 'front', bins: false, ridge: 8.24 }],
        [
          'w169740922',
          'R',
          { garden: 'open', drive: 'full', paving: 'shingle', ridge: 8.24, paint: '#2b4443', door: 0.84 },
        ],
      ],
    },
    {
      ...pair,
      homes: [
        [
          'w169740917',
          'L',
          {
            panes: [4, 3],
            garden: 'open',
            drive: 'full',
            paving: 'shingle',
            pipe: '#764735',
            bay: { lowerGlass: '#a8aaa7' },
            walls: {
              left: {
                upper: [
                  [0.491, 1.24, 2],
                  [0.24, 0.49, 1, 5.16, 0.55],
                ],
              },
            },
          },
        ],
        [
          'w430080430',
          'R',
          {
            paint: '#f0ebe3',
            trim: '#e4e1da',
            gutter: '#d2ccc4',
            bay: { top: 'hood', apron: 'render:#e1ded6' },
            hood: '#f1eee7',
            paving: 'concrete',
            bins: false,
          },
        ],
        ['w169740931', 'L', { ...peaks, pipe: '#453931', panes: [3, 2], paint: '#67362d' }],
        ['w430080431', 'R', { ...peaks, frame: '#493838', paint: '#392f32' }],
        ['w169740934', 'L', { ridge: 8.03, garden: 'privet', paving: 'shingle', paint: '#17413e' }],
        ['w430080432', 'R', { ridge: 8.03, paving: 'concrete', bay: { top: 'hood', apron: 'render:#e6e0d7' } }],
        ['w169740919', 'L', { ridge: 8.08, garden: 'hedge', bay: { top: 'flat', apron: gault } }],
        ['w430080437', 'R', { ridge: 8.08, garden: 'open', paint: '#39505b' }],
      ],
    },
    {
      ...pair,
      // On the Leeland Gardens corner only the roofline is clear. The
      // shallower ridge follows the Environment Agency 2019 surface model.
      ridge: 7.59,
      footway: 8.12,
      cover: 'plain:#65564e',
      homes: [
        ['w169740920', 'L', { garden: 'hedge', paving: 'block' }],
        ['w430080438', 'R', { drive: 'front', paving: 'tarmac', flank: 'hedge' }],
      ],
    },
  ],
} satisfies StreetStudy
