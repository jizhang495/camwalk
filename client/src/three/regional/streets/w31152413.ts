import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Elizabeth Way and the head of Hawthorn Way. Retain the levels and
// exposed hip mapped on Elizabeth Way. EA 1 m composite (survey date
// uncertain) gives a steep short roof there, a much shallower one
// continuing down Hawthorn. Group the latter by their 9.5 and 10 m plans.
// Turning head, semis and extensions here in the 2011 planning report
// https://democracy.cambridge.gov.uk/documents/s4607/11-0078-FUL.pdf
// Estimates for the doors, roof materials, cladding and front gardens.
// Keep the gap between the two arms open for the mapped cycleway.
const red = 'brick:#995f48'
const buff = 'gault:#b19a73'
const shell = 'render:#e5dfce'

// On the east side the rows have different pitches. Follow the 2022
// Environment Agency TL4555 / TL4560 1 m sections to the fronts and
// ridges. Retain the small rear wings only where the roof returns.
// The council describes the end wall at 74 in 07/0422/FUL. Photographs
// of the two runs further south are in the records for w430319566 and
// w430319524. Other openings, finishes and garden divisions are estimates.
const east = {
  type: 'councilPlain',
  edge: 3,
  footway: 6.13,
  drive: 'none',
  screen: false,
  cover: 'plain:#665148',
  wall: 'dash:#dfd8c3',
  stackWall: 'brick:#8c5747',
  stack: 'far',
  pots: 2,
  stackLong: 1.05,
  porch: 'hood',
  glazing: 'top',
  door: 1.33,
  heads: [2.27, 4.88],
  tall: [1.27, 1.13],
  lower: [[0.69, 1.84, 3]],
  upperWindows: [
    [0.21, 0.76, 1],
    [0.69, 1.84, 3],
  ],
  garden: 'hedge',
  paving: 'flags',
} satisfies Omit<HomeRow, 'homes'>

