import type { StreetStudy } from '../streetStudies'

// Gisborne Road, north-west side and turning circle: the same 1930s pairs as on
// Perne Avenue and Langham Road, one narrow detached house at the circle and one
// broad one at the path to Radegund Road.
//
// Measured: eaves, ridges, hips, gables, the true ends of the houses and the rooms
// behind them, from the Environment Agency 1 m height survey flown on 11 December
// 2019. It shows each party wall by its chimney. Where that stands more than half
// a metre off the mapped one, `stretch` moves both homes of the pair.
//
// Seen in photographs: 5 to 12 and 20 to 28. The rest is the type of the street.
// https://www.geograph.org.uk/photo/6042076 (February 2019, 22 to 28)
// https://www.geograph.org.uk/photo/6042107 (February 2019, 5 to 9 from Perne Avenue)
// https://www.geograph.org.uk/photo/7222176 (July 2022, 24 to 28 under scaffolding)
// https://www.geograph.org.uk/photo/8168676 (October 2025, 8 to 12)
// https://www.geograph.org.uk/photo/8168686 (October 2025, 5 to 8 from Perne Avenue)
//
// Estimates: the fronts of 1 to 4, 14 to 19 and 29 to 31, all doors not named
// below, all rear windows, and the gardens of the homes which no photograph shows.
// The lofts of 24 to 27 were being rebuilt in 2022. Their old hips stand here.
//
// Grass, crossings and the lamp with the limit sign at 5 to 10, the pole and the
// lamp at 26 and the cars at 27 and opposite 9 follow the same photographs. The
// other gaps follow the drawn drives. Two lamps and the other cars are estimates.
const cover = 'plain:#54483c',
  dark = '#3a3836'
