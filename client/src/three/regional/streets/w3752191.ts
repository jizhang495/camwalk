import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'
import {
  chalk,
  corner,
  greyTiles,
  inset,
  pair,
  paving,
  projecting,
  red,
  store,
  terrace,
} from '../whitehillRoad'

// Newmarket Road to Stanesfield Road. The outline on either side of
// Elfleda Road misses most of the bays. Approximate the other pairs from
// the proportions and brickwork seen at 4, 5, 8 and 10. Addressed
// listings show which pair has projecting gables and which has the
// roof lights and a second door. The outlines lack house numbers.
// https://www.rightmove.co.uk/house-prices/details/430cd992-f887-4b8f-9e7a-752f2b0adb31
// https://www.rightmove.co.uk/house-prices/details/a59cb999-b269-45d2-b403-c44506171365
// https://www.onthemarket.com/details/14343389/
// https://rah.co.uk/property/whitehill-road-cambridge-3/
const bay = {
  type: 'rowOfFour',
  edge: 2,
  wall: 'brick:#a15a42:#793d2c:0.33',
  cover: 'plain:#806551',
  overhang: 0.16,
  stackWall: 'brick:#834431',
  stackBand: red,
  stackHigh: 1.13,
  pots: 3,
  ridge: 8.48,
  eaves: 5.45,
  depth: 8.26,
  roof: 'hip',
  door: 1.2,
  doorStyle: 'stained',
  doorHead: 'render:#efe9d8',
  porch: 'hood',
  porchSize: [1.69, 0.32],
  hood: '#e7e3d9',
  trim: '#e4dece',
  gutter: '#372e2a',
  heads: [2.31, 5.06],
  tall: [1.47, 1.42],
  bay: {
    shape: 'canted',
    wide: 2.34,
    out: 0.59,
    at: 0.63,
    lights: 3,
    storeys: 2,
    base: red,
    apron: 'render:#e0cfb1',
  },
  upperWindows: [[0.23, 1.17, 2]],
  garden: 'wall',
  gardenWall: red,
  paving: 'block',
  drive: 'front',
  screen: true,
} satisfies Omit<HomeRow, 'homes'>

