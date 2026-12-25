import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// York Street, east side: nos. 2 to 118. The west side is in w1103282181.ts.
//
// Seen in photographs:
// - 2 to 16 from Sleaford Street: https://www.geograph.org.uk/photo/6334575 (2 December 2019),
//   and 4 to 12 straight on in a sale of 2026 (rightmove.co.uk/properties/173133791)
// - 20 to 40 at an angle: https://www.geograph.org.uk/photo/4353157 (2 February 2015)
// - 28 to 30, 28 to 34 and 34 to 38 straight on in sales of 2024 and 2026
//   (rightmove.co.uk/properties/151910984, 88613211 and 173446328)
// - 50 to 80 at an angle: https://www.geograph.org.uk/photo/6676386 (15 November 2020) and
//   https://www.geograph.org.uk/photo/6981800 (4 October 2021). Their numbers cannot be read there.
//   They follow from the double front of no. 58 and the gaps beside it.
// - 106b to 118 from the north: https://www.geograph.org.uk/photo/6334514 (2 December 2019), and
//   108a to 112 straight on in a sale of 2026 (rightmove.co.uk/properties/171797492)
// Measured: outlines on the map, eaves, ridges, chimneys and the rooms behind in the Environment
// Agency 1 m height survey flown on 11 December 2019. The outlines lie about 2.3 m further south
// than the roofs in that survey, and nobody has moved them.
// Doors which no photograph shows stand at the end away from the chimney, as they do elsewhere here.
// Estimates: sizes of openings to about 0.1 m, everything at the back, door colours without a
// photograph, and the walls of 42 to 48 and 80 to 106. 86 to 90a and 98 to 104 are taken for
// later infill, because they have no chimneys. Their windows are a guess.
const white = 'render:#eceae3',
  stone = 'render:#d9cdb0',
  // Brown and sooty gault, then the paler fronts which were cleaned.
  olive = 'gault:#9d9174',
  soot = 'gault:#8d846f',
  dark = 'gault:#7b7364',
  buff = 'gault:#b5a582',
  yellow = 'gault:#c3b182',
  straw = 'gault:#cbbb92',
  red = 'brick:#8b5343'

/** Rooms behind the left and the right half of a house: height of the walls and depth in metres. */
type Room = [high: number, deep: number] | 0
const back = (left: Room, right: Room): HomeChange => {
  const rooms = (
    [
      ['left', left],
      ['right', right],
    ] as const
  ).flatMap(([side, room]) => (room ? [room[0] > 3.9 ? { side, two: room[1] } : { side, one: room[1] }] : []))
  // One on its own takes a little over half of the width.
  return { outrigger: rooms.length > 1 ? rooms : (rooms[0] ?? false) }
}
/** Paint over the bricks of the front, stone heads and all but the sashes. */
const painted = (colour: `#${string}`): HomeChange => ({ coat: `painted:${colour}` })

/** What the cottages of the 1870s and 1880s have in common: one sash on each floor and white heads, wider at the top. */
const cottage: HomeOptions & HomeChange = {
  arch: 'flared',
  lintel: white,
  sill: '#e6e3da',
  reveals: '#eeece5',
  frame: '#f0eee7',
  glazing: 'sash',
  lower: [[0.65, 0.98, 1]],
  upperWindows: [[0.63, 0.94, 1]],
  wall: soot,
  sides: 'gault:#948767',
  cover: 'slate:#5f6063',
  crest: '#55565a',
  trim: '#54504a',
  stackWall: 'gault:#94876a',
  stackRows: 1,
  pots: 4,
  potColour: '#c9a56c',
  stackHigh: 1.25,
  garden: 'paved',
  yard: { deep: 13, kind: 'fence', high: 1.7, gate: 'left' },
  edge: 3,
}
/** Later infill without chimneys: pale bricks, wider windows and heads of bricks on end. */
const infill: HomeOptions & HomeChange = {
  ...cottage,
  arch: 'gauged',
  lintel: 'gault:#b5a681',
  reveals: undefined,
  glazing: 'mixed',
  lower: [[0.67, 1.3, 2]],
  upperWindows: [
    [0.24, 0.8, 1],
    [0.74, 1.05, 2],
  ],
  wall: straw,
  sides: 'gault:#b8a884',
  stack: 'none',
  scraper: false,
  outrigger: false,
}
/** Brunswick Cottages: red bricks round the openings, red courses and a white round arch. */
const brunswick: HomeOptions & HomeChange = {
  wall: 'gault:#bfa97c',
  arch: 'flat',
  reveals: undefined,
  // Red bricks beside the openings, down to the ground below the window.
  patches: [
    [0.68, 1.36, 0.2, 2.42, red],
    [0.68, 1.24, 3.42, 5.14, red],
    [0.18, 1.5, 0.2, 1.95, red],
  ],
  band: red,
  bandAt: [2.96, 3.2],
  bandHigh: 0.08,
  bandOn: 'front',
  porch: 'round',
  ring: 'render:#eceae3',
  keystone: true,
  panes: [2, 1],
  heads: [2.4, 5.12],
  lower: [[0.68, 1, 1]],
  upperWindows: [[0.68, 0.94, 1]],
  scraper: true,
}

