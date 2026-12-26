import type { StreetStudy } from '../streetStudies'

// Ferry Path, 2 to 27 on the west side, and the sheds of the lane behind the
// gardens. Left is south, so the higher number is on the left.
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019:
// eaves, ridges, rooms behind the houses and all roofs along the lane. The
// survey lies about 2.6 m east of the outlines here.
// Seen in photographs: the fronts of 2 to 4, 8 to 12, 14, 15, 17, 19 to 21 and
// 23 to 27, the garden boundaries and the passage beside 14.
//   https://www.geograph.org.uk/photo/8438870 (19 October 2026), 3 to 8
//   https://www.geograph.org.uk/photo/4020882 (10 June 2014), 7 to 10
//   https://www.geograph.org.uk/photo/4020886 (10 June 2014), 17 and 18
//   https://www.geograph.org.uk/photo/7396135 (3 February 2023), 23 to 26
//   Cambridge City Council, De Freville conservation area appraisal, 15 to 17
//   and the lane, and sale photographs of single houses without a date.
// Estimated: the door sides of 6, 7, 10 and 16, colours of brick and paint, the
// doors along the lane except those of w166374916, and which rooms at the back
// share a roof. No photograph shows 5, 6, 13 or 22 in full.
const sooty = 'gault:#8f7f62',
  brown = 'gault:#a08f6c',
  clean = 'gault:#b5a17a'
const white = 'render:#ece9e1'
/** From the axis of the path to the garden walls. */
const path = 2.4
const lane = 'w54511889'
const red = 'brick:#8a6a58',
  tiles = 'concrete:#6b5a50'
// The front gardens of the houses with steps up to the door are in
// places/ferryPath.ts, where their paths end at the foot of the steps.
/** Garage with a room under its own gable, lit by one tall window. */
const loft = {
  ridges: 'each',
  cover: 'slate:#66686c',
  gableWindows: [[0.42, 0.75, 1]],
  glazing: 'plain',
} as { ridges: 'each'; cover: 'slate:#66686c'; gableWindows: [number, number, number][]; glazing: 'plain' }