export default {
  tarmac: true,
  footway: 2.5,
  // Grass at the kerb between the crossings, on this side only. Opposite it lies
  // behind the footway. Lamps and the pole stand in it, and so do the rowans of
  // places/gisborneRoad.ts, which adds the grass where the kerb is down at a junction.
  verges: [
    [0, -1, 7.3, 17.4],
    [0, -1, 18.9, 31.3],
    [0, -1, 35.3, 39.4],
    [1, -1, 6.1, 9.4],
    [1, -1, 11.9, 15.4],
    [1, -1, 18, 21.9],
    [1, -1, 25.3, 36.8],
    [1, -1, 40.7, 48.4],
    [1, -1, 56.6, 64.3],
    [1, -1, 74, 80.2],
    [1, -1, 88.2, 95.3],
    [2, -1, 6.5, 11.2],
    [2, -1, 20.7, 27.2],
    [2, -1, 38.2, 42.2],
  ],
  posts: [
    [0, -1, 38.9, 'limit'],
    [1, -1, 18.9, 'lamp'],
    [1, -1, 62.6, 'lamp'],
    [2, -1, 38.7, 'lamp'],
    [2, -1, 41.3, 'pole'],
  ],
  parking: [
    [0, 13.4, -1.9, 0],
    [0, 26, -1.91, 5],
    [1, 11.5, 1.9, 3],
    [1, 17.6, 1.91, 1],
    [1, 30.4, -1.9, 2],
    [1, 45, -1.9, 6],
    [1, 60.4, -1.91, 4],
    [1, 77.2, -1.9, 1],
    [2, 7.4, -1.9, 5],
    [2, 24.2, -1.9, 0],
    [2, 35.4, -1.91, 6],
  ],
  homes: [
    // The pairs, from the south-west. Doors stand at the outer ends, bays meet
    // beside the party wall.
    {
      type: 'baySemi',
      edge: 0,
      eaves: 5.1,
      ridge: 7.9,
      depth: 7.2,
      rear: false,
      cover,
      crest: '#6b5446',
      upper: 'dash:#a59377',
      stackWall: 'gault:#ab9e7a',
      gutter: dark,
      tall: [1.5, 1.25],
      heads: [2.32, 4.88],
      bay: { at: 0.71, lights: 2 },
      homes: [
        // 1 and 2. A flat two-storey addition stands beside the first.
        [
          'w172926417',
          'L',
          {
            stretch: [-3.4, 0],
            plot: 6.4,
            garden: 'hedge',
            drive: 'side',
            add: [
              { at: [-3.4, 0, 0.35, 9.3], wing: 5.1 },
              { at: [0.2, 5.3, 7.2, 12.3], wing: { eaves: 2.7, walls: { left: {} } } },
            ],
          },
        ],
        [
          'w172791699',
          'R',
          {
            garden: 'open',
            drive: 'side',
            paving: 'tarmac',
            add: [
              { at: [0, 2.6, 7.2, 12.3], wing: 2.7 },
              { at: [2.6, 6, 7.2, 11.8], wing: [2.6, 3.5, 'gable'] },
            ],
          },
        ],
        // 3 and 4.
        [
          'w172791826',
          'L',
          { garden: 'wall', drive: 'none', add: [{ at: [0.6, 5.2, 7.2, 10], wing: [2.5, 3.4, 'gable'] }] },
        ],
        ['w172926426', 'R', { garden: 'open', drive: 'side', paving: 'block' }],
        // 5 and 6. The second is cream all over, brickwork and end wall too, with a
        // tile-hung bay and a red door.
        [
          'w172791836',
          'L',
          {
            upper: 'dash:#b5a08f',
            frame: '#40342c',
            garden: 'hedge',
            drive: 'none',
            add: [{ at: [1.2, 4.9, 7.2, 9.4], wing: 2.7 }],
          },
        ],
        [
          'w172926436',
          'R',
          {
            wall: 'render:#e6e0c0',
            upper: 'render:#e6e0c0',
            sides: 'render:#e6e0c0',
            quoins: false,
            bay: { apron: 'tile:#9a5a45', base: 'render:#e6e0c0' },
            paint: '#a8473d',
            garden: 'open',
            drive: 'side',
            paving: 'tarmac',
            walls: { right: { door: 0.62, upper: [[0.5, 0.5, 1]] } },
            add: [
              { at: [0.05, 5.6, 7.2, 9.4], wing: { eaves: 5.2, wall: 'render:#e6e0c0' } },
              { at: [1.8, 3.8, 9.4, 11], wing: 2.5 },
            ],
          },
        ],
        // 7 and 8, brick on both floors, close the view along Perne Avenue. The
        // first has a gable end, a box behind and roof lights.
        [
          'w172791847',
          'L',
          {
            upper: 'brick:#8d6351',
            roof: 'gable',
            loft: ['box', 'lights'],
            footway: 5.9,
            bay: { at: 0.68, apron: 'render:#eceae4' },
            paint: '#e6dfc8',
            garden: 'hedge',
            drive: 'none',
            add: [{ at: [0.2, 6.1, 7.2, 8.9], wing: [2.3, 3.1] }],
          },
        ],
        [
          'w172926449',
          'R',
          {
            upper: 'brick:#8d6351',
            bay: { at: 0.67, apron: 'render:#e9e8e3' },
            garden: 'hedge',
            drive: 'side',
            paving: 'block',
            add: [
              { at: [0, 2.9, 7.2, 9.3], wing: [2.3, 3.2] },
              { at: [2.9, 6.3, 7.2, 10.1], wing: [5.1, 6.1, 'hip'] },
              { at: [5.9, 6.9, 4.8, 7.2], wing: [2.1, 2.8] },
            ],
          },
        ],
        // 9 and 10. Dark brown frames on the left, white ones on the right.
        [
          'w172791763',
          'L',
          {
            upper: 'render:#ebe8e0',
            frame: '#4a3a30',
            bay: { at: 0.64 },
            garden: 'open',
            drive: 'full',
            paving: 'concrete',
            add: [
              { at: [0.1, 4.9, 7.2, 9.2], wing: [5.1, 6.6, 'hip'] },
              { at: [0.1, 4.9, 9.2, 12.3], wing: [2.5, 3.8] },
              { at: [4.9, 6.95, 7.2, 12.3], wing: 2.7 },
            ],
          },
        ],
        [
          'w172926432',
          'R',
          {
            stretch: [0, -1.7],
            upper: 'render:#cfcabb',
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
            add: [
              { at: [0, 2.2, 7.2, 12.3], wing: 2.7 },
              { at: [2.2, 5.2, 7.2, 11], wing: [5.1, 6.1, 'hip'] },
              { at: [4.7, 6.1, 1.2, 7.2], wing: 2.2 },
            ],
          },
        ],
        // 11 and 12. Slate-grey tiles hang on the bay of the first.
        [
          'w172791803',
          'L',
          {
            upper: 'render:#e9e6dd',
            bay: { apron: 'tile:#4a4b50' },
            garden: 'beds',
            drive: 'side',
            paving: 'concrete',
            add: [{ at: [0.1, 1.9, 7.2, 9], wing: 2.4 }],
          },
        ],
        [
          'w172926452',
          'R',
          {
            stretch: [0, -0.9],
            upper: 'dash:#a39072',
            garden: 'hedge',
            drive: 'none',
            add: [
              { at: [0, 3, 7.2, 9], wing: [2.1, 3.1] },
              { at: [3, 5.6, 7.2, 9.6], wing: [5.1, 6, 'hip'] },
              { at: [2.8, 5.7, 9.6, 10.9], wing: 2.7 },
              { at: [5.7, 6.7, 1.2, 9.6], wing: 2.4 },
            ],
          },
        ],
        // 14 and 15.
        [
          'w172791831',
          'L',
          {
            garden: 'hedge',
            drive: 'side',
            add: [
              { at: [0.3, 4.6, 7.2, 9.2], wing: [2.2, 3.2] },
              { at: [4.6, 6.4, 7.2, 9.9], wing: 3.3 },
            ],
          },
        ],
        [
          'w172926437',
          'R',
          {
            garden: 'open',
            drive: 'front',
            add: [
              { at: [0, 1.9, 7.2, 9.9], wing: 3.3 },
              { at: [1.9, 5.3, 7.2, 10.3], wing: [5.1, 6.1, 'hip'] },
            ],
          },
        ],
        // 16 and 17.
        ['w172791767', 'L', { garden: 'wall', drive: 'side', add: [{ at: [0.1, 1.8, 7.2, 8.8], wing: 2.4 }] }],
        [
          'w172926438',
          'R',
          {
            stretch: [0, -1],
            garden: 'privet',
            drive: 'side',
            add: [{ at: [2.6, 5.4, 7.2, 8.8], wing: [2.2, 3] }],
          },
        ],
        // 18 and 19.
        [
          'w172791841',
          'L',
          {
            garden: 'open',
            drive: 'front',
            add: [
              { at: [0.1, 2, 7.2, 9.1], wing: 2.7 },
              { at: [-1.7, 0, 4, 8.6], wing: 2.3 },
            ],
          },
        ],
        [
          'w172926420',
          'R',
          { garden: 'hedge', drive: 'side', add: [{ at: [0.3, 5, 7.2, 9.3], wing: [2.1, 3.1] }] },
        ],
        // 20 and 21. White upper floors and rooms on both floors right across.
        [
          'w172791714',
          'L',
          {
            stretch: [0.5, 0],
            upper: 'render:#e8e6df',
            garden: 'wall',
            drive: 'side',
            add: [
              { at: [0.6, 6.3, 7.2, 9], wing: 5.2 },
              { at: [0.6, 6.3, 9, 10.2], wing: 2.6 },
              { at: [-1.3, 0, 1.6, 8.8], wing: 2.4 },
            ],
          },
        ],
        [
          'w172926453',
          'R',
          {
            upper: 'render:#e8e6df',
            garden: 'open',
            drive: 'side',
            paving: 'concrete',
            add: [
              { at: [0, 4.9, 7.2, 9.1], wing: 5.2 },
              { at: [0, 4.9, 9.1, 10.2], wing: 2.6 },
            ],
          },
        ],
        // 22 and 23. A brick porch with a lean roof stands before the door of 23.
        [
          'w172791717',
          'L',
          {
            stretch: [0.5, 0],
            upper: 'dash:#c6bba6',
            garden: 'hedge',
            drive: 'side',
            add: [
              { at: [0.1, 2.6, 7.2, 9.2], wing: [5.1, 5.9, 'hip'] },
              { at: [0.1, 2.6, 9.2, 11.3], wing: 2.7 },
              { at: [2.6, 6.5, 7.2, 11.6], wing: 2.7 },
            ],
          },
        ],
        [
          'w172926441',
          'R',
          {
            stretch: [0, -0.7],
            doorStyle: 'none',
            porch: 'none',
            upper: 'dash:#cfc6b4',
            bay: { apron: 'render:#e9e7df' },
            garden: 'wall',
            gardenWall: 'brick:#8d6351',
            drive: 'side',
            add: [
              { at: [0, 2.6, 7.2, 11.5], wing: 2.7 },
              { at: [2.6, 5.1, 7.2, 9.1], wing: [5.1, 5.9, 'hip'] },
              {
                at: [3.35, 5.2, -1.3, 0],
                wing: {
                  eaves: 2.2,
                  ridge: 3,
                  roof: 'lean',
                  walls: { front: { door: 0.5 }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
        // 24 and 25. The gabled porch with the blue door is the mark of this end.
        [
          'w172791764',
          'L',
          {
            stretch: [1.2, 0],
            upper: 'dash:#b9a58f',
            garden: 'wall',
            gardenWall: 'brick:#8d6351',
            drive: 'front',
            paving: 'concrete',
            add: [
              { at: [0, 2.5, 7.2, 8.4], wing: 5.2 },
              { at: [2.5, 6.2, 7.2, 10.4], wing: 2.8 },
            ],
          },
        ],
        [
          'w172926418',
          'R',
          {
            edge: 2,
            stretch: [0, -1.4],
            screen: true,
            upper: 'dash:#b9a58f',
            garden: 'fence',
            drive: 'side',
            paving: 'tarmac',
            doorStyle: 'none',
            porch: 'none',
            add: [
              { at: [0, 2.2, 7.2, 10.3], wing: 2.8 },
              { at: [2.2, 5.1, 7.2, 8.9], wing: [5.1, 5.9, 'hip'] },
              { at: [2.2, 5.5, 8.9, 12.2], wing: 2.7 },
              {
                at: [3.6, 5.6, -1.6, 0],
                wing: {
                  eaves: 2.2,
                  ridge: 3.2,
                  roof: 'gable',
                  trim: '#eceae4',
                  paint: '#2f5b9a',
                  walls: { front: { door: 0.5 }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
        // 26 and 27. White render and a pale blue door, then grey dash.
        [
          'w172791809',
          'L',
          {
            stretch: [0.4, 0],
            upper: 'render:#e6e4dc',
            paint: '#8fb0c6',
            garden: 'fence',
            drive: 'none',
            add: [{ at: [0.1, 5.7, 7.2, 10.7], wing: 3.3 }],
          },
        ],
        [
          'w172926442',
          'R',
          {
            stretch: [0, -1.1],
            screen: false,
            cover: 'plain:#54503b',
            upper: 'dash:#a89d8c',
            glazing: 'top',
            garden: 'beds',
            drive: 'side',
            paving: 'gravel',
            walls: { right: { upper: [[0.55, 0.6, 1]] } },
            add: [{ at: [0.1, 5.2, 7.2, 9.7], wing: [2.4, 3.3] }],
          },
        ],
      ],
    },

    // 28 stands alone, broad, with a bay through both floors and brick at the ground
    // only. Its right half is not in any photograph.
    {
      type: 'baySemi',
      eaves: 5.1,
      ridge: 7.9,
      depth: 7.3,
      cover,
      crest: '#6b5446',
      stackWall: 'gault:#ab9e7a',
      gutter: '#dedcd5',
      pipe: dark,
      tall: [1.5, 1.25],
      heads: [2.32, 4.88],
      homes: [
        [
          'w172791797',
          'R',
          {
            edge: 0,
            stretch: [0.9, 0],
            upper: 'render:#d9d3c5',
            bay: { at: 0.75, lights: 3, wide: 2.9, apron: 'render:#d9d3c5', base: 'render:#d9d3c5' },
            door: 1.5,
            lower: [[0.42, 1.2, 2]],
            upperWindows: [
              [0.16, 0.95, 1],
              [0.42, 1.2, 2],
            ],
            stack: 'far',
            stackIn: 2.7,
            loft: ['box', 'light'],
            roofLights: [0.3],
            rear: 3,
            screen: false,
            garden: 'open',
            drive: 'none',
            paving: 'flags',
            plot: 4.6,
            add: [
              {
                at: [-2.7, 0, 1.3, 6.8],
                wing: { eaves: 2.8, garage: true, wall: 'brick:#a0604a', paint: '#e9e7df' },
              },
            ],
          },
        ],
        // 29, narrow end to the circle. The survey has it four metres longer than
        // the map, under one hipped roof.
        [
          'w172791813',
          'R',
          {
            edge: 2,
            ridges: 'each',
            roof: ['hip', 'gable'],
            ridge: 7.2,
            depth: 7.7,
            upper: 'dash:#a59377',
            stack: 'none',
            garden: 'fence',
            drive: 'none',
            add: [
              { at: [0, 6.05, 7.7, 11.7], wing: [5.1, 7.2, 'hip'] },
              { at: [-2.4, 0, 4.4, 9.6], wing: 2.4 },
            ],
          },
        ],
      ],
    },

    // 30 and 31 look west over the circle. Rooms on both floors run out behind
    // both, each under a roof of its own.
    {
      type: 'baySemi',
      edge: 2,
      eaves: 5.1,
      ridge: 7.9,
      depth: 7.2,
      rear: false,
      cover,
      crest: '#6b5446',
      upper: 'dash:#a59377',
      stackWall: 'gault:#ab9e7a',
      gutter: dark,
      tall: [1.5, 1.25],
      heads: [2.32, 4.88],
      bay: { at: 0.71, lights: 2 },
      homes: [
        [
          'w172791784',
          'L',
          {
            plot: 1.25,
            garden: 'fence',
            drive: 'none',
            add: [{ at: [0.15, 5.6, 7.2, 11.3], wing: [5.1, 7, 'hip'] }],
          },
        ],
        [
          'w172926445',
          'R',
          {
            roof: 'gable',
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
            add: [
              { at: [0, 5.65, 7.2, 11.3], wing: [5.1, 7, 'hip'] },
              { at: [5.7, 7.1, 0.2, 11.3], wing: 5 },
            ],
          },
        ],
      ],
    },

    // Nine lock-ups for the flats of Golding Road. Their doors look at the service
    // road. Flat roof measured, colours as on the other row of these flats.
    {
      type: 'garage',
      road: 'w4196876',
      eaves: 2.3,
      ridge: 2.3,
      wall: 'brick:#a0604a',
      trim: '#d9d7cf',
      homes: [['w172660664', 'CCCCCCCCC', { edge: 2 }]],
    },
  ],
} satisfies StreetStudy