export default {
  tarmac: true,
  // The map draws the fronts of 42 to 44 and 66 to 84 within 1.3 m of the kerb. The paving runs on to the walls.
  footway: 1.3,
  // Seen in the photographs of 2015 to 2021: three poles and a lamp on the east side. The lamps of the
  // west side come with its own ground. The last pole stood up to 10 m further north, where the map
  // leaves no room to walk past it. The others are good to about 3 m and keep clear of the doors.
  posts: [
    [0, 1, 44.7, 'pole'],
    [0, 1, 136.9, 'pole'],
    [0, 1, 144.2, 'lamp'],
    [0, 1, 176, 'pole'],
  ],
  // Residents park nose to tail along the east kerb from no. 8. The west kerb has double yellow lines.
  // On the map the fronts of 86 to 118 stand too near the kerb for cars, so the row ends at 84. Two
  // empty places by 68 and 80b let walkers cross to the doors between the poles.
  parking: [
    [0, 15, 1.72, 3],
    [0, 20.9, 1.75, 0],
    [0, 26.4, 1.74, 6],
    [0, 32.6, 1.76, 1],
    [0, 38.3, 1.72, 2],
    [0, 43.9, 1.75, 4],
    [0, 49.8, 1.74, 0],
    [0, 59.7, 1.76, 5],
    [0, 65.9, 1.72, 6],
    [0, 71.6, 1.75, 3],
    [0, 77.2, 1.74, 1],
    [0, 83.1, 1.76, 0],
    [0, 88.6, 1.72, 2],
    [0, 94.8, 1.75, 6],
    [0, 100.5, 1.74, 4],
    [0, 106.1, 1.76, 1],
    [0, 112, 1.72, 3],
    [0, 121.8, 1.75, 5],
    [0, 128, 1.74, 0],
    [0, 133.7, 1.76, 6],
    [0, 145.2, 1.75, 1],
    [0, 150.7, 1.74, 0],
    [0, 156.9, 1.76, 4],
    [0, 162.6, 1.72, 3],
    [0, 174.1, 1.74, 1],
    [0, 179.6, 1.76, 5],
  ],
  homes: [
    // 2 to 12.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.4,
      ridge: 7.15,
      depth: 7.1,
      heads: [2.42, 5.14],
      wall: olive,
      homes: [
        [
          'w52116027',
          'L',
          {
            paint: '#3d2a22',
            sides: 'render:#eeede8',
            walls: { right: {} },
            panes: [1, 1],
            scraper: true,
            ...back([2.2, 2.7], 0),
          },
        ],
        ['w52116028', 'R', { paint: '#9db3b0', panes: [3, 2], ...back([5.6, 3.2], [4.7, 3.7]) }],
        [
          'w52116029',
          'L',
          { paint: '#27386a', doorStyle: 'stained', panes: [2, 1], wall: buff, ...back([4.1, 3.7], 0) },
        ],
        ['w52116025', 'R', { paint: '#1f7f8a', panes: [1, 1], wall: buff, ...back([3.1, 2.2], [5.2, 4.2]) }],
        [
          'w52116026',
          'L',
          {
            paint: '#a8242c',
            doorStyle: 'half',
            wall: soot,
            plinth: 'render:#e8e6df',
            panes: [2, 1],
            loft: ['light'],
            roofLights: [0.6],
            ...back([4.7, 3.2], [4.5, 3.2]),
          },
        ],
        [
          'w52116030',
          'R',
          {
            paint: '#26324f',
            wall: soot,
            panes: [2, 1],
            potColour: '#a5553c',
            ...back([5.5, 3.9], [4.7, 4.2]),
          },
        ],
      ],
    },
    // 14 to 20, lower. The doors of 14 and 20 stand at the gaps, so the chimneys are on 14/16 and 18/20.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.1,
      ridge: 6.65,
      depth: 6.55,
      // The front turns by 4 degrees at 14/16, so their roofs are drawn apart.
      ridgeAt: 3.25,
      heads: [2.4, 4.86],
      stackHigh: 1.05,
      homes: [
        [
          'w52116031',
          'R',
          {
            ...painted('#dcdcd8'),
            frame: '#b98f52',
            reveals: '#dcdcd8',
            arch: 'segment',
            lintel: 'gault:#b79f6c',
            paint: '#e4e2da',
            ...back([3.2, 4.4], [4.2, 4.4]),
          },
        ],
        ['w52116032', 'L', { ...painted('#e6e4dc'), paint: '#3f5a4b', ...back([2.7, 3.7], [2.8, 3.7]) }],
        ['w52116033', 'R', { wall: olive, paint: '#7b1f24', ...back([5, 4.1], [5.1, 4.1]) }],
        [
          'w52116035',
          'L',
          {
            ...painted('#e3d2c6'),
            arch: 'gauged',
            lintel: 'gault:#c0a77c',
            paint: '#7f6047',
            reveals: '#ddd3c6',
            ...back([5.2, 3.6], [3.1, 3.6]),
          },
        ],
      ],
    },
    // 22 to 28.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.1,
      ridge: 6.65,
      depth: 7,
      heads: [2.4, 4.86],
      homes: [
        [
          'w52116036',
          'R',
          { paint: '#ecebe6', doorStyle: 'fan', panes: [1, 1], ...back([2.6, 2.2], [2.8, 1.5]) },
        ],
        ['w52116037', 'L', { paint: '#94262b', panes: [1, 1], ...back([4.7, 2.6], [3, 2.8]) }],
        ['w52116023', 'R', { ...painted('#ebe8e0'), glazing: 'mixed', paint: '#7d8a92', ...back(0, 0) }],
        [
          'w52116024',
          'L',
          {
            wall: 'gault:#d8caa4',
            arch: 'gauged',
            lintel: 'gault:#cdbb8f',
            reveals: '#f0eee7',
            panes: [1, 1],
            paint: '#24375f',
            doorStyle: 'stained',
            plaque: [0.24, 2.92, 0.36, 0.1],
            lower: [[0.7, 1.12, 1]],
            upperWindows: [[0.7, 1.05, 1]],
            stackWall: 'gault:#a99a75',
            ...back([2.5, 4.4], 0),
          },
        ],
      ],
    },
    // 30 to 36.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.2,
      ridge: 6.85,
      depth: 6.75,
      heads: [2.42, 4.96],
      homes: [
        [
          'w52116042',
          'R',
          { paint: '#2c5cab', doorStyle: 'half', panes: [1, 1], ...back([2.5, 3.5], [2.3, 3.5]) },
        ],
        [
          'w52116043',
          'L',
          { paint: '#1c2b2b', panes: [1, 1], sill: '#e6e3da', ...back([5.8, 3.5], [5.2, 3.5]) },
        ],
        [
          'w52116044',
          'R',
          { paint: '#22305c', panes: [2, 1], lower: [[0.6, 1.02, 1]], ...back([2.8, 3.3], [5.2, 3.3]) },
        ],
        [
          'w52116045',
          'L',
          {
            ...painted('#f0efeb'),
            arch: 'segment',
            lintel: 'painted:#f0efeb',
            paint: '#1f3b2a',
            panes: [2, 1],
            scraper: true,
            ...back([5.2, 4.4], [2.5, 2]),
          },
        ],
      ],
    },
    // 38 and 40, Brunswick Cottages. Their roof stands 0.8 m above the next ones.
    {
      type: 'lintelRow',
      ...cottage,
      ...brunswick,
      eaves: 5.5,
      ridge: 7.7,
      depth: 6.8,
      homes: [
        ['w52116046', 'R', { paint: '#1f2022', doorStyle: 'fan', ...back(0, [3.7, 6]) }],
        [
          'w52116047',
          'R',
          {
            paint: '#24457c',
            doorStyle: 'fan',
            stack: 'none',
            loft: ['light'],
            roofLights: [0.55],
            ...back([5.9, 6.5], [5, 6.5]),
          },
        ],
      ],
    },
    // 42 and 44.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.2,
      ridge: 6.9,
      depth: 6.7,
      heads: [2.42, 4.96],
      homes: [
        ['w52116048', 'L', { wall: dark, paint: '#2d3b34', ...back(0, [2.5, 2.5]) }],
        ['w52116049', 'R', { ...painted('#e8e5dc'), paint: '#8fa9b8', ...back(0, [3.3, 1.6]) }],
      ],
    },
    // 46 to 56, a little wider.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.35,
      ridge: 7.1,
      depth: 6.7,
      heads: [2.42, 5.1],
      homes: [
        ['w52116050', 'R', { wall: soot, paint: '#6f2430', panes: [2, 1], ...back([5.3, 2.8], [4.1, 2.8]) }],
        ['w52116051', 'L', { ...painted('#e9e4d6'), paint: '#35353a', ...back([2.9, 3], [2.4, 2.6]) }],
        [
          'w52116052',
          'R',
          {
            ...painted('#ebebea'),
            arch: 'segment',
            lintel: 'painted:#ebebea',
            reveals: '#f3f3f1',
            paint: '#27335a',
            porch: 'hood',
            porchSize: [1.25, 0.42],
            hood: '#e9e8e4',
            porchPaint: '#e9e8e4',
            upperWindows: [
              [0.2, 0.86, 1],
              [0.7, 0.86, 1],
            ],
            ...back([4.3, 3.5], 0),
          },
        ],
        [
          'w52116053',
          'L',
          {
            ...painted('#ececeb'),
            arch: 'segment',
            lintel: 'painted:#ececeb',
            reveals: '#f3f3f1',
            paint: '#1f5cb0',
            panes: [1, 1],
            ...back(0, [4.8, 3.5]),
          },
        ],
        [
          'w52116054',
          'L',
          {
            coat: 'dash:#a78a5d',
            arch: 'flat',
            paint: '#ecebe6',
            glazing: 'mixed',
            upperWindows: [
              [0.24, 0.92, 1],
              [0.7, 0.92, 1],
            ],
            ...back([5.2, 4.5], [5.2, 4.5]),
          },
        ],
        [
          'w52116055',
          'L',
          {
            wall: yellow,
            arch: 'flat',
            lintel: stone,
            paint: '#9c2430',
            panes: [1, 1],
            sides: 'gault:#a59369',
            ...back([4.5, 3.9], 0),
          },
        ],
      ],
    },
    // 58, a double front between two gaps.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.3,
      ridge: 6.95,
      depth: 6.7,
      heads: [2.4, 4.98],
      homes: [
        [
          'w52116056',
          'R',
          {
            wall: 'gault:#a89d8b',
            sides: 'gault:#a89d8b',
            arch: 'gauged',
            lintel: 'gault:#b8ac97',
            porch: 'round',
            ring: 'render:#dedacd',
            paint: '#2b4a86',
            trim: '#e4e2da',
            panes: [1, 1],
            lower: [
              [0.52, 0.86, 1],
              [0.83, 0.86, 1],
            ],
            upperWindows: [
              [0.17, 0.82, 1],
              [0.54, 0.82, 1],
              [0.84, 0.82, 1],
            ],
            ...back([3, 2.7], [2.6, 2.1]),
          },
        ],
      ],
    },
    // 62 to 74.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.2,
      ridge: 7,
      depth: 6.45,
      heads: [2.42, 4.96],
      wall: yellow,
      homes: [
        [
          'w52116041',
          'R',
          {
            ...painted('#e8dfcc'),
            lintel: stone,
            sides: 'render:#e4dccb',
            pipe: '#6d2a2a',
            paint: '#8a4a3c',
            ...back([4.5, 5.6], 0),
          },
        ],
        ['w52116057', 'L', { wall: dark, paint: '#ecebe6', ...back([5.1, 4], [2.8, 4]) }],
        ['w52116058', 'R', { paint: '#23402f', ...back([4.3, 4.3], [5.1, 4.3]) }],
        ['w52116061', 'L', { wall: buff, paint: '#26324f', panes: [1, 1], ...back([5.1, 4.2], [3.5, 3.8]) }],
        ['w52116062', 'R', { wall: straw, paint: '#7f93a3', ...back([4.7, 4.1], [5.1, 4.1]) }],
        ['w52116063', 'L', { paint: '#232425', glazing: 'mixed', ...back([2.5, 5.6], 0) }],
        ['w52116064', 'R', { wall: buff, paint: '#8c2a2c', ...back([3.3, 4.6], [4.4, 4.6]) }],
      ],
    },
    // 76, then 78 and 80 under the highest roof of the row.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.3,
      ridge: 7.35,
      depth: 7,
      heads: [2.42, 5.06],
      homes: [
        [
          'w52116065',
          'L',
          {
            ...painted('#eae8e1'),
            paint: '#2e4f74',
            lower: [[0.68, 0.86, 1]],
            upperWindows: [[0.66, 0.84, 1]],
            ...back([4.4, 3.9], [3.1, 1.6]),
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.8,
      ridge: 8,
      depth: 7,
      ridgeAt: 3.5,
      heads: [2.5, 5.45],
      homes: [
        [
          'w52116066',
          'L',
          { ...painted('#efeeea'), paint: '#6b7f72', panes: [2, 1], ...back([2.8, 2.7], [3.3, 2.7]) },
        ],
        [
          'w52116068',
          'R',
          { wall: soot, paint: '#232425', panes: [2, 1], stack: 'none', ...back([2.9, 3.9], [3.2, 4.4]) },
        ],
      ],
    },
    // 80a to 84, with deep rooms behind.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.55,
      ridge: 7.3,
      depth: 7.4,
      heads: [2.45, 5.25],
      homes: [
        ['w107047214', 'L', { edge: 5, wall: olive, paint: '#26324f', rear: [4.2, 5.2, 'lean'] }],
        ['w52116069', 'R', { ...painted('#e6dcc8'), paint: '#49604f', rear: [4.6, 5.5, 'lean'] }],
        ['w107047215', 'L', { wall: soot, paint: '#a02d2d', ...back(0, [4, 2.6]) }],
        [
          'w52116070',
          'L',
          {
            edge: 5,
            wall: buff,
            paint: '#ecebe6',
            lower: [[0.62, 1.02, 1]],
            upperWindows: [
              [0.2, 0.9, 1],
              [0.7, 0.94, 1],
            ],
            rear: [4.5, 5.4, 'gable'],
          },
        ],
      ],
    },
    // 86 to 90a, later infill.
    {
      type: 'plainRow',
      ...infill,
      eaves: 5.2,
      ridge: 7.2,
      depth: 8.25,
      heads: [2.3, 4.9],
      tall: [1.35, 1.25],
      homes: [
        ['w52116071', 'L', { paint: '#ecebe6' }],
        ['w52116072', 'R', { paint: '#2f4a3d' }],
        ['w52116073', 'L', { paint: '#6f2430' }],
        ['w134546450', 'R', { paint: '#26324f', loft: ['light'] }],
      ],
    },
    // 92 and 92a, narrow, by the way into Rope Walk.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.2,
      ridge: 6.9,
      depth: 7.4,
      heads: [2.42, 4.96],
      lower: [[0.68, 0.86, 1]],
      upperWindows: [[0.62, 0.86, 1]],
      homes: [
        ['w52116038', 'R', { wall: olive, paint: '#232425', rear: [4.4, 5.2, 'lean'] }],
        ['w134546455', 'L', { ...painted('#e9e6dd'), paint: '#7f8f9a', rear: [4.4, 5.2, 'lean'] }],
      ],
    },
    // 94 and 96, two wide cottages.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.2,
      ridge: 6.95,
      depth: 7.05,
      heads: [2.42, 4.96],
      lower: [[0.62, 1.05, 1]],
      upperWindows: [
        [0.2, 0.9, 1],
        [0.7, 0.9, 1],
      ],
      homes: [
        ['w52116074', 'L', { wall: soot, paint: '#2e5a48', ...back(0, [2.3, 2.7]) }],
        [
          'w52116075',
          'L',
          { ...painted('#e5dac2'), paint: '#3a3b3d', stack: 'none', ...back([3.1, 5], [2.4, 2.7]) },
        ],
      ],
    },
    // 98 to 102a, later infill with one low range behind.
    {
      type: 'plainRow',
      ...infill,
      eaves: 5.5,
      ridge: 7.2,
      depth: 7.6,
      heads: [2.35, 5.1],
      tall: [1.35, 1.3],
      wall: 'gault:#c2b190',
      homes: [
        ['w52116076', 'L', { edge: 4, paint: '#ecebe6', stretch: [0, 0, 0, 2.4], rear: [2.6, 3.3, 'lean'] }],
        ['w52116077', 'R', { paint: '#5b2a30', stretch: [0, 0, 0, 2.6], rear: [2.6, 3.3, 'lean'] }],
        ['w134546454', 'L', { paint: '#2b3d5c', stretch: [0, 0, 0, 2.6], rear: [2.6, 3.3, 'lean'] }],
        ['w134546451', 'R', { paint: '#ecebe6', stretch: [0, 0, 0, 2.6], rear: [2.6, 3.3, 'lean'] }],
      ],
    },
    // 104a and 104b share one outline. 104 stands under the same roof.
    {
      type: 'plainRow',
      ...infill,
      eaves: 5.6,
      ridge: 7.55,
      depth: 7.3,
      heads: [2.35, 5.15],
      tall: [1.35, 1.3],
      wall: 'gault:#b9a985',
      homes: [
        [
          'w134546453',
          'C',
          {
            edge: 5,
            paint: '#2f3438',
            lower: [
              [0.17, 0.95, 1],
              [0.83, 0.95, 1],
            ],
            upperWindows: [
              [0.2, 0.95, 1],
              [0.8, 0.95, 1],
            ],
            rear: [4.2, 5.2, 'gable'],
          },
        ],
        ['w134546452', 'L', { paint: '#7c2b2b', outrigger: { side: 'both', two: 3.9 } }],
      ],
    },
    // 106, taller, at the 1 m gap.
    {
      type: 'lintelRow',
      ...cottage,
      eaves: 5.5,
      ridge: 7.75,
      depth: 7.15,
      heads: [2.45, 5.2],
      homes: [
        ['w52116080', 'L', { wall: yellow, lintel: stone, paint: '#3b4f46', ...back([4, 1.9], [5.1, 1.9]) }],
      ],
    },
    // 106b to 118: a small leaf cut into each stone head, every door at the left and three pots on a stack.
    {
      type: 'lintelRow',
      ...cottage,
      arch: 'flat',
      motif: true,
      lintel: stone,
      wall: yellow,
      sides: 'gault:#a59369',
      stackWall: 'gault:#8d8064',
      pots: 3,
      eaves: 5.7,
      ridge: 8.05,
      // The fronts stand 3.4 to 3.8 m from the axis on the map.
      footway: 3.3,
      depth: 7,
      heads: [2.45, 5.42],
      homes: [
        ['w134531755', 'L', { wall: buff, paint: '#4b3a30', stack: 'none', ...back([5.1, 2.5], [5.1, 2.5]) }],
        [
          'w134531757',
          'L',
          {
            wall: 'gault:#ab9b73',
            paint: '#31473b',
            panes: [2, 1],
            stack: 'none',
            reveals: '#d8d2c2',
            ...back(0, [2.5, 2.6]),
          },
        ],
        [
          'w52116082',
          'L',
          {
            ...painted('#efeeea'),
            lintel: white,
            paint: '#6f9fb3',
            doorStyle: 'fan',
            panes: [1, 1],
            ...back([5.1, 3.7], [4.1, 3.7]),
          },
        ],
        [
          'w52116083',
          'L',
          {
            wall: buff,
            paint: '#a3212b',
            doorStyle: 'half',
            panes: [1, 1],
            passage: [0.1, 0.85],
            door: 1.5,
            lower: [[0.75, 0.98, 1]],
            upperWindows: [[0.6, 0.94, 1]],
            ...back(0, [3, 2.7]),
          },
        ],
        ['w52116084', 'L', { ...painted('#d9d9d6'), lintel: white, paint: '#3c4043', ...back([4.6, 3.4], 0) }],
        [
          'w52116085',
          'L',
          { paint: '#d8ccb4', loft: ['light'], reveals: '#d8ccb4', ...back([3, 3.1], [2.7, 3.1]) },
        ],
        ['w52116086', 'L', { lintel: white, paint: '#7d93a3', scraper: true, ...back(0, [3, 3]) }],
        [
          'w52116081',
          'L',
          {
            lintel: white,
            paint: '#b9bdbd',
            sides: 'render:#dfe0de',
            walls: { left: {} },
            scraper: true,
            ...back(0, [2.6, 3.1]),
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
