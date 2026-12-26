import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Corrie Road around the end of Scout Hut path. The East Area Committee,
// 17 June 2010, 10/0426/FUL §§1.1 and 8.4, identifies the rendered
// two-storey pair on the diagonal and triangular plots at either side.
// https://democracy.cambridge.gov.uk/documents/g275/Public%20reports%20pack%2017th-Jun-2010%2019.00%20East%20Area%20Committee.pdf?T=10#page=145
// Compare the council's 2019 HRA Asset Management Plan, p.21, on the
// post-war Easiform stock in Corrie Road. Use render as an estimate
// beyond the bend, without assuming the same construction throughout.
// OSM at 774e0cc2a, EA 2022 composite, paired heights where one roof
// is missing. Openings, palette, drives and garden ends inferred. No
// proposed rear extension added in the absence of a mapped outline.
const pair = {
  road: 'w1113730547',
  wall: 'dash:#d5c9b1',
  plinth: 'brick:#875846',
  roof: 'hip',
  cover: 'concrete:#5f5047',
  crest: '#675447',
  gutter: '#494440',
  trim: '#e9e6da',
  doorStyle: 'half',
  door: 1.26,
  porch: 'hood',
  glazing: 'top',
  lower: [[0.67, 2.21, 3]],
  upperWindows: [
    [0.24, 1.05, 2],
    [0.68, 1.87, 3],
  ],
  stack: 'far',
  pots: 3,
  stackWall: 'brick:#9f6f54',
  garden: 'hedge',
  drive: 'front',
  paving: 'concrete',
  flatBacks: true,
  screen: true,
} satisfies HomeChange

export default {
  homes: [
    // Outside of the turn, from 39 to 29. Keep the three fan-shaped
    // plots open towards the bend and away from the public path.
    {
      ...pair,
      type: 'postWarSemi',
      edge: 3,
      road: 'w1113730546',
      depth: 7.17,
      eaves: 5.71,
      ridge: 7.12,
      plot: 9.2,
      screen: false,
      homes: [
        ['w172658467', 'L', { paint: '#4e5c54', garden: 'open', drive: 'none', paving: 'flags' }],
        ['w173054747', 'R', { paint: '#713e30', wall: 'render:#e5dfcf', garden: 'beds' }],
      ],
    },
    {
      ...pair,
      type: 'postWarSemi',
      edge: 0,
      depth: 7.22,
      eaves: 5.7,
      ridge: 7.22,
      wall: 'render:#dddbc9',
      plot: 10.1,
      screen: false,
      homes: [
        ['w173054748', 'L', { paint: '#404b58', garden: 'beds', paving: 'gravel' }],
        ['w172658452', 'R', { paint: '#344c3f', garden: 'open', porch: 'glazed', paving: 'block' }],
      ],
    },
    {
      ...pair,
      type: 'postWarSemi',
      edge: 0,
      depth: 6.65,
      eaves: 5.8,
      ridge: 7.4,
      plot: 8.3,
      screen: false,
      homes: [
        ['w173054749', 'L', { paint: '#754035', garden: 'fence', drive: 'none', paving: 'flags' }],
        ['w172658471', 'R', { paint: '#3a4748', wall: 'render:#ebe6dc', garden: 'open', paving: 'block' }],
      ],
    },
    // West side, facing east. The roofs step with the two shallow
    // recesses in the frontage. Leave side drives at the wider gaps.
    {
      ...pair,
      type: 'postWarSemi',
      edge: 0,
      depth: 6.95,
      eaves: 5.66,
      ridge: 7.25,
      homes: [
        ['w173054750', 'L', { paint: '#343f47', garden: 'beds', drive: 'side' }],
        ['w172658465', 'R', { paint: '#4a5144', wall: 'dash:#e1dbcc', paving: 'gravel', porch: 'canopy' }],
      ],
    },
    {
      ...pair,
      type: 'postWarSemi',
      edge: 0,
      depth: 6.47,
      eaves: 6,
      ridge: 7.55,
      cover: 'concrete:#685246',
      homes: [
        ['w173054754', 'L', { paint: '#603a31', garden: 'wall', gardenWall: 'brick:#a56955', paving: 'block' }],
        ['w172658462', 'R', { paint: '#3f5648', garden: 'open', wall: 'render:#e3ddc9', porch: 'glazed' }],
      ],
    },
    {
      ...pair,
      type: 'postWarSemi',
      edge: 0,
      depth: 6.75,
      eaves: 5.57,
      ridge: 7.17,
      homes: [
        ['w173054753', 'L', { paint: '#35424d', drive: 'none', paving: 'flags', wall: 'dash:#c8b79c' }],
        ['w172658453', 'R', { paint: '#653c32', drive: 'side', garden: 'fence', paving: 'gravel' }],
      ],
    },
    {
      ...pair,
      type: 'postWarSemi',
      edge: 0,
      // Share the shallow gabled ridge of w173054746 to the south.
      depth: 7.09,
      eaves: 5.5,
      ridge: 7.1,
      roof: 'gable',
      wall: 'render:#e1dacb',
      cover: 'concrete:#5d4d46',
      stackWall: 'brick:#905743',
      pots: 4,
      homes: [['w172658473', 'R', { paint: '#3d5450', garden: 'open', porch: 'canopy' }]],
    },
    // The inside of the bend, north to south. No return fence at
    // the junction. The last pair stands back further on wider plots.
    {
      ...pair,
      type: 'postWarSemi',
      edge: 2,
      depth: 6.85,
      eaves: 5.6,
      ridge: 7.12,
      wall: 'render:#ddd6c4',
      homes: [
        [
          'w172658577',
          'L',
          { paint: '#353e4f', garden: 'open', screen: false, drive: 'none', paving: 'flags' },
        ],
        ['w173055029', 'R', { paint: '#694435', garden: 'beds', paving: 'block' }],
      ],
    },
    {
      ...pair,
      type: 'postWarSemi',
      edge: 2,
      depth: 6.84,
      eaves: 5.7,
      ridge: 7.3,
      homes: [
        ['w172658576', 'L', { paint: '#435748', doorStyle: 'panel', drive: 'side' }],
        ['w173055028', 'R', { paint: '#344464', wall: 'render:#e4dfd4', garden: 'fence', paving: 'gravel' }],
      ],
    },
    {
      ...pair,
      type: 'postWarSemi',
      edge: 2,
      depth: 6.77,
      eaves: 5.52,
      ridge: 7.14,
      porch: 'canopy',
      lower: [[0.66, 2.49, 4]],
      homes: [
        ['w172658579', 'L', { paint: '#564134', paving: 'block', garden: 'wall', gardenWall: 'brick:#936752' }],
        ['w173055025', 'R', { paint: '#394540', wall: 'dash:#d8ccb6', drive: 'none', paving: 'flags' }],
      ],
    },
  ],
} satisfies StreetStudy
