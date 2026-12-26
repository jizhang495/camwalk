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
export default {
  homes: [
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
