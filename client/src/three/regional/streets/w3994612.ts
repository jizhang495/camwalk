import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The square west of Hawthorn Way. The council's report, 31 August
// 2016 §§1, 8.5–8.6, describes the terrace, brick below render and
// alterations to the porches in this square.
// https://democracy.cambridge.gov.uk/documents/s35653/160824FUL%20-%20Report.pdf
// The three remaining fronts on the green are on Chestnut Grove.
// Match the stock brick and pitch across the path. Estate period from
// the EPC at No. 2, 7 October 2020, via
// https://streetscan.co.uk/property/2-chestnut-grove-cambridge-cb4-1be
// OSM (16 December 2026) gives the party lines and paths. EA 1 m
// composite (2022) gives the roof heights. Only the west end of the
// north return has a fit, so carry that pitch over the facing trio.
// Door handing, glazing, colours, gardens and extensions are estimates.
const red = 'brick:#975e49'
const stock = 'gault:#bcaa86'
const wash = 'render:#e6e3d8'
const square = {
  wall: red,
  upper: 'render:#d6d0bf',
  split: 2.67,
  roof: 'gable',
  cover: 'concrete:#65544b',
  crest: '#6c4e41',
  stack: 'door',
  stackWall: red,
  pots: 3,
  pipes: 'stack',
  lower: [[0.675, 2.16, 3]],
  upperWindows: [
    [0.22, 1.04, 2],
    [0.675, 1.88, 3],
  ],
  door: 1.26,
  porch: 'hood',
  glazing: 'top',
  tall: [1.44, 1.27],
  garden: 'fence',
  drive: 'none',
  paving: 'flags',
  screen: false,
  flatBacks: true,
} satisfies HomeChange

export default {
  homes: [
    // On the Chestnut Grove green, the end gate and the paired gates
    // reach the pavement on either side of the 7.4–12.3 m verge.
    {
      type: 'councilPlain',
      road: 'w3994608',
      edge: 1,
      depth: 8.15,
      eaves: 5.18,
      ridge: 8.05,
      wall: stock,
      upper: 'render:#dfdccd',
      split: 2.64,
      cover: 'plain:#674f40',
      crest: '#744932',
      lower: [[0.67, 2.05, 3]],
      upperWindows: [
        [0.21, 1.06, 2],
        [0.69, 1.86, 3],
      ],
      stack: 'door',
      pots: 3,
      stackWall: stock,
      porch: 'hood',
      screen: false,
      garden: 'picket',
      drive: 'none',
      paving: 'flags',
      footway: 8.55,
      crossing: 5.35,
      homes: [
        ['w26986856', 'L', { paint: '#3f5551', garden: 'hedge', upper: wash }],
        ['w430319379', 'R', { paint: '#ebe9df', porch: 'glazed', porchBase: stock }],
        ['w430319417', 'L', { paint: '#783a35', garden: 'fence', upper: 'dash:#c6bca4' }],
      ],
    },
    // The footpath is the west side of the square. Its dog-leg passes
    // close to the northern door. No boundary around that forecourt.
    {
      type: 'postWarSemi',
      ...square,
      road: 'w28403920',
      edge: 1,
      depth: 7.68,
      eaves: 5.25,
      ridge: 7.98,
      cover: 'plain:#694836',
      garden: 'picket',
      homes: [
        ['w26986862', 'R', { paint: '#335c56', plot: 4.1, upper: wash, garden: 'hedge' }],
        ['w430319390', 'L', { paint: '#52504b', plot: 4.2, porch: 'canopy' }],
        ['w430319397', 'R', { paint: '#733931', upper: 'dash:#cabfa7', garden: 'fence' }],
        ['w430319404', 'L', { paint: '#edece9', porch: 'glazed', porchBase: red }],
        ['w430319409', 'R', { paint: '#516879', plot: 3.15, upper: wash, garden: 'fence' }],
        ['w430319415', 'L', { paint: '#454e48', plot: 1.4, porch: 'none', garden: 'open' }],
      ],
    },
    // North wing. The asphalt of the two separate service lanes has
    // no raised pavement. Keep the west corners back from the path.
    {
      type: 'lowSemi',
      ...square,
      edge: 0,
      depth: 7.56,
      eaves: 5.45,
      ridge: 7.05,
      homes: [
        ['w26986861', 'R', { paint: '#e4e4df', garden: 'open', porch: 'canopy' }],
        ['w430319424', 'L', { paint: '#39495a', upper: wash, garden: 'picket' }],
        ['w430319429', 'R', { paint: '#784536', garden: 'hedge', paving: 'concrete', porch: 'glazed' }],
      ],
    },
    // South wing.
    {
      type: 'lowSemi',
      ...square,
      road: 'w4678944',
      edge: 2,
      depth: 7.56,
      eaves: 5.45,
      ridge: 7.05,
      upper: wash,
      homes: [
        ['w49303648', 'L', { paint: '#3d5b55', porch: 'canopy', upper: 'render:#dad4bd' }],
        ['w430319355', 'R', { paint: '#e4e0d6', garden: 'picket', porch: 'glazed', porchBase: red }],
        ['w430319361', 'L', { paint: '#3d4e67', garden: 'open', paving: 'concrete' }],
      ],
    },
  ],
} satisfies StreetStudy
