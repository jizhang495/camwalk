import type { StreetStudy } from '../streetStudies'

// Chestnut Grove beyond the crossing, including the return at the end of
// the common lawn. The OSM plan gives two long runs, each with the same
// depth. Average the EA metre survey (flight date unknown) along each.
// Match w26986857 and the render over gault on the other side of the green.
// Brick and render on this estate, Cambridge North Area Committee, 2016
// https://democracy.cambridge.gov.uk/documents/s35653/160824FUL%20-%20Report.pdf
// The paths, upper finishes, doors and hedges are estimates. Gardens
// stop well inside the lawn so the two right-angle rows can share it.
const buff = 'gault:#bcaa86'
const cream = 'render:#dfdccd'
const red = 'brick:#975f47'
export default {
  homes: [
    {
      type: 'councilPlain',
      road: 'w3994608',
      edge: 1,
      depth: 8.65,
      eaves: 5.08,
      ridge: 8.08,
      wall: buff,
      upper: cream,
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
      stackWall: buff,
      porch: 'hood',
      screen: false,
      garden: 'picket',
      drive: 'none',
      paving: 'flags',
      footway: 14.5,
      crossing: 14.5,
      plot: 4.7,
      homes: [
        ['w430319511', 'L', { paint: '#406457', crossing: 5.35, garden: 'beds' }],
        ['w430319529', 'R', { paint: '#463934', garden: 'hedge', upper: 'dash:#d1c3ab', crossing: 5.35 }],
        ['w430319556', 'L', { paint: '#ededdf', porch: 'glazed' }],
        ['w430319579', 'R', { paint: '#843e31', garden: 'fence', upper: 'render:#ede5d3' }],
        [
          'w430319326',
          'L',
          { paint: '#345260', garden: 'beds', walls: { right: { upper: [[0.46, 0.9, 1]] } } },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      road: 'w3994608',
      edge: 0,
      depth: 8.8,
      eaves: 5.95,
      ridge: 7.9,
      wall: red,
      upper: 'render:#d5ccba',
      split: 2.85,
      cover: 'concrete:#66544a',
      stack: 'far',
      stackWall: red,
      pots: 3,
      glazing: 'top',
      porch: 'hood',
      garden: 'hedge',
      drive: 'none',
      paving: 'concrete',
      plot: 4.5,
      screen: false,
      homes: [
        ['w26986858', 'R', { garden: 'picket', paint: '#3f4546' }],
        ['w430319344', 'L', { upper: cream, paint: '#edeae4', porch: 'glazed' }],
        ['w430319349', 'R', { garden: 'fence', paint: '#3a6173' }],
        ['w430319352', 'L', { garden: 'beds', paint: '#7a3629', upper: 'dash:#c4b8a3' }],
        ['w430319353', 'R', { paint: '#313a36', paving: 'flags', door: 1.45 }],
        [
          'w430319357',
          'L',
          { garden: 'picket', paint: '#e0ddd2', walls: { right: { upper: [[0.39, 1.1, 2]] } } },
        ],
      ],
    },
    // A smaller pair set back behind the end of the green.
    {
      type: 'councilPlain',
      road: 'w3994608',
      edge: 3,
      depth: 8.1,
      wall: buff,
      upper: cream,
      eaves: 5.25,
      ridge: 7.8,
      stack: 'far',
      pots: 2,
      plot: 3.4,
      screen: false,
      garden: 'beds',
      drive: 'none',
      homes: [
        ['w179616798', 'L', { paint: '#69483d', porch: 'hood' }],
        ['w179616802', 'R', { paint: '#405b65', porch: 'glazed' }],
      ],
    },
  ],
} satisfies StreetStudy
