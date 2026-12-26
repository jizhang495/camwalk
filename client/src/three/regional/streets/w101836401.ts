import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Greville Road, built from 1935 to 1937 by Crown & Cox. Here are 1 to 43, 2 to
// 32 and the bungalow 2A. The houses further west are not described yet.
//
// Drawings: the elevations of 1935 in the building report of the Mill Road
// History Society, April 2024, figures 8, 9 and 11, give doors, windows, bays
// and the two fronts, a low splayed bay or one tiled roof over bay and door.
// https://capturingcambridge.org/wp-content/uploads/2024/04/Greville_Road_building_report_2024.pdf
// Its photographs of 2024 show 3 and 5, half of 7, and the bungalow. The first
// one looks east from the west side of the turning circle. Fitted to the map it
// shows 41 and 43 in brick with the tiled roof, and 39 with a new gable.
// Colours and gardens also from https://www.geograph.org.uk/photo/6938570
// (20 August 2021), /6437537 (9 April 2020) and /6317059 (8 November 2019).
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019:
// eaves, ridges, hipped or rebuilt ends, box dormers and the rooms behind. No 3
// stood under a scaffold then, so its roof follows No 5.
// Estimated: which of the two fronts the other pairs have (the survey favours
// the tiled roof at 7, 22 to 28, 25 and 41, and the bay at 17), door colours,
// what the front gardens are paved and closed with, and the walls of the
// bungalow behind its front. The back gardens are in ../places/plans/grevilleGardens.ts.
const brick = 'brick:#87634d'
const tiles = 'plain:#6b5a4c'
const mossy = 'plain:#5e5145'
const buff = 'dash:#b39a6c'
const white = 'render:#e9e6dc'
const pair = {
  eaves: 5.3,
  ridge: 8.1,
  roof: 'hip',
  wall: brick,
  sides: 'gault:#b39c70',
  quoins: brick,
  cover: tiles,
  crest: '#7c5a48',
  hood: tiles,
  sill: '#e6e2d8',
  gutter: '#e4e2da',
  // The broad chimneys on the party walls are drawn by ../grevilleRoofs.ts.
  stack: 'none',
  pots: 6,
  tall: [1.45, 1.2],
  upperWindows: [
    [0.19, 0.95, 2],
    [0.66, 1.9, 3],
  ],
  doorStyle: 'half',
  screen: true,
} satisfies HomeChange
/** Low splayed bay under its own tiled roof. */
const bayed = {
  ...pair,
  bay: { shape: 'canted', storeys: 1, wide: 2.5, out: 0.6, top: 'hip', lights: 4, base: brick, at: 0.66 },
  porch: 'recess',
  lintel: 'brick:#795644',
  doorLintel: true,
} satisfies HomeChange
/** One tiled roof across both houses, over the doors and two shallow bays. */
const verandah = {
  ...pair,
  split: 2.75,
  bay: { shape: 'canted', storeys: 1, wide: 2.5, out: 0.45, top: 'flat', lights: 4, base: brick, at: 0.7 },
  porch: 'lean',
} satisfies HomeChange