export default {
  surface: 'asphalt:#96918c',
  tarmac: true,
  footway: 2.72,
  // Gaps in the grass carry paths and drives. One tree is visible in
  // the verge outside 21, the heights and other lamp positions are estimates.
  verges: [
    // Mr Ignavy, 30 July 2023. The birches, first lamp, staggered parking
    // and two signs at the mouth are measured against the house corners.
    // https://www.geograph.org.uk/photo/7563775
    [0, -1, 12.61, 36.35, 10.18, 27.3],
    [0, -1, 38.16, 51.23, 7.64, 42.5],
    [0, 1, 9.46, 28.81, 9.65, 19.33],
    [0, 1, 33.4, 45.71, 8.82, 37.73],
    [0, -1, 58.14, 62.81],
    [0, 1, 64.18, 65.5],
    [2, -1, 53.2, 54.78],
    [2, -1, 60.7, 71.9, 7.46, 67.94],
    [2, -1, 76.7, 80.7],
    // A narrow verge and a young tree at the Elfleda Road corner.
    // https://www.rightmove.co.uk/properties/160835864
    [2, 1, 35.46, 44.37, 3.58, 37.41],
    [2, 1, 90.7, 91.88],
    [2, 1, 99.4, 104.5],
  ],
  posts: [
    [0, -1, 18.93, 'lamp', 0.32, 5.38],
    [0, 1, 52, 'lamp'],
    // At Holyoake Court the lamp is on the lawn side of the path.
    [2, 1, 71.7, 'lamp', 3.78, 4.73],
    [2, -1, 92.6, 'pole'],
    [3, 1, 8.1, 'lamp'],
  ],
  parking: [
    [0, 25.75, 1.91, 0, true],
    [0, 33.05, -1.92, 3],
    [0, 37.63, -1.92, 6],
    [0, 43.24, 1.92, 3, true],
    [0, 54.42, 1.92, 4],
    [2, 53.58, 1.93, 4],
    [2, 58.53, 1.91, 7],
    [2, 63.49, 1.91, 6, true],
    [2, 68.47, 1.92, 2],
    [2, 73.44, 1.92, 1],
  ],
  homes: [
    // Both houses face Newmarket Road. The university's directory
    // identifies Autumn House. Its availability is uncertain, so keep
    // just the name and address visible on the blue tablet in 2023.
    // https://www.accommodation.cam.ac.uk/VisitingCambridge/Enquire.aspx?listing_id=227
    {
      ...pair,
      edge: 1,
      homes: [
        [
          'w169996608',
          'C',
          {
            ...paving,
            road: 'w31278731',
            depth: 9.39,
            eaves: 5.11,
            ridge: 7.49,
            roof: 'hip',
            cover: 'pantile:#65584f',
            trim: '#e4e4dd',
            gutter: '#28241f',
            wall: 'brick:#804737:#a46041:0.47',
            rear: false,
            stack: 'none',
            lower: [
              [0.15, 1.47, 2],
              [0.833, 1.57, 2],
            ],
            upperWindows: [
              [0.15, 1.49, 2],
              [0.51, 1.2, 2],
              [0.83, 1.46, 2],
            ],
            door: 4.65,
            porch: 'none',
            paint: '#253843',
            screen: false,
            bins: false,
            glazing: 'top',
            walls: { right: {} },
            add: [
              { at: [0, 5.66, 9.39, 15.23], wing: 3.41 },
              {
                at: [5.66, 9.34, 9.39, 15.24],
                wing: {
                  roof: 'lean',
                  eaves: 4.33,
                  ridge: 5.34,
                  cover: greyTiles,
                  walls: { right: {}, rear: { upper: [[0.49, 1.33, 2]] } },
                },
              },
            ],
          },
        ],
      ],
    },
    {
      ...bay,
      edge: 1,
      homes: [
        [
          'w169996631',
          'LR',
          {
            road: 'w54202529',
            depth: 8.42,
            eaves: 5.21,
            ridge: 8.4,
            cover: 'plain:#4a4140',
            trim: '#3b3837',
            stackHigh: 1.09,
            stackLong: 1.52,
            pots: 5,
            porch: 'arch',
            door: 1.81,
            ring: 'brick:#83462f',
            doorHead: 'brick:#774433',
            doorStyle: 'panel',
            garden: 'open',
            drive: 'front',
            screen: false,
            each: {
              0: {
                wall: 'painted:#e8e5dc',
                paint: '#253234',
                bay: { at: 0.71, wide: 2.83, base: 'painted:#e0e0db', apron: 'render:#dfdfdc' },
                upperWindows: [[0.24, 1.19, 2]],
                walls: { left: {} },
                add: [
                  {
                    at: [-2.61, 0, 1.03, 13.06],
                    wing: {
                      roof: 'lean',
                      eaves: 4.38,
                      ridge: 5.52,
                      wall: 'brick:#895040',
                      cover: 'concrete:#575151',
                      walls: {
                        left: { upper: [[0.27, 0.63, 1, 4.02, 1.19]] },
                        front: { door: 0.57 },
                        rear: {},
                      },
                    },
                  },
                  {
                    at: [0, 6.7, 8.42, 12.6],
                    wing: { roof: 'lean', eaves: 2.92, ridge: 4.08, wall: 'brick:#925847', cover: greyTiles },
                  },
                ],
              },
              1: { garden: 'wall', bay: { at: 0.7, wide: 2.83, base: red, apron: 'render:#dedbd4' } },
            },
          },
        ],
      ],
    },
    {
      ...bay,
      homes: [
        ['w168721708', 'LR', { each: { 0: { paint: '#38494c' }, 1: { garden: 'hedge', drive: 'side' } } }],
        // 5 and 7. A tiled hip ends the main roof, with a door and
        // a low wall around each of the two brick-paved drives.
        [
          'w168721705',
          'LR',
          {
            ...paving,
            doorStyle: 'panel',
            glazing: 'top',
            each: {
              0: { screen: false, paint: '#653225', pipe: chalk },
              1: { screen: false, paint: '#274233', bay: { apron: 'render:#d4d1b2' } },
            },
          },
        ],
        [
          'w168721687',
          'LR',
          {
            wall: 'painted:#ede9e2',
            roof: 'gable',
            bay: { top: 'gable', gable: 'render:#e9e7e1', base: 'painted:#f1efe9', apron: 'render:#f7f1e9' },
            garden: 'open',
            drive: 'full',
          },
        ],
        [
          'w168721710',
          'LR',
          { edge: 6, depth: 8.14, rear: 2.92, roof: 'gable', garden: 'open', drive: 'side' },
        ],
        [
          'w168721690',
          'LR',
          {
            edge: 0,
            roof: 'hip',
            doorStyle: 'panel',
            glazing: 'top',
            wall: 'brick:#af765b:#835237:0.33',
            bay: {
              shape: 'canted',
              base: 'brick:#b57552',
              apron: 'render:#f0ebe5',
              wide: 2.56,
              out: 0.66,
              lights: 3,
            },
            each: {
              0: {
                ...paving,
                paint: '#25354d',
                screen: false,
                pipe: chalk,
                walls: {
                  left: {
                    upper: [
                      [0.135, 0.66, 1],
                      [0.34, 0.63, 1],
                    ],
                    lower: [],
                  },
                },
              },
              1: { paint: '#314439', garden: 'picket', pickets: '#89705f', paving: 'gravel', drive: 'none' },
            },
          },
        ],
        [
          'w168721706',
          'LR',
          {
            edge: 0,
            roof: 'hip',
            doorStyle: 'fan',
            glazing: 'top',
            wall: 'brick:#985d47:#72432e:0.42',
            bay: {
              shape: 'square',
              top: 'gable',
              gable: 'render:#e8dfcb',
              wide: 2.48,
              out: 0.77,
              lights: 4,
              at: 0.711,
              apron: 'render:#e8ddce',
            },
            each: {
              0: { ...paving, paving: 'gravel', screen: false, paint: '#572926' },
              1: {
                garden: 'open',
                drive: 'none',
                screen: false,
                frame: '#586558',
                trim: '#6d3338',
                paint: '#514139',
              },
            },
          },
        ],
        // 10 has an enlarged right gable, two lights just under the ridge,
        // a box at the back and a second door in a low hipped addition.
        [
          'w168721697',
          'LR',
          {
            edge: 0,
            roof: ['hip', 'gable'],
            ridge: 8.59,
            each: {
              0: { paint: '#42644f', bay: { apron: 'render:#e6e2d1' }, drive: 'full', garden: 'open' },
              1: {
                paint: '#262221',
                frame: '#38302a',
                door: 1.32,
                bay: { at: 0.59, apron: 'render:#e0daca' },
                garden: 'open',
                doorStyle: 'panel',
                drive: 'side',
                screen: false,
                roofLights: [0.29, 0.58],
                loft: ['box', 'lights'],
                add: [
                  {
                    at: [5.8, 8.15, -0.21, 4.71],
                    wing: {
                      eaves: 2.43,
                      ridge: 3.63,
                      roof: 'hip',
                      wall: 'brick:#b7684b',
                      cover: greyTiles,
                      paint: '#262322',
                      walls: { front: { door: 0.4 }, right: {} },
                    },
                  },
                ],
              },
            },
          },
        ],
        [
          'w168721709',
          'LR',
          { edge: 0, each: { 0: { garden: 'hedge', drive: 'none' }, 1: { garden: 'wall', paint: '#663830' } } },
        ],
      ],
    },
    // Staggered pairs. The mixed walls and tree at the far end of the
    // garden are especially visible from the side road.
    // https://www.rightmove.co.uk/house-prices/details/c784cfb2-c5c4-4b9e-9283-cb3a0163aacc
    {
      ...pair,
      edge: 2,
      door: 1.66,
      stack: 'middle',
      ridge: 7.76,
      lower: [[0.72, 2.61, 4]],
      upperWindows: [
        [0.24, 1.26, 2],
        [0.72, 2.47, 3],
      ],
      homes: [
        ['w168721701', 'L', { wall: 'brick:#985c4a', garden: 'fence', drive: 'side' }],
        ['w168721691', 'L', { garden: 'hedge', drive: 'side' }],
        ['w430080167', 'R', { paint: '#4f4033', garden: 'wall', drive: 'side', paving: 'concrete' }],
        ['w168721702', 'L', { paint: chalk, porch: 'hood', garden: 'fence', drive: 'none' }],
        [
          'w430080192',
          'R',
          {
            door: 1.8,
            paint: chalk,
            porch: 'glazed',
            porchBase: 'brick:#b29176',
            garden: 'open',
            drive: 'side',
            paving: 'concrete',
            screen: false,
            outrigger: { one: 3.11, lowRoof: 'flat' },
          },
        ],
      ],
    },
    {
      ...pair,
      edge: 2,
      homes: [
        ['w168721695', 'L', { garden: 'hedge', drive: 'none' }],
        ['w430080229', 'R', { porch: 'hood', garden: 'hedge', drive: 'front' }],
        ['w430080240', 'L', { edge: 0, garden: 'fence', drive: 'side' }],
        ['w168717296', 'R', { edge: 0, porch: 'glazed' }],
        ['w430080389', 'L', { edge: 0, plot: 5, garden: 'hedge', drive: 'none' }],
        ['w168717299', 'R', { edge: 0, plot: 5, garden: 'picket', drive: 'none' }],
      ],
    },
    // A red and a white door, one box bay and a run of grass and
    // hardstanding. The facing terrace repeats the same shared hoods.
    // https://www.rightmove.co.uk/house-prices/details/64a6f6eb-8c76-43a5-80f3-0d9e6dffc822
    {
      ...terrace,
      edge: 2,
      homes: [
        ['w168721686', 'R', { paint: '#365850', garden: 'hedge' }],
        ['w430553311', 'L', { paint: '#424139', drive: 'front', paving: 'gravel' }],
        [
          'w430553326',
          'R',
          {
            lower: [],
            bay: { shape: 'square', top: 'hood', base: red, wide: 2.29, out: 0.42, at: 0.63 },
            paint: '#8e2c24',
            drive: 'full',
          },
        ],
        [
          'w430553340',
          'L',
          { paint: chalk, drive: 'none', doorStyle: 'half', pipes: 'corner', walls: { right: {} } },
        ],
        ['w430553347', 'R', { edge: 0, garden: 'privet', drive: 'front' }],
        ['w430553334', 'L', { edge: 0, garden: 'open', paint: '#6a3928', drive: 'front' }],
        [
          'w430553321',
          'R',
          { edge: 0, garden: 'wall', drive: 'none', outrigger: { one: 3.2, lowRoof: 'flat' } },
        ],
        [
          'w168717313',
          'L',
          {
            edge: 0,
            garden: 'wall',
            drive: 'front',
            paving: 'block',
            outrigger: { one: 3.1, lowRoof: 'flat' },
          },
        ],
      ],
    },
    // The completed buff infill spans about 9.4 m. The older rectangular
    // outline leaves part of its frontage beside the turn to 35 empty.
    // https://www.rightmove.co.uk/house-prices/details/8f7dd76b-3be8-4775-b2f0-9e5ff0699919
    {
      ...pair,
      edge: 2,
      wall: 'gault:#dfcba8:#e2d1b6:0.42',
      homes: [
        [
          'w168721703',
          'C',
          {
            stretch: [0.32, 2.89, 0, 0.06],
            roof: 'hip',
            stack: 'none',
            cover: greyTiles,
            door: 5.11,
            porch: 'none',
            paint: '#8f4333',
            garden: 'open',
            drive: 'full',
            paving: 'gravel',
            lower: [
              [0.252, 1.85, 3],
              [0.677, 0.52, 1, 2.2, 0.96],
              [0.848, 1.73, 3],
            ],
            upperWindows: [
              [0.252, 1.84, 3],
              [0.553, 1.21, 2],
              [0.86, 1.22, 2],
            ],
            add: store(-2.05, -0.92, 0.14),
            screen: false,
          },
        ],
        [
          'w430080333',
          'L',
          { ...corner(8.682, [8.38, 10.56]), porch: 'hood', garden: 'hedge', drive: 'none', stack: 'middle' },
        ],
      ],
    },
    // The corner bends twice. Numbers 1 and 3 share a plane between
    // the two turns. The square recesses close at private doors. The
    // pickets stop short of the mapped footway w718122882.
    // https://www.rightmove.co.uk/house-prices/details/86d03c23-de0d-4c97-8b7e-c629785139b1
    // https://www.rightmove.co.uk/house-prices/details/a45b9f6a-d0dd-4be0-b45b-44edac8dfd1a
    {
      ...pair,
      edge: 3,
      road: 'w3752198',
      wall: 'gault:#ceb990:#ae875d:0.28',
      cover: 'concrete:#77695d',
      trim: '#615345',
      gutter: '#4e413b',
      stackWall: 'gault:#b39c77',
      stack: 'none',
      porch: 'recess',
      porchSize: [2.19, 0.78],
      paint: chalk,
      glazing: 'plain',
      garden: 'picket',
      pickets: '#8c6b4c',
      sill: '#704e42',
      drive: 'none',
      plot: 6.98,
      screen: false,
      homes: [
        [
          'w430080000',
          'R',
          {
            ...corner(8.565, [8.38, 10.56]),
            door: 1.67,
            lower: [
              [0.43, 1.35, 2],
              [0.67, 0.58, 1],
              [0.851, 1.12, 2],
            ],
            upperWindows: [
              [0.104, 1.36, 2],
              [0.414, 0.85, 2],
              [0.79, 1.03, 2],
            ],
          },
        ],
        [
          'w430080279',
          'L',
          {
            ...corner(8.565, [8.38, 10.56]),
            door: 1.56,
            lower: [
              [0.363, 0.59, 1],
              [0.528, 1.3, 2],
              [0.777, 1.12, 2],
            ],
            upperWindows: [
              [0.092, 0.53, 1],
              [0.192, 0.66, 1],
              [0.493, 1.22, 2],
              [0.793, 1, 2],
            ],
          },
        ],
        [
          'w168706436',
          'L',
          {
            ...corner(8.507, [8.38, 10.56]),
            door: 3.24,
            lower: [
              [0.177, 0.71, 1],
              [0.73, 1.91, 2],
            ],
            upperWindows: [
              [0.384, 0.99, 2],
              [0.73, 1.91, 2],
            ],
            porch: 'gable',
            porchFoot: 'posts',
            porchFace: 'board:#745b45',
            porchPaint: '#8b6b4d',
            porchSize: [1.94, 0.71],
            hood: greyTiles,
            wall: 'gault:#ceac72:#b78756:0.25',
            garden: 'open',
            divider: 'picket',
            stack: 'right',
            stackIn: 2.94,
            stackHigh: 0.78,
            plot: 8.12,
            bins: false,
            paving: 'flags',
            doorStyle: 'fan',
          },
        ],
      ],
    },
    // The later marketing view of No. 38 shows a paved drive and a
    // gabled door hood where the image of No. 36 shows a flat slab.
    // https://www.onthemarket.com/details/16563772/
    // https://www.rightmove.co.uk/house-prices/details/b1a9ca29-5f2f-48a3-a009-3bfcbcfbc14b
    {
      ...projecting,
      edge: 0,
      homes: [
        [
          'w168717324',
          'L',
          {
            ...paving,
            screen: false,
            glazing: 'plain',
            walls: {
              left: {
                lower: [[0.29, 0.54, 1]],
                upper: [
                  [0.22, 0.61, 1],
                  [0.45, 0.63, 1],
                  [0.69, 0.77, 1],
                ],
              },
            },
            add: [
              {
                at: [-1.08, 0, 3.42, 7.62],
                wing: {
                  eaves: 2.42,
                  ridge: 3.12,
                  roof: 'lean',
                  walls: { front: { door: 0.52 }, left: { lower: [[0.55, 1.01, 2]] } },
                },
              },
            ],
          },
        ],
      ],
    },
    {
      ...inset,
      edge: 0,
      homes: [
        [
          'w430080340',
          'L',
          {
            paint: chalk,
            porchFoot: 'posts',
            porchBase: 'board:#e6e4dd',
            divider: 'fence',
            add: store(7.85, 10.18, 0.14),
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