export default {
  homes: [
    // A square stone bay each, behind one gault wall. They stand by the road.
    {
      type: 'stoneBayRow',
      edge: 0,
      eaves: 5,
      ridge: 6.9,
      depth: 8,
      wall: sooty,
      porch: 'none',
      doorLintel: true,
      footway: 8.2,
      gardenWall: 'gault:#b39d6d',
      divider: 'wall',
      stackRows: 1,
      pots: 3,
      rear: false,
      bay: { shape: 'square', wide: 2.7, out: 0.55, lights: 2, pier: 0.2 },
      homes: [
        [
          'w879828885',
          'L',
          {
            paint: '#6b2f2a',
            panes: [2, 2],
            bay: { paint: '#e3d9c2' },
            upperWindows: [
              [0.15, 0.7, 1],
              [0.6, 0.95, 1],
            ],
            outrigger: [
              { side: 'left', one: 2.4 },
              { side: 'right', two: 2.4 },
            ],
          },
        ],
        [
          'w879828886',
          'R',
          {
            paint: '#24382f',
            panes: [1, 1],
            bay: { paint: '#c4ae86', at: 0.62 },
            upperWindows: [
              [0.14, 1, 1],
              [0.6, 0.85, 1],
            ],
            pipe: '#8d9496',
            outrigger: { side: 'left', two: 2.4, wide: 3.2 },
          },
        ],
      ],
    },
    // Low and narrow, mostly painted, behind tall hedges.
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5.1,
      ridge: 6.5,
      depth: 7.5,
      wall: sooty,
      footway: path,
      garden: 'hedge',
      panes: [2, 1],
      stackRows: 1,
      pots: 3,
      rear: false,
      homes: [
        [
          'w879828881',
          'R',
          { coat: 'painted:#eceae4', panes: [3, 2], paint: '#3a4148', outrigger: { side: 'both', one: 1.3 } },
        ],
        ['w879828882', 'R', { edge: 2, paint: '#2c4038', outrigger: { side: 'right', one: 2.4, wide: 1.8 } }],
        [
          'w879828883',
          'L',
          {
            edge: 2,
            coat: 'painted:#e8e1ce',
            paint: '#5a6a5c',
            lower: [[0.65, 1.1, 1]],
            upperWindows: [[0.62, 1, 1]],
            outrigger: { side: 'right', one: 5.5, wide: 2.9 },
          },
        ],
        [
          'w879828884',
          'L',
          {
            // The path bends here. Its tall hedge is in places/ferryPath.ts.
            garden: 'open',
            coat: 'painted:#e8e1ce',
            paint: '#1f2224',
            doorStyle: 'half',
            panes: [1, 1],
            lower: [[0.66, 1.1, 1]],
            upperWindows: [
              [0.24, 0.8, 1],
              [0.72, 0.75, 1],
            ],
            outrigger: [
              { side: 'left', one: 5.4, wide: 2.3 },
              { side: 'right', one: 2.4, wide: 1.7 },
            ],
          },
        ],
      ],
    },
    // Round door heads.
    {
      type: 'roundDoorRow',
      edge: 0,
      eaves: 5.3,
      ridge: 6.75,
      depth: 7.5,
      wall: 'gault:#a38e67',
      lintel: 'gault:#a8946d',
      footway: path,
      garden: 'hedge',
      stackRows: 1,
      pots: 3,
      rear: false,
      homes: [
        [
          'w879828879',
          'R',
          { edge: 2, paint: '#7c2329', garden: 'privet', outrigger: { side: 'right', one: 2.4 } },
        ],
        ['w879828880', 'R', { paint: '#22304a', outrigger: { side: 'both', one: 2.6 } }],
      ],
    },
    {
      type: 'roundDoorRow',
      eaves: 5.6,
      ridge: 7.75,
      depth: 8,
      wall: 'gault:#a8966f',
      lintel: 'gault:#b19e78',
      footway: path,
      stackRows: 1,
      pots: 3,
      rear: false,
      homes: [
        [
          'w879828865',
          'R',
          {
            garden: 'none',
            edge: 0,
            paint: '#c5566a',
            raise: 0.36,
            rails: false,
            lower: [[0.56, 1.15, 1]],
            upperWindows: [
              [0.2, 0.8, 1],
              [0.56, 1.05, 1],
            ],
            outrigger: { side: 'both', one: 2.6, low: 2.5 },
          },
        ],
        [
          'w879828864',
          'R',
          {
            edge: 1,
            paint: '#ebeae5',
            lintel: 'gault:#c3b493',
            garden: 'privet',
            gardenWall: 'gault:#ab9c7c',
            divider: 'hedge',
            outrigger: { side: 'both', one: 2.2 },
          },
        ],
        [
          'w879828863',
          'R',
          {
            edge: 0,
            wall: 'gault:#ac977c',
            paint: '#36424a',
            divider: 'hedge',
            lower: [[0.7, 1.25, 1]],
            upperWindows: [[0.7, 1.2, 1]],
            outrigger: false,
          },
        ],
      ],
    },
    // Flat heads. The open passage at the left of 14 leads to the gardens, with
    // a bedroom of the house next door above it.
    {
      type: 'plainRow',
      eaves: 5.45,
      ridge: 7.6,
      depth: 8,
      wall: 'gault:#a08f70',
      lintel: 'gault:#a8977a',
      panes: [3, 2],
      heads: [2.4, 4.9],
      footway: path,
      garden: 'rail',
      divider: 'rail',
      stackRows: 1,
      pots: 2,
      rear: false,
      homes: [
        [
          'w879828867',
          'L',
          {
            edge: 1,
            door: 2.55,
            paint: '#1f6a55',
            passage: [0.115, 1],
            lower: [[0.62, 1.05, 1]],
            upperWindows: [
              [0.115, 0.95, 1],
              [0.62, 0.95, 1],
            ],
            outrigger: { side: 'right', one: 6, wide: 5.4, low: 2.2 },
          },
        ],
        [
          'w879828866',
          'R',
          {
            edge: 0,
            paint: '#ecebe6',
            doorStyle: 'plank',
            lower: [[0.58, 1.1, 1]],
            upperWindows: [[0.58, 1.05, 1]],
            loft: ['light'],
            outrigger: { side: 'both', one: 5.4 },
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 0,
      ridge: 7.8,
      depth: 8,
      wall: 'gault:#9b8b6d',
      lintel: white,
      panes: [3, 2],
      heads: [2.4, 5],
      footway: path,
      garden: 'rail',
      divider: 'rail',
      stackRows: 1,
      pots: 3,
      rear: false,
      outrigger: false,
      homes: [
        ['w879828869', 'R', { eaves: 5.9, paint: '#2f8584', doorStyle: 'half' }],
        [
          'w879828868',
          'R',
          {
            eaves: 5.65,
            paint: '#eeede8',
            doorStyle: 'tall',
            porch: 'hood',
            hood: '#e6e4dc',
            gutter: '#e9e8e2',
            lower: [[0.68, 1, 1]],
            upperWindows: [[0.68, 1, 1]],
          },
        ],
      ],
    },
    // A white bay through both floors, beside the first of the raised houses.
    {
      type: 'tallBayRow',
      edge: 0,
      eaves: 6.25,
      ridge: 7.9,
      depth: 7.8,
      wall: 'gault:#a39172',
      lintel: white,
      footway: path,
      heads: [2.75, 5.45],
      stackRows: 1,
      pots: 4,
      outrigger: false,
      homes: [
        [
          'w879828871',
          'R',
          {
            garden: 'none',
            bay: false,
            paint: '#9b2b2b',
            panes: [3, 2],
            raise: 0.6,
            cellar: [[0.62, 1]],
            lintel: 'gault:#ad9b7c',
            lower: [[0.66, 1.15, 1]],
            upperWindows: [[0.66, 1.1, 1]],
          },
        ],
        [
          'w879828870',
          'L',
          {
            paint: '#3d7f83',
            panes: [1, 1],
            bay: { paint: '#eeece6', wide: 2.3 },
            gardenWall: 'gault:#ab9c7c',
            divider: 'hedge',
          },
        ],
      ],
    },
    // Half a storey up over cellars with a window or a door in a sunk area.
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5.9,
      ridge: 7.8,
      depth: 7.8,
      wall: clean,
      lintel: 'gault:#b7a37e',
      panes: [3, 2],
      heads: [2.8, 5.3],
      footway: path,
      raise: 0.55,
      garden: 'none',
      stackRows: 1,
      pots: 4,
      rear: false,
      outrigger: false,
      homes: [
        [
          'w879828861',
          'R',
          {
            // Its front turns by 5 degrees, so the ridge cannot run on level.
            ridge: 7.85,
            paint: '#6d1f2a',
            doorStyle: 'tall',
            panes: [2, 1],
            lower: [[0.7, 0.95, 1]],
            upperWindows: [
              [0.17, 0.75, 1],
              [0.7, 0.95, 1],
            ],
            cellar: [[0.68, 0.8]],
          },
        ],
        [
          'w879828862',
          'L',
          {
            paint: '#7fb0a8',
            doorStyle: 'tall',
            lower: [[0.68, 1.05, 1]],
            upperWindows: [[0.68, 1.05, 1]],
            cellar: [[0.68, 1.2]],
          },
        ],
        [
          'w879828872',
          'L',
          {
            paint: '#2a6fae',
            lower: [[0.72, 0.85, 1]],
            upperWindows: [
              [0.24, 0.8, 1],
              [0.74, 0.8, 1],
            ],
            cellar: [[0.7, 0.95]],
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      depth: 7.8,
      wall: 'gault:#a99678',
      lintel: 'gault:#b09d80',
      panes: [3, 2],
      heads: [2.85, 5.5],
      footway: path,
      raise: 0.6,
      garden: 'none',
      stackRows: 1,
      pots: 5,
      rear: false,
      homes: [
        [
          'w879828874',
          'R',
          {
            edge: 0,
            eaves: 6.2,
            ridge: 7.7,
            paint: '#2456a0',
            doorStyle: 'half',
            frame: '#e9eaea',
            lower: [[0.68, 1.05, 1]],
            upperWindows: [
              [0.2, 0.9, 1],
              [0.68, 0.95, 1],
            ],
            cellar: [[0.68, 1.1]],
            outrigger: { side: 'both', one: 3.6, low: 2.5 },
          },
        ],
        [
          'w879828873',
          'R',
          {
            edge: 2,
            eaves: 6.1,
            ridge: 8.2,
            paint: '#e9e8e3',
            doorStyle: 'half',
            lintel: white,
            lower: [[0.7, 1.05, 1]],
            upperWindows: [
              [0.2, 0.85, 1],
              [0.7, 0.95, 1],
            ],
            outrigger: false,
          },
        ],
      ],
    },
    // Lower again towards the river, with a wisteria and one glazed bay.
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5.3,
      ridge: 7.05,
      depth: 7.8,
      wall: brown,
      lintel: white,
      panes: [3, 2],
      heads: [2.35, 4.8],
      footway: path,
      garden: 'rail',
      divider: 'hedge',
      stackRows: 1,
      pots: 4,
      rear: false,
      homes: [
        [
          'w879828878',
          'L',
          {
            wall: clean,
            lintel: 'gault:#b7a37e',
            paint: '#4d5133',
            panes: [1, 1],
            garden: 'wall',
            gardenWall: 'gault:#978a70',
            piers: 'cap',
            paving: 'block',
            lower: [[0.66, 0.95, 1]],
            upperWindows: [
              [0.22, 1.1, 1],
              [0.68, 0.95, 1],
            ],
            outrigger: { side: 'both', one: 1.7 },
          },
        ],
        [
          'w879828877',
          'L',
          {
            paint: '#2b4c9b',
            doorStyle: 'half',
            garden: 'wall',
            gardenWall: 'gault:#978a70',
            piers: 'cap',
            bay: {
              shape: 'canted',
              storeys: 1,
              wide: 2.6,
              out: 0.6,
              top: 'flat',
              lights: 3,
              pier: 0.08,
              paint: '#eeece6',
            },
            lower: [],
            upperWindows: [
              [0.24, 0.85, 1],
              [0.72, 0.85, 1],
            ],
            outrigger: { side: 'both', one: 5 },
          },
        ],
        [
          'w879828876',
          'L',
          {
            paint: '#8fb3d6',
            doorStyle: 'tall',
            lower: [[0.74, 0.9, 1]],
            upperWindows: [
              [0.24, 0.85, 1],
              [0.74, 0.8, 1],
            ],
            outrigger: { side: 'both', one: 5 },
          },
        ],
        [
          'w879828875',
          'R',
          {
            paint: '#3f9197',
            doorStyle: 'half',
            lintel: 'gault:#a89778',
            lower: [[0.7, 1, 1]],
            upperWindows: [
              [0.22, 0.85, 1],
              [0.7, 0.9, 1],
            ],
            outrigger: { side: 'both', one: 4 },
          },
        ],
      ],
    },

    // Back lane, west side. Their doors face east, so left is south. Lengths and
    // heights of the parts are measured: flat felt roofs with a few steep ones.
    {
      type: 'garage',
      road: lane,
      edge: 1,
      wall: sooty,
      paint: '#e2e2dc',
      homes: [
        ['w166374934', 'CC', { eaves: 2.4, ridge: 2.4, each: { 1: { paint: '#54705e' } } }],
        ['w166374930', 'CC', { eaves: 2.05, ridge: 2.05, wall: red, doorStyle: 'plank', paint: '#5f4a38' }],
        [
          'w166374917',
          'CCCCC',
          {
            edge: 5,
            eaves: 2.4,
            ridge: 2.4,
            depth: 5,
            at: [4.9, 10.6, 14.1, 17.6],
            each: {
              0: { eaves: 2.6, ridge: 2.6, paint: '#8c9294' },
              // A store above the car, with its gable to the lane.
              1: { ...loft, eaves: 4.2, ridge: 6, paint: '#3d5b78' },
              3: { paint: '#6a4634' },
              4: { paint: '#54705e' },
            },
          },
        ],
        [
          'w166374924',
          'CC',
          {
            depth: 5.1,
            at: [5.3],
            each: {
              0: { eaves: 2.5, ridge: 4.6, cover: 'slate:#66686c', paint: '#4b4f52' },
              1: { eaves: 2.6, ridge: 2.6 },
            },
          },
        ],
        // The gable of this one is in the photograph of the lane.
        ['w166374916', 'C', { ...loft, eaves: 3.1, ridge: 5.2, wall: 'gault:#b09a72' }],
        [
          'w166374883',
          'CC',
          {
            eaves: 2.6,
            ridge: 2.8,
            doorStyle: 'plank',
            paint: '#37503f',
            each: { 1: { paint: '#e2e2dc', doorStyle: 'garage' } },
          },
        ],
        // The map lacks the part beyond its right end, which the survey shows.
        [
          'w166374908',
          'CCC',
          {
            eaves: 2.4,
            ridge: 2.4,
            wall: red,
            at: [3.5, 7],
            each: {
              1: { paint: '#54705e' },
              2: {
                ...loft,
                eaves: 3.9,
                ridge: 5,
                wall: sooty,
                paint: '#6a4634',
                add: [
                  {
                    at: [3.4, 8.7, 0.1, 6.4],
                    wing: { eaves: 3.1, ridge: 4.7, roof: 'gable', cover: 'slate:#66686c', garage: true },
                  },
                ],
              },
            },
          },
        ],
      ],
    },
    // East side, at the ends of the gardens of Pretoria Road. Left is north.
    {
      type: 'garage',
      road: lane,
      wall: brown,
      paint: '#e2e2dc',
      homes: [
        ['w166374899', 'C', { edge: 2, eaves: 2.5, ridge: 2.9, ridges: 'each', cover: tiles }],
        [
          'w166374904',
          'CCC',
          {
            edge: 4,
            eaves: 2.6,
            ridge: 3.5,
            depth: 4.8,
            cover: tiles,
            each: { 1: { paint: '#6a4634' }, 2: { paint: '#6a4634' } },
          },
        ],
        [
          'w166374922',
          'CCCCCCC',
          {
            edge: 6,
            eaves: 2.4,
            ridge: 2.4,
            depth: 5.6,
            rear: 2.4,
            wall: red,
            at: [4, 8.7, 13.5, 16.7, 19.9, 23],
            each: {
              0: { ...loft, eaves: 3.6, ridge: 5, wall: brown },
              1: { eaves: 2.2, ridge: 2.2, paint: '#54705e' },
              2: { eaves: 2.5, ridge: 4.5, cover: tiles, wall: brown, rear: 2.8, paint: '#6a4634' },
              3: { paint: '#3d5b78' },
              4: { paint: '#8c9294' },
              6: { eaves: 2.5, ridge: 4.3, cover: 'slate:#66686c', wall: brown, paint: '#4b4f52' },
            },
          },
        ],
        [
          'w166374923',
          'CCCCCC',
          {
            edge: 6,
            eaves: 2.45,
            ridge: 2.45,
            depth: 3.6,
            rear: 2.45,
            each: { 0: { paint: '#6a4634' }, 2: { paint: '#8c9294' }, 5: { paint: '#54705e' } },
          },
        ],
        [
          'w166374890',
          'C',
          {
            edge: 3,
            eaves: 2.2,
            ridge: 3.5,
            ridges: 'each',
            roof: 'hip',
            cover: 'plain:#6b4f43',
            paint: '#3e4a44',
          },
        ],
        [
          'w166374903',
          'CCCCC',
          {
            edge: 4,
            eaves: 2.8,
            ridge: 2.8,
            depth: 6,
            rear: 2.8,
            wall: red,
            each: { 1: { paint: '#3d5b78' }, 4: { paint: '#6a4634' } },
          },
        ],
        [
          'w166374891',
          'CCCCC',
          {
            edge: 2,
            eaves: 2.5,
            ridge: 3.6,
            depth: 6.4,
            cover: tiles,
            at: [5, 8.8, 12.6, 16.4],
            each: {
              0: { eaves: 3, ridge: 4.9, cover: 'slate:#66686c' },
              1: { paint: '#54705e' },
              2: { paint: '#6a4634' },
              4: { paint: '#8c9294' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