export default {
  tarmac: true,
  footway: 3.15,
  // Grass between the crossings of the drives. The trees stand in places/plans/grevilleRoad.ts.
  verges: [
    [1, -1, 0.3, 4.6],
    [1, 1, 6.4, 12.4],
    [1, -1, 14.2, 16.6],
    [1, -1, 31.4, 37.8],
    [1, 1, 33.6, 40],
    [1, 1, 50.2, 56.6],
    [1, -1, 76.8, 82.5],
    [1, 1, 81.2, 87.6],
    [1, -1, 104.2, 110.6],
    [1, -1, 118.2, 124.6],
    [1, 1, 127.6, 139.2],
    [1, -1, 132.8, 138.4],
    [1, 1, 143, 146],
    [2, 1, 0.3, 7.8],
    [2, 1, 11, 17.6],
    [2, 1, 20.8, 24.7],
    [2, 1, 28.1, 40.1],
    [2, 1, 43.5, 70.7],
    [2, 1, 74.1, 108.5],
    [2, 1, 111.9, 116.5],
    [2, 1, 119.9, 130.7],
    [2, 1, 134.1, 144.2],
    [2, 1, 147.1, 150.9],
    [2, -1, 0.3, 6.9],
    [2, -1, 10.3, 20.3],
    [2, -1, 23.7, 25.5],
    [2, -1, 31.1, 41.5],
    [2, -1, 44.7, 49.7],
    [2, -1, 53.1, 72.1],
    [2, -1, 75.5, 94.2],
    [2, -1, 101.7, 121.1],
    [2, -1, 129.1, 134.1],
    [2, -1, 137.5, 141.7],
    [2, -1, 145.1, 150.9],
    [3, 1, 0.3, 7.9],
    [3, 1, 9.1, 50.7],
    [3, -1, 0.3, 3.8],
    [3, -1, 7.1, 50.7],
  ],
  posts: [
    [1, 1, 134.6, 'pole'],
    [2, -1, 38.4, 'pole'],
    [2, 1, 58.4, 'pole'],
    [2, -1, 107.2, 'pole'],
    [2, 1, 139.6, 'pole'],
  ],
  // Cars stood on the north side in the height survey.
  parking: [
    [2, 32.4, -1.9, 3],
    [2, 64.6, -1.9, 1],
    [2, 88, -1.9, 5],
    [2, 116.6, -1.9, 2],
  ],
  homes: [
    // North side, from the west. Doors stand at the outer ends of every pair.
    {
      type: 'paleSemi',
      ...bayed,
      edge: 3,
      depth: 8.3,
      homes: [
        [
          'w430040813',
          'L',
          {
            roof: 'gable',
            loft: ['box'],
            garden: 'open',
            drive: 'front',
            paving: 'tarmac',
            add: [{ at: [0.5, 5.5, 8.15, 10.4], wing: 3.1 }],
          },
        ],
        ['w133968099', 'R', { garden: 'open', drive: 'full', paving: 'concrete', paint: '#2d3f5c' }],
      ],
    },
    {
      type: 'paleSemi',
      ...verandah,
      cover: mossy,
      edge: 3,
      depth: 7.6,
      pots: 8,
      homes: [
        [
          'w430040793',
          'L',
          {
            garden: 'fence',
            drive: 'none',
            paint: '#ecebe4',
            walls: { rear: { lower: [], upper: [[0.25, 0.8, 2]] } },
            add: [
              { at: [0.5, 3, 7.45, 9.8], wing: 5 },
              { at: [3, 5.9, 7.45, 9.5], wing: 2.9 },
            ],
          },
        ],
        [
          'w133968109',
          'R',
          { roof: 'gable', garden: 'hedge', drive: 'none', add: [{ at: [0, 5.7, 7.45, 10.5], wing: 2.9 }] },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...verandah,
      upper: buff,
      edge: 3,
      depth: 7.95,
      homes: [
        [
          'w430040764',
          'L',
          {
            garden: 'open',
            drive: 'full',
            paving: 'flags',
            add: [{ at: [0.5, 5, 7.8, 11.6], wing: [2.4, 3.6, 'gable'] }],
          },
        ],
        [
          'w133968101',
          'R',
          {
            garden: 'hedge',
            drive: 'none',
            paint: '#5b2f2c',
            add: [{ at: [0.9, 5.2, 7.8, 11.6], wing: [2.4, 3.4, 'gable'] }],
          },
        ],
      ],
    },
    // Terrace of four. The end houses stand half a metre forward and have flat fronts.
    {
      type: 'paleSemi',
      ...bayed,
      wall: 'brick:#96725a',
      edge: 3,
      depth: 8,
      ridge: 8,
      homes: [
        [
          'w430040729',
          'L',
          {
            roof: 'gable',
            bay: false,
            lower: [[0.62, 1.9, 3]],
            garden: 'hedge',
            drive: 'none',
            add: [{ at: [0.5, 5, 7.85, 11.6], wing: 3.2 }],
          },
        ],
        [
          'w430040707',
          'R',
          {
            passage: [0.1, 0.9, 'arch'],
            door: 1.9,
            garden: 'open',
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w430040675',
          'L',
          {
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
            paint: '#2f4a3b',
            add: [{ at: [0.6, 5.9, 7.85, 11.6], wing: [3.1, 3.9, 'lean'] }],
          },
        ],
        [
          'w133968090',
          'R',
          {
            bay: false,
            lower: [[0.62, 1.9, 3]],
            garden: 'hedge',
            drive: 'none',
            add: [{ at: [0, 5.3, 7.85, 11], wing: 2.75 }],
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...bayed,
      cover: mossy,
      edge: 3,
      depth: 7.6,
      homes: [
        [
          'w430040632',
          'L',
          {
            garden: 'hedge',
            drive: 'none',
            paint: '#ecebe4',
            add: [
              { at: [0.3, 4.6, 7.45, 8.9], wing: 5.1 },
              { at: [0.3, 4.6, 8.9, 12], wing: 3.4 },
            ],
          },
        ],
        ['w133968108', 'R', { garden: 'hedge', drive: 'front', paving: 'gravel' }],
      ],
    },
    {
      type: 'paleSemi',
      ...verandah,
      upper: white,
      edge: 3,
      depth: 7.75,
      roof: 'gable',
      loft: ['box'],
      homes: [
        [
          'w430041001',
          'L',
          {
            garden: 'open',
            drive: 'front',
            paving: 'concrete',
            add: [{ at: [1, 5.9, 7.6, 10.4], wing: [1.9, 3, 'lean'] }],
          },
        ],
        [
          'w133968097',
          'R',
          {
            garden: 'open',
            drive: 'full',
            paving: 'block',
            paint: '#33383c',
            walls: { rear: { lower: [], upper: [[0.75, 0.8, 2]] } },
            add: [
              { at: [3, 5.9, 7.6, 11.2], wing: [5, 6, 'gable'] },
              { at: [0, 3, 7.6, 10.8], wing: 2.9 },
            ],
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...bayed,
      edge: 3,
      depth: 8.45,
      homes: [
        ['w430040854', 'L', { garden: 'open', drive: 'full', paving: 'gravel' }],
        [
          'w133968098',
          'R',
          {
            garden: 'fence',
            drive: 'none',
            paint: '#7a2f2b',
            add: [
              { at: [2.9, 6, 8.3, 11.3], wing: [4.9, 6.4, 'gable'] },
              { at: [0.5, 2.9, 8.3, 11], wing: [2.2, 3.6, 'lean'] },
            ],
          },
        ],
      ],
    },
    // Bungalow of 2008 with folded metal roofs, as in the photograph of 2024.
    {
      type: 'lowBungalow',
      edge: [5, 1],
      eaves: 2.45,
      ridge: 3,
      depth: 6.8,
      setBack: 0.6,
      mono: 'front',
      wall: 'render:#e3d5ae',
      cover: 'zinc:#8b8e8b',
      trim: '#7b7e80',
      gutter: '#7b7e80',
      frame: '#4a4f54',
      glazing: 'plain',
      doorStyle: 'none',
      door: 13.1,
      porch: 'none',
      bay: false,
      stack: 'none',
      lower: [],
      front: { eaves: 2.85, walls: { front: { lower: [[0.47, 3.3, 4, 2.4, 1.8]] }, left: { lower: [] } } },
      add: [
        {
          at: [0, 4.3, -0.9, 0],
          wing: { eaves: 3.4, walls: { front: { lower: [[0.5, 2.9, 5, 3.05, 2.85]] } } },
        },
        {
          at: [8.7, 11.9, -0.9, 0],
          wing: { eaves: 2, ridge: 2.75, roof: 'lean', walls: { front: { lower: [[0.35, 0.7, 1, 1.95, 1]] } } },
        },
        { at: [11.9, 14.3, -0.9, 0], wing: { eaves: 3.4, paint: '#4a4f54', walls: { front: { door: 0.5 } } } },
      ],
      garden: 'rail',
      gardenWall: 'gault:#c29a58',
      piers: 'cap',
      drive: 'side',
      paving: 'block',
      homes: [['w133968095', 'L']],
    },
    // South side, from the east.
    {
      type: 'detached',
      ...pair,
      quoins: false,
      sides: brick,
      ridge: 7.9,
      eaves: 5.4,
      edge: 1,
      depth: 8.7,
      ridges: 'across',
      bay: false,
      lower: [[0.66, 1.9, 3]],
      porch: 'hood',
      stack: 'none',
      garden: 'hedge',
      drive: 'side',
      // The way bends here, so the hedge stands a little further back.
      footway: 6.4,
      homes: [['w133973384', 'R']],
    },
    {
      type: 'gabletSemi',
      ...pair,
      split: undefined,
      upper: brick,
      edge: 1,
      depth: 7.3,
      roof: 'gable',
      sides: brick,
      quoins: false,
      bay: { apron: white, gable: white, base: brick },
      porch: 'arch',
      upperWindows: [[0.17, 0.95, 2]],
      pots: 8,
      roofLights: [0.2, 0.5, 0.8],
      loft: ['lights'],
      homes: [
        [
          'w133973361',
          'L',
          { garden: 'wall', gardenWall: brick, drive: 'none', add: [{ at: [0, 6.4, 7.15, 8.9], wing: 5.6 }] },
        ],
        [
          'w430040910',
          'R',
          { garden: 'open', drive: 'full', paving: 'gravel', add: [{ at: [0.5, 5.5, 7.15, 10.3], wing: 2.8 }] },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...verandah,
      upper: buff,
      edge: 1,
      depth: 7.95,
      homes: [
        [
          'w133973369',
          'L',
          {
            paint: '#3d6b94',
            roofLights: [0.5],
            loft: ['light'],
            garden: 'hedge',
            drive: 'none',
            add: [{ at: [0.8, 5.5, 7.8, 10.95], wing: [1.9, 3.2, 'lean'] }],
          },
        ],
        [
          'w430041008',
          'R',
          { garden: 'open', drive: 'full', paving: 'tarmac', add: [{ at: [0.4, 5.5, 7.8, 11.3], wing: 2.4 }] },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...bayed,
      edge: 1,
      depth: 7.9,
      homes: [
        [
          'w133973393',
          'L',
          { garden: 'open', drive: 'full', paving: 'block', add: [{ at: [0, 2.6, 7.75, 9.5], wing: 2.5 }] },
        ],
        [
          'w430040660',
          'R',
          {
            roof: 'gable',
            loft: ['box'],
            garden: 'hedge',
            drive: 'none',
            paint: '#2f4a3b',
            add: [{ at: [0.3, 5.2, 7.75, 10.9], wing: 3.3 }],
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...bayed,
      cover: mossy,
      edge: 1,
      depth: 8.3,
      homes: [
        [
          'w133973403',
          'L',
          {
            garden: 'open',
            drive: 'front',
            paving: 'concrete',
            add: [{ at: [2, 5.9, 8.15, 10.3], wing: 2.6 }],
          },
        ],
        [
          'w430040713',
          'R',
          {
            garden: 'wall',
            gardenWall: brick,
            drive: 'none',
            add: [{ at: [0.4, 5.6, 8.15, 11.1], wing: 3.1 }],
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...verandah,
      upper: 'render:#e0d6b8',
      edge: 1,
      depth: 7.8,
      homes: [
        ['w133973378', 'L', { garden: 'hedge', drive: 'none', add: [{ at: [1, 5.9, 7.65, 11.3], wing: 2.9 }] }],
        [
          'w430040757',
          'R',
          {
            garden: 'open',
            drive: 'full',
            paving: 'gravel',
            paint: '#ecebe4',
            add: [{ at: [0.4, 5.6, 7.65, 10.2], wing: 2.8 }],
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...verandah,
      upper: white,
      cover: mossy,
      edge: 1,
      depth: 7.9,
      homes: [
        [
          'w133973382',
          'L',
          {
            garden: 'hedge',
            drive: 'none',
            paint: '#5b2f2c',
            add: [{ at: [0.5, 3.5, 7.75, 10.3], wing: 2.8 }],
          },
        ],
        [
          'w430040785',
          'R',
          {
            roof: 'gable',
            loft: ['box'],
            garden: 'hedge',
            drive: 'front',
            paving: 'flags',
            add: [{ at: [0.4, 5.4, 7.75, 10.3], wing: 2.9 }],
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...bayed,
      edge: 1,
      depth: 8.4,
      homes: [
        ['w133973387', 'L', { garden: 'fence', drive: 'none', add: [{ at: [2, 5.9, 8.25, 9.8], wing: 2.6 }] }],
        [
          'w430040808',
          'R',
          {
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
            paint: '#2d3f5c',
            add: [
              { at: [2.5, 5.5, 8.25, 10.7], wing: 4.8 },
              { at: [0, 2.5, 8.25, 10.8], wing: 2.4 },
            ],
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...verandah,
      edge: 1,
      depth: 8.1,
      homes: [
        [
          'w133973376',
          'L',
          {
            garden: 'open',
            drive: 'front',
            paving: 'concrete',
            add: [
              { at: [0, 2.6, 7.95, 10.3], wing: 5.1 },
              { at: [0, 2.6, 10.3, 15], wing: 3.3 },
            ],
          },
        ],
        [
          'w430040825',
          'R',
          {
            roof: 'gable',
            walls: {},
            garden: 'open',
            drive: 'full',
            paving: 'block',
            add: [{ at: [0.4, 5.6, 7.95, 10.1], wing: 2.8 }],
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...bayed,
      edge: 1,
      depth: 7.7,
      homes: [
        [
          'w133973380',
          'L',
          { garden: 'open', drive: 'front', paving: 'gravel', add: [{ at: [0.5, 5.5, 7.55, 11.7], wing: 3 }] },
        ],
        [
          'w430040845',
          'R',
          {
            roof: 'gable',
            loft: ['box'],
            garden: 'fence',
            drive: 'front',
            paving: 'tarmac',
            paint: '#7a2f2b',
            add: [{ at: [0.4, 5.6, 7.55, 10.7], wing: 3.3 }],
          },
        ],
      ],
    },
    {
      type: 'paleSemi',
      ...verandah,
      edge: 1,
      depth: 7.6,
      roof: 'gable',
      loft: ['box'],
      pipe: '#2b2d2f',
      homes: [
        [
          'w133973389',
          'L',
          {
            rear: [5.8, 6.9, 'gable'],
            garden: 'hedge',
            drive: 'none',
            add: [{ at: [0.5, 5.5, 10.8, 14.4], wing: 2.7 }],
          },
        ],
        [
          'w430040873',
          'R',
          { garden: 'open', drive: 'full', paving: 'block', add: [{ at: [0.4, 5.1, 7.45, 10], wing: 2.3 }] },
        ],
      ],
    },
  ],
} satisfies StreetStudy
