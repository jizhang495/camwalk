import type { StreetStudy } from '../streetStudies'

// Milton Road south of the roundabout. The OSM hipped terraces split
// naturally into widths of about seven metres. Use the EA metre survey
// (flight unknown) for their different depths of roof. The short pair
// nearest the roundabout is one continuous side hip. Its position and
// the angled end house follow the cycle track as it turns through 45°.
// Inferred number of doors in each long outline, bay pattern, finishes,
// parking and planting. Keep the plots back from both cycle links.
const clay = 'brick:#955b48'
const buff = 'gault:#bfaa82'
const ivory = 'render:#e5dfcf'
export default {
  homes: [
    {
      type: 'hoodedRow',
      edge: 6,
      eaves: 6.1,
      ridge: 8.1,
      depth: 10.15,
      footway: 10.3,
      screen: false,
      wall: clay,
      upper: 'dash:#c8b79d',
      bay: { wide: 2.55, at: 0.7 },
      stackWall: clay,
      cover: 'plain:#675046',
      homes: [
        [
          'w166364341',
          'RL',
          {
            rear: 2.85,
            side: [4.6, 6.5, 'hip'],
            each: {
              0: { paint: '#67544b', garden: 'hedge', drive: 'front', paving: 'gravel' },
              1: { paint: '#324d5a', garden: 'wall', upper: ivory },
            },
          },
        ],
      ],
    },
    {
      type: 'baySemi',
      edge: 2,
      eaves: 5.4,
      ridge: 9.2,
      depth: 7.9,
      footway: 10.7,
      screen: false,
      drive: 'none',
      wall: clay,
      cover: 'plain:#6d5042',
      bay: { wide: 2.65, at: 0.69 },
      upper: 'dash:#c2b298',
      homes: [
        [
          'w166364339',
          'RL',
          {
            each: {
              0: { paint: '#e6e4da', garden: 'privet' },
              1: { paint: '#674037', garden: 'wall', drive: 'front', paving: 'block' },
            },
          },
        ],
      ],
    },
    {
      type: 'gabledDetached',
      roof: 'gable',
      edge: 5,
      eaves: 6.7,
      ridge: 9.1,
      depth: 12.5,
      wall: clay,
      upper: ivory,
      side: [4.5, 6.4, 'hip'],
      rear: 3,
      footway: 11.4,
      screen: false,
      drive: 'none',
      garden: 'beds',
      homes: [['w166364371', 'L', { paint: '#3b5452', paving: 'gravel' }]],
    },
    // A deeper strip of forecourts in the middle. Keep the paired doors
    // and alternate the double stacks along the ridge.
    {
      type: 'renderedRow',
      edge: 4,
      eaves: 5.9,
      ridge: 8.4,
      depth: 8.3,
      footway: 10.2,
      screen: false,
      wall: ivory,
      quoins: clay,
      stackWall: buff,
      stackBand: clay,
      cover: 'plain:#594538',
      rear: 2.7,
      bay: { wide: 2.6, at: 0.69 },
      garden: 'hedge',
      drive: 'front',
      homes: [
        [
          'w26986879',
          'RLRL',
          {
            each: {
              0: { paint: '#794739', paving: 'block', garden: 'wall' },
              1: { paint: '#324e57', drive: 'none', paving: 'flags' },
              2: { paint: '#494d40', wall: 'dash:#d1c5ae', paving: 'concrete' },
              3: { paint: '#e4e2d7', paving: 'gravel', garden: 'beds' },
            },
          },
        ],
      ],
    },
    {
      type: 'councilRow',
      edge: 2,
      eaves: 5.9,
      ridge: 8.3,
      depth: 7.2,
      footway: 10.4,
      wall: buff,
      stackWall: buff,
      cover: 'plain:#665041',
      bay: { wide: 2.35, lights: 3 },
      upperWindows: [
        [0.21, 1.1, 2],
        [0.69, 1.84, 3],
      ],
      garden: 'hedge',
      drive: 'front',
      screen: false,
      homes: [
        [
          'w26986878',
          'RLRL',
          {
            each: {
              0: { paint: '#f0ecdf', paving: 'concrete', garden: 'picket' },
              1: { paint: '#44595b', paving: 'block', upper: 'render:#d9d3c4' },
              2: { paint: '#763c35', porch: 'glazed', garden: 'beds', drive: 'none' },
              3: { paint: '#303b42', garden: 'wall', paving: 'gravel' },
            },
          },
        ],
      ],
    },
    {
      type: 'hoodedRow',
      edge: 2,
      eaves: 5.3,
      ridge: 8.7,
      depth: 8.25,
      footway: 10.4,
      wall: clay,
      stackWall: clay,
      upper: 'dash:#c8b796',
      cover: 'plain:#5c493e',
      garden: 'wall',
      screen: false,
      drive: 'front',
      homes: [
        [
          'w26986877',
          'RLRL',
          {
            each: {
              0: { paint: '#6c473d', paving: 'block' },
              1: { paint: '#e9e7de', paving: 'flags', garden: 'hedge', drive: 'none' },
              2: { paint: '#345e56', paving: 'gravel', garden: 'beds' },
              3: { paint: '#243a4a', upper: ivory, paving: 'tarmac' },
            },
          },
        ],
      ],
    },
    {
      type: 'baySemi',
      depth: 7.8,
      eaves: 5.75,
      ridge: 8.1,
      footway: 10.4,
      screen: false,
      wall: clay,
      upper: 'dash:#cdbda6',
      bay: { shape: 'square', at: 0.76, wide: 3.2, out: 0.86 },
      lower: [[0.41, 1.45, 2]],
      upperWindows: [
        [0.13, 1.1, 2],
        [0.41, 1.45, 2],
      ],
      stack: 'door',
      stackWall: clay,
      cover: 'plain:#695344',
      rear: [4.9, 6.3, 'hip'],
      homes: [
        ['w166364357', 'R', { edge: 4, paint: '#263e49', drive: 'front', garden: 'wall', paving: 'block' }],
        [
          'w192957183',
          'L',
          { edge: 2, paint: '#73372e', upper: ivory, drive: 'none', garden: 'privet', paving: 'flags' },
        ],
      ],
    },
    // Hugh Venables, 26 July 2024. The brick house at the bend has
    // low eaves, a box dormer, a narrow light high in the exposed gable
    // and a low return. The white end house behind it has a roof light.
    // https://www.geograph.org.uk/photo/8208434
    {
      type: 'councilPlain',
      edge: 3,
      roof: 'gable',
      eaves: 2.65,
      ridge: 8.08,
      floors: 1,
      wall: 'brick:#aa8567:#9c8669:0.55',
      cover: 'agedClay:#51463e',
      stackWall: 'brick:#a58462',
      depth: 8.75,
      stack: 'middle',
      pots: 2,
      door: 8.29,
      porch: 'hood',
      main: [4.02, 16.49],
      side: {
        eaves: 2.59,
        ridge: 3.86,
        roof: 'cross',
        paint: '#eeebe2',
        walls: {
          front: {
            door: 0.161,
            lower: [
              [0.415, 0.82, 0],
              [0.765, 1.48, 3],
            ],
          },
        },
      },
      garden: 'paved',
      plot: 3.65,
      screen: false,
      homes: [
        [
          'w26986875',
          'C',
          {
            paint: '#f0eddd',
            lower: [
              [0.29, 0.79, 0],
              [0.4, 1.54, 3],
              [0.65, 1.92, 3],
              [0.87, 1.67, 2],
            ],
            upperWindows: [],
            walls: { left: { gable: [[0.5, 0.43, 1, 7.04, 0.84]] } },
            dormers: [[0.533, 2.34, 3, 5.1, 1.23]],
            dormerWall: 'board:#e5e3d9',
          },
        ],
      ],
    },
    {
      type: 'councilRow',
      road: 'w768799141',
      edge: 1,
      eaves: 6,
      ridge: 8,
      depth: 6.65,
      stack: 'door',
      wall: buff,
      cover: 'plain:#684f41',
      porch: 'hood',
      garden: 'hedge',
      drive: 'none',
      plot: 3.65,
      screen: false,
      homes: [
        [
          'w26986874',
          'RLRL',
          {
            each: {
              0: { paint: '#2c4747', garden: 'beds' },
              1: { paint: '#7b4934', garden: 'picket', paving: 'concrete' },
              2: { paint: '#e8e4dc', upper: ivory },
              3: {
                wall: 'render:#e7e5df',
                roof: 'gable',
                eaves: 5.36,
                cover: 'plain:#533b36',
                loft: ['light'],
                roofLights: [0.82],
                stack: 'none',
                porchSize: [1.64, 0.65],
                paint: '#3b505b',
                paving: 'flags',
                garden: 'wall',
                lower: [],
                upperWindows: [[0.62, 0.71, 1, 4.98, 1.42]],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