export default {
  // The timber pole stands to the side of the path to Maple Close.
  posts: [[7, 1, 27.92, 'pole', 0.34]],
  homes: [
    {
      ...east,
      eaves: 5.47,
      ridge: 8.26,
      depth: 7.62,
      cover: 'plain:#574e46',
      homes: [
        [
          'w1001491285',
          'R',
          { wall: 'render:#eee7d3', paint: '#554735', stack: 'none', garden: 'picket', flank: 'fence' },
        ],
      ],
    },
    {
      ...east,
      depth: 8.05,
      eaves: 5.52,
      ridge: 8.68,
      ridgeAt: 4.42,
      cover: 'plain:#705446',
      homes: [
        ['w430319587', 'L', { paint: '#f0eee4', garden: 'open' }],
        ['w430319576', 'R', { wall: 'render:#ebdfc1', paint: '#536856', porch: 'glazed' }],
        ['w430319572', 'L', { wall: 'dash:#ddd6c2', paint: '#763c32', garden: 'fence' }],
        ['w26986871', 'R', { wall: 'dash:#ede7d4', paint: '#35454c', garden: 'picket', flank: 'hedge' }],
      ],
    },
    {
      ...east,
      eaves: 5.48,
      ridge: 8.67,
      ridgeAt: 3.98,
      depth: 8.56,
      homes: [
        [
          'w430319566',
          'L',
          {
            paint: '#aa2823',
            doorStyle: 'half',
            garden: 'fence',
            flank: 'picket',
            wall: 'dash:#e4d9bd',
            bins: false,
          },
        ],
        ['w430319561', 'R', { paint: '#405151', wall: 'dash:#e8e3d4', leaves: '#5e783c', divider: 'hedge' }],
        ['w430319553', 'L', { paint: '#dfded5', garden: 'picket' }],
        ['w430319549', 'R', { paint: '#7b4537', wall: 'dash:#c9bea6', porch: 'glazed', garden: 'open' }],
        [
          'w26986870',
          'L',
          { wall: 'dash:#ebe9df', paint: '#374548', stack: 'none', garden: 'wall', flank: 'hedge' },
        ],
      ],
    },
    {
      ...east,
      // The last five front walls project about one metre past the mapped
      // outline. The hipped roof ends above the back windows before the
      // lower additions, with the end clear of the Hawthorn cycle route.
      stretch: [0, 0, 0.91],
      depth: 7.56,
      eaves: 5.54,
      ridge: 8.21,
      ridgeAt: 3.62,
      door: 1.4,
      glazing: 'plain',
      cover: 'plain:#725543',
      lower: [[0.65, 2.14, 3]],
      upperWindows: [
        [0.2, 0.74, 1],
        [0.65, 2.14, 3],
      ],
      homes: [
        [
          'w430319539',
          'R',
          { paint: '#4f574e', wall: 'dash:#d4cbb7', rear: false, stack: 'none', garden: 'open' },
        ],
        ['w430319533', 'L', { paint: '#eeeee7', garden: 'fence', rear: [2.56, 3.52, 'lean'] }],
        [
          'w430319524',
          'R',
          {
            paint: '#e6e5d8',
            wall: 'dash:#d5cdb8',
            garden: 'picket',
            plot: 5.08,
            crossing: 4.72,
            divider: 'picket',
            rear: false,
            bins: false,
          },
        ],
        ['w430319521', 'L', { paint: '#475b69', wall: 'dash:#dfdacd', leaves: '#445d33', rear: false }],
        [
          'w28410625',
          'R',
          { paint: '#753f36', wall: 'render:#efeee5', stack: 'none', garden: 'picket', rear: false },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      road: 'w3994607',
      edge: 2,
      eaves: 5.9,
      ridge: 7.6,
      depth: 9.5,
      wall: red,
      upper: shell,
      split: 2.86,
      cover: 'concrete:#65574e',
      stack: 'far',
      pots: 3,
      stackWall: red,
      garden: 'hedge',
      paving: 'concrete',
      screen: false,
      footway: 5.45,
      homes: [
        ['w430319493', 'R', { paint: '#3e525f', drive: 'none', garden: 'fence' }],
        ['w430319486', 'L', { paint: '#79392f', porch: 'glazed' }],
        ['w430319478', 'R', { paint: '#e7e7df', upper: 'dash:#c5b596', paving: 'flags', garden: 'beds' }],
        [
          'w430319542',
          'L',
          { edge: 0, eaves: 5.15, paint: '#3b5051', garden: 'picket', drive: 'none', loft: ['light'] },
        ],
      ],
    },
    // The last shared roof wraps the corner with windows on Elizabeth Way.
    {
      type: 'councilPlain',
      road: 'w3994607',
      edge: 2,
      depth: 10,
      eaves: 6.1,
      ridge: 7.9,
      wall: buff,
      upper: shell,
      stackWall: buff,
      cover: 'plain:#705346',
      porch: 'hood',
      footway: 6.1,
      garden: 'hedge',
      paving: 'flags',
      screen: false,
      homes: [
        [
          'w26986886',
          'R',
          {
            paint: '#404943',
            garden: 'beds',
            lower: [
              [0.42, 1.55, 2],
              [0.78, 2.05, 3],
            ],
            upperWindows: [
              [0.15, 0.91, 1],
              [0.43, 1.5, 2],
              [0.78, 2.05, 3],
            ],
            walls: {
              left: {
                lower: [
                  [0.32, 1.5, 2],
                  [0.71, 1.9, 3],
                ],
                upper: [
                  [0.32, 1.5, 2],
                  [0.71, 1.9, 3],
                ],
              },
            },
          },
        ],
        ['w49302954', 'L', { paint: '#724239', porch: 'glazed' }],
      ],
    },
    {
      type: 'postWarSemi',
      edge: 1,
      depth: 9.5,
      eaves: 6.2,
      ridge: 8.6,
      roof: 'hip',
      wall: red,
      upper: 'dash:#d2c4aa',
      cover: 'plain:#624e44',
      stack: 'door',
      pots: 3,
      stackWall: red,
      footway: 7.6,
      garden: 'beds',
      drive: 'none',
      screen: false,
      homes: [
        ['w430319546', 'R', { paint: '#466168' }],
        ['w430319551', 'L', { upper: shell, paint: '#6c342f', garden: 'picket' }],
      ],
    },
    {
      type: 'councilPlain',
      edge: 1,
      depth: 7.25,
      eaves: 5.35,
      ridge: 8.6,
      roof: ['gable', 'hip'],
      wall: 'render:#dcd6c4',
      stackWall: buff,
      cover: 'plain:#5e473d',
      stack: 'door',
      pots: 3,
      garden: 'hedge',
      footway: 7.5,
      porch: 'hood',
      glazing: 'top',
      paving: 'flags',
      homes: [
        ['w430319329', 'R', { paint: '#313e4a', garden: 'picket' }],
        ['w430319330', 'L', { paint: '#6b3c2f', wall: 'painted:#e9e6d9', porch: 'glazed' }],
        ['w430319332', 'R', { paint: '#354c41', garden: 'beds', drive: 'front', paving: 'block' }],
      ],
    },
    // This short pair turns inwards behind the hip of the row. Leave the
    // narrow passage free between their thresholds and its end wall.
    {
      type: 'infill',
      edge: 0,
      depth: 6.1,
      eaves: 6.5,
      ridge: 8.3,
      cover: 'slate:#56575b',
      wall: buff,
      band: 'brick:#9e644d',
      lower: [[0.68, 1.65, 2]],
      upperWindows: [
        [0.23, 0.94, 1],
        [0.69, 1.63, 2],
      ],
      garden: 'none',
      drive: 'none',
      screen: false,
      bins: false,
      homes: [
        ['w1001500387', 'R', { paint: '#4c635d' }],
        ['w1001500386', 'L', { paint: '#303a44', rear: 3.0, walls: { right: { upper: [[0.55, 1.22, 2]] } } }],
      ],
    },
  ],
} satisfies StreetStudy
